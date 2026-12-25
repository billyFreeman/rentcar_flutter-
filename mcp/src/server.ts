/**
 * DriveOS fleet MCP server: exposes the car-rental demo data as read-only tools.
 *
 * Built on the v2 TypeScript SDK (`@modelcontextprotocol/server` + zod).
 */
import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';
import { loadFleetDataset, type FleetDataset, type Vehicle } from './data.ts';
import {
  buildSummary,
  checkAvailability,
  filterReservations,
  filterVehicles,
  findVehicle,
  reservationsForVehicle
} from './fleet.ts';

const vehicleStatuses = ['Available', 'Rented', 'Maintenance', 'Out of service'] as const;
const vehicleCategories = ['Sedan', 'SUV', 'Sport', 'Luxury', 'Economy'] as const;
const fuelTypes = ['Gasoline', 'Electric', 'Hybrid', 'Diesel'] as const;
const transmissions = ['Auto', 'Manual'] as const;
const reservationStatuses = ['Pending', 'Confirmed', 'Active', 'Completed', 'Cancelled', 'Overdue'] as const;

const dateInput = z
  .string()
  .refine((value) => /^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?)?$/.test(value), {
    message: 'Use YYYY-MM-DD or an ISO datetime such as 2026-06-14T10:00:00.'
  })
  .refine((value) => !Number.isNaN(Date.parse(value.replace(' ', 'T'))), {
    message: 'That date does not exist on the calendar.'
  });

const vehicleSummarySchema = z.object({
  id: z.string(),
  brand: z.string(),
  model: z.string(),
  year: z.number(),
  plateNumber: z.string(),
  status: z.string(),
  category: z.string(),
  fuelType: z.string(),
  transmission: z.string(),
  seats: z.number(),
  dailyRate: z.number(),
  securityDeposit: z.number()
});

const reservationSummarySchema = z.object({
  id: z.string(),
  bookingNumber: z.string(),
  status: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  vehicleId: z.string(),
  vehicleName: z.string(),
  pickupDatetime: z.string(),
  returnDatetime: z.string(),
  days: z.number(),
  dailyRate: z.number(),
  totalAmount: z.number(),
  paymentStatus: z.string(),
  depositStatus: z.string()
});

function summariseVehicle(vehicle: Vehicle) {
  return {
    id: vehicle.id,
    brand: vehicle.brand,
    model: vehicle.model,
    year: vehicle.year,
    plateNumber: vehicle.plateNumber,
    status: vehicle.status,
    category: vehicle.category,
    fuelType: vehicle.fuelType,
    transmission: vehicle.transmission,
    seats: vehicle.seats,
    dailyRate: vehicle.dailyRate,
    securityDeposit: vehicle.securityDeposit
  };
}

function summariseReservation(reservation: FleetDataset['reservations'][number]) {
  return {
    id: reservation.id,
    bookingNumber: reservation.bookingNumber,
    status: reservation.status,
    customerId: reservation.customerId,
    customerName: reservation.customerName,
    vehicleId: reservation.vehicleId,
    vehicleName: reservation.vehicleName,
    pickupDatetime: reservation.pickupDatetime,
    returnDatetime: reservation.returnDatetime,
    days: reservation.days,
    dailyRate: reservation.dailyRate,
    totalAmount: reservation.totalAmount,
    paymentStatus: reservation.paymentStatus,
    depositStatus: reservation.depositStatus
  };
}

function ok<T>(payload: T) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(payload, null, 2) }],
    structuredContent: payload as Record<string, unknown>
  };
}

function fail(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return {
    content: [{ type: 'text' as const, text: message }],
    isError: true as const
  };
}

/**
 * Build the server. Pass a dataset to run against something other than
 * `data/fleet.json` (tests use this).
 */
