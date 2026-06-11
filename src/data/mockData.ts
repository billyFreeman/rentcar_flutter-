import { AlertTriangle, ShieldCheck, TrendingUp, Info } from "lucide-react";

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  plateNumber: string;
  vin: string;
  status: "Available" | "Rented" | "Maintenance" | "Out of service";
  dailyRate: number;
  securityDeposit: number;
  transmission: "Auto" | "Manual";
  fuelType: "Gasoline" | "Electric" | "Hybrid" | "Diesel";
  seats: number;
  images: string;
  category: "Sedan" | "SUV" | "Sport" | "Luxury" | "Economy";
  gps: { lat: number; lng: number; lastUpdated: string; speed: number; fuelLevel: number };
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  riskScore: number; // 0-100 indicating fraud/damage risk
  riskLabel: "Low" | "Medium" | "High" | "Critical";
  isBlacklisted: boolean;
  totalRentals: number;
  totalRevenue: number;
  licenseNumber: string;
  avatar: string;
}

export interface Reservation {
  id: string;
  bookingNumber: string;
  status: "Pending" | "Confirmed" | "Active" | "Completed" | "Cancelled" | "Overdue";
  customerName: string;
  customerId: string;
  vehicleName: string;
  vehicleId: string;
  pickupDatetime: string;
  returnDatetime: string;
  totalAmount: number;
  securityDeposit: number;
  depositStatus: "Pending" | "Collected" | "Refunded" | "Forfeited" | "Partially Forfeited";
  paymentStatus: "Unpaid" | "Partially Paid" | "Paid" | "Refunded";
  insuranceOption: "Basic" | "Premium" | "Full Coverage" | "None";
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

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: "v-1",
    brand: "Tesla",
    model: "Model Y Dual Motor",
    year: 2024,
    plateNumber: "889A-7788",
    vin: "5YJ3E1EBX8FF99801",
    status: "Available",
    dailyRate: 120,
    securityDeposit: 1000,
    transmission: "Auto",
    fuelType: "Electric",
    seats: 5,
    images: "🚗",
    category: "SUV",
    gps: { lat: 33.582, lng: -7.618, lastUpdated: "Just Now", speed: 0, fuelLevel: 98 }
  },
  {
    id: "v-2",
    brand: "Range Rover",
    model: "Sport Dynamic",
    year: 2023,
    plateNumber: "2234-A-10",
    vin: "SALWR2RF7DA112450",
    status: "Rented",
    dailyRate: 250,
    securityDeposit: 2500,
    transmission: "Auto",
    fuelType: "Hybrid",
    seats: 7,
    images: "🚙",
    category: "Luxury",
    gps: { lat: 33.591, lng: -7.502, lastUpdated: "5 mins ago", speed: 65, fuelLevel: 82 }
  },
  {
    id: "v-3",
    brand: "Mercedes Benz",
    model: "C-Class AMG Line",
    year: 2023,
    plateNumber: "1198-D-12",
    vin: "WDDWF4KB4KA009821",
    status: "Maintenance",
    dailyRate: 160,
    securityDeposit: 1500,
    transmission: "Auto",
    fuelType: "Gasoline",
    seats: 5,
    images: "🏎️",
    category: "Sport",
    gps: { lat: 33.528, lng: -7.639, lastUpdated: "2 hours ago", speed: 0, fuelLevel: 45 }
  },
  {
    id: "v-4",
    brand: "Toyota",
    model: "RAV4 Hybrid",
    year: 2022,
    plateNumber: "77661-B-20",
    vin: "JTMDFRFV3ND009214",
    status: "Available",
    dailyRate: 85,
    securityDeposit: 500,
    transmission: "Auto",
    fuelType: "Hybrid",
    seats: 5,
    images: "🚘",
    category: "Economy",
    gps: { lat: 33.601, lng: -7.625, lastUpdated: "1 hour ago", speed: 0, fuelLevel: 100 }
  },
  {
    id: "v-5",
    brand: "BMW",
    model: "M4 Coupe",
    year: 2024,
    plateNumber: "9982-M-4",
    vin: "WBS53AY00LF001928",
    status: "Out of service",
    dailyRate: 350,
    securityDeposit: 3000,
    transmission: "Auto",
    fuelType: "Gasoline",
    seats: 4,
    images: "🏎️",
    category: "Sport",
    gps: { lat: 33.582, lng: -7.618, lastUpdated: "1 day ago", speed: 0, fuelLevel: 12 }
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "c-1",
    firstName: "Samir",
    lastName: "Berrada",
    fullName: "Samir Berrada",
    email: "samir.berrada@gmail.com",
    phone: "+212 661-889901",
    city: "Casablanca",
    riskScore: 24,
    riskLabel: "Low",
    isBlacklisted: false,
    totalRentals: 15,
    totalRevenue: 3450,
    licenseNumber: "A-992810",
    avatar: "👨‍💼"
  },
  {
    id: "c-2",
    firstName: "Yasmine",
    lastName: "Tazi",
    fullName: "Yasmine Tazi",
    email: "yasmine.tazi@outlook.com",
    phone: "+212 662-112200",
    city: "Rabat",
    riskScore: 48,
    riskLabel: "Medium",
    isBlacklisted: false,
    totalRentals: 4,
    totalRevenue: 1200,
    licenseNumber: "B-229102",
    avatar: "👩‍💼"
  },
  {
    id: "c-3",
    firstName: "William",
    lastName: "Dupont",
    fullName: "William Dupont",
    email: "william.dupont@yahoo.fr",
    phone: "+33 6 12 34 56 78",
    city: "Paris",
    riskScore: 82,
    riskLabel: "High",
    isBlacklisted: false,
    totalRentals: 2,
    totalRevenue: 500,
    licenseNumber: "C-00291",
    avatar: "👨"
  },
  {
    id: "c-4",
    firstName: "Omar",
    lastName: "Kaddouri",
    fullName: "Omar Kaddouri (Blacklisted)",
    email: "kaddouri.omar@gmail.com",
    phone: "+212 660-441122",
    city: "Marrakech",
    riskScore: 95,
    riskLabel: "Critical",
    isBlacklisted: true,
    totalRentals: 0,
    totalRevenue: 0,
    licenseNumber: "F-102910",
    avatar: "🚫"
  }
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: "r-1",
    bookingNumber: "RES-9982",
    status: "Active",
    customerName: "Samir Berrada",
    customerId: "c-1",
    vehicleName: "Range Rover Sport Dynamic",
    vehicleId: "v-2",
    pickupDatetime: "2026-06-10T09:00:00",
    returnDatetime: "2026-06-15T18:00:00",
    days: 5,
    dailyRate: 250,
    totalAmount: 1250,
    securityDeposit: 2500,
    depositStatus: "Collected",
    paymentStatus: "Paid",
    insuranceOption: "Full Coverage"
  },
  {
    id: "r-2",
    bookingNumber: "RES-1102",
    status: "Pending",
    customerName: "Yasmine Tazi",
    customerId: "c-2",
    vehicleName: "Tesla Model Y Dual Motor",
    vehicleId: "v-1",
    pickupDatetime: "2026-06-13T10:00:00",
    returnDatetime: "2026-06-16T10:00:00",
    days: 3,
    dailyRate: 120,
    totalAmount: 360,
    securityDeposit: 1000,
    depositStatus: "Pending",
    paymentStatus: "Unpaid",
    insuranceOption: "Premium"
  },
  {
    id: "r-3",
    bookingNumber: "RES-0891",
    status: "Completed",
    customerName: "William Dupont",
    customerId: "c-3",
    vehicleName: "Toyota RAV4 Hybrid",
    vehicleId: "v-4",
    pickupDatetime: "2026-06-05T08:00:00",
    returnDatetime: "2026-06-08T18:00:00",
    days: 3,
    dailyRate: 85,
    totalAmount: 255,
    securityDeposit: 500,
    depositStatus: "Refunded",
    paymentStatus: "Paid",
    insuranceOption: "Basic"
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: "e-1", amount: 120, date: "2026-06-11", category: "Cleaning", vehicleId: "v-2", vehiclePlate: "2234-A-10", vendor: "CarWash Premium", invoiceNumber: "INV-10921", notes: "Full deep sanitize wash detailed" },
  { id: "e-2", amount: 450, date: "2026-06-08", category: "Repairs", vehicleId: "v-3", vehiclePlate: "1198-D-12", vendor: "Mercedes Casablanca Dealer", invoiceNumber: "INV-9901", notes: "Air filter change & oil level flush" },
  { id: "e-3", amount: 80, date: "2026-06-10", category: "Fuel", vehicleId: "v-4", vehiclePlate: "77661-B-20", vendor: "Shell Station Oasis", invoiceNumber: "INV-8472", notes: "Fuel tank maximum refill" },
  { id: "e-4", amount: 300, date: "2026-06-01", category: "Software Subscriptions", vendor: "DriveOS Cloud Infrastructure", invoiceNumber: "DOS-66721", notes: "SaaS core plan billing" }
];

