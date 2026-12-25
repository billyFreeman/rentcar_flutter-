/**
 * Fleet queries. Pure functions over the dataset in `data/fleet.json`:
 * no I/O, no clock, no randomness, so the same input always gives the same answer.
 */
import type {
  FleetDataset,
  Reservation,
  ReservationStatus,
  Vehicle,
  VehicleCategory,
  VehicleStatus
} from './data.ts';

/** Reservations in these states hold a vehicle for their date range. */
export const BLOCKING_STATUSES: ReservationStatus[] = ['Pending', 'Confirmed', 'Active', 'Overdue'];

/** Vehicles in these states cannot be rented at all. */
const OFF_ROAD_STATUSES: VehicleStatus[] = ['Maintenance', 'Out of service'];

/**
 * Turn a date or datetime into epoch milliseconds.
 *
 * A bare `YYYY-MM-DD` covers the whole day: `edge: 'start'` is 00:00:00.000 and
 * `edge: 'end'` is 23:59:59.999, both in the server's local time, matching how
 * the app stores reservation datetimes (no timezone suffix).
 */
export function parseInstant(value: string, edge: 'start' | 'end'): number {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const iso = dateOnly ? `${value}T${edge === 'start' ? '00:00:00.000' : '23:59:59.999'}` : value;
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) {
    throw new RangeError(`"${value}" is not a date. Use YYYY-MM-DD or an ISO datetime such as 2026-06-14T10:00:00.`);
  }
  return ms;
}

export interface VehicleFilters {
  status?: VehicleStatus;
  category?: VehicleCategory;
  fuelType?: string;
  transmission?: string;
  maxDailyRate?: number;
  minSeats?: number;
}

export function filterVehicles(dataset: FleetDataset, filters: VehicleFilters = {}): Vehicle[] {
  return dataset.vehicles.filter((vehicle) => {
    if (filters.status && vehicle.status !== filters.status) return false;
    if (filters.category && vehicle.category !== filters.category) return false;
    if (filters.fuelType && vehicle.fuelType !== filters.fuelType) return false;
    if (filters.transmission && vehicle.transmission !== filters.transmission) return false;
    if (filters.maxDailyRate !== undefined && vehicle.dailyRate > filters.maxDailyRate) return false;
    if (filters.minSeats !== undefined && vehicle.seats < filters.minSeats) return false;
    return true;
  });
}

export function findVehicle(dataset: FleetDataset, vehicleId: string): Vehicle {
  const vehicle = dataset.vehicles.find((candidate) => candidate.id === vehicleId);
  if (!vehicle) {
    const known = dataset.vehicles.map((candidate) => candidate.id).join(', ');
    throw new RangeError(`No vehicle with id "${vehicleId}". Known ids: ${known}.`);
  }
  return vehicle;
}

export function reservationsForVehicle(dataset: FleetDataset, vehicleId: string): Reservation[] {
  return dataset.reservations
    .filter((reservation) => reservation.vehicleId === vehicleId)
    .sort((a, b) => a.pickupDatetime.localeCompare(b.pickupDatetime));
}

export interface AvailabilityQuery {
  start: string;
  end: string;
  category?: VehicleCategory;
  minSeats?: number;
}

export interface UnavailableVehicle {
  id: string;
  brand: string;
  model: string;
  reason: string;
}

export interface AvailabilityResult {
  start: string;
  end: string;
  available: Vehicle[];
  unavailable: UnavailableVehicle[];
}

/**
 * Which vehicles can be rented for the whole range. A vehicle is out when it is
 * off the road, or when a blocking reservation overlaps the range at all.
 */
export function checkAvailability(dataset: FleetDataset, query: AvailabilityQuery): AvailabilityResult {
  const startMs = parseInstant(query.start, 'start');
  const endMs = parseInstant(query.end, 'end');
  if (endMs <= startMs) {
    throw new RangeError(`The end of the range (${query.end}) must be after the start (${query.start}).`);
  }

  const candidates = filterVehicles(dataset, { category: query.category, minSeats: query.minSeats });
  const available: Vehicle[] = [];
  const unavailable: UnavailableVehicle[] = [];

  for (const vehicle of candidates) {
    const blocker = OFF_ROAD_STATUSES.includes(vehicle.status)
      ? { reason: `vehicle status is "${vehicle.status}"` }
      : findOverlap(dataset, vehicle.id, startMs, endMs);

    if (blocker) {
      unavailable.push({ id: vehicle.id, brand: vehicle.brand, model: vehicle.model, reason: blocker.reason });
    } else {
      available.push(vehicle);
    }
  }

  return { start: query.start, end: query.end, available, unavailable };
}

