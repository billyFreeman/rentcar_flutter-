/**
 * End-to-end tests: a real MCP Client talks to the real server over an
 * in-memory transport. No mocks, no ports, no stubbed tool handlers.
 */
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { InMemoryTransport } from '@modelcontextprotocol/server';
import { createFleetServer } from '../src/server.ts';

let client: Client;

before(async () => {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const server = createFleetServer();
  await server.connect(serverTransport);
  client = new Client({ name: 'driveos-mcp-tests', version: '1.0.0' });
  await client.connect(clientTransport);
});

after(async () => {
  await client.close();
});

function textOf(result: { content: unknown }): string {
  const blocks = result.content as { type: string; text?: string }[];
  return blocks
    .map((block) => (block.type === 'text' ? (block.text ?? '') : ''))
    .join('');
}

async function callTool(name: string, args: Record<string, unknown> = {}) {
  return client.callTool({ name, arguments: args });
}

/** Accepts either a tool-level error result or a protocol-level rejection. */
async function callExpectingError(name: string, args: Record<string, unknown>, pattern: RegExp) {
  let result;
  try {
    result = await client.callTool({ name, arguments: args });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    assert.match(message, pattern);
    return;
  }
  assert.equal(result.isError, true, `expected ${name} to fail`);
  assert.match(textOf(result), pattern);
}

describe('tool list', () => {
  test('exposes exactly the fleet tools, each with an object input schema', async () => {
    const { tools } = await client.listTools();
    const names = tools.map((tool) => tool.name).sort();
    assert.deepEqual(names, [
      'check_availability',
      'fleet_summary',
      'get_vehicle',
      'list_reservations',
      'list_vehicles'
    ]);
    for (const tool of tools) {
      assert.equal(tool.inputSchema.type, 'object', `${tool.name} input schema should be an object`);
      assert.ok(tool.description && tool.description.length > 20, `${tool.name} needs a description`);
    }
  });
});

describe('list_vehicles', () => {
  test('returns the whole fleet', async () => {
    const result = await callTool('list_vehicles');
    const payload = result.structuredContent as { count: number; vehicles: { id: string }[] };
    assert.equal(payload.count, 5);
    assert.deepEqual(
      payload.vehicles.map((vehicle) => vehicle.id),
      ['v-1', 'v-2', 'v-3', 'v-4', 'v-5']
    );
    assert.deepEqual(JSON.parse(textOf(result)), payload);
  });

  test('filters by status', async () => {
    const result = await callTool('list_vehicles', { status: 'Available' });
    const payload = result.structuredContent as { count: number; vehicles: { id: string }[] };
    assert.equal(payload.count, 2);
    assert.deepEqual(
      payload.vehicles.map((vehicle) => vehicle.id),
      ['v-1', 'v-4']
    );
  });

  test('filters by category and price ceiling together', async () => {
    const suv = await callTool('list_vehicles', { category: 'SUV' });
    assert.deepEqual(
      (suv.structuredContent as { vehicles: { id: string }[] }).vehicles.map((vehicle) => vehicle.id),
      ['v-1']
    );

    const cheapSuv = await callTool('list_vehicles', { category: 'SUV', maxDailyRate: 100 });
    assert.equal((cheapSuv.structuredContent as { count: number }).count, 0);

    const economy = await callTool('list_vehicles', { category: 'Economy', maxDailyRate: 100 });
    assert.deepEqual(
      (economy.structuredContent as { vehicles: { id: string }[] }).vehicles.map((vehicle) => vehicle.id),
      ['v-4']
    );
  });

  test('rejects a status the fleet does not use', async () => {
    await callExpectingError('list_vehicles', { status: 'Exploded' }, /status/i);
  });
});

describe('get_vehicle', () => {
  test('returns one vehicle with its GPS snapshot and reservations', async () => {
    const result = await callTool('get_vehicle', { vehicleId: 'v-1' });
    const payload = result.structuredContent as {
      vehicle: { brand: string; model: string; dailyRate: number; gps: { fuelLevel: number } };
      reservations: { bookingNumber: string }[];
    };
    assert.equal(payload.vehicle.brand, 'Tesla');
    assert.equal(payload.vehicle.model, 'Model Y Dual Motor');
    assert.equal(payload.vehicle.dailyRate, 120);
    assert.equal(payload.vehicle.gps.fuelLevel, 98);
    assert.deepEqual(
      payload.reservations.map((reservation) => reservation.bookingNumber),
      ['RES-1102']
    );
  });

  test('reports an unknown vehicle id clearly', async () => {
    await callExpectingError('get_vehicle', { vehicleId: 'v-999' }, /No vehicle with id "v-999"/);
  });
});

