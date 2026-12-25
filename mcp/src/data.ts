/**
 * Types and loader for the DriveOS AI fleet dataset.
 *
 * The dataset in `data/fleet.json` is a snapshot of the demo data that ships
 * with the app in `../src/data/mockData.ts`. Nothing here is invented: every
 * vehicle, customer, reservation and expense comes from that file.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export type VehicleStatus = 'Available' | 'Rented' | 'Maintenance' | 'Out of service';
export type VehicleCategory = 'Sedan' | 'SUV' | 'Sport' | 'Luxury' | 'Economy';
export type FuelType = 'Gasoline' | 'Electric' | 'Hybrid' | 'Diesel';
export type Transmission = 'Auto' | 'Manual';
export type RiskLabel = 'Low' | 'Medium' | 'High' | 'Critical';
export type ReservationStatus = 'Pending' | 'Confirmed' | 'Active' | 'Completed' | 'Cancelled' | 'Overdue';
export type DepositStatus = 'Pending' | 'Collected' | 'Refunded' | 'Forfeited' | 'Partially Forfeited';
export type PaymentStatus = 'Unpaid' | 'Partially Paid' | 'Paid' | 'Refunded';
export type InsuranceOption = 'Basic' | 'Premium' | 'Full Coverage' | 'None';
export type MaintenanceUrgency = 'Low' | 'Medium' | 'Critical';

export interface VehicleGps {
  lat: number;
  lng: number;
  lastUpdated: string;
  speed: number;
  fuelLevel: number;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  plateNumber: string;
  vin: string;
  status: VehicleStatus;
  dailyRate: number;
  securityDeposit: number;
  transmission: Transmission;
  fuelType: FuelType;
  seats: number;
  images: string;
  category: VehicleCategory;
  gps: VehicleGps;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  riskScore: number;
  riskLabel: RiskLabel;
  isBlacklisted: boolean;
  totalRentals: number;
  totalRevenue: number;
  licenseNumber: string;
  avatar: string;
}

export interface Reservation {
  id: string;
  bookingNumber: string;
  status: ReservationStatus;
  customerName: string;
  customerId: string;
  vehicleName: string;
  vehicleId: string;
  pickupDatetime: string;
  returnDatetime: string;
  totalAmount: number;
  securityDeposit: number;
  depositStatus: DepositStatus;
  paymentStatus: PaymentStatus;
  insuranceOption: InsuranceOption;
  dailyRate: number;
  days: number;
}

export interface Expense {
  id: string;
  amount: number;
  date: string;
  category: string;
  vehicleId?: string;
  vehiclePlate?: string;
  vendor: string;
  invoiceNumber: string;
  notes: string;
}

export interface MaintenanceItem {
  vehicle: string;
  type: string;
  urgency: MaintenanceUrgency;
  score: number;
  daysLeft: number;
  cost: number;
}

export interface FraudAlert {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  customer: string;
  type: string;
  score: number;
  source: string;
}

export interface FleetDataset {
  source: string;
  vehicles: Vehicle[];
  customers: Customer[];
  reservations: Reservation[];
  expenses: Expense[];
  maintenance: MaintenanceItem[];
  fraudAlerts: FraudAlert[];
}

const HERE = dirname(fileURLToPath(import.meta.url));

/** `data/fleet.json`, resolved next to this module (works from `src/` and `dist/`). */
export const DEFAULT_DATASET_PATH = join(HERE, '..', 'data', 'fleet.json');

const REQUIRED_COLLECTIONS = [
  'vehicles',
  'customers',
  'reservations',
  'expenses',
  'maintenance',
  'fraudAlerts'
] as const;

/** Read the fleet snapshot. `DRIVEOS_FLEET_DATA` overrides the default path. */
export function loadFleetDataset(path: string = process.env.DRIVEOS_FLEET_DATA ?? DEFAULT_DATASET_PATH): FleetDataset {
  const dataset = JSON.parse(readFileSync(resolve(path), 'utf8')) as FleetDataset;
  const missing = REQUIRED_COLLECTIONS.filter((key) => !Array.isArray(dataset[key]));
  if (missing.length > 0) {
    throw new Error(`Fleet dataset at ${path} is missing collections: ${missing.join(', ')}`);
  }
  return dataset;
}