export const PREDICTIVE_MAINTENANCE = [
  { vehicle: "Tesla Model Y", type: "Tire Rotation", urgency: "Medium", score: 85, daysLeft: 12, cost: 150 },
  { vehicle: "Range Rover", type: "Brake Pads Overhaul", urgency: "Critical", score: 96, daysLeft: 3, cost: 650 },
  { vehicle: "Mercedes Benz C-Class", type: "Transmission Service", urgency: "Low", score: 48, daysLeft: 45, cost: 1200 },
  { vehicle: "Toyota RAV4", type: "Cabin Filter Change", urgency: "Low", score: 32, daysLeft: 60, cost: 75 }
];

export const FRAUD_ALERTS = [
  { id: "f-1", severity: "Critical", customer: "Omar Kaddouri", type: "Blacklist Match", score: 98, source: "National Rental Offender DB" },
  { id: "f-2", severity: "High", customer: "William Dupont", type: "License Country Anomaly", score: 82, source: "OCR Passport Crossmatch" },
  { id: "f-3", severity: "Medium", customer: "Yasmine Tazi", type: "Unusual Reservation Term", score: 65, source: "Behavioral Analytics Engine" }
];

export const AI_INSIGHT_RECOMMENDATIONS = [
  { type: "pricing", title: "Demand Surge Dynamic Pricing", desc: "Casablanca-Marrakech commuter route reservations show 40% growth for coming weekend. Raise Range Rover luxury category prices by 15% to optimize yield.", confidence: 94 },
  { type: "maintenance", title: "Preventive Sensor Outage", desc: "Mercedes Benz C-Class C-CAN bus metrics show periodic alternator temperature spikes. Secure workshop slot before weekend booking to prevent road breakdown.", confidence: 89 },
  { type: "customer", title: "Premium Risk Assessment", desc: "William Dupont requested instant pickup with foreign temporary paper. Match scoring flags 82% risk; collect maximum security deposit or request physical credit card imprint.", confidence: 82 }
];