export function createFleetServer(options: { dataset?: FleetDataset } = {}): McpServer {
  const dataset = options.dataset ?? loadFleetDataset();
  const server = new McpServer(
    { name: 'driveos-fleet', version: '1.0.0' },
    { capabilities: { tools: {} } }
  );

  server.registerTool(
    'list_vehicles',
    {
      title: 'List fleet vehicles',
      description:
        'List the vehicles in the DriveOS fleet, with optional filters. Returns one summary per vehicle: id, make, model, year, plate, status, category, fuel type, transmission, seats, daily rate and security deposit.',
      inputSchema: z.object({
        status: z.enum(vehicleStatuses).optional().describe('Only vehicles in this status.'),
        category: z.enum(vehicleCategories).optional().describe('Only vehicles in this category.'),
        fuelType: z.enum(fuelTypes).optional().describe('Only vehicles with this fuel type.'),
        transmission: z.enum(transmissions).optional().describe('Only vehicles with this transmission.'),
        maxDailyRate: z.number().positive().optional().describe('Only vehicles at or below this daily rate.'),
        minSeats: z.number().int().positive().optional().describe('Only vehicles with at least this many seats.')
      }),
      outputSchema: z.object({
        count: z.number(),
        vehicles: z.array(vehicleSummarySchema)
      }),
      annotations: { readOnlyHint: true }
    },
    async (args) => {
      try {
        const vehicles = filterVehicles(dataset, args).map(summariseVehicle);
        return ok({ count: vehicles.length, vehicles });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'get_vehicle',
    {
      title: 'Get one vehicle',
      description:
        'Get one vehicle by id, including its GPS snapshot, plus every reservation recorded for it.',
      inputSchema: z.object({
        vehicleId: z.string().min(1).describe('Vehicle id, for example "v-1".')
      }),
      outputSchema: z.object({
        vehicle: vehicleSummarySchema.extend({
          vin: z.string(),
          gps: z.object({
            lat: z.number(),
            lng: z.number(),
            speed: z.number(),
            fuelLevel: z.number(),
            lastUpdated: z.string()
          })
        }),
        reservations: z.array(reservationSummarySchema)
      }),
      annotations: { readOnlyHint: true }
    },
    async ({ vehicleId }) => {
      try {
        const vehicle = findVehicle(dataset, vehicleId);
        return ok({
          vehicle: {
            ...summariseVehicle(vehicle),
            vin: vehicle.vin,
            gps: {
              lat: vehicle.gps.lat,
              lng: vehicle.gps.lng,
              speed: vehicle.gps.speed,
              fuelLevel: vehicle.gps.fuelLevel,
              lastUpdated: vehicle.gps.lastUpdated
            }
          },
          reservations: reservationsForVehicle(dataset, vehicleId).map(summariseReservation)
        });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'check_availability',
    {
      title: 'Check availability for a date range',
      description:
        'List which vehicles can be rented for a whole date range. A vehicle is unavailable when it is in maintenance or out of service, or when a pending, confirmed, active or overdue reservation overlaps the range. Date-only values cover the whole day.',
      inputSchema: z.object({
        start: dateInput.describe('Pickup date, YYYY-MM-DD or an ISO datetime.'),
        end: dateInput.describe('Return date, YYYY-MM-DD or an ISO datetime. Must be after start.'),
        category: z.enum(vehicleCategories).optional().describe('Only consider this category.'),
        minSeats: z.number().int().positive().optional().describe('Only consider vehicles with at least this many seats.')
      }),
      outputSchema: z.object({
        start: z.string(),
        end: z.string(),
        available: z.array(vehicleSummarySchema),
        unavailable: z.array(
          z.object({ id: z.string(), brand: z.string(), model: z.string(), reason: z.string() })
        )
      }),
      annotations: { readOnlyHint: true }
    },
    async ({ start, end, category, minSeats }) => {
      try {
        const result = checkAvailability(dataset, { start, end, category, minSeats });
        return ok({
          start: result.start,
          end: result.end,
          available: result.available.map(summariseVehicle),
          unavailable: result.unavailable
        });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'list_reservations',
    {
      title: 'List reservations',
      description:
        'List bookings, optionally filtered by status, vehicle or customer. Returns booking number, dates, amounts, payment status and deposit status.',
      inputSchema: z.object({
        status: z.enum(reservationStatuses).optional().describe('Only bookings in this status.'),
        vehicleId: z.string().optional().describe('Only bookings for this vehicle id.'),
        customerId: z.string().optional().describe('Only bookings for this customer id.')
      }),
      outputSchema: z.object({
        count: z.number(),
        reservations: z.array(reservationSummarySchema)
      }),
      annotations: { readOnlyHint: true }
    },
    async (args) => {
      try {
        const reservations = filterReservations(dataset, args).map(summariseReservation);
        return ok({ count: reservations.length, reservations });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'fleet_summary',
    {
      title: 'Fleet summary',
      description:
        'Snapshot totals for the fleet: vehicles by status and category, average daily rate, deposits, reservation revenue and outstanding balance, maintenance due, and open fraud alerts. Every figure is computed from the dataset, not from the current date.',
      inputSchema: z.object({}),
      outputSchema: z.object({
        datasetSource: z.string(),
        totalVehicles: z.number(),
        byStatus: z.object({
          available: z.number(),
          rented: z.number(),
          maintenance: z.number(),
          outOfService: z.number()
        }),
        byCategory: z.array(z.object({ category: z.string(), count: z.number() })),
        averageDailyRate: z.number(),
        totalSecurityDeposits: z.number(),
        reservations: z.object({
          total: z.number(),
          byStatus: z.array(z.object({ status: z.string(), count: z.number() })),
          paidRevenue: z.number(),
          outstandingBalance: z.number(),
          depositsHeld: z.number()
        }),
        maintenance: z.object({
          dueCount: z.number(),
          criticalCount: z.number(),
          items: z.array(
            z.object({
              vehicle: z.string(),
              type: z.string(),
              urgency: z.string(),
              daysLeft: z.number(),
              cost: z.number()
            })
          )
        }),
        fraudAlerts: z.object({ count: z.number(), criticalCount: z.number() })
      }),
      annotations: { readOnlyHint: true }
    },
    async () => {
      try {
        return ok(buildSummary(dataset));
      } catch (error) {
        return fail(error);
      }
    }
  );

  return server;
}