function findOverlap(
  dataset: FleetDataset,
  vehicleId: string,
  startMs: number,
  endMs: number
): { reason: string } | undefined {
  for (const reservation of dataset.reservations) {
    if (reservation.vehicleId !== vehicleId) continue;
    if (!BLOCKING_STATUSES.includes(reservation.status)) continue;
    const pickup = Date.parse(reservation.pickupDatetime);
    const dropoff = Date.parse(reservation.returnDatetime);
    if (pickup < endMs && startMs < dropoff) {
      return {
        reason: `reserved ${reservation.bookingNumber} (${reservation.status}) ${reservation.pickupDatetime} to ${reservation.returnDatetime}`
      };
    }
  }
  return undefined;
}

export interface ReservationFilters {
  status?: ReservationStatus;
  vehicleId?: string;
  customerId?: string;
}

export function filterReservations(dataset: FleetDataset, filters: ReservationFilters = {}): Reservation[] {
  return dataset.reservations
    .filter((reservation) => {
      if (filters.status && reservation.status !== filters.status) return false;
      if (filters.vehicleId && reservation.vehicleId !== filters.vehicleId) return false;
      if (filters.customerId && reservation.customerId !== filters.customerId) return false;
      return true;
    })
    .sort((a, b) => a.pickupDatetime.localeCompare(b.pickupDatetime));
}

export interface FleetSummary {
  datasetSource: string;
  totalVehicles: number;
  byStatus: { available: number; rented: number; maintenance: number; outOfService: number };
  byCategory: { category: string; count: number }[];
  averageDailyRate: number;
  totalSecurityDeposits: number;
  reservations: {
    total: number;
    byStatus: { status: string; count: number }[];
    paidRevenue: number;
    outstandingBalance: number;
    depositsHeld: number;
  };
  maintenance: {
    dueCount: number;
    criticalCount: number;
    items: { vehicle: string; type: string; urgency: string; daysLeft: number; cost: number }[];
  };
  fraudAlerts: { count: number; criticalCount: number };
}

/** Snapshot facts about the fleet. Deliberately independent of today's date. */
export function buildSummary(dataset: FleetDataset): FleetSummary {
  const byStatus = {
    available: dataset.vehicles.filter((v) => v.status === 'Available').length,
    rented: dataset.vehicles.filter((v) => v.status === 'Rented').length,
    maintenance: dataset.vehicles.filter((v) => v.status === 'Maintenance').length,
    outOfService: dataset.vehicles.filter((v) => v.status === 'Out of service').length
  };

  const categories = new Map<string, number>();
  for (const vehicle of dataset.vehicles) {
    categories.set(vehicle.category, (categories.get(vehicle.category) ?? 0) + 1);
  }
  const byCategory = [...categories.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => a.category.localeCompare(b.category));

  const rateTotal = dataset.vehicles.reduce((sum, vehicle) => sum + vehicle.dailyRate, 0);
  const depositTotal = dataset.vehicles.reduce((sum, vehicle) => sum + vehicle.securityDeposit, 0);

  const statuses = new Map<string, number>();
  for (const reservation of dataset.reservations) {
    statuses.set(reservation.status, (statuses.get(reservation.status) ?? 0) + 1);
  }
  const byReservationStatus = [...statuses.entries()]
    .map(([status, count]) => ({ status, count }))
    .sort((a, b) => a.status.localeCompare(b.status));

  const paidRevenue = round2(
    dataset.reservations.filter((r) => r.paymentStatus === 'Paid').reduce((sum, r) => sum + r.totalAmount, 0)
  );
  const outstandingBalance = round2(
    dataset.reservations
      .filter((r) => r.paymentStatus === 'Unpaid' || r.paymentStatus === 'Partially Paid')
      .reduce((sum, r) => sum + r.totalAmount, 0)
  );
  const depositsHeld = round2(
    dataset.reservations.filter((r) => r.depositStatus === 'Collected').reduce((sum, r) => sum + r.securityDeposit, 0)
  );

  const maintenanceItems = [...dataset.maintenance].sort((a, b) => a.daysLeft - b.daysLeft);

  return {
    datasetSource: dataset.source,
    totalVehicles: dataset.vehicles.length,
    byStatus,
    byCategory,
    averageDailyRate: round2(dataset.vehicles.length === 0 ? 0 : rateTotal / dataset.vehicles.length),
    totalSecurityDeposits: round2(depositTotal),
    reservations: {
      total: dataset.reservations.length,
      byStatus: byReservationStatus,
      paidRevenue,
      outstandingBalance,
      depositsHeld
    },
    maintenance: {
      dueCount: maintenanceItems.length,
      criticalCount: maintenanceItems.filter((item) => item.urgency === 'Critical').length,
      items: maintenanceItems.map((item) => ({
        vehicle: item.vehicle,
        type: item.type,
        urgency: item.urgency,
        daysLeft: item.daysLeft,
        cost: item.cost
      }))
    },
    fraudAlerts: {
      count: dataset.fraudAlerts.length,
      criticalCount: dataset.fraudAlerts.filter((alert) => alert.severity === 'Critical').length
    }
  };
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