describe('check_availability', () => {
  test('excludes booked and off-road vehicles for an overlapping range', async () => {
    const result = await callTool('check_availability', { start: '2026-06-14', end: '2026-06-15' });
    const payload = result.structuredContent as {
      available: { id: string }[];
      unavailable: { id: string; reason: string }[];
    };
    assert.deepEqual(
      payload.available.map((vehicle) => vehicle.id),
      ['v-4']
    );
    assert.deepEqual(
      payload.unavailable.map((vehicle) => vehicle.id),
      ['v-1', 'v-2', 'v-3', 'v-5']
    );
    const tesla = payload.unavailable.find((vehicle) => vehicle.id === 'v-1');
    assert.match(tesla?.reason ?? '', /RES-1102/);
    const bmw = payload.unavailable.find((vehicle) => vehicle.id === 'v-5');
    assert.match(bmw?.reason ?? '', /Out of service/);
  });

  test('frees vehicles once their bookings are over', async () => {
    const result = await callTool('check_availability', { start: '2026-07-01', end: '2026-07-03' });
    const payload = result.structuredContent as { available: { id: string }[] };
    assert.deepEqual(
      payload.available.map((vehicle) => vehicle.id),
      ['v-1', 'v-2', 'v-4']
    );
  });

  test('applies the category filter', async () => {
    const result = await callTool('check_availability', {
      start: '2026-07-01',
      end: '2026-07-03',
      category: 'SUV'
    });
    const payload = result.structuredContent as { available: { id: string }[] };
    assert.deepEqual(
      payload.available.map((vehicle) => vehicle.id),
      ['v-1']
    );
  });

  test('rejects a range that ends before it starts', async () => {
    await callExpectingError('check_availability', { start: '2026-06-16', end: '2026-06-14' }, /must be after the start/);
  });

  test('rejects something that is not a date', async () => {
    await callExpectingError('check_availability', { start: 'next tuesday', end: '2026-06-16' }, /date/i);
  });
});

describe('list_reservations', () => {
  test('lists every booking', async () => {
    const result = await callTool('list_reservations');
    const payload = result.structuredContent as { count: number };
    assert.equal(payload.count, 3);
  });

  test('filters by status', async () => {
    const result = await callTool('list_reservations', { status: 'Active' });
    const payload = result.structuredContent as { count: number; reservations: { bookingNumber: string }[] };
    assert.equal(payload.count, 1);
    assert.equal(payload.reservations[0]?.bookingNumber, 'RES-9982');
  });

  test('filters by vehicle', async () => {
    const result = await callTool('list_reservations', { vehicleId: 'v-4' });
    const payload = result.structuredContent as { reservations: { bookingNumber: string }[] };
    assert.deepEqual(
      payload.reservations.map((reservation) => reservation.bookingNumber),
      ['RES-0891']
    );
  });
});

describe('fleet_summary', () => {
  test('totals the fleet from the dataset', async () => {
    const result = await callTool('fleet_summary');
    const payload = result.structuredContent as {
      datasetSource: string;
      totalVehicles: number;
      byStatus: Record<string, number>;
      averageDailyRate: number;
      totalSecurityDeposits: number;
      reservations: { total: number; paidRevenue: number; outstandingBalance: number; depositsHeld: number };
      maintenance: { dueCount: number; criticalCount: number };
      fraudAlerts: { count: number; criticalCount: number };
    };
    assert.equal(payload.datasetSource, 'src/data/mockData.ts');
    assert.equal(payload.totalVehicles, 5);
    assert.deepEqual(payload.byStatus, { available: 2, rented: 1, maintenance: 1, outOfService: 1 });
    assert.equal(payload.averageDailyRate, 193);
    assert.equal(payload.totalSecurityDeposits, 8500);
    assert.equal(payload.reservations.total, 3);
    assert.equal(payload.reservations.paidRevenue, 1505);
    assert.equal(payload.reservations.outstandingBalance, 360);
    assert.equal(payload.reservations.depositsHeld, 2500);
    assert.equal(payload.maintenance.dueCount, 4);
    assert.equal(payload.maintenance.criticalCount, 1);
    assert.equal(payload.fraudAlerts.count, 3);
    assert.equal(payload.fraudAlerts.criticalCount, 1);
    assert.deepEqual(JSON.parse(textOf(result)), payload);
  });
});
