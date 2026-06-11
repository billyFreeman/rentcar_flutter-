import React, { useState, useEffect, useRef } from "react";
import {
  Car,
  Calendar,
  Users,
  Folder,
  Wallet,
  Wrench,
  Receipt,
  CreditCard,
  MapPin,
  Sparkles,
  Bell,
  BarChart3,
  Settings,
  User,
  Search,
  Plus,
  Send,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Sun,
  Moon,
  Globe,
  FileText,
  Copy,
  Check,
  Languages,
  ArrowRight,
  ShieldAlert,
  Bot,
  Zap,
  CheckCircle,
  Clock,
  QrCode,
  DollarSign,
  Download,
  Percent,
  X,
  Upload,
  Camera,
  Layers,
  ChevronRight,
  Map,
  RotateCcw,
  TrendingUp,
  UserPlus,
  ScanFace,
  Image,
  RotateCw
} from "lucide-react";

import {
  INITIAL_VEHICLES,
  INITIAL_CUSTOMERS,
  INITIAL_RESERVATIONS,
  INITIAL_EXPENSES,
  PREDICTIVE_MAINTENANCE,
  FRAUD_ALERTS,
  AI_INSIGHT_RECOMMENDATIONS,
  Vehicle,
  Customer,
  Reservation,
  Expense
} from "./data/mockData";

import { FLUTTER_CODEBASE, FlutterFile } from "./data/flutterCode";

// Translatable Strings for EN, FR, AR
const TRANSLATIONS = {
  en: {
    title: "DriveOS AI",
    slogan: "Next-Gen AI Fleet Launcher",
    searchPlaceholder: "Search fleet, bookings, or profiles...",
    activeVehicles: "Active Vehicles",
    reservations: "Reservations",
    revenueToday: "Revenue Today",
    pendingReturns: "Pending Returns",
    fleetManagement: "Fleet Management",
    customers: "Customers",
    documents: "Documents",
    finance: "Finance",
    maintenance: "Maintenance",
    invoices: "Invoices",
    payments: "Payments",
    gpsTracking: "GPS Tracking",
    aiAssistant: "AI Assistant",
    notifications: "Notifications",
    reports: "Reports",
    settings: "Settings",
    profile: "Profile",
    loginTitle: "Log In to DriveOS AI",
    email: "Email Address",
    password: "Password",
    forgotPass: "Forgot Password?",
    loginBtn: "Authenticate Session",
    quickLogin: "Quick login as Administrator",
    placeholderPassword: "••••••••",
    quickStats: "Quick Fleet Statistics",
    quickActions: "Quick Actions",
    available: "Available",
    rented: "Rented",
    outOfService: "Out of Service",
    brand: "Brand",
    model: "Model",
    year: "Year",
    plate: "Plate Number",
    dailyRate: "Daily Price",
    securityDeposit: "Security Deposit",
    transmission: "Transmission",
    fuelType: "Fuel Spec",
    seats: "Seats count",
    save: "Save Details",
    cancel: "Cancel",
    addVehicle: "+ Register Vehicle",
    overview: "Overview",
    expenses: "Expenses",
    gps: "GPS Realtime",
    riskScore: "Risk Score",
    blacklistMatch: "Blacklist Matched",
    safest: "Safe Profile",
    quickCreateCust: "Quick Customer Registration",
    ocrStatus: "OCR Extraction Ready",
    expiryDate: "Expiry Date",
    income: "Income Tracker",
    totalProfit: "Total Net Profit",
    category: "Category",
    amount: "Amount",
    todayRevSummary: "Today's Ledger",
    scannedDocDetails: "Scanned OCR Extracted Data",
    confirmOcr: "Approve & Save Expense",
    uploadInvoice: "Upload PDF or Receipt Photo",
    analyzing: "Analyzing OCR data...",
    successSave: "Saved successfully!",
    rentDays: "Rental Duration (Days)",
    createBooking: "New Reservation Wizard",
    step1: "Dates Selection",
    step2: "Select Car",
    step3: "Client & Cover",
    selectCust: "Choose Customer",
    insurance: "Insurance Plan",
    completeBooking: "Generate Active Booking",
    checkoutOption: "Check-out Deposit Action",
    fullRefund: "Full Deposit Refund",
    partialRetain: "Retain Partial Amount",
    fullForfeit: "Full Deposit Forfeiture",
    retainAmount: "Amount to Retain",
    reason: "Reason",
    processCheckout: "Complete Vehicle Returns",
    whatsappStatus: "WhatsApp Bot Integrator",
    whatsappConnected: "Connected & Idle",
    whatsappScan: "Scan QR code to authorize automated updates",
    developerTitle: "Senior Flutter Architect Studio",
    architectureBrief: "Clean Architecture Structure",
    viewingFile: "Viewing Component Code:"
  },
  fr: {
    title: "DriveOS AI",
    slogan: "Lanceur de flotte IA de nouvelle génération",
    searchPlaceholder: "Rechercher une voiture, réservation...",
    activeVehicles: "Véhicules Actifs",
    reservations: "Réservations",
    revenueToday: "Revenu Aujourd'hui",
    pendingReturns: "Retours en Attente",
    fleetManagement: "Gestion de Flotte",
    customers: "Clients",
    documents: "Documents",
    finance: "Finances",
    maintenance: "Maintenance",
    invoices: "Factures",
    payments: "Paiements",
    gpsTracking: "Suivi GPS",
    aiAssistant: "Assistant IA",
    notifications: "Notifications",
    reports: "Rapports",
    settings: "Paramètres",
    profile: "Profil",
    loginTitle: "Connexion à DriveOS AI",
    email: "Adresse Email",
    password: "Mot de Passe",
    forgotPass: "Mot de passe oublié?",
    loginBtn: "Authentifier la Session",
    quickLogin: "Connexion rapide Administrateur",
    placeholderPassword: "••••••••",
    quickStats: "Statistiques de Flotte",
    quickActions: "Actions Rapides",
    available: "Disponible",
    rented: "Loue",
    outOfService: "Hors Service",
    brand: "Marque",
    model: "Modèle",
    year: "Année",
    plate: "Numéro d'immatriculation",
    dailyRate: "Tarif Journalier",
    securityDeposit: "Dépôt de Garantie",
    transmission: "Transmission",
    fuelType: "Carburant",
    seats: "Nombre de Sièges",
    save: "Enregistrer",
    cancel: "Annuler",
    addVehicle: "+ Enregistrer un Véhicule",
    overview: "Aperçu",
    expenses: "Dépenses",
    gps: "Position GPS",
    riskScore: "Score de Risque",
    blacklistMatch: "Correspondance Liste Noire",
    safest: "Profil Securise",
    quickCreateCust: "Ajout Rapide de Client",
    ocrStatus: "Extraction OCR Prête",
    expiryDate: "Date d'expiration",
    income: "Suivi des Revenus",
    totalProfit: "Bénéfice Net Total",
    category: "Catégorie",
    amount: "Montant",
    todayRevSummary: "Livre d'Aujourd'hui",
    scannedDocDetails: "Données Extraites par OCR",
    confirmOcr: "Valider & Enregistrer la Dépense",
    uploadInvoice: "Téléverser Facture ou Reçu",
    analyzing: "Analyse OCR en cours...",
    successSave: "Enregistré avec succès !",
    rentDays: "Durée de Location (Jours)",
    createBooking: "Nouvel Assistant de Réservation",
    step1: "Sélection de Dates",
    step2: "Choisir le Véhicule",
    step3: "Client & Assurance",
    selectCust: "Choisir un Client",
    insurance: "Option d'assurance",
    completeBooking: "Générer la Réservation Active",
    checkoutOption: "Action sur le Dépôt (Check-out)",
    fullRefund: "Remboursement Intégral",
    partialRetain: "Retenir un Montant Partiel",
    fullForfeit: "Confiscation Totale de la Caution",
    retainAmount: "Montant à Retenir",
    reason: "Raison / Motif",
    processCheckout: "Finaliser le Retour du Véhicule",
    whatsappStatus: "Intégrateur de Bot WhatsApp",
    whatsappConnected: "Connecte & Operationnel",
    whatsappScan: "Scanner le code QR pour automatiser les rappels",
    developerTitle: "Studio d'Architecture senior Flutter",
    architectureBrief: "Structure d'Architecture Propre",
    viewingFile: "Code du Composant :"
  },
  ar: {
    title: "درايف أو إس الذكي",
    slogan: "نظام تشغيل وإطلاق أساطيل السيارات المستقبلية",
    searchPlaceholder: "ابحث عن سيارات، حجوزات، أو عملاء...",
    activeVehicles: "المركبات النشطة",
    reservations: "الحجوزات الحالية",
    revenueToday: "إيرادات اليوم",
    pendingReturns: "المرتجعات المعلقة",
    fleetManagement: "إدارة الأسطول",
    customers: "العملاء",
    documents: "إدارة المستندات",
    finance: "النظام المالي",
    maintenance: "الصيانة التنبؤية",
    invoices: "الفواتير",
    payments: "المدفوعات",
    gpsTracking: "تتبع الخرائط",
    aiAssistant: "المساعد الذكي",
    notifications: "التنبيهات",
    reports: "التقارير الإحصائية",
    settings: "الإعدادات العامة",
    profile: "الملف الشخصي",
    loginTitle: "تسجيل الدخول إلى درايف أو إس",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    forgotPass: "نسيت كلمة المرور؟",
    loginBtn: "تأكيد الدخول الآمن",
    quickLogin: "دخول سريع كمسؤول النظام",
    placeholderPassword: "••••••••",
    quickStats: "إحصائيات أداء الأسطول",
    quickActions: "إجراءات سريعة",
    available: "متاحة بالأسطول",
    rented: "مؤجرة حالياً",
    outOfService: "خارج الخدمة",
    brand: "العلامة التجارية",
    model: "طراز المركبة",
    year: "سنة الصنع",
    plate: "رقم اللوحة المعدنية",
    dailyRate: "السعر اليومي",
    securityDeposit: "مبلغ التأمين المستحق",
    transmission: "ناقل الحركة",
    fuelType: "نوع الوقود",
    seats: "عدد المقاعد",
    save: "حفظ البيانات",
    cancel: "إلغاء الأمر",
    addVehicle: "+ تسجيل مركبة جديدة",
    overview: "نظرة عامة",
    expenses: "المصروفات والسجلات",
    gps: "موقع التتبع المباشر",
    riskScore: "مؤشر الخطورة العقدي",
    blacklistMatch: "تم العثور في القائمة السوداء",
    safest: "عميل آمن معتمد",
    quickCreateCust: "تسجيل عميل سريع",
    ocrStatus: "استخراج البيانات الذكي جاهز",
    expiryDate: "تاريخ انتهاء الصلاحية",
    income: "جدول الإيرادات",
    totalProfit: "صافي الأرباح الإجمالية",
    category: "الفئة",
    amount: "المبلغ الإجمالي",
    todayRevSummary: "سجل حركات اليوم المالي",
    scannedDocDetails: "البيانات المستخرجة عبر مسح الذكاء الاصطناعي",
    confirmOcr: "تأكيد وإدراج الحركة المستندية",
    uploadInvoice: "تحميل ملف الفاتورة أو التقاط صورة سريعاً",
    analyzing: "جاري تحليل الفاتورة واستخراج البيانات تفصيلياً...",
    successSave: "تم الحفظ والترحيل بنجاح تام!",
    rentDays: "مدة الإيجار بالأيام",
    createBooking: "مساعد إنشاء حجز جديد",
    step1: "تحديد الفترات الزمنية",
    step2: "اختيار المركبة المناسبة",
    step3: "بيانات العميل والتغطية التأمينية",
    selectCust: "اختر العميل",
    insurance: "باقة وفئة التأمين المعتمدة",
    completeBooking: "إنشاء العقد وتأكيد الحجز المباشر",
    checkoutOption: "إجراءات ترحيل مبلغ تأمين العقد",
    fullRefund: "رد مبلغ التأمين بالكامل للعميل",
    partialRetain: "حجز جزء مالي من التأمين مع تحديد قيمته",
    fullForfeit: "مصادرة مبلغ التأمين بالكامل لحساب الأضرار",
    retainAmount: "القيمة المحتجزة",
    reason: "السبب القانوني / التقني للاحتجاز",
    processCheckout: "إنهاء عقد الإيجار واسترجاع المركبة",
    whatsappStatus: "رابط تفعيل آلي لبوت الواتساب",
    whatsappConnected: "متصل ويعمل بالخلفية تلقائياً",
    whatsappScan: "امسح الرمز الشريطي QR لتفعيل المراسلات الآلية للعملاء والأساطيل",
    developerTitle: "مركز مهندس ومصمم تطبيقات فلاتر (Flutter Architect)",
    architectureBrief: "معمارية برمجية نظيفة وهيكلية الملفات المعتمدة",
    viewingFile: "استعراض ملف الكود البرمجي المختار:"
  }
};

export default function App() {
  // Global States
  const [lang, setLang] = useState<"en" | "fr" | "ar">("en");
  const [deviceMode, setDeviceMode] = useState<"phone" | "tablet">("phone");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Connectivity & Hive Offline Simulation States
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [offlineQueue, setOfflineQueue] = useState<Array<{ id: string; type: string; details: string; rawData: any }>>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [hiveLogs, setHiveLogs] = useState<string[]>([
    "[Hive] Cold-cached local boxes: cached_vehicles, cached_reservations, cached_customers",
    "[Hive] Core type adapters registered: (VehicleAdapter, ReservationAdapter, CustomerAdapter)",
    "[Sync] Listening to connectivity state via broadcast connection..."
  ]);

  // Actions / Real-time Push Notifications States
  const [activeToast, setActiveToast] = useState<{ id: string; title: string; body: string; type: "info" | "warning" | "success" | "alert"; actionModule: string } | null>(null);
  const [fcmNotifications, setFcmNotifications] = useState<Array<{ id: string; title: string; body: string; category: string; date: string; read: boolean }>>([
    { id: "fcm-1", title: "New Reservation Placed", body: "Billings secured for Booking RES-5029 (SLS Coupe)", category: "reservations", date: "Just now", read: false },
    { id: "fcm-2", title: "Range Rover Sport Overdue", body: "Expected return exceeded geofence threshold by 4.5 hrs", category: "fleet", date: "15 mins ago", read: false },
    { id: "fcm-3", title: "Payment Receipt Transferred", body: "$4,500 deposit authorized on terminal AFR-920", category: "finance", date: "2 hours ago", read: true },
  ]);

  // Fleet Advanced Filter states
  const [fleetFilterStatus, setFleetFilterStatus] = useState<string>("All");
  const [fleetFilterFuel, setFleetFilterFuel] = useState<string>("All");
  const [fleetFilterPrice, setFleetFilterPrice] = useState<number>(400);
  const [showFleetFilters, setShowFleetFilters] = useState<boolean>(false);

  // Reservations Advanced Filter states
  const [resFilterStatus, setResFilterStatus] = useState<string>("All");
  const [resFilterInsurance, setResFilterInsurance] = useState<string>("All");
  const [resSearchQuery, setResSearchQuery] = useState<string>("");
  const [showResFilters, setShowResFilters] = useState<boolean>(false);

  // Customers Advanced Filter states
  const [custFilterRisk, setCustFilterRisk] = useState<string>("All");
  const [custFilterBlacklisted, setCustFilterBlacklisted] = useState<string>("All");
  const [custSearchQuery, setCustSearchQuery] = useState<string>("");
  const [showCustFilters, setShowCustFilters] = useState<boolean>(false);

  // Helper trigger function for simulating live push alerts
  const triggerSimulationPush = (type: "reservation" | "overdue" | "payment") => {
    let title = "";
    let body = "";
    let actionModule = "dashboard";
    let toastType: "info" | "warning" | "success" | "alert" = "info";

    if (type === "reservation") {
      title = "New Reservation Received";
      body = "RES-9481 created online for BMW M4 Coupe ($350/day). Click to view booking specifications.";
      actionModule = "reservations";
      toastType = "info";
    } else if (type === "overdue") {
      title = "Urgent: Vehicle Return Overdue";
      body = "Range Rover #2234-A-10 failed safe-check coordinate return. Click to track telemetry GPS.";
      actionModule = "fleet";
      toastType = "warning";
    } else if (type === "payment") {
      title = "Invoice Paid: Payment Confirmed";
      body = "Full cleared invoice deposit: Received $1,200 from Samir Berrada. Click to review finances.";
      actionModule = "finance";
      toastType = "success";
    }

    const id = `fcm-${Date.now()}`;
    const newAlert = {
      id,
      title,
      body,
      category: actionModule,
      date: "Just Now",
      read: false
    };

    setFcmNotifications(prev => [newAlert, ...prev]);
    setActiveToast({ id, title, body, type: toastType, actionModule });
    
    // Add Hive operation log
    setHiveLogs(prev => [
      `[FCM Push] Real-time alert dispatched to client: "${title}"`,
      ...prev
    ]);
  };

  const handleToggleOnlineMode = () => {
    if (!isOnline) {
      // Moving back online - trigger synchronizer thread
      setIsSyncing(true);
      setHiveLogs(prev => [
        `[Sync] Restoring network state: checking connection endpoints...`,
        `[Sync] Found ${offlineQueue.length} transactions queued in Hive box (offline_sync_queue).`,
        `[Sync] Synchronizing thread active. Posting entries...`,
        ...prev
      ]);

      setTimeout(() => {
        setIsSyncing(false);
        setIsOnline(true);
        // Clean off cached status flags from lists
        setVehicles(current => current.map(v => ({ ...v, isCachedOffline: false })));
        setCustomers(current => current.map(c => ({ ...c, isCachedOffline: false })));
        setReservations(current => current.map(r => ({ ...r, isCachedOffline: false })));
        
        const count = offlineQueue.length;
        setOfflineQueue([]);
        setHiveLogs(prev => [
          `[Sync] Successfully POSTed and merged ${count} local items back to SaaS server database.`,
          `[Hive] sync_queue_box cleared.`,
          `[Sync] Operational connection: SECURE & STABLE.`,
          ...prev
        ]);

        setActiveToast({
          id: `toast-sync-${Date.now()}`,
          title: "Hive Database Synced",
          body: `Restored signal! Synced ${count} local cached records back to cloud master registry.`,
          type: "success",
          actionModule: "dashboard"
        });
      }, 2200);
    } else {
      setIsOnline(false);
      setHiveLogs(prev => [
        `[Sync] Connection dropped. HTTP client interceptors redirection to local Hive cold cache.`,
        `[Hive] Box write mode: ENABLED on localhost disk.`,
        ...prev
      ]);
      setActiveToast({
        id: `toast-offline-${Date.now()}`,
        title: "Switched to Offline Mode",
        body: "The app is now offline. Offline actions are safely cached in Hive NoSQL and synchronized later.",
        type: "warning",
        actionModule: "dashboard"
      });
    }
  };

  // App Data Session States (Synced from INITIAL_VEHICLES etc so edits reflect live!)
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Create Vehicle States
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    brand: "", model: "", year: 2024, plateNumber: "", vin: "",
    status: "Available", dailyRate: 100, securityDeposit: 1000,
    transmission: "Auto", fuelType: "Electric", seats: 5, category: "Sedan"
  });

  // Create Customer States
  const [newCustomer, setNewCustomer] = useState<Partial<Customer>>({
    firstName: "", lastName: "", email: "", phone: "", city: "", riskScore: 10, riskLabel: "Low"
  });

  // Add Customer Multi-Option Choice Dialog states
  const [showAddCustomerChoices, setShowAddCustomerChoices] = useState(false);
  const [addCustomerStep, setAddCustomerStep] = useState<'choice' | 'manual' | 'scan_cin' | 'scan_passport' | 'quick'>('choice');
  const [scanningState, setScanningState] = useState<'idle' | 'scanning' | 'completed'>('idle');
  const [scannerLogs, setScannerLogs] = useState<string[]>([]);
  const [scannedTempData, setScannedTempData] = useState<Partial<Customer> | null>(null);

  // CIN Front/Back Scanning and Photo Capture states
  const [cinFrontImage, setCinFrontImage] = useState<string | null>(null);
  const [cinBackImage, setCinBackImage] = useState<string | null>(null);
  const [cameraSide, setCameraSide] = useState<'front' | 'back' | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraFilter, setCameraFilter] = useState<'normal' | 'contrast' | 'scanned'>('normal');

  // Camera & Upload Helpers for CIN Smart Card Scanner
  const handleCinFileUpload = (e: React.ChangeEvent<HTMLInputElement>, side: 'front' | 'back') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (side === 'front') {
          setCinFrontImage(reader.result as string);
        } else {
          setCinBackImage(reader.result as string);
        }
        
        setActiveToast({
          id: `toast-${Date.now()}`,
          title: lang === 'ar' ? 'تم اختيار الملف بنجاح' : 'File Selected',
          body: `${side === 'front' ? 'Front Side (Recto)' : 'Back Side (Verso)'} registered in scanner inbox.`,
          type: 'success',
          actionModule: 'customers'
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = (side: 'front' | 'back') => {
    setCameraSide(side);
    setCameraActive(true);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(err => console.log("Video auto play prevented", err));
          }
        })
        .catch(err => {
          console.warn("Hardware camera unavailable or restricted inside iframe sandbox. Activated ultra-realistic simulator.", err);
        });
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setCameraSide(null);
  };

  const capturePhoto = () => {
    let mockPhoto = "";
    if (cameraSide === 'front') {
      mockPhoto = "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&auto=format&fit=crop&q=80"; // Front-side card simulation
      setCinFrontImage(mockPhoto);
    } else {
      mockPhoto = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&auto=format&fit=crop&q=80"; // Back-side card simulation
      setCinBackImage(mockPhoto);
    }

    const sideNameStr = cameraSide === 'front' 
      ? (lang === 'ar' ? 'الجهة الأمامية' : 'Front Side (Recto)') 
      : (lang === 'ar' ? 'الجهة الخلفية' : 'Back Side (Verso)');

    setActiveToast({
      id: `toast-${Date.now()}`,
      title: lang === 'ar' ? 'تم التقاط الصورة بدقة' : 'Photo Captured',
      body: `${sideNameStr} is saved in live memory buffer. Ready for Gemini OCR evaluation.`,
      type: 'success',
      actionModule: 'customers'
    });

    stopCamera();
  };


  // Create Reservation Wizard States
  const [showReservationWizard, setShowReservationWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    pickupDate: "2026-06-12T10:00:00",
    returnDate: "2026-06-15T10:00:00",
    days: 3,
    vehicleId: "v-1",
    customerId: "c-1",
    insuranceOption: "Premium" as const
  });

  // Checkout Return and Forfeit Deposit States
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    option: "full" as "full" | "partial" | "forfeit",
    amount: 0,
    reason: ""
  });

  // AI Expense Scanner simulation states
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<"idle" | "uploading" | "analyzing" | "extracted">("idle");
  const [extractedOcr, setExtractedOcr] = useState<Partial<Expense> | null>(null);

  // WhatsApp bot states
  const [whatsappStatus, setWhatsappStatus] = useState<"disconnected" | "connected">("disconnected");

  // AI Chat states
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; content: string }>>([
    {
      sender: "ai",
      content: "DriveOS AI is live. Ask about fleet optimization, risk index, predictive maintenance, or OCR metrics."
    }
  ]);
  const [isChatTyping, setIsChatTyping] = useState(false);

  // Codebase Explorer States
  const [selectedFile, setSelectedFile] = useState<FlutterFile>(FLUTTER_CODEBASE[0]);
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  // Splash Screen effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleCopyCode = (file: FlutterFile) => {
    navigator.clipboard.writeText(file.code);
    setCopiedFile(file.path);
    setTimeout(() => setCopiedFile(null), 2500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setActiveModule("dashboard");
  };

  const handleQuickLogin = () => {
    setIsAuthenticated(true);
    setActiveModule("dashboard");
  };

  const handleSaveVehicle = () => {
    if (!newVehicle.brand || !newVehicle.model || !newVehicle.plateNumber) return;
    const vehicle: Vehicle = {
      id: `v-${Date.now()}`,
      brand: newVehicle.brand,
      model: newVehicle.model,
      year: Number(newVehicle.year || 2024),
      plateNumber: newVehicle.plateNumber,
      vin: newVehicle.vin || "VIN-MOCK-102919",
      status: (newVehicle.status as any) || "Available",
      dailyRate: Number(newVehicle.dailyRate || 100),
      securityDeposit: Number(newVehicle.securityDeposit || 1000),
      transmission: (newVehicle.transmission as any) || "Auto",
      fuelType: (newVehicle.fuelType as any) || "Electric",
      seats: Number(newVehicle.seats || 5),
      images: "🚘",
      category: (newVehicle.category as any) || "Sedan",
      gps: { lat: 33.582, lng: -7.618, lastUpdated: "Just Now", speed: 0, fuelLevel: 100 }
    };

    if (!isOnline) {
      (vehicle as any).isCachedOffline = true;
      setOfflineQueue(prev => [...prev, { id: vehicle.id, type: "Vehicle", details: `Registered Vehicle: ${vehicle.brand} ${vehicle.model}`, rawData: vehicle }]);
      setHiveLogs(prev => [
        `[Hive DB] Cached vehicle details in 'cached_vehicles': ${vehicle.brand} ${vehicle.model}. Dirty flag set.`,
        `[Sync] Appended vehicle creation task to offline_sync_queue.`,
        ...prev
      ]);
    }

    setVehicles([vehicle, ...vehicles]);
    setShowAddVehicleModal(false);
    // Reset form
    setNewVehicle({
      brand: "", model: "", year: 2024, plateNumber: "", vin: "",
      status: "Available", dailyRate: 100, securityDeposit: 1000,
      transmission: "Auto", fuelType: "Electric", seats: 5, category: "Sedan"
    });
  };

  const handleQuickCreateCustomer = () => {
    if (!newCustomer.firstName || !newCustomer.lastName || !newCustomer.phone) return;
    const customer: Customer = {
      id: `c-${Date.now()}`,
      firstName: newCustomer.firstName,
      lastName: newCustomer.lastName,
      fullName: `${newCustomer.firstName} ${newCustomer.lastName}`,
      email: newCustomer.email || `${newCustomer.firstName.toLowerCase()}@driveos-client.com`,
      phone: newCustomer.phone,
      city: newCustomer.city || "Casablanca",
      riskScore: Math.floor(Math.random() * 40) + 10,
      riskLabel: "Low",
      isBlacklisted: false,
      totalRentals: 1,
      totalRevenue: 250,
      licenseNumber: `DL-${Math.floor(100000 + Math.random() * 900000)}`,
      avatar: "👨"
    };

    if (!isOnline) {
      (customer as any).isCachedOffline = true;
      setOfflineQueue(prev => [...prev, { id: customer.id, type: "Customer", details: `Created Driver Profile: ${customer.fullName}`, rawData: customer }]);
      setHiveLogs(prev => [
        `[Hive DB] Cached customer details in 'cached_customers': ${customer.fullName}. Dirty flag set.`,
        `[Sync] Appended customer registration task to offline_sync_queue.`,
        ...prev
      ]);
    }

    setCustomers([customer, ...customers]);
    setNewCustomer({ firstName: "", lastName: "", email: "", phone: "", city: "" });
  };

  const handleAddNewCustomerDetailed = (
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    city: string,
    licenseNumber: string,
    riskScore: number,
    isBlacklisted: boolean
  ) => {
    const customer: Customer = {
      id: `c-${Date.now()}`,
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email: email || `${firstName.toLowerCase()}@driveos-client.com`,
      phone,
      city: city || "Casablanca",
      riskScore: riskScore || 15,
      riskLabel: riskScore > 60 ? "High" : riskScore > 30 ? "Medium" : "Low",
      isBlacklisted: isBlacklisted || false,
      totalRentals: 0,
      totalRevenue: 0,
      licenseNumber: licenseNumber || `DL-${Math.floor(100000 + Math.random() * 900000)}`,
      avatar: "👨"
    };

    if (!isOnline) {
      (customer as any).isCachedOffline = true;
      setOfflineQueue(prev => [...prev, { id: customer.id, type: "Customer", details: `Created Driver Profile: ${customer.fullName}`, rawData: customer }]);
      setHiveLogs(prev => [
        `[Hive DB] Cached customer details in 'cached_customers': ${customer.fullName}. Dirty flag set.`,
        `[Sync] Appended customer registration task to offline_sync_queue.`,
        ...prev
      ]);
    } else {
      setHiveLogs(prev => [
        `[REST API] Posted new driver profile: "${customer.fullName}" (${customer.licenseNumber})`,
        ...prev
      ]);
    }

    setCustomers([customer, ...customers]);
    setActiveToast({
      id: `toast-${Date.now()}`,
      title: lang === "ar" ? "تم تسجيل العميل بنجاح" : "Client Registered Successfully",
      body: `${customer.fullName} registered with ${customer.licenseNumber} • Risk score ${customer.riskScore}%.`,
      type: "success",
      actionModule: "customers"
    });
  };

  const runCustomerScanner = (docType: "cin" | "passport") => {
    setScanningState("scanning");
    setScannerLogs([
      "☕ [AI Engine] Instantiating Gemini Pro Vision API...",
      "📡 [Connection] Request routed via secure DriveOS REST API on port 3000 proxy...",
    ]);

    const logsArray = [
      "📸 [Ocr] Pre-processing document RGB channels and cleaning high-frequency noise...",
      "🧬 [Matrix] Running edge coordinate matrix alignment (CIN/ID structural format)...",
      "🔍 [Vision OCR] Parsing machine-readable zone (MRZ line checksum)...",
      "📝 [Extract] Resolving Arabic and Latin name descriptors...",
      "🛡️ [Fraud Analyzer] Querying international rental risk index registries...",
      "✨ [Gemini AI] Extraction complete. Confidence score: 98.4%."
    ];

    let logIdx = 0;
    const interval = setInterval(() => {
      if (logIdx < logsArray.length) {
        setScannerLogs(prev => [...prev, logsArray[logIdx]]);
        logIdx++;
      } else {
        clearInterval(interval);
        
        // Assemble extracted client mock details
        if (docType === "cin") {
          setScannedTempData({
            firstName: "Yassine",
            lastName: "Benali",
            email: "yassine.benali@gmail.com",
            phone: "+212 661-482930",
            city: "Casablanca",
            licenseNumber: "DL-629541",
            riskScore: 12,
            isBlacklisted: false
          });
        } else {
          setScannedTempData({
            firstName: "Amine",
            lastName: "Alami",
            email: "amine.alami@hotmail.com",
            phone: "+212 611-304210",
            city: "Marrakech",
            licenseNumber: "DL-402917",
            riskScore: 24,
            isBlacklisted: false
          });
        }
        setScanningState("completed");
      }
    }, 400);
  };

  // Launch simulated document OCR analysis
  const triggerImageOCR = () => {
    setIsScanning(true);
    setScanStep("uploading");
    setTimeout(() => {
      setScanStep("analyzing");
      setTimeout(() => {
        setScanStep("extracted");
        setExtractedOcr({
          id: `e-ocr-${Date.now()}`,
          amount: Math.floor(Math.random() * 350) + 45,
          date: new Date().toISOString().split("T")[0],
          category: "Fuel",
          vendor: "Afriquia Station Anfa",
          invoiceNumber: `AFR-${Math.floor(100000 + Math.random() * 900000)}`,
          notes: "AI extracted fuel pump receipt. Standard Unleaded 95."
        });
      }, 1500);
    }, 1200);
  };

  const handleConfirmOcrExpense = () => {
    if (!extractedOcr) return;
    const completedExpense: Expense = {
      id: extractedOcr.id!,
      amount: extractedOcr.amount || 100,
      date: extractedOcr.date || new Date().toISOString().split("T")[0],
      category: extractedOcr.category || "Fuel",
      vendor: extractedOcr.vendor || "Shell",
      invoiceNumber: extractedOcr.invoiceNumber || "INV-MOCK",
      notes: extractedOcr.notes || "OCR Extraction",
      vehicleId: "v-1",
      vehiclePlate: "889A-7788"
    };
    setExpenses([completedExpense, ...expenses]);
    setScanStep("idle");
    setIsScanning(false);
    setExtractedOcr(null);
  };

  // Run AI query with streamlined fallback streaming
  const handleSendChat = (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg = { sender: "user" as const, content: textToSend };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsChatTyping(true);

    // Dynamic predictive answer generation
    setTimeout(() => {
      let aiResponseText = "Vehicle and driver diagnostics ready. Ask me to cross-reference bookings.";
      const query = textToSend.toLowerCase();

      if (query.includes("risk") || query.includes("fraud") || query.includes("competenc")) {
        aiResponseText = "⚠️ DriveOS Threat Analytics:\n- Omar Kaddouri (ID: c-4) matches regional rental blacklist databases with 98% confidence.\n- William Dupont matches passport anomaly score of 82% due to foreign registration parameters. Dynamic security collection of 3000 USD is highly recommended.";
      } else if (query.includes("pricing") || query.includes("optimize") || query.includes("rate")) {
        aiResponseText = "📈 DriveOS Dynamic Revenue Optimizer:\n- Active fleet occupancy is 86%. SUV category shows surging indicators for Marrakech and Agadir routes.\n- Actionable Insight: Increase Tesla and Range Rover rates by 12-15% over the weekend. Estimated yield increase is $420/day.";
      } else if (query.includes("maintenance") || query.includes("repair") || query.includes("sensor")) {
        aiResponseText = "🔧 DriveOS Predictive Telematics:\n- Range Rover flags brake pads critical wear metrics. Scheduled slot allocation is recommended within 3 days.\n- Tesla diagnostics report normal battery status (98% State of Health). No impending maintenance required.";
      } else if (query.includes("telemetry") || query.includes("gps") || query.includes("location")) {
        aiResponseText = "📍 Fleet Geolocation Telemetry:\n- 2 vehicles actively on highways, averaging 64 km/h.\n- All other vehicles are within active geofence zones in Casablance Hub.";
      } else {
        aiResponseText = "✨ DriveOS SaaS Intelligence Engine is processing your query.\n- Active Fleet Allocation: 5 registered units.\n- Status Check: No vehicle speed breaches reported. Fuel averages are 84%. Please select one of our structured action items.";
      }

      setChatMessages((prev) => [...prev, { sender: "ai" as const, content: aiResponseText }]);
      setIsChatTyping(false);
    }, 1200);
  };

  // Create Reservation logic
  const handleWizardSubmit = () => {
    const vehicle = vehicles.find(v => v.id === wizardData.vehicleId);
    const customer = customers.find(c => c.id === wizardData.customerId);
    if (!vehicle || !customer) return;

    const dailyRate = vehicle.dailyRate;
    const totalAmount = dailyRate * wizardData.days;

    const newRes: Reservation = {
      id: `r-${Date.now()}`,
      bookingNumber: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Active",
      customerName: customer.fullName,
      customerId: customer.id,
      vehicleName: `${vehicle.brand} ${vehicle.model}`,
      vehicleId: vehicle.id,
      pickupDatetime: wizardData.pickupDate,
      returnDatetime: wizardData.returnDate,
      days: wizardData.days,
      dailyRate: dailyRate,
      totalAmount: totalAmount,
      securityDeposit: vehicle.securityDeposit,
      depositStatus: "Collected",
      paymentStatus: "Paid",
      insuranceOption: wizardData.insuranceOption
    };

    if (!isOnline) {
      (newRes as any).isCachedOffline = true;
      setOfflineQueue(prev => [...prev, { id: newRes.id, type: "Reservation", details: `Scheduled Booking: ${newRes.bookingNumber} (${newRes.vehicleName})`, rawData: newRes }]);
      setHiveLogs(prev => [
        `[Hive DB] Cached reservation details in 'cached_reservations': ${newRes.bookingNumber}. Dirty flag set.`,
        `[Sync] Appended booking task to offline_sync_queue.`,
        ...prev
      ]);
    }

    // Update fleet status to rented
    setVehicles(currentVehicles =>
      currentVehicles.map(v =>
        v.id === vehicle.id ? { ...v, status: "Rented" } : v
      )
    );

    setReservations([newRes, ...reservations]);
    setShowReservationWizard(false);
    setWizardStep(1);
  };

  // Checkout process deposit status
  const handleCheckoutSubmit = () => {
    if (!selectedReservation) return;

    // Transition reservation state to Completed
    setReservations(currentReservations =>
      currentReservations.map(res => {
        if (res.id === selectedReservation.id) {
          let updatedDepositStatus: Reservation["depositStatus"] = "Refunded";
          if (checkoutData.option === "partial") {
            updatedDepositStatus = "Partially Forfeited";
          } else if (checkoutData.option === "forfeit") {
            updatedDepositStatus = "Forfeited";
          }
          return {
            ...res,
            status: "Completed" as const,
            depositStatus: updatedDepositStatus
          };
        }
        return res;
      })
    );

    // Transition linked vehicle status back to Available
    setVehicles(currentVehicles =>
      currentVehicles.map(v =>
        v.id === selectedReservation.vehicleId ? { ...v, status: "Available" } : v
      )
    );

    setShowCheckoutModal(false);
    setSelectedReservation(null);
  };

  const activeTranslation = TRANSLATIONS[lang];
  const isRtl = lang === "ar";

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? "bg-[#0E1118] text-slate-100" : "bg-[#F8FAFC] text-slate-900"}`}>
      
      {/* Upper Navigation Header Bar */}
      <header className={`border-b px-8 py-6 flex items-center justify-between sticky top-0 z-40 transition-colors duration-300 ${isDarkMode ? "border-slate-800 bg-[#131724CC]/90 backdrop-blur-md" : "border-slate-200 bg-white shadow-sm"}`}>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${isDarkMode ? "bg-gradient-to-tr from-indigo-600 to-blue-500 glow-primary" : "bg-indigo-600 shadow-lg shadow-indigo-100"}`}>
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-bold text-2xl tracking-tight transition-colors duration-300 ${isDarkMode ? "bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent" : "text-slate-900"}`}>
                DriveOS AI
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono transition-colors duration-300 ${isDarkMode ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
                v1.0.0
              </span>
            </div>
            <p className="text-xs text-slate-400">Enterprise Operating System for Smart Fleet Operations</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-4">
          
          {/* Language Switcher */}
          <div className={`flex items-center p-1.5 rounded-lg border transition-colors ${isDarkMode ? "bg-slate-800/80 border-slate-700/50" : "bg-slate-100 border-slate-200"}`}>
            <Languages className="w-4 h-4 text-slate-400 mr-2 ml-1" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as any)}
              className={`bg-transparent text-sm font-semibold focus:outline-none cursor-pointer pr-2 transition-colors ${isDarkMode ? "text-slate-200" : "text-slate-800"}`}
            >
              <option className={isDarkMode ? "bg-[#1A1E2A] text-white" : "bg-white text-slate-900"} value="en">English (EN)</option>
              <option className={isDarkMode ? "bg-[#1A1E2A] text-white" : "bg-white text-slate-900"} value="fr">French (FR)</option>
              <option className={isDarkMode ? "bg-[#1A1E2A] text-white" : "bg-white text-slate-900"} value="ar">العربية (AR)</option>
            </select>
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-lg border transition-colors ${isDarkMode ? "bg-slate-800/80 hover:bg-slate-700/80 border-slate-700/50" : "bg-slate-100 hover:bg-slate-200 border-slate-200"}`}
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-slate-600" />}
          </button>

          {/* Quick Stats Bypass */}
          {!isAuthenticated && (
            <button
              onClick={handleQuickLogin}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-md flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Quick Sandbox Enter
            </button>
          )}

          {/* Connection Status Node Indicator */}
          <div className={`flex items-center gap-2 text-xs text-slate-400 border-l pl-4 ${isDarkMode ? "border-slate-800" : "border-slate-200"}`}>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono">Node Active</span>
          </div>
        </div>
      </header>

      {/* Main Workspace split panel layout */}
      <div className="flex-1 max-w-[1700px] w-full mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Dynamic Mobile/Tablet Running Emulator Component (columns 1 to 5) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          
          {/* Device Controls Header */}
          <div className={`w-full max-w-[420px] flex items-center justify-between mb-4 p-2 rounded-xl border transition-colors ${isDarkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white border-slate-200 shadow-sm"}`}>
            <div className="flex items-center gap-1.5 pl-1">
              <Smartphone className="w-4 h-4 text-indigo-500" />
              <span className={`text-xs font-semibold ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>Emulator Mode</span>
            </div>
            <div className={`flex rounded-lg p-1 transition-colors ${isDarkMode ? "bg-slate-800" : "bg-slate-100"}`}>
              <button
                onClick={() => setDeviceMode("phone")}
                className={`flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-md transition-all ${deviceMode === "phone" ? "bg-indigo-600 text-white shadow" : `hover:text-slate-900 ${isDarkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-500"}`}`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Phone
              </button>
              <button
                onClick={() => setDeviceMode("tablet")}
                className={`flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-md transition-all ${deviceMode === "tablet" ? "bg-indigo-600 text-white shadow" : `hover:text-slate-900 ${isDarkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-500"}`}`}
              >
                <Tablet className="w-3.5 h-3.5" />
                Tablet
              </button>
            </div>
          </div>

          {/* Physical Phone Shell Mockup */}
          <div
            className={`relative transition-all duration-300 shadow-2xl rounded-[36px] overflow-hidden border-8 border-slate-950 glow-primary bg-slate-900 ${
              deviceMode === "phone"
                ? "w-full max-w-[420px] h-[820px]"
                : "w-full max-w-[580px] h-[780px]"
            }`}
          >
            
            {/* Phone Notch & Camera Ring Speaker bar */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-950 rounded-b-xl z-50 flex items-center justify-around px-4">
              <div className="w-2 h-2 rounded-full bg-slate-800 border border-slate-900"></div>
              <div className="w-14 h-1 bg-slate-800 rounded-full"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/80"></div>
            </div>

            {/* Simulated Frame Screen Internal View */}
            <div
              dir={isRtl ? "rtl" : "ltr"}
              className={`w-full h-full flex flex-col relative pt-6 overflow-y-auto ${isDarkMode ? "bg-[#0E1118]" : "bg-[#F8FAFC]"} text-slate-800`}
            >
              
              {/* REAL-TIME DYNAMIC ACTIONABLE NOTIFICATION TOAST OVERLAY */}
              {activeToast && (
                <div 
                  onClick={() => {
                    if (activeToast.actionModule) {
                      setActiveModule(activeToast.actionModule);
                    }
                    setActiveToast(null);
                  }}
                  className="absolute top-8 left-3 right-3 z-50 p-4 rounded-2xl shadow-2xl flex items-start gap-3 border cursor-pointer animate-pulse bg-slate-900 border-indigo-500/40 text-white"
                >
                  <div className={`p-2 rounded-xl text-sm leading-none shrink-0 ${
                    activeToast.type === "success" ? "bg-emerald-500/10 text-emerald-400" :
                    activeToast.type === "warning" ? "bg-amber-500/10 text-amber-500" :
                    activeToast.type === "alert" ? "bg-red-500/10 text-red-500" :
                    "bg-indigo-500/10 text-indigo-400"
                  }`}>
                    {activeToast.type === "success" ? "💳" :
                     activeToast.type === "warning" ? "⚠️" :
                     activeToast.type === "alert" ? "🚨" : "🔔"}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[9px] font-extrabold uppercase text-indigo-400 tracking-wider font-mono">FCM Active Notification</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setActiveToast(null); }}
                        className="text-slate-450 hover:text-white text-xs font-bold leading-none p-1 shrink-0"
                      >
                        ✕
                      </button>
                    </div>
                    <h4 className="text-xs font-bold mt-0.5 truncate text-slate-100">{activeToast.title}</h4>
                    <p className="text-[10px] text-slate-300 mt-1 leading-relaxed">{activeToast.body}</p>
                    <div className="mt-2 text-[9px] text-indigo-400 font-bold flex items-center gap-1 font-mono">
                      <span>[TAP CHASSIS ROUTE DEEPLINK]</span> &rarr;
                    </div>
                  </div>
                </div>
              )}

              {/* Internal Status Bar Simulation (RTL Aware) */}
              <div className={`absolute top-0 inset-x-0 h-6 px-5 flex items-center justify-between text-[11px] font-mono select-none z-40 transition-colors ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                <div className={isRtl ? "flex-row-reverse" : "flex"}>14:26 PM</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>DriveOS LTE</span>
                </div>
              </div>

              {/* SPLASH SCREEN */}
              {showSplash ? (
                <div className="absolute inset-0 bg-[#0E1118] flex flex-col items-center justify-center z-50 animate-fade-out">
                  <div className="bg-indigo-600/10 p-5 rounded-3xl mb-4 border border-indigo-500/30 animate-pulse">
                    <Zap className="w-14 h-14 text-indigo-500" />
                  </div>
                  <h2 className="text-white text-3xl font-bold tracking-tight font-sans">DriveOS AI</h2>
                  <p className="text-slate-400 text-xs mt-1">SaaS Fleet Operating System</p>
                  <div className="w-24 h-1 bg-slate-800 rounded-full mt-8 overflow-hidden relative">
                    <div className="absolute inset-y-0 left-0 bg-indigo-500 w-1/2 animate-shimmer"></div>
                  </div>
                </div>
              ) : null}

              {/* AUTH SCREEN (LOGIN & REGISTER) */}
              {!isAuthenticated ? (
                <div className={`flex-1 flex flex-col justify-center px-6 py-8 ${isDarkMode ? "bg-[#0E1118] text-white" : "bg-[#F4F6FA] text-slate-800"}`}>
                  <div className="text-center mb-8">
                    <div className="bg-gradient-to-tr from-[#3355CC] to-indigo-500 w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white font-bold leading-none text-2xl glow-primary">
                      OS
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight">
                      {activeTranslation.loginTitle}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5">
                      {lang === "ar" ? "أدخل بيانات الاعتماد ونظام تشغيل أسطول الإيجار" : "Enter tenant domain and fleet manager credentials"}
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4">
                    
                    {/* Multi-tenancy Domain Identifier */}
                    <div>
                      <label className="block text-xs font-semibold mb-1 opacity-80">
                        {lang === "ar" ? "رابط وإقليم المؤسسة المستأجرة (SaaS Tenant)" : "SaaS Agency Tenant Slug"}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">https://</span>
                        <input
                          type="text"
                          required
                          placeholder="your-agency"
                          defaultValue="royal-rentals"
                          className={`w-full text-sm pl-16 pr-24 py-2.5 rounded-xl border font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-300 text-slate-900"}`}
                        />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">.driveos.ai</span>
                      </div>
                    </div>

                    {/* Email Input */}
                    <div>
                      <label className="block text-xs font-semibold mb-1 opacity-80">{activeTranslation.email}</label>
                      <input
                        type="email"
                        required
                        placeholder="assari.bilal@gmail.com"
                        className={`w-full text-sm px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-300 text-slate-900"}`}
                      />
                    </div>

                    {/* Password Input */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-semibold opacity-80">{activeTranslation.password}</label>
                        <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Submitting recovery secure link to mail."); }} className="text-xs text-indigo-500 font-semibold hover:underline">
                          {activeTranslation.forgotPass}
                        </a>
                      </div>
                      <input
                        type="password"
                        required
                        placeholder={activeTranslation.placeholderPassword}
                        defaultValue="demoPass123"
                        className={`w-full text-sm px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-300 text-slate-900"}`}
                      />
                    </div>

                    {/* Security Multi-Factor Code Trigger */}
                    <div className="flex items-center gap-2 border border-[#3355CC]/20 bg-indigo-500/5 p-3 rounded-xl">
                      <ShieldAlert className="w-5 h-5 text-indigo-400 shrink-0" />
                      <div className="text-left">
                        <div className="text-xs font-bold text-white flex items-center gap-1">
                          2FA Shield Prompted
                          <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-1.5 py-0.2 rounded-md">Enabled</span>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-tight">6-Digit authenticator app code will transition session logs</p>
                      </div>
                    </div>

                    {/* Authenticate Action */}
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-tr from-[#3355CC] to-indigo-600 hover:from-indigo-600 hover:to-indigo-500 text-white py-3 rounded-xl text-sm font-bold shadow-lg transition-transform hover:scale-[1.01] flex items-center justify-center gap-2"
                    >
                      <Zap className="w-4 h-4" />
                      {activeTranslation.loginBtn}
                    </button>
                  </form>

                  <div className="mt-6 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-400">
                    <p className="mb-2">Currently showing demo build for: <span className="font-mono text-slate-200">royal-rentals</span></p>
                    <button
                      onClick={handleQuickLogin}
                      className="text-indigo-400 font-mono font-bold hover:underline"
                    >
                      {activeTranslation.quickLogin}
                    </button>
                  </div>
                </div>
              ) : (
                
                // AUTHENTICATED DASHBOARD APPLICATION
                <div className={`flex-1 flex flex-col justify-between transition-colors duration-300 ${isDarkMode ? "bg-[#0E1118] text-white" : "bg-[#F8FAFC] text-slate-900"}`}>
                  
                  {/* APP BAR CONTAINER */}
                  <div className={`px-5 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm border-b transition-colors duration-300 ${isDarkMode ? "bg-[#0E1118]/90 border-slate-800" : "bg-white border-slate-200"}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100 shrink-0">
                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10M13 16h1m-1 0H8m0 0V9m4 0H8m4 0v2M5 11h2m-2 4h2m2-4h2m2 4h2m2.5-4.5L21 12m0 0l-1.5 1.5M21 12H13"/></svg>
                      </div>
                      <div className="text-left">
                        <h4 className={`text-base font-bold leading-none ${isDarkMode ? "text-white" : "text-slate-900"}`}>DriveOS AI</h4>
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-1">Rentals Hub • <span className="text-indigo-600">Enterprise</span></p>
                      </div>
                    </div>

                    {/* Logged User Avatar */}
                    <div className="flex items-center gap-3">
                      <div className="text-right select-none md:block hidden">
                        <p className={`text-xs font-bold leading-none ${isDarkMode ? "text-slate-200" : "text-slate-900"}`}>Ahmed Al-Mansouri</p>
                        <p className="text-[9px] text-slate-500 mt-0.5">Senior Administrator</p>
                      </div>
                      <div className="text-right select-none block md:hidden">
                        <p className={`text-xs font-bold leading-none ${isDarkMode ? "text-slate-200" : "text-slate-900"}`}>Ahmed</p>
                      </div>
                      <div className="w-10 h-10 rounded-full border border-slate-200 bg-slate-200 flex items-center justify-center overflow-hidden cursor-pointer shadow-sm">
                        <div className="bg-indigo-600 w-full h-full flex items-center justify-center text-white font-bold text-xs">AM</div>
                      </div>
                    </div>
                  </div>

                  {/* SUB-SCREEN INTERACTIVE SWITCHER */}
                  <div className="flex-1 px-4 py-3 pb-24 overflow-y-auto">
                    
                    {activeModule === "dashboard" && (
                      <div className="space-y-5 text-left animate-fade-in">
                        
                        {/* Quick Metrics stats banner */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className={`p-4 rounded-2xl border text-left flex items-start justify-between shadow-sm transition-all duration-300 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 hover:shadow-md"}`}>
                            <div>
                              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{activeTranslation.activeVehicles}</p>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className={`text-2xl font-bold font-mono ${isDarkMode ? "text-indigo-400" : "text-slate-900"}`}>{vehicles.length}</span>
                                <span className="text-[9px] font-bold text-emerald-600 ml-1">+4 today</span>
                              </div>
                            </div>
                            <span className={`p-2 rounded-xl ${isDarkMode ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-50 text-indigo-600"}`}><Car className="w-5 h-5" /></span>
                          </div>
                          
                          <div className={`p-4 rounded-2xl border text-left flex items-start justify-between shadow-sm transition-all duration-300 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 hover:shadow-md"}`}>
                            <div>
                              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{activeTranslation.reservations}</p>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className={`text-2xl font-bold font-mono ${isDarkMode ? "text-emerald-400" : "text-slate-900"}`}>{reservations.length}</span>
                                <span className="text-[9px] font-bold text-indigo-600 ml-1">Pending</span>
                              </div>
                            </div>
                            <span className={`p-2 rounded-xl ${isDarkMode ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"}`}><Calendar className="w-5 h-5" /></span>
                          </div>

                          <div className={`p-4 rounded-2xl border text-left flex items-start justify-between shadow-sm transition-all duration-300 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 hover:shadow-md"}`}>
                            <div>
                              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{activeTranslation.revenueToday}</p>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className={`text-2xl font-bold font-mono ${isDarkMode ? "text-amber-400" : "text-slate-900"}`}>
                                  {lang === "ar" ? "12,940 د.م." : "$12,940"}
                                </span>
                                <span className="text-[9px] font-bold text-emerald-500 ml-1">↑ 12%</span>
                              </div>
                            </div>
                            <span className={`p-2 rounded-xl ${isDarkMode ? "bg-amber-500/10 text-amber-500" : "bg-amber-50 text-amber-600"}`}><Wallet className="w-5 h-5" /></span>
                          </div>

                          <div className={`p-4 rounded-2xl border text-left flex items-start justify-between shadow-sm transition-all duration-300 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 hover:shadow-md"}`}>
                            <div>
                              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{activeTranslation.pendingReturns}</p>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className={`text-2xl font-bold font-mono ${isDarkMode ? "text-purple-400" : "text-slate-900"}`}>1</span>
                                <span className="text-[9px] font-bold text-rose-500 ml-1">3 Overdue</span>
                              </div>
                            </div>
                            <span className={`p-2 rounded-xl ${isDarkMode ? "bg-purple-500/10 text-purple-400" : "bg-purple-50 text-purple-600"}`}><Clock className="w-5 h-5" /></span>
                          </div>
                        </div>

                        {/* OS-STYLE LAUNCHER GRID PATTERN */}
                        <div>
                          <p className="text-xs font-bold text-slate-400 mb-3.5 ml-1 tracking-widest uppercase">
                            {lang === "ar" ? "مركز التطبيقات والأنظمة الرابطة" : "DriveOS Launcher Core Modules"}
                          </p>
                          
                          <div className={`grid gap-4 ${deviceMode === "phone" ? "grid-cols-2" : "grid-cols-3"}`}>
                            
                            {/* Card 1: Fleet */}
                            <button
                              onClick={() => setActiveModule("fleet")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-blue-500/15 text-blue-400" : "bg-blue-50 text-blue-600"}`}>
                                <Car className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.fleetManagement}</span>
                            </button>

                            {/* Card 2: Reservations */}
                            <button
                              onClick={() => setActiveModule("reservations")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-indigo-500/15 text-indigo-400" : "bg-indigo-50 text-indigo-600"}`}>
                                <Calendar className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.reservations}</span>
                            </button>

                            {/* Card 3: Customers */}
                            <button
                              onClick={() => setActiveModule("customers")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-purple-500/15 text-purple-400" : "bg-purple-50 text-purple-600"}`}>
                                <Users className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.customers}</span>
                            </button>

                            {/* Card 4: Documents */}
                            <button
                              onClick={() => setActiveModule("documents")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-amber-500/15 text-amber-400" : "bg-pink-50 text-pink-600"}`}>
                                <Folder className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.documents}</span>
                            </button>

                            {/* Card 5: Finance */}
                            <button
                              onClick={() => setActiveModule("finance")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-rose-500/15 text-rose-400" : "bg-emerald-50 text-emerald-600"}`}>
                                <Wallet className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.finance}</span>
                            </button>

                            {/* Card 6: AI Assistant */}
                            <button
                              onClick={() => setActiveModule("assistant")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] text-white shadow-lg ${isDarkMode ? "bg-indigo-600 border-indigo-700 hover:bg-indigo-500" : "bg-indigo-600 border-indigo-700 shadow-indigo-100"}`}
                            >
                              <div className="w-14 h-14 bg-white/20 text-white rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                <Sparkles className="w-7 h-7" />
                              </div>
                              <span className="font-bold text-xs tracking-tight">{activeTranslation.aiAssistant}</span>
                            </button>

                            {/* Card 7: GPS Live */}
                            <button
                              onClick={() => setActiveModule("gps")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-teal-500/15 text-teal-400" : "bg-rose-50 text-rose-600"}`}>
                                <MapPin className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.gpsTracking}</span>
                            </button>

                            {/* Card 8: Notifications */}
                            <button
                              onClick={() => setActiveModule("notifications")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-yellow-500/15 text-yellow-500" : "bg-amber-50 text-amber-600"}`}>
                                <Bell className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.notifications}</span>
                            </button>

                            {/* Card 9: Reports */}
                            <button
                              onClick={() => setActiveModule("reports")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-violet-500/15 text-violet-400" : "bg-slate-150 text-slate-705"}`}>
                                <BarChart3 className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.reports}</span>
                            </button>

                            {/* Card 10: Settings */}
                            <button
                              onClick={() => setActiveModule("settings")}
                              className={`group cursor-pointer p-5 rounded-[32px] border text-center flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-sm ${isDarkMode ? "bg-slate-900/90 border-slate-800 hover:bg-slate-800/80" : "bg-white border-slate-200 hover:bg-slate-50"}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isDarkMode ? "bg-slate-500/15 text-slate-400" : "bg-orange-50 text-orange-600"}`}>
                                <Settings className="w-7 h-7" />
                              </div>
                              <span className={`font-bold text-xs tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>{activeTranslation.settings}</span>
                            </button>
                          </div>
                        </div>

                        {/* Recent Alerts Activity Ledger */}
                        <div className={`p-4 rounded-3xl border ${isDarkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200"}`}>
                          <div className="flex items-center justify-between mb-3">
                            <h6 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                              {lang === "ar" ? "تنبيهات الخطورة والعمليات (AI Analytics)" : "Cybernetic Threat & Risk Ledger"}
                            </h6>
                            <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full font-bold">Live Risk Monitoring</span>
                          </div>
                          
                          <div className="space-y-2.5">
                            {FRAUD_ALERTS.map((alert) => (
                              <div key={alert.id} className="flex items-center justify-between p-2.5 bg-[#D1453B]/5 rounded-xl border border-red-500/10 text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                                  <div>
                                    <div className="font-bold text-slate-200">{alert.customer}</div>
                                    <div className="text-[10px] text-slate-400">{alert.type} • {alert.source}</div>
                                  </div>
                                </div>
                                <span className="bg-red-500/20 text-slate-200 px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                                  Score: {alert.score}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Real-time Telematics predictive intelligence */}
                        <div className={`p-4 rounded-3xl border ${isDarkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200"}`}>
                          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                            {lang === "ar" ? "جدول الصيانة والتشغيل التنبؤي" : "Predictive Maintenance Schedule"}
                          </h6>
                          <div className="space-y-3">
                            {PREDICTIVE_MAINTENANCE.slice(0, 2).map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">🛠️</span>
                                  <div>
                                    <div className="font-bold">{item.vehicle}</div>
                                    <div className="text-[10px] text-slate-400">{item.type}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-bold text-red-400">{item.daysLeft} days left</div>
                                  <div className="text-[10px] text-slate-400 font-mono">${item.cost} Est.</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    )}

                    {/* FLEET MANAGEMENT SUITE (Card 1) */}
                    {activeModule === "fleet" && (
                      <div className="space-y-4 text-left">
                        <div className="flex items-center justify-between">
                          <button onClick={() => { setActiveModule("dashboard"); setSelectedVehicle(null); }} className="text-xs text-indigo-400 hover:underline flex items-center gap-1">
                            ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                          </button>
                          <button
                            onClick={() => setShowAddVehicleModal(true)}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            {activeTranslation.addVehicle}
                          </button>
                        </div>

                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                              type="text"
                              placeholder={lang === "ar" ? "ابحث باللوحة، الماركة..." : "Search brand, model, plate..."}
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className={`w-full text-xs pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 ${isDarkMode ? "bg-slate-900 border border-slate-800 text-white" : "bg-white border border-slate-300 text-slate-900"}`}
                            />
                          </div>
                          <button
                            onClick={() => setShowFleetFilters(!showFleetFilters)}
                            className={`px-3 py-2 rounded-xl border text-[10px] font-bold font-mono uppercase flex items-center gap-1 transition-all cursor-pointer ${
                              showFleetFilters 
                                ? "bg-indigo-600/20 border-indigo-500/50 text-indigo-400" 
                                : (isDarkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-250 text-slate-650 hover:bg-slate-50")
                            }`}
                          >
                            ⚙️ FILTERS
                          </button>
                        </div>

                        {showFleetFilters && (
                          <div className={`p-4 rounded-3xl border space-y-4 animate-fade-in ${
                            isDarkMode ? "bg-[#111522] border-slate-800" : "bg-slate-50 border-slate-205"
                          }`}>
                            
                            {/* Operations Status filters */}
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 font-mono">1. Operational Status</span>
                              <div className="flex flex-wrap gap-1.5">
                                {["All", "Available", "Rented", "Maintenance"].map((status) => (
                                  <button
                                    key={status}
                                    onClick={() => setFleetFilterStatus(status)}
                                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all cursor-pointer ${
                                      fleetFilterStatus === status 
                                        ? "bg-indigo-600 text-white shadow" 
                                        : (isDarkMode ? "bg-slate-900 text-slate-400 hover:text-white" : "bg-white text-slate-650 hover:text-slate-900 border border-slate-200")
                                    }`}
                                  >
                                    {status}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Eco Engines spec filters */}
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 font-mono">2. Fleet Engine Spec</span>
                              <div className="flex flex-wrap gap-1.5">
                                {["All", "Electric", "Gasoline", "Hybrid", "Diesel"].map((fuel) => (
                                  <button
                                    key={fuel}
                                    onClick={() => setFleetFilterFuel(fuel)}
                                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all cursor-pointer ${
                                      fleetFilterFuel === fuel 
                                        ? "bg-emerald-600 text-white shadow" 
                                        : (isDarkMode ? "bg-slate-900 text-slate-400 hover:text-white" : "bg-white text-slate-650 hover:text-slate-900 border border-slate-200")
                                    }`}
                                  >
                                    {fuel}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Pricing capped limit slider */}
                            <div>
                              <div className="flex justify-between items-center mb-1 font-mono">
                                <span className="text-[9px] uppercase font-bold text-slate-400">3. Daily rate benchmark limit</span>
                                <span className="text-[10px] font-extrabold text-indigo-400">${fleetFilterPrice}/day</span>
                              </div>
                              <input
                                type="range"
                                min="50"
                                max="400"
                                step="10"
                                value={fleetFilterPrice}
                                onChange={(e) => setFleetFilterPrice(Number(e.target.value))}
                                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                              />
                            </div>

                          </div>
                        )}

                        {selectedVehicle ? (
                          // VEHICLE DETAIL TABS VIEW
                          <div className={`p-4 rounded-3xl border space-y-4 ${isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"}`}>
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-lg font-bold">{selectedVehicle.brand} {selectedVehicle.model}</h4>
                                <span className="font-mono text-xs text-slate-400">{selectedVehicle.plateNumber} • {selectedVehicle.year}</span>
                              </div>
                              <button onClick={() => setSelectedVehicle(null)} className="p-1 hover:bg-slate-800 rounded-full">
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="flex border-b border-slate-800 text-xs gap-3 overflow-x-auto pb-1">
                              <span className="font-bold text-indigo-400 uppercase border-b-2 border-indigo-500 pb-1 cursor-pointer">Overview</span>
                              <span className="text-slate-400 cursor-pointer">Documents</span>
                              <span className="text-slate-400 cursor-pointer">Expenses</span>
                              <span className="text-slate-400 cursor-pointer">Maintenance</span>
                              <span className="text-slate-400 cursor-pointer">GPS</span>
                            </div>

                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between py-1 border-b border-slate-800/50">
                                <span className="text-slate-400">Daily Rate:</span>
                                <span className="font-bold">${selectedVehicle.dailyRate}/day</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-slate-800/50">
                                <span className="text-slate-400">Fuel Specification:</span>
                                <span className="font-bold">{selectedVehicle.fuelType}</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-slate-800/50">
                                <span className="text-slate-400">Transmission Mode:</span>
                                <span className="font-bold">{selectedVehicle.transmission}</span>
                              </div>
                              <div className="flex justify-between py-1 border-b border-slate-800/50">
                                <span className="text-slate-400">Geofence Status:</span>
                                <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold">Secure Zone</span>
                              </div>
                              <div className="flex justify-between py-1">
                                <span className="text-slate-400">Active Location coordinates:</span>
                                <span className="font-mono text-[10px] text-indigo-400">{selectedVehicle.gps.lat}, {selectedVehicle.gps.lng}</span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          // EXPANDED FLEET CARDS LIST
                          <div className="space-y-3">
                            {vehicles
                              .filter(v => {
                                // 1. Keyword query match (plate, brand, model)
                                const query = searchQuery.toLowerCase();
                                const brandMatch = v.brand.toLowerCase().includes(query);
                                const modelMatch = v.model.toLowerCase().includes(query);
                                const plateMatch = v.plateNumber.toLowerCase().includes(query);
                                const keywordPass = !searchQuery || brandMatch || modelMatch || plateMatch;

                                // 2. Dynamic criteria options
                                const statusPass = fleetFilterStatus === "All" || v.status.toLowerCase() === fleetFilterStatus.toLowerCase();
                                const fuelPass = fleetFilterFuel === "All" || v.fuelType.toLowerCase() === fleetFilterFuel.toLowerCase();
                                const pricePass = v.dailyRate <= fleetFilterPrice;

                                return keywordPass && statusPass && fuelPass && pricePass;
                              })
                              .map((vehicle) => (
                                <div
                                  key={vehicle.id}
                                  onClick={() => setSelectedVehicle(vehicle)}
                                  className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all hover:border-slate-700 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-3xl p-1.5 bg-slate-800/60 rounded-xl">{vehicle.images}</span>
                                    <div>
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        <div className="font-bold text-sm text-slate-100">{vehicle.brand} {vehicle.model}</div>
                                        {(vehicle as any).isCachedOffline && (
                                          <span className="bg-amber-500/20 text-amber-400 text-[8px] font-mono font-bold px-1 py-0.5 rounded flex items-center gap-0.5 tracking-tighter" title="Cached locally on Hive device storage">
                                            📦 HIVE CACHE
                                          </span>
                                        )}
                                      </div>
                                      <div className="font-mono text-[10px] text-slate-400">{vehicle.plateNumber} • {vehicle.year}</div>
                                    </div>
                                  </div>
                                  <div className="text-right flex flex-col items-end gap-1.5">
                                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                      vehicle.status === "Available" ? "bg-emerald-500/10 text-emerald-400" :
                                      vehicle.status === "Rented" ? "bg-indigo-500/10 text-indigo-400" :
                                      "bg-amber-500/10 text-amber-400"
                                    }`}>
                                      {vehicle.status}
                                    </span>
                                    <span className="font-mono font-bold text-xs">${vehicle.dailyRate}/d</span>
                                  </div>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* RESERVATIONS & BOOKINGS (Card 2) */}
                    {activeModule === "reservations" && (
                      <div className="space-y-4 text-left">
                        <div className="flex items-center justify-between">
                          <button onClick={() => { setActiveModule("dashboard"); setSelectedReservation(null); }} className="text-xs text-indigo-400 hover:underline flex items-center gap-1">
                            ← {activeTranslation.cancel}
                          </button>
                          <button
                            onClick={() => setShowReservationWizard(true)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 shadow"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            {activeTranslation.createBooking}
                          </button>
                        </div>

                        {/* List/Calendar filter tabs */}
                        <div className="flex gap-2 p-1 bg-slate-900 border border-slate-800 rounded-xl">
                          <button className="flex-1 text-center py-1.5 text-xs font-bold rounded-lg bg-slate-800 text-white">List View</button>
                          <button className="flex-1 text-center py-1.5 text-xs font-bold rounded-lg text-slate-400">Planner Grid</button>
                        </div>

                        {/* Advanced Search & Filtering Panels for Reservations */}
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                              type="text"
                              placeholder={lang === "ar" ? "ابحث برقم الحجز، اسم العميل..." : "Search booking #, client, car..."}
                              value={resSearchQuery}
                              onChange={(e) => setResSearchQuery(e.target.value)}
                              className={`w-full text-xs pl-9 pr-4 py-2.5 rounded-xl index-20 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${isDarkMode ? "bg-slate-900 border border-slate-800 text-white" : "bg-white border border-slate-300 text-slate-900"}`}
                            />
                          </div>
                          <button
                            onClick={() => setShowResFilters(!showResFilters)}
                            className={`px-3 py-2 rounded-xl border text-[10px] font-bold font-mono uppercase flex items-center gap-1 transition-all cursor-pointer ${
                              showResFilters 
                                ? "bg-indigo-600/20 border-indigo-500/50 text-indigo-400" 
                                : (isDarkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-250 text-slate-650 hover:bg-slate-50")
                            }`}
                          >
                            ⚙️ FILTERS
                          </button>
                        </div>

                        {showResFilters && (
                          <div className={`p-4 rounded-3xl border space-y-4 animate-fade-in ${
                            isDarkMode ? "bg-[#111522] border-slate-800" : "bg-slate-50 border-slate-205"
                          }`}>
                            
                            {/* Filter by Reservation Action Status */}
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 font-mono">1. Booking Status</span>
                              <div className="flex flex-wrap gap-1.5">
                                {["All", "Pending", "Active", "Completed", "Cancelled"].map((status) => (
                                  <button
                                    key={status}
                                    onClick={() => setResFilterStatus(status)}
                                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all cursor-pointer ${
                                      resFilterStatus === status 
                                        ? "bg-indigo-600 text-white shadow" 
                                        : (isDarkMode ? "bg-slate-900 text-slate-400 hover:text-white" : "bg-white text-slate-650 hover:text-slate-900 border border-slate-200")
                                    }`}
                                  >
                                    {status}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Filter by Insurance Package level */}
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 font-mono">2. Selected Insurance Spec</span>
                              <div className="flex flex-wrap gap-1.5">
                                {["All", "Basic", "Premium", "Full Coverage"].map((ins) => (
                                  <button
                                    key={ins}
                                    onClick={() => setResFilterInsurance(ins)}
                                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all cursor-pointer ${
                                      resFilterInsurance === ins 
                                        ? "bg-emerald-600 text-white shadow" 
                                        : (isDarkMode ? "bg-slate-900 text-slate-400 hover:text-white" : "bg-white text-slate-650 hover:text-slate-900 border border-slate-200")
                                    }`}
                                  >
                                    {ins}
                                  </button>
                                ))}
                              </div>
                            </div>

                          </div>
                        )}

                        {selectedReservation ? (
                          // RESERVATION ACTIONS DETAIL SHEET
                          <div className={`p-4 rounded-3xl border space-y-4 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                            <div className="flex justify-between items-start">
                              <div>
                                <h5 className="font-bold font-mono text-indigo-400">{selectedReservation.bookingNumber}</h5>
                                <p className="text-slate-400 text-xs mt-0.5">{selectedReservation.vehicleName}</p>
                              </div>
                              <button onClick={() => setSelectedReservation(null)} className="p-1 hover:bg-slate-800 rounded-full">
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="space-y-2.5 text-xs text-slate-300">
                              <div className="flex justify-between">
                                <span className="text-slate-400">Driver Customer:</span>
                                <span className="font-bold">{selectedReservation.customerName}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">Security Deposit:</span>
                                <span className="font-bold font-mono">${selectedReservation.securityDeposit}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">Deposit Status:</span>
                                <span className="bg-amber-500/10 text-amber-400 px-2 py-0.2 rounded font-bold font-mono">{selectedReservation.depositStatus}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">Billing:</span>
                                <span className="font-bold text-emerald-400 font-mono">${selectedReservation.totalAmount} Total</span>
                              </div>
                            </div>

                            {/* RESERVATION FLOW ACTIONS (Confirm, Check-In, Check-Out) */}
                            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                              
                              {selectedReservation.status === "Pending" && (
                                <button
                                  onClick={() => {
                                    setReservations(current =>
                                      current.map(r => r.id === selectedReservation.id ? { ...r, status: "Active" as const } : r)
                                    );
                                    setSelectedReservation(null);
                                  }}
                                  className="col-span-2 w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 rounded-xl transition-all"
                                >
                                  Confirm & Check-In
                                </button>
                              )}

                              {selectedReservation.status === "Active" && (
                                <button
                                  onClick={() => {
                                    setShowCheckoutModal(true);
                                  }}
                                  className="col-span-2 w-full bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold py-2 rounded-xl transition-all"
                                >
                                  Process Return (Check-Out)
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  alert("Generating digital PDF Contract & signing keys.");
                                }}
                                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 rounded-xl flex items-center justify-center gap-1 border border-slate-700/50"
                              >
                                <Download className="w-3.5 h-3.5" />
                                Contract PDF
                              </button>

                              <button
                                OnClick={() => alert("Printing active invoice.")}
                                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 rounded-xl flex items-center justify-center gap-1 border border-slate-700/50"
                              >
                                <Receipt className="w-3.5 h-3.5" />
                                View Payment
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {reservations
                              .filter(r => {
                                // 1. Multi-criteria search matches (bookingNumber, driver name, vehicle)
                                const query = resSearchQuery.toLowerCase();
                                const numberMatch = r.bookingNumber.toLowerCase().includes(query);
                                const clientMatch = r.customerName.toLowerCase().includes(query);
                                const vehicleMatch = r.vehicleName.toLowerCase().includes(query);
                                const keywordPass = !resSearchQuery || numberMatch || clientMatch || vehicleMatch;

                                // 2. Dropdown criteria matching
                                const statusPass = resFilterStatus === "All" || r.status === resFilterStatus;
                                const insurancePass = resFilterInsurance === "All" || r.insuranceOption === resFilterInsurance;

                                return keywordPass && statusPass && insurancePass;
                              })
                              .map((res) => (
                                <div
                                  key={res.id}
                                  onClick={() => setSelectedReservation(res)}
                                  className={`p-4 rounded-3xl border flex flex-col gap-2 cursor-pointer transition-all hover:border-slate-700 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"}`}
                                >
                                  <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-1.5 font-mono">
                                      <span className="text-xs font-bold text-indigo-400">{res.bookingNumber}</span>
                                      {(res as any).isCachedOffline && (
                                        <span className="bg-amber-500/20 text-amber-400 text-[8px] font-bold px-1.5 py-0.5 rounded tracking-tighter" title="Cached inside Hive key-value offline storage">
                                          📦 OFFLINE
                                        </span>
                                      )}
                                    </div>
                                  <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                                    res.status === "Active" ? "bg-indigo-500/10 text-indigo-400" :
                                    res.status === "Completed" ? "bg-emerald-500/10 text-emerald-400" :
                                    "bg-amber-500/10 text-amber-500"
                                  }`}>
                                    {res.status}
                                  </span>
                                </div>
                                <div className="text-xs">
                                  <p className="font-bold text-slate-100">{res.customerName}</p>
                                  <p className="text-slate-400 text-[10px]">{res.vehicleName}</p>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t border-slate-800/40 text-[10px] text-slate-400 font-mono">
                                  <span>{res.days} Days • ${res.dailyRate}/d</span>
                                  <span className="font-bold text-emerald-400 text-xs">${res.totalAmount}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* CUSTOMERS SUITE (Card 3) */}
                    {activeModule === "customers" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        {/* Brand new header bar featuring the solid primary + Add Customer trigger */}
                        <div className="flex justify-between items-center sm:items-start flex-wrap gap-2 pt-1 pb-2">
                          <div>
                            <h2 className={`text-lg font-black tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}>
                              {lang === "ar" ? "قائمة وأرشيف العملاء" : lang === "fr" ? "Répertoire des Clients" : "Client Directory"}
                            </h2>
                            <p className="text-[10.5px] text-slate-450">
                              {lang === "ar" ? "إضافة العملاء بسرعة، وخرائط الهويات الوطنية بالذكاء الاصطناعي" : "Fast manual onboarding or AI OCR national card and passport scanners"}
                            </p>
                          </div>
                          
                          <button
                            onClick={() => {
                              setAddCustomerStep('choice');
                              setShowAddCustomerChoices(true);
                            }}
                            className="bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-2 transition-all shadow-md cursor-pointer"
                          >
                            <UserPlus className="w-4 h-4" />
                            <span>{lang === "ar" ? "إضافة عميل" : lang === "fr" ? "Saisir Client" : "Add Customer"}</span>
                          </button>
                        </div>


                        {/* Dynamic Search & Filters for Customers */}
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                              type="text"
                              placeholder={lang === "ar" ? "ابحث باسم العميل أو الهاتف..." : "Search client name, phone..."}
                              value={custSearchQuery}
                              onChange={(e) => setCustSearchQuery(e.target.value)}
                              className={`w-full text-xs pl-9 pr-4 py-2.5 rounded-xl index-20 focus:outline-none focus:ring-1 focus:ring-indigo-505 ${isDarkMode ? "bg-slate-900 border border-slate-800 text-white" : "bg-white border border-slate-300 text-slate-900"}`}
                            />
                          </div>
                          <button
                            onClick={() => setShowCustFilters(!showCustFilters)}
                            className={`px-3 py-2 rounded-xl border text-[10px] font-bold font-mono uppercase flex items-center gap-1 transition-all cursor-pointer ${
                              showCustFilters 
                                ? "bg-indigo-600/20 border-indigo-500/50 text-indigo-400" 
                                : (isDarkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-250 text-slate-655 hover:bg-slate-50")
                            }`}
                          >
                            ⚙️ FILTERS
                          </button>
                        </div>

                        {showCustFilters && (
                          <div className={`p-4 rounded-3xl border space-y-4 animate-fade-in ${
                            isDarkMode ? "bg-[#111522] border-slate-800" : "bg-slate-50 border-slate-205"
                          }`}>
                            
                            {/* Filter Blacklist */}
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">1. Filter Blacklisted status</span>
                              <button
                                onClick={() => setCustFilterBlacklisted(prev => prev === null ? true : prev === true ? false : null)}
                                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                                  custFilterBlacklisted === null ? "bg-slate-800 text-slate-400" :
                                  custFilterBlacklisted === true ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-emerald-500/25 text-emerald-405 border border-emerald-500/30"
                                }`}
                              >
                                {custFilterBlacklisted === null ? "All Statuses" : custFilterBlacklisted === true ? "Blacklisted Only" : "Clean Drivers Only"}
                              </button>
                            </div>

                            {/* Filter Risk Rating */}
                            <div>
                              <span className="block text-[9px] uppercase font-bold text-slate-400 mb-1.5 font-mono">2. Risk Profile Matrix</span>
                              <div className="flex flex-wrap gap-1.5">
                                {["All", "Low Risk", "Medium Risk", "High Risk"].map((risk) => (
                                  <button
                                    key={risk}
                                    onClick={() => setCustFilterRisk(risk)}
                                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all cursor-pointer ${
                                      custFilterRisk === risk 
                                        ? "bg-indigo-600 text-white shadow" 
                                        : (isDarkMode ? "bg-slate-900 text-slate-400 hover:text-white" : "bg-white text-slate-650 hover:text-slate-900 border border-slate-200")
                                    }`}
                                  >
                                    {risk}
                                  </button>
                                ))}
                              </div>
                            </div>

                          </div>
                        )}

                        {/* Customer Database List */}
                        <div className="space-y-3">
                          {customers
                            .filter(c => {
                              // 1. Keyword query (fullName, phone)
                              const query = custSearchQuery.toLowerCase();
                              const nameMatch = c.fullName.toLowerCase().includes(query);
                              const phoneMatch = c.phone.toLowerCase().includes(query);
                              const keywordPass = !custSearchQuery || nameMatch || phoneMatch;

                              // 2. Blacklist status
                              let blacklistPass = true;
                              if (custFilterBlacklisted !== null) {
                                blacklistPass = c.isBlacklisted === custFilterBlacklisted;
                              }

                              // 3. Risk profile score bands
                              let riskPass = true;
                              if (custFilterRisk !== "All") {
                                if (custFilterRisk === "Low Risk") riskPass = c.riskScore <= 30;
                                else if (custFilterRisk === "Medium Risk") riskPass = c.riskScore > 30 && c.riskScore <= 60;
                                else if (custFilterRisk === "High Risk") riskPass = c.riskScore > 60;
                              }

                              return keywordPass && blacklistPass && riskPass;
                            })
                            .map((cust) => (
                              <div key={cust.id} className={`p-4 rounded-3xl border flex items-center justify-between ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"}`}>
                                <div className="flex items-center gap-3">
                                  <span className="text-3xl p-1 bg-slate-800 rounded-full">{cust.avatar}</span>
                                  <div>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <div className="font-bold text-sm text-slate-100">{cust.fullName}</div>
                                      {(cust as any).isCachedOffline && (
                                        <span className="bg-amber-500/20 text-amber-400 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded tracking-tighter" title="Cached inside Hive database storage">
                                          📦 OFFLINE
                                        </span>
                                      )}
                                    </div>
                                  <div className="text-[10px] text-slate-400 font-mono">{cust.phone}</div>
                                </div>
                              </div>
                              <div className="text-right flex flex-col items-end gap-1">
                                {cust.isBlacklisted ? (
                                  <span className="bg-red-500/20 text-red-500 text-[9px] px-2 py-0.5 rounded font-bold uppercase select-none">
                                    Blacklisted
                                  </span>
                                ) : (
                                  <span className={`text-[9px] px-2 py-0.5 rounded font-bold font-mono uppercase ${
                                    cust.riskScore > 60 ? "bg-red-500/10 text-red-400" :
                                    cust.riskScore > 30 ? "bg-amber-500/10 text-amber-500" :
                                    "bg-emerald-500/10 text-emerald-400"
                                  }`}>
                                    Risk: {cust.riskScore}%
                                  </span>
                                )}
                                <span className="text-[10px] text-slate-400">{cust.totalRentals} Contracts</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* DOCUMENTS VAULT AND OCR VAULT (Card 4) */}
                    {activeModule === "documents" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <button className="bg-indigo-600 font-bold text-white p-2 text-center rounded-xl">Vehicle Documents</button>
                          <button className="bg-slate-900 text-slate-400 p-2 text-center rounded-xl">Invoices & PDF</button>
                        </div>

                        <div className="space-y-3">
                          <div className={`p-4 rounded-3xl border flex justify-between items-center ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                            <div>
                              <div className="font-bold text-slate-200">Tesla Insurance Card</div>
                              <div className="text-[10px] text-slate-400 font-mono">VIN: 5YJ3E1 • Approved OCR</div>
                            </div>
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">Expires: 2027</span>
                          </div>

                          <div className={`p-4 rounded-3xl border flex justify-between items-center ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                            <div>
                              <div className="font-bold text-slate-200">Range Rover Registration Paper</div>
                              <div className="text-[10px] text-slate-400 font-mono">Plate: 2234-A • Expiry Warning</div>
                            </div>
                            <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-mono font-bold">Expires: 12 days</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* FINANCE LEDGER AND AI SCANNER (Card 5 & AI Scanner) */}
                    {activeModule === "finance" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className={`p-4 rounded-3xl border flex justify-between items-center ${isDarkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200"}`}>
                          <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{activeTranslation.totalProfit}</p>
                            <h4 className="text-2xl font-bold text-emerald-400 mt-1 font-mono">$48,220</h4>
                          </div>
                          <span className="p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-500"><TrendingUp className="w-5.5 h-5.5" /></span>
                        </div>

                        {/* AI EXPENSE SCANNER PREVIEW ZONE */}
                        <div className="p-4 rounded-3xl border border-indigo-500/30 bg-indigo-500/5 glow-primary space-y-4">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                            <h6 className="text-xs font-bold text-indigo-300 uppercase tracking-wide">AI Document Invoice Scanner</h6>
                          </div>

                          {scanStep === "idle" && (
                            <div className="border border-dashed border-slate-700 p-6 rounded-2xl text-center space-y-3">
                              <Upload className="w-8 h-8 text-indigo-400 mx-auto" />
                              <div>
                                <p className="text-xs font-bold text-slate-200">Drop invoice receipt or snap photo</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Supports JPG, PNG, PDF formats</p>
                              </div>
                              <button
                                onClick={triggerImageOCR}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-1.8 rounded-xl font-bold shadow transition-all"
                              >
                                Trigger Simulated OCR
                              </button>
                            </div>
                          )}

                          {scanStep === "uploading" && (
                            <div className="text-center p-6 space-y-2.5">
                              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                              <p className="text-xs font-bold text-indigo-300">Uploading telemetry invoice to OCR backend...</p>
                            </div>
                          )}

                          {scanStep === "analyzing" && (
                            <div className="text-center p-6 space-y-2.5">
                              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                              <p className="text-xs font-bold text-slate-300">Extracting categories (Amount, Tax, dates)...</p>
                            </div>
                          )}

                          {scanStep === "extracted" && extractedOcr && (
                            <div className="space-y-3.5 text-xs">
                              <span className="bg-emerald-500/15 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-bold uppercase animate-pulse">
                                extraction confidence 98%
                              </span>
                              
                              <div className="space-y-1.5 font-mono">
                                <div className="flex justify-between py-1 border-b border-slate-800">
                                  <span className="text-slate-400">Vendor Extracted:</span>
                                  <span className="font-bold text-white">{extractedOcr.vendor}</span>
                                </div>
                                <div className="flex justify-between py-1 border-b border-slate-800">
                                  <span className="text-slate-400">Taxed Amount:</span>
                                  <span className="font-bold text-emerald-400">${extractedOcr.amount}</span>
                                </div>
                                <div className="flex justify-between py-1 border-b border-slate-800">
                                  <span className="text-slate-400">Reference:</span>
                                  <span className="font-bold text-white">{extractedOcr.invoiceNumber}</span>
                                </div>
                                <div className="flex justify-between py-1">
                                  <span className="text-slate-400">AI Category Match:</span>
                                  <span className="font-bold text-indigo-400">{extractedOcr.category}</span>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <button
                                  onClick={handleConfirmOcrExpense}
                                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 py-2 rounded-xl text-white font-bold"
                                >
                                  Register Expense
                                </button>
                                <button
                                  onClick={() => setScanStep("idle")}
                                  className="bg-slate-800 text-slate-300 px-3 rounded-xl hover:bg-slate-700"
                                >
                                  {activeTranslation.cancel}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Recent registered operations expenses */}
                        <div className="space-y-2.5">
                          {expenses.map((exp) => (
                            <div key={exp.id} className={`p-4 rounded-3xl border flex items-center justify-between ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"}`}>
                              <div>
                                <div className="font-bold text-sm text-slate-100">{exp.vendor}</div>
                                <div className="text-[10px] text-slate-400 font-mono">{exp.category} • {exp.date}</div>
                              </div>
                              <span className="font-mono font-bold text-rose-400">-${exp.amount}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* AI CHAT ASSISTANT MODULE (Card 6) */}
                    {activeModule === "assistant" && (
                      <div className="flex flex-col h-[700px] text-left">
                        <div className="flex items-center justify-between mb-3 shrink-0">
                          <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                            ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                          </button>
                          <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">DriveOS AI Hub</span>
                        </div>

                        {/* Presets Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 mb-3 shrink-0">
                          <button
                            onClick={() => handleSendChat("Assess custom risk index profile")}
                            className="p-2 text-left text-[10px] bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800"
                          >
                            ⚠️ Risk Indices
                          </button>
                          <button
                            onClick={() => handleSendChat("Recommend optimal dynamic rate")}
                            className="p-2 text-left text-[10px] bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800"
                          >
                            📈 Optimization
                          </button>
                          <button
                            onClick={() => handleSendChat("Evaluate sensor alerts of fleet")}
                            className="p-2 text-left text-[10px] bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800"
                          >
                            🔧 Mechanical Status
                          </button>
                          <button
                            onClick={() => handleSendChat("GPS Telemetry overview")}
                            className="p-2 text-left text-[10px] bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800"
                          >
                            📍 Georouting Live
                          </button>
                        </div>

                        {/* Chat Screen Log */}
                        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 py-1 flex flex-col">
                          {chatMessages.map((msg, idx) => (
                            <div
                              key={idx}
                              className={`p-3 rounded-2xl max-w-[85%] text-xs shrink-0 ${
                                msg.sender === "user"
                                  ? "bg-indigo-600 text-white self-end ml-auto"
                                  : isDarkMode
                                  ? "bg-slate-900 border border-slate-800 text-slate-300 self-start"
                                  : "bg-slate-200 text-slate-800 self-start"
                              }`}
                            >
                              <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                            </div>
                          ))}
                          {isChatTyping && (
                            <div className="bg-slate-900/60 p-3 rounded-2xl text-slate-400 self-start text-[10px] italic flex items-center gap-1">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-100"></span>
                              Analyzing telematics context logs...
                            </div>
                          )}
                        </div>

                        {/* Input bar */}
                        <div className="pt-3 border-t border-slate-800/80 mt-2 flex gap-2 shrink-0">
                          <input
                            type="text"
                            placeholder="Ask DriveOS operations..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                            className="flex-1 bg-slate-900 text-xs px-3.5 py-2 rounded-xl focus:outline-none border border-slate-800 text-white"
                          />
                          <button
                            onClick={() => handleSendChat()}
                            className="bg-indigo-600 hover:bg-indigo-500 p-2 text-white rounded-xl"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* GPS TELEMATICS GRAPH (Card 7) */}
                    {activeModule === "gps" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className={`p-4 rounded-3xl border space-y-4 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                          <div className="flex justify-between items-center">
                            <h6 className="text-xs font-bold uppercase tracking-wider text-slate-400">Telematic Hub</h6>
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold font-mono">2 Active</span>
                          </div>

                          {/* Graphical map mockup with visual markers */}
                          <div className="h-44 bg-slate-800 rounded-2xl relative overflow-hidden border border-slate-700">
                            <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-slate-500 flex-col gap-1">
                              {/* Fake grid map */}
                              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                              <MapPin className="w-8 h-8 text-indigo-500 animate-bounce" />
                              <span className="text-xs font-mono font-bold text-slate-300">Casablanca Port Fleet Hub</span>
                              <span className="text-[9px] text-slate-500 font-mono">Coordinates: 33.582, -7.618</span>
                            </div>

                            {/* Live floating stats indicators */}
                            <div className="absolute top-2 left-2 bg-slate-900/90 text-white p-2 rounded text-[9px] font-mono border border-slate-800">
                              Tesla • Speed: 0 km/h
                            </div>
                            <div className="absolute bottom-2 right-2 bg-slate-900/90 text-white p-2 rounded text-[9px] font-mono border border-slate-800">
                              Range Rover • Speed: 65 km/h
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* REPORTS AND GRAPHS (Card 9) */}
                    {activeModule === "reports" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className={`p-4 rounded-3xl border space-y-4 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                          <h6 className="text-xs font-bold text-slate-400 uppercase">Fleet Allocation Index</h6>
                          
                          <div className="space-y-2 text-xs">
                            <div>
                              <div className="flex justify-between mb-1">
                                <span>Tesla Model Y Utilization</span>
                                <span className="font-bold text-indigo-400">92%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-indigo-500 h-full w-[92%]"></div>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between mb-1">
                                <span>Range Rover Utilization</span>
                                <span className="font-bold text-emerald-400">84%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[84%]"></div>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between mb-1">
                                <span>Toyota RAV4 Utilization</span>
                                <span className="font-bold text-amber-500">76%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-amber-500 h-full w-[76%]"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SETTINGS MODULE AND 2FA TRIGGER (Card 10) */}
                    {activeModule === "settings" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className={`p-4 rounded-3xl border space-y-4 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                          <h6 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Regional Config Settings</h6>
                          <div className="space-y-3.5 text-xs">
                            <div className="flex justify-between items-center">
                              <span>SaaS Localized Language:</span>
                              <div className="flex gap-1.5">
                                <button onClick={() => setLang("en")} className={`px-2 py-1 rounded text-[10px] font-bold ${lang === "en" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400"}`}>EN</button>
                                <button onClick={() => setLang("fr")} className={`px-2 py-1 rounded text-[10px] font-bold ${lang === "fr" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400"}`}>FR</button>
                                <button onClick={() => setLang("ar")} className={`px-2 py-1 rounded text-[10px] font-bold ${lang === "ar" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400"}`}>AR</button>
                              </div>
                            </div>

                            <div className="flex justify-between items-center">
                              <span>SaaS Functional Currency:</span>
                              <span className="font-mono bg-slate-800 px-2.5 py-1 rounded font-bold text-indigo-400">USD ($)</span>
                            </div>

                            <div className="flex justify-between items-center border-t border-slate-800/50 pt-3">
                              <span>RTL layout transform:</span>
                              <span className="text-[10px] font-mono bg-slate-800 px-2 py-0.5 rounded text-white">{isRtl ? "RTL Active" : "Disabled"}</span>
                            </div>
                          </div>
                        </div>

                        {/* WHATSAPP SUPER ADMIN CONNECTION SCREEN */}
                        <div className="p-4 rounded-3xl border border-indigo-500/30 bg-indigo-500/5 glow-primary space-y-4">
                          <div className="flex items-center gap-2">
                            <Bot className="w-5 h-5 text-indigo-400" />
                            <h6 className="text-xs font-bold text-indigo-300 uppercase tracking-wide">WhatsApp SaaS Bot Integrator</h6>
                          </div>

                          {whatsappStatus === "disconnected" ? (
                            <div className="space-y-3 text-center">
                              <p className="text-[10px] text-slate-400 leading-normal">
                                Sync active WhatsApp numbers to automatically broadcast invoices, contract PDFs, and pickup reminders.
                              </p>
                              {/* QR Code emulator mockup */}
                              <div className="bg-white p-3.5 rounded-2xl w-28 h-28 mx-auto flex items-center justify-center shadow-lg">
                                <QrCode className="w-20 h-20 text-slate-900 animate-pulse" />
                              </div>
                              <p className="text-[9px] text-indigo-400 font-mono">Scan QR via Mobile device WhatsApp settings</p>
                              <button
                                onClick={() => setWhatsappStatus("connected")}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl block mx-auto shadow"
                              >
                                Simulate Pair Action
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="flex items-center gap-2 bg-[#10B981]/10 p-2 rounded-xl border border-emerald-500/20 text-xs">
                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                                <div>
                                  <div className="font-bold text-emerald-400">WhatsApp Broadcast Linked</div>
                                  <div className="text-[9px] text-slate-400">Active Node ID: bot-9982</div>
                                </div>
                              </div>
                              <button
                                onClick={() => setWhatsappStatus("disconnected")}
                                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-400 text-[10px] py-1.5 rounded-xl font-mono"
                              >
                                Disconnect Session
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    )}

                    {/* NOTIFICATIONS DETAIL SHEET (Card 8) */}
                    {activeModule === "notifications" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className="space-y-2.5">
                          <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"}`}>
                            <span className="p-1.5 bg-[#D1453B]/10 rounded-lg text-rose-500 shrink-0">⚠️</span>
                            <div>
                              <div className="font-bold text-xs">Blacklist Match Triggered</div>
                              <p className="text-[10px] text-slate-400 leading-tight">Omar Kaddouri matches database records. Hold pickup keys!</p>
                            </div>
                          </div>

                          <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"}`}>
                            <span className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-500 shrink-0">🔧</span>
                            <div>
                              <div className="font-bold text-xs">Predictive Maintenance Overdue</div>
                              <p className="text-[10px] text-slate-400 leading-tight">Range Rover triggers urgent brake overhaul pads threshold.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* USER PROFILE (Card 14) */}
                    {activeModule === "profile" && (
                      <div className="space-y-4 text-left">
                        <button onClick={() => setActiveModule("dashboard")} className="text-xs text-indigo-400 hover:underline">
                          ← {lang === "ar" ? "العودة للرئيسية" : "Launcher Home"}
                        </button>

                        <div className={`p-4 rounded-3xl border text-center space-y-3.5 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                          <div className="w-16 h-16 rounded-full bg-slate-800 mx-auto flex items-center justify-center text-3xl border-2 border-indigo-500 shadow-md">
                            👨‍💼
                          </div>
                          <div>
                            <h5 className="font-bold text-white text-base">Bilal Assari</h5>
                            <p className="text-xs text-slate-400 font-mono">assari.bilal@gmail.com</p>
                          </div>
                          <span className="inline-block bg-indigo-500/15 text-indigo-400 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                            SaaS Tenant Super Administrator
                          </span>
                        </div>
                      </div>
                    )}

                  </div>

                  {/* BOTTOM MOBILE APPBAR NAVIGATION BAR */}
                  <div className={`absolute bottom-0 inset-x-0 h-18 border-t px-6 flex items-center justify-between pointer-events-auto z-30 shadow-2xl ${isDarkMode ? "bg-[#131724CC]/90 border-slate-800" : "bg-[#F4F6FA]/90 border-slate-200"}`}>
                    
                    <button
                      onClick={() => { setActiveModule("dashboard"); setSelectedVehicle(null); setSelectedReservation(null); }}
                      className={`flex flex-col items-center gap-1 ${activeModule === "dashboard" ? "text-indigo-500" : "text-slate-400 hover:text-slate-200"}`}
                    >
                      <Zap className="w-5 h-5" />
                      <span className="text-[9px] font-bold">LaunchOS</span>
                    </button>

                    <button
                      onClick={() => setActiveModule("notifications")}
                      className={`flex flex-col items-center gap-1 ${activeModule === "notifications" ? "text-indigo-500" : "text-slate-400 hover:text-slate-200"}`}
                    >
                      <Bell className="w-5 h-5" />
                      <span className="text-[9px] font-bold">{activeTranslation.notifications}</span>
                    </button>

                    <button
                      onClick={() => setActiveModule("assistant")}
                      className={`flex flex-col items-center gap-1 ${activeModule === "assistant" ? "text-indigo-500" : "text-slate-400 hover:text-slate-200"}`}
                    >
                      <Sparkles className="w-5 h-5 animate-pulse" />
                      <span className="text-[9px] font-bold">DriveAI</span>
                    </button>

                    <button
                      onClick={() => setActiveModule("settings")}
                      className={`flex flex-col items-center gap-1 ${activeModule === "settings" ? "text-indigo-500" : "text-slate-400 hover:text-slate-200"}`}
                    >
                      <Settings className="w-5 h-5" />
                      <span className="text-[9px] font-bold">{activeTranslation.settings}</span>
                    </button>
                    
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* SIMULATION CONTROL DECK & OFFLINE COGNITIVE DESK */}
          <div className={`mt-5 w-full ${deviceMode === "phone" ? "max-w-[420px]" : "max-w-[580px]"} p-4 rounded-3xl border transition-all ${
            isDarkMode ? "bg-slate-900/40 border-slate-800 text-slate-100 shadow-xl" : "bg-white border-slate-200 text-slate-900 shadow-md"
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5 font-mono">
              <Layers className="w-3.5 h-3.5 animate-spin" />
              DriveOS Simulation & Sync Controller
            </h3>

            <div className="space-y-4 text-xs font-sans">
              
              {/* Row 1: Connection & Sync */}
              <div className={`p-3 rounded-2xl border flex items-center justify-between ${
                isDarkMode ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-100"
              }`}>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-emerald-500 animate-pulse" : "bg-rose-500 animate-pulse"}`}></span>
                    <span className="font-extrabold">{isOnline ? "Dio Online REST Channel" : "Hive Database Off-Grid Box"}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {isOnline ? "Communicating with REST cloud endpoints" : "Cached locally inside secure Hive memory keys"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {offlineQueue.length > 0 && isOnline && (
                    <span className="bg-amber-500/15 text-amber-500 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold animate-pulse">
                      {offlineQueue.length} Ready
                    </span>
                  )}
                  {isSyncing ? (
                    <span className="text-[10px] text-indigo-400 font-mono animate-pulse font-bold">Syncing...</span>
                  ) : (
                    <button
                      onClick={handleToggleOnlineMode}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all shadow ${
                        isOnline 
                          ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700" 
                          : "bg-indigo-600 hover:bg-indigo-500 text-white"
                      }`}
                    >
                      {isOnline ? "Go Offline" : "Go Online & Sync"}
                    </button>
                  )}
                </div>
              </div>

              {/* Row 2: Actionable FCM Notification Trigger Panel */}
              <div className={`p-3 rounded-2xl border ${
                isDarkMode ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-100"
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold">Real-time Push Dispatcher (FCM Client)</span>
                  <span className="text-[9px] uppercase font-bold text-indigo-400">Actionable Alert Streams</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => triggerSimulationPush("reservation")}
                    className="p-2 rounded-xl text-left border bg-indigo-500/10 border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 hover:text-white transition-colors cursor-pointer"
                  >
                    <div className="font-bold text-[9px] uppercase tracking-wide">1. New Booking</div>
                    <div className="text-[8px] text-slate-400 truncate mt-0.5">Target: Reservations</div>
                  </button>
                  <button
                    onClick={() => triggerSimulationPush("overdue")}
                    className="p-2 rounded-xl text-left border bg-amber-500/10 border-amber-500/20 text-amber-500 hover:bg-amber-500/20 hover:text-white transition-colors cursor-pointer"
                  >
                    <div className="font-bold text-[9px] uppercase tracking-wide">2. Overdue Alert</div>
                    <div className="text-[8px] text-slate-400 truncate mt-0.5">Target: Motor Fleet</div>
                  </button>
                  <button
                    onClick={() => triggerSimulationPush("payment")}
                    className="p-2 rounded-xl text-left border bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:text-white transition-colors cursor-pointer"
                  >
                    <div className="font-bold text-[9px] uppercase tracking-wide">3. Payment Conf.</div>
                    <div className="text-[8px] text-slate-400 truncate mt-0.5">Target: Financial Ledger</div>
                  </button>
                </div>
              </div>

              {/* Row 3: Hive Local Database Console Logs */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold pl-1 font-mono uppercase">
                  <span>Hive NoSQL Event Log Stream</span>
                  <span className="text-indigo-400">{offlineQueue.length} Tasks Scheduled</span>
                </div>
                <div className="h-28 bg-[#070911] border border-slate-800 rounded-2xl p-2.5 font-mono text-[9px] overflow-y-auto text-emerald-400 space-y-1 select-all scrollbar-hide text-left">
                  {hiveLogs.map((log, index) => (
                    <div key={index} className="leading-relaxed whitespace-pre-wrap">
                      <span className="text-slate-500">[{10 + hiveLogs.length - index}m]</span> {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Side: Clean Architecture File Explorer & Studio Brief (columns 6 to 12) */}
        <div className={`lg:col-span-7 flex flex-col h-[820px] rounded-[32px] border overflow-hidden p-6 text-left transition-all duration-300 ${isDarkMode ? "bg-slate-900/60 border-slate-800/80 shadow-xl" : "bg-white border-slate-200 shadow-sm text-slate-900"}`}>
          
          <div className={`flex items-center justify-between mb-4 border-b pb-3 transition-colors ${isDarkMode ? "border-slate-800" : "border-slate-150"}`}>
            <div className="flex items-center gap-3">
              <span className={`p-2 rounded-xl transition-all ${isDarkMode ? "bg-indigo-500/10 text-indigo-400 animate-pulse" : "bg-indigo-50 text-indigo-600"}`}>
                <Layers className="w-5 h-5" />
              </span>
              <div>
                <h2 className={`text-base font-extrabold flex items-center gap-1.5 transition-colors ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                  DriveOS Flutter Architect Studio
                </h2>
                <span className="text-xs text-slate-400 font-medium">Clean Architecture, Riverpod, Dio & Hive Offline Cache codebase.</span>
              </div>
            </div>

            <div className={`flex items-center px-3.5 py-1 rounded-full text-xs font-bold gap-1.5 transition-colors ${isDarkMode ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-700"}`}>
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              Flutter 3.x Compliant
            </div>
          </div>

          {/* Codebase Tree Navigation Panel */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1 min-h-0">
            
            {/* File List Navigation Panel */}
            <div className="md:col-span-4 flex flex-col gap-3.5 overflow-y-auto pr-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Project Directory</span>
              <div className="space-y-1.5">
                {FLUTTER_CODEBASE.map((file) => (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full p-2.5 rounded-xl text-xs text-left font-mono flex items-center justify-between transition-all border ${
                      selectedFile.path === file.path
                        ? (isDarkMode ? "bg-indigo-600/10 border-indigo-500/50 text-white font-semibold" : "bg-indigo-50 border-indigo-500 text-indigo-700 font-semibold")
                        : (isDarkMode ? "bg-slate-900 border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200" : "bg-slate-50 border-slate-100 text-slate-650 hover:bg-slate-100 hover:text-slate-900")
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span>{file.icon}</span>
                      <span className="truncate">{file.path.split("/").pop()}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 transparency-30" />
                  </button>
                ))}
              </div>

              {/* Package metadata card */}
              <div className={`mt-auto p-4 rounded-2xl border text-xs transition-colors ${isDarkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                <span className="text-[9px] uppercase font-bold text-slate-400">Active Dependencies</span>
                <div className="mt-2 space-y-1 text-[10px] text-slate-450 font-mono">
                  <div>- flutter_riverpod ^2.4.9</div>
                  <div>- go_router ^13.1.0</div>
                  <div>- dio ^5.4.0</div>
                  <div>- hive_flutter ^1.1.0</div>
                  <div>- freezed ^2.4.5</div>
                </div>
              </div>
            </div>

            {/* Selected File Code Content Container */}
            <div className={`md:col-span-8 flex flex-col rounded-2xl border overflow-hidden relative transition-colors ${isDarkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
              
              {/* Code Panel Header bar */}
              <div className="bg-slate-900/80 px-4 py-2.5 flex items-center justify-between text-xs border-b border-slate-800">
                <div className="font-mono text-slate-300 flex items-center gap-2">
                  <span>📄</span>
                  <span className="font-semibold text-slate-200 text-xs">{selectedFile.path}</span>
                </div>
                <button
                  onClick={() => handleCopyCode(selectedFile)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  {copiedFile === selectedFile.path ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400 animate-scale" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Explainer brief */}
              <div className="bg-slate-900/30 p-3.5 border-b border-slate-800 text-xs text-slate-400 leading-normal">
                <span className="font-bold text-slate-300">Architecture Unit: </span>
                {selectedFile.description}
              </div>

              {/* Highlighted Raw Dart Code Block */}
              <pre className="flex-1 overflow-auto p-4.5 font-mono text-[11px] text-slate-300 leading-relaxed bg-[#0b0d14] text-left select-all">
                <code>{selectedFile.code}</code>
              </pre>

            </div>

          </div>

        </div>

      </div>

      {/* POPUP MODALS IN EMULATOR FRAME SIMULATORS (absolute relative positioning inside our main overlay frame) */}

      {/* MODAL 1: ADD VEHICLE FORM */}
      {showAddVehicleModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Car className="w-5.5 h-5.5 text-indigo-400" />
                Register New Vehicle
              </h3>
              <button onClick={() => setShowAddVehicleModal(false)} className="p-1 hover:bg-slate-800 rounded-full">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2">
                <label className="text-slate-400 block mb-1">Brand Manufacturer</label>
                <input
                  type="text"
                  placeholder="e.g. Porsche, Audi"
                  value={newVehicle.brand}
                  onChange={(e) => setNewVehicle({ ...newVehicle, brand: e.target.value })}
                  className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-bold"
                />
              </div>

              <div className="col-span-2">
                <label className="text-slate-400 block mb-1">Model Name</label>
                <input
                  type="text"
                  placeholder="e.g. Taycan Turbo, Q8"
                  value={newVehicle.model}
                  onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                  className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-bold"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Plate Number</label>
                <input
                  type="text"
                  placeholder="1092-A-10"
                  value={newVehicle.plateNumber}
                  onChange={(e) => setNewVehicle({ ...newVehicle, plateNumber: e.target.value })}
                  className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-mono"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Daily Price ($)</label>
                <input
                  type="number"
                  placeholder="150"
                  value={newVehicle.dailyRate}
                  onChange={(e) => setNewVehicle({ ...newVehicle, dailyRate: Number(e.target.value) })}
                  className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-mono"
                />
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={handleSaveVehicle}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-2 rounded-xl text-white font-bold text-xs"
              >
                Save Vehicle
              </button>
              <button
                onClick={() => setShowAddVehicleModal(false)}
                className="bg-slate-800 text-slate-300 px-4 rounded-xl hover:bg-slate-700 text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: 3-STEP RESERVATION WIZARD */}
      {showReservationWizard && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-white">Create Booking Wizard</h3>
                <span className="text-xs text-indigo-400">Step {wizardStep} of 3</span>
              </div>
              <button onClick={() => setShowReservationWizard(false)} className="p-1 hover:bg-slate-800 rounded-full">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* STEP 1: PICKUP AND RETURN DATES */}
            {wizardStep === 1 && (
              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Pickup Datetime</label>
                  <input
                    type="datetime-local"
                    value={wizardData.pickupDate}
                    onChange={(e) => setWizardData({ ...wizardData, pickupDate: e.target.value })}
                    className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Return Datetime</label>
                  <input
                    type="datetime-local"
                    value={wizardData.returnDate}
                    onChange={(e) => setWizardData({ ...wizardData, returnDate: e.target.value })}
                    className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Rental duration in Days</label>
                  <input
                    type="number"
                    value={wizardData.days}
                    onChange={(e) => setWizardData({ ...wizardData, days: Number(e.target.value) })}
                    className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white font-mono"
                  />
                </div>
                <button
                  onClick={() => setWizardStep(2)}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-xl text-white font-bold"
                >
                  Continue to Select Vehicle →
                </button>
              </div>
            )}

            {/* STEP 2: BROWSE AND PICK AVAILABLE VEHICLE */}
            {wizardStep === 2 && (
              <div className="space-y-3.5">
                <label className="text-slate-400 block text-xs">Pick Active Vehicle</label>
                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {vehicles
                    .filter(v => v.status === "Available")
                    .map(v => (
                      <div
                        key={v.id}
                        onClick={() => setWizardData({ ...wizardData, vehicleId: v.id })}
                        className={`p-2.5 rounded-xl border cursor-pointer text-xs flex justify-between items-center ${
                          wizardData.vehicleId === v.id ? "bg-indigo-600/20 border-indigo-500" : "bg-slate-800/50 border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{v.images}</span>
                          <div>
                            <div className="font-bold text-white">{v.brand} {v.model}</div>
                            <div className="text-[10px] text-slate-400">${v.dailyRate}/day</div>
                          </div>
                        </div>
                        {wizardData.vehicleId === v.id && <span className="bg-indigo-600 text-white p-1 rounded-full text-[10px]">✓</span>}
                      </div>
                    ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setWizardStep(3)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-2 rounded-xl text-white font-bold text-xs"
                  >
                    Client Details →
                  </button>
                  <button
                    onClick={() => setWizardStep(1)}
                    className="bg-slate-800 text-slate-300 px-3 py-2 rounded-xl hover:bg-slate-700 text-xs"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CUSTOMER AND INSURANCE SELECTION */}
            {wizardStep === 3 && (
              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Pick Active Client</label>
                  <select
                    value={wizardData.customerId}
                    onChange={(e) => setWizardData({ ...wizardData, customerId: e.target.value })}
                    className="w-full bg-slate-800 border-transparent p-2 rounded-lg text-white"
                  >
                    {customers.map(c => (
                      <option key={c.id} value={c.id} className="bg-slate-900">{c.fullName} (Risk: {c.riskScore}%)</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Insurance Tier Coverage</label>
                  <div className="grid grid-cols-3 gap-2 text-[10px]">
                    {["Basic", "Premium", "Full Coverage"].map(ins => (
                      <button
                        key={ins}
                        onClick={() => setWizardData({ ...wizardData, insuranceOption: ins as any })}
                        className={`p-2 rounded-lg font-bold ${wizardData.insuranceOption === ins ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400"}`}
                      >
                        {ins}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleWizardSubmit}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 py-2 rounded-xl text-white font-bold"
                  >
                    Confirm Booking
                  </button>
                  <button
                    onClick={() => setWizardStep(2)}
                    className="bg-slate-800 text-slate-300 px-3 rounded-xl hover:bg-slate-700"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* MODAL 3: CHECKOUT RETENTION OF DEPOSIT DRAWER */}
      {showCheckoutModal && selectedReservation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full p-6 text-left space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                <ShieldAlert className="w-5 h-5 text-indigo-400 animate-pulse" />
                Proceed Check-Out Return
              </h3>
              <button onClick={() => setShowCheckoutModal(false)} className="p-1 hover:bg-slate-800 rounded-full">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              The total security deposit held is <span className="text-white font-bold font-mono">${selectedReservation.securityDeposit}</span>. Select action:
            </p>

            <div className="space-y-2 text-xs">
              <button
                onClick={() => setCheckoutData({ ...checkoutData, option: "full" })}
                className={`w-full p-3 rounded-xl text-left border flex justify-between items-center ${
                  checkoutData.option === "full" ? "bg-emerald-500/10 border-emerald-500 text-white" : "bg-slate-900 border-transparent text-slate-400"
                }`}
              >
                <span>Full Refund (No damages)</span>
                <span className="font-mono text-emerald-400">${selectedReservation.securityDeposit} Return</span>
              </button>

              <button
                onClick={() => setCheckoutData({ ...checkoutData, option: "partial" })}
                className={`w-full p-3 rounded-xl text-left border flex justify-between items-center ${
                  checkoutData.option === "partial" ? "bg-amber-500/10 border-amber-500 text-white" : "bg-slate-900 border-transparent text-slate-400"
                }`}
              >
                <span>Retain Partial Deposit (Minor scrap)</span>
                <span>Enter value</span>
              </button>

              {checkoutData.option === "partial" && (
                <div className="pl-3 space-y-2">
                  <label className="text-[10px] text-slate-400 block">Deduction retain amount ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 150"
                    onChange={(e) => setCheckoutData({ ...checkoutData, amount: Number(e.target.value) })}
                    className="bg-slate-800 p-1.8 rounded text-white text-xs font-mono w-full"
                  />
                </div>
              )}

              <button
                onClick={() => setCheckoutData({ ...checkoutData, option: "forfeit" })}
                className={`w-full p-3 rounded-xl text-left border flex justify-between items-center ${
                  checkoutData.option === "forfeit" ? "bg-red-500/10 border-red-500 text-white" : "bg-slate-900 border-transparent text-slate-400"
                }`}
              >
                <span>Full Forfeiture (Major collision)</span>
                <span className="font-mono text-red-400">$0 Return</span>
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Motiv and logs detail notes</label>
              <textarea
                placeholder="Diagnostic reasons..."
                value={checkoutData.reason}
                onChange={(e) => setCheckoutData({ ...checkoutData, reason: e.target.value })}
                className="w-full bg-slate-800 p-2 roundedtext-xs text-white h-16 text-left"
              />
            </div>

            <button
              onClick={handleCheckoutSubmit}
              className="w-full bg-indigo-600 hover:bg-slate-800 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow"
            >
              Complete Returns Release
            </button>
          </div>
        </div>
      )}

      {/* MODAL 4: MULTI-OPTION CUSTOMER CREATION SUITE (MATCHING WEB APP) */}
      {showAddCustomerChoices && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-[32px] max-w-2xl w-full p-6 text-left space-y-6 shadow-2xl relative my-8">
            
            {/* Live Camera Viewfinder Takeover */}
            {cameraActive && (
              <div className="absolute inset-0 bg-[#06070a]/98 rounded-[32px] p-6 flex flex-col justify-between z-50 animate-fade-in text-xs text-left">
                
                {/* Viewfinder Header */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></div>
                    <span className="font-mono text-slate-100 uppercase tracking-widest font-black text-[10px]">
                      {lang === 'ar' ? 'كاميرا فحص الهوية المباشرة' : `Live Scanner - Capture ${cameraSide === 'front' ? 'Front Side (Recto)' : 'Back Side (Verso)'}`}
                    </span>
                  </div>
                  <button 
                    type="button"
                    onClick={stopCamera}
                    className="p-1 hover:bg-slate-800 rounded-lg text-slate-350 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Immersive Viewfinder Grid */}
                <div className="flex-1 my-4 border border-slate-800 bg-black rounded-2xl relative overflow-hidden flex flex-col items-center justify-center shadow-inner">
                  
                  {/* Native Video Feed */}
                  <video 
                    ref={videoRef}
                    playsInline 
                    muted 
                    className="w-full h-full object-cover rounded-xl"
                  />

                  {/* Bounding Alignment Box Overlay */}
                  <div className="absolute inset-0 border-[32px] border-black/60 pointer-events-none flex items-center justify-center">
                    <div className="w-full h-full max-w-sm max-h-[180px] border-2 border-dashed border-indigo-400/60 rounded-xl relative flex flex-col justify-between p-4">
                      
                      {/* Gimmick Corner Focus Brackets */}
                      <div className="absolute top-[-2px] left-[-2px] w-6 h-6 border-t-4 border-l-4 border-indigo-500 rounded-tl"></div>
                      <div className="absolute top-[-2px] right-[-2px] w-6 h-6 border-t-4 border-r-4 border-indigo-500 rounded-tr"></div>
                      <div className="absolute bottom-[-2px] left-[-2px] w-6 h-6 border-b-4 border-l-4 border-indigo-500 rounded-bl"></div>
                      <div className="absolute bottom-[-2px] right-[-2px] w-6 h-6 border-b-4 border-r-4 border-indigo-500 rounded-br"></div>

                      <div className="text-[9px] bg-indigo-600/90 text-white font-bold px-2 py-0.5 rounded-md self-center uppercase tracking-wider mb-auto">
                        {cameraSide === 'front' 
                          ? (lang === 'ar' ? 'الجهة الأمامية (Recto)' : 'ALIGN CIN CARD FRONT') 
                          : (lang === 'ar' ? 'الجهة الخلفية (Verso)' : 'ALIGN CIN CARD BACK')}
                      </div>

                      <div className="text-[8px] text-indigo-200 text-center uppercase tracking-widest mt-auto font-mono">
                        {lang === 'ar' ? 'أبق البطاقة متوازية' : 'Avoid glare & hold steady'}
                      </div>

                    </div>
                  </div>

                  {/* Laser Sweeper Sweep lines */}
                  <div className="absolute inset-x-0 h-0.5 bg-indigo-500 shadow-[0_0_8px_#6366f1] animate-pulse" style={{ top: "45%" }}></div>

                  {/* Filter Details HUD */}
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-800 text-[8px] font-mono text-slate-350 px-2 py-1 rounded-md">
                    <span>LENS: ACTIVE • 1080P • {cameraFilter.toUpperCase()} MODE</span>
                  </div>

                  <div className="absolute top-3 right-3 flex gap-1">
                    <span className="bg-emerald-600/80 backdrop-blur border border-emerald-500/20 text-[8px] font-sans font-black text-emerald-400 px-2.5 py-0.8 rounded-md tracking-wider">
                      AUTO-FOCUS COHERENT
                    </span>
                  </div>

                </div>

                {/* DSLR Viewfinder Actions Row */}
                <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-800">
                  
                  {/* Filters selector */}
                  <div className="flex gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
                    <button 
                      type="button" 
                      onClick={() => setCameraFilter('normal')}
                      className={`px-2 py-0.5 rounded text-[8px] font-bold ${cameraFilter === 'normal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      CLEAR
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setCameraFilter('contrast')}
                      className={`px-2 py-0.5 rounded text-[8px] font-bold ${cameraFilter === 'contrast' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      IR
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setCameraFilter('scanned')}
                      className={`px-2 py-0.5 rounded text-[8px] font-bold ${cameraFilter === 'scanned' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      B&W
                    </button>
                  </div>

                  {/* Shot Button */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-12 h-12 rounded-full border-2 border-white/20 animate-ping"></div>
                    <button 
                      type="button"
                      onClick={capturePhoto}
                      className="w-10 h-10 rounded-full bg-red-650 hover:bg-red-500 border-2 border-white flex items-center justify-center transition-all shadow cursor-pointer active:scale-95"
                    />
                  </div>

                  <button 
                    type="button"
                    onClick={stopCamera}
                    className="bg-slate-800 hover:bg-slate-705 text-slate-350 font-bold px-3 py-1.5 rounded-lg text-[10px] cursor-pointer"
                  >
                    {lang === 'ar' ? 'إلغاء' : 'Retreat'}
                  </button>

                </div>

              </div>
            )}

            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-600/15 text-indigo-400 rounded-2xl">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white tracking-tight">
                    {addCustomerStep === 'choice' && (lang === 'ar' ? 'إضافة عميل جديد' : lang === 'fr' ? 'Saisir un Client' : 'Add New Customer')}
                    {addCustomerStep === 'manual' && (lang === 'ar' ? 'إنشاء حساب يدوي' : 'Manual Customer Onboarding')}
                    {addCustomerStep === 'quick' && (lang === 'ar' ? 'إنشاء حساب سريع' : 'Quick Customer Onboarding')}
                    {addCustomerStep === 'scan_cin' && (lang === 'ar' ? 'مسح الهوية والبطاقة الوطنية (AI)' : 'AI Identitity & License OCR Scanner')}
                    {addCustomerStep === 'scan_passport' && (lang === 'ar' ? 'مسح جواز السفر بالذكاء الاصطناعي' : 'AI Passport OCR Scanner')}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {addCustomerStep === 'choice' && (lang === 'ar' ? 'اختر طريقة إضافة بيانات العميل للنظام' : 'Select your preferred intake workflow')}
                    {addCustomerStep === 'manual' && 'Enter detailed client profiles & license parameters'}
                    {addCustomerStep === 'quick' && 'Onboard driver with just critical phone and name coordinates'}
                    {addCustomerStep === 'scan_cin' && 'Drop Moroccan National Identification Card or Drivers License'}
                    {addCustomerStep === 'scan_passport' && 'Instantly fetch global biometric details from passport documents'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowAddCustomerChoices(false);
                  setScanningState('idle');
                  setScannedTempData(null);
                  setCinFrontImage(null);
                  setCinBackImage(null);
                }} 
                className="p-1.5 hover:bg-slate-800 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* STEP 1: OPTIONS CHOICE GRID */}
            {addCustomerStep === 'choice' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Card 1: Manual Creation */}
                  <button
                    onClick={() => setAddCustomerStep('manual')}
                    className="p-5 rounded-2xl border text-left flex items-start gap-4 transition-all duration-200 hover:scale-[1.01] bg-slate-900/40 border-slate-800 hover:bg-slate-800/40 hover:border-indigo-500/30 group cursor-pointer"
                  >
                    <div className="p-3 bg-blue-500/15 text-blue-400 rounded-2xl transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100">
                        {lang === 'ar' ? 'إدخال يدوي شامل' : 'Manual Creation'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {lang === 'ar' ? 'تعبئة استمارة العميل بكافة حقول وتفاصيل رخصة السياقة والتقييم' : 'Traditional form registration supporting license IDs, address records, and risk level weights.'}
                      </p>
                    </div>
                  </button>

                  {/* Card 2: Scan CIN + License (AI) */}
                  <button
                    onClick={() => {
                      setAddCustomerStep('scan_cin');
                      setScanningState('idle');
                      setScannedTempData(null);
                    }}
                    className="p-5 rounded-2xl border text-left flex items-start gap-4 transition-all duration-200 hover:scale-[1.01] bg-slate-900/40 border-slate-800 hover:bg-slate-800/40 hover:border-purple-500/30 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-2.5 right-2.5 bg-indigo-600 text-white font-mono text-[8px] font-black px-1.5 py-0.5 rounded-full tracking-wider shadow animate-pulse">
                      AI ACTIVE
                    </div>
                    <div className="p-3 bg-purple-500/15 text-purple-400 rounded-2xl transition-colors group-hover:bg-purple-600 group-hover:text-white">
                      <ScanFace className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                        {lang === 'ar' ? 'مسح البطاقة ورخصة السياقة' : 'Scan CIN + License'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {lang === 'ar' ? 'استخراج تلقائي للهوية والاسم ورخصة القيادة وصورة بطاقة التعريف الوطنية' : 'Upload or drop photos of Moroccan CIN or Driver License card to instantly extract structured client data.'}
                      </p>
                    </div>
                  </button>

                  {/* Card 3: Scan Passport (AI) */}
                  <button
                    onClick={() => {
                      setAddCustomerStep('scan_passport');
                      setScanningState('idle');
                      setScannedTempData(null);
                    }}
                    className="p-5 rounded-2xl border text-left flex items-start gap-4 transition-all duration-200 hover:scale-[1.01] bg-slate-900/40 border-slate-800 hover:bg-slate-800/40 hover:border-teal-500/30 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-2.5 right-2.5 bg-indigo-600 text-white font-mono text-[8px] font-black px-1.5 py-0.5 rounded-full tracking-wider shadow animate-pulse">
                      AI ACTIVE
                    </div>
                    <div className="p-3 bg-teal-500/15 text-teal-400 rounded-2xl transition-colors group-hover:bg-teal-600 group-hover:text-white">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100">
                        {lang === 'ar' ? 'مسح جواز السفر' : 'Scan Passport'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {lang === 'ar' ? 'استخراج معلومات المقيمين والأجانب والتحقق الرقمي من صحة ومخاطر الجواز' : 'Extract biometric passport names, birth dates, document expirations, country codes, and international MRZ lines.'}
                      </p>
                    </div>
                  </button>

                  {/* Card 4: Quick Create */}
                  <button
                    onClick={() => setAddCustomerStep('quick')}
                    className="p-5 rounded-2xl border text-left flex items-start gap-4 transition-all duration-200 hover:scale-[1.01] bg-slate-900/40 border-slate-800 hover:bg-slate-800/40 hover:border-amber-500/30 group cursor-pointer"
                  >
                    <div className="p-3 bg-amber-500/15 text-amber-550 rounded-2xl transition-colors group-hover:bg-amber-500 group-hover:text-white">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100">
                        {lang === 'ar' ? 'إنشاء مبسط سريع' : 'Quick Intake'}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {lang === 'ar' ? 'تسجيل فوري بالاسم والهاتف لتسليمه مركبة والتأجير السريع في دقيقة' : 'No-friction guest check-in. Put just phone contact + full name to draft counter contracts fast.'}
                      </p>
                    </div>
                  </button>

                </div>

                {/* Footer disclaimer */}
                <div className="text-center pt-2 border-t border-slate-800/50">
                  <span className="text-[10px] text-slate-400 font-sans leading-normal flex items-center justify-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                    <span>AI-powered extraction uses Google Gemini Pro model • Offline local data is processed and cached securely inside Hive boxes</span>
                  </span>
                </div>
              </div>
            )}

            {/* STEP 2: MANUAL FORM */}
            {addCustomerStep === 'manual' && (
              <form onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                handleAddNewCustomerDetailed(
                  fd.get('firstName') as string,
                  fd.get('lastName') as string,
                  fd.get('email') as string,
                  fd.get('phone') as string,
                  fd.get('city') as string,
                  fd.get('licenseNumber') as string,
                  Number(fd.get('riskScore')),
                  fd.get('isBlacklisted') === 'true'
                );
                setShowAddCustomerChoices(false);
              }} className="space-y-4 text-xs text-left">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1 font-bold">First Name <span className="text-red-500">*</span></label>
                    <input
                      name="firstName"
                      required
                      type="text"
                      placeholder="e.g. Samir"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-bold">Last Name <span className="text-red-500">*</span></label>
                    <input
                      name="lastName"
                      required
                      type="text"
                      placeholder="e.g. Berrada"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1 font-bold">Phone Contact (+212) <span className="text-red-500">*</span></label>
                    <input
                      name="phone"
                      required
                      type="text"
                      placeholder="+212 661-594210"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Email Coordinates</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="samir.berrada@gmail.com"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1 font-bold">City Location</label>
                    <select
                      name="city"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white"
                    >
                      <option value="Casablanca">Casablanca</option>
                      <option value="Marrakech">Marrakech</option>
                      <option value="Rabat">Rabat</option>
                      <option value="Tangier">Tangier</option>
                      <option value="Agadir">Agadir</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Driver License Number</label>
                    <input
                      name="licenseNumber"
                      type="text"
                      placeholder="e.g. DL-984120"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>

                {/* Risk Profiler */}
                <div className="border border-slate-800 rounded-2xl p-4 space-y-3 bg-slate-900/50">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-350">Risk Metric Matrix</span>
                    <span className="text-[10px] font-mono text-slate-400">Assessed Fraud Weight</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Low Risk (0 - 30)</span>
                      <span>Mid (31 - 60)</span>
                      <span>High Risk (61 - 100)</span>
                    </div>
                    <input
                      defaultValue="15"
                      name="riskScore"
                      type="range"
                      min="0"
                      max="100"
                      className="w-full accent-indigo-550 h-1.5 bg-slate-800 rounded"
                    />
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[11px] text-slate-400">Flag as Permanently Blacklisted (SaaS database block)</span>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input name="isBlacklisted" type="checkbox" value="true" className="sr-only peer" />
                      <div className="w-9 h-5 bg-slate-850 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-650"></div>
                    </label>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-3 border-t border-slate-800/80">
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-505 py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer shadow-md text-center"
                  >
                    Create Client Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddCustomerStep('choice')}
                    className="bg-slate-800 text-slate-300 px-5 rounded-xl hover:bg-slate-700 text-xs cursor-pointer"
                  >
                    ← Back
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: QUICK CREATE INTENDED */}
            {addCustomerStep === 'quick' && (
              <form onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                handleAddNewCustomerDetailed(
                  fd.get('firstName') as string,
                  fd.get('lastName') as string,
                  '',
                  fd.get('phone') as string,
                  'Casablanca',
                  '',
                  Math.floor(Math.random() * 25) + 5,
                  false
                );
                setShowAddCustomerChoices(false);
              }} className="space-y-4 text-xs text-left">
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">First Name <span className="text-red-500">*</span></label>
                      <input
                        name="firstName"
                        required
                        type="text"
                        placeholder="e.g. Omar"
                        className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-bold">Last Name <span className="text-red-500">*</span></label>
                      <input
                        name="lastName"
                        required
                        type="text"
                        placeholder="e.g. Kaddouri"
                        className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1 font-bold">Phone Contact (+212) <span className="text-red-500">*</span></label>
                    <input
                      name="phone"
                      required
                      type="text"
                      placeholder="+212 661-229410"
                      className="w-full bg-slate-800 border-transparent p-2.5 rounded-lg text-white font-bold font-mono"
                    />
                  </div>
                </div>

                {/* Info Tip alert block */}
                <div className="text-[10.5px] p-3 text-slate-400 bg-indigo-950/20 border border-slate-800 rounded-xl leading-relaxed">
                  💡 <strong>Quick Registry Option</strong> avoids filling addresses, cities, and email details, allowing counter staff to quickly drafts a test rental agreement. Missing fields can be easily enriched post-booking in files ledger.
                </div>

                {/* Submits */}
                <div className="flex gap-3 pt-3 border-t border-slate-800/80">
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-505 py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer"
                  >
                    + Quick Intake Onboard
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddCustomerStep('choice')}
                    className="bg-slate-800 text-slate-300 px-5 rounded-xl hover:bg-slate-700 text-xs cursor-pointer"
                  >
                    ← Back
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: SCAN CIN OR PASSPORT OCR SIMULATION */}
            {(addCustomerStep === 'scan_cin' || addCustomerStep === 'scan_passport') && (
              <div className="space-y-6">
                
                {/* IDLE DROPZONE STATE */}
                {scanningState === 'idle' && (
                  <div className="space-y-4 text-xs text-left">
                    {addCustomerStep === 'scan_cin' ? (
                      /* DUAL FRONT AND BACK WORKSPACE */
                      <div className="space-y-4">
                        <p className="text-slate-350 leading-relaxed text-[11.5px]">
                          {lang === 'ar' 
                            ? 'يرجى تحميل أو تصوير الجهة الأمامية والخلفية لبطاقة التعريف الوطنية المغربية للتحقق بالذكاء الاصطناعي.'
                            : 'Please upload or capture photos of both the Front (Recto) and Back (Verso) of the Moroccan National Identity Card (CIN) for full multimodal AI OCR extraction.'}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* FRONT ASPECT */}
                          <div className={`p-4 rounded-2xl border ${cinFrontImage ? 'bg-indigo-950/10 border-indigo-500/40 shadow-sm' : 'bg-slate-900/40 border-slate-800'} flex flex-col justify-between h-56 transition-all relative overflow-hidden group`}>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[11px] font-bold text-slate-200 flex items-center gap-1.5 font-mono">
                                <span className={`w-2 h-2 rounded-full ${cinFrontImage ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                                {lang === 'ar' ? 'واجهة بطاقة التعريف (Front)' : 'CIN PHOTO - FRONT (RECTO)'}
                              </span>
                              {cinFrontImage && (
                                <button 
                                  type="button"
                                  onClick={() => setCinFrontImage(null)}
                                  className="text-[10px] font-black text-red-400 bg-red-450/15 hover:bg-red-500 hover:text-white px-2 py-0.5 rounded-lg transition-colors cursor-pointer"
                                >
                                  {lang === 'ar' ? 'تغيير' : 'Reset'}
                                </button>
                              )}
                            </div>

                            {cinFrontImage ? (
                              <div className="flex-1 rounded-xl overflow-hidden relative border border-slate-800 bg-slate-950 flex items-center justify-center">
                                <img src={cinFrontImage} alt="CIN Front" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                  <span className="text-[10px] bg-slate-900/95 text-indigo-300 font-bold px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1.5 shadow">
                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-450" />
                                    {lang === 'ar' ? 'الجهة الأمامية جاهزة' : 'Front Card Ready'}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex-1 border border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center p-3 text-center space-y-3 bg-[#0c0d14]/40">
                                <div className="p-2 bg-slate-850 text-slate-450 rounded-xl">
                                  <ScanFace className="w-6 h-6 animate-pulse" />
                                </div>
                                <span className="text-[10px] text-slate-400 leading-normal px-2">
                                  {lang === 'ar' ? 'سحب صورة الواجهة أو اختيار طريقة إدخال' : 'Set or snap front identity layout aspect'}
                                </span>
                                <div className="flex gap-2 w-full pt-1">
                                  {/* File Upload input wrapping label */}
                                  <label className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold py-1.8 rounded-lg transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 border border-slate-700/60 hover:scale-[1.01]">
                                    <Upload className="w-3 h-3" />
                                    <span>{lang === 'ar' ? 'ملف' : 'Upload File'}</span>
                                    <input 
                                      type="file" 
                                      accept="image/*" 
                                      onChange={(e) => handleCinFileUpload(e, 'front')} 
                                      className="hidden" 
                                    />
                                  </label>

                                  {/* Camera capture trigger */}
                                  <button
                                    type="button"
                                    onClick={() => startCamera('front')}
                                    className="flex-1 bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white text-[10px] font-bold py-1.8 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-indigo-505/30 hover:scale-[1.01]"
                                  >
                                    <Camera className="w-3 h-3" />
                                    <span>{lang === 'ar' ? 'كاميرا' : 'Take Photo'}</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* BACK ASPECT */}
                          <div className={`p-4 rounded-2xl border ${cinBackImage ? 'bg-indigo-950/10 border-indigo-500/40 shadow-sm' : 'bg-slate-900/40 border-slate-800'} flex flex-col justify-between h-56 transition-all relative overflow-hidden group`}>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[11px] font-bold text-slate-200 flex items-center gap-1.5 font-mono">
                                <span className={`w-2 h-2 rounded-full ${cinBackImage ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                                {lang === 'ar' ? 'الظهر / رمز شريط (Back)' : 'CIN PHOTO - BACK (VERSO)'}
                              </span>
                              {cinBackImage && (
                                <button 
                                  type="button"
                                  onClick={() => setCinBackImage(null)}
                                  className="text-[10px] font-black text-red-400 bg-red-450/15 hover:bg-red-500 hover:text-white px-2 py-0.5 rounded-lg transition-colors cursor-pointer"
                                >
                                  {lang === 'ar' ? 'تغيير' : 'Reset'}
                                </button>
                              )}
                            </div>

                            {cinBackImage ? (
                              <div className="flex-1 rounded-xl overflow-hidden relative border border-slate-800 bg-slate-950 flex items-center justify-center">
                                <img src={cinBackImage} alt="CIN Back" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                  <span className="text-[10px] bg-slate-900/95 text-indigo-300 font-bold px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1.5 shadow">
                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-450" />
                                    {lang === 'ar' ? 'الجهة الخلفية جاهزة' : 'Back Card Ready'}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex-1 border border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center p-3 text-center space-y-3 bg-[#0c0d14]/40">
                                <div className="p-2 bg-slate-850 text-slate-450 rounded-xl">
                                  <ScanFace className="w-6 h-6 animate-pulse" />
                                </div>
                                <span className="text-[10px] text-slate-400 leading-normal px-2">
                                  {lang === 'ar' ? 'سحب صورة الظهر أو اختيار طريقة إدخال' : 'Set or snap back identity layout aspect'}
                                </span>
                                <div className="flex gap-2 w-full pt-1">
                                  {/* File Upload input wrapping label */}
                                  <label className="flex-1 bg-slate-800 hover:bg-slate-705 text-slate-200 text-[10px] font-bold py-1.8 rounded-lg transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 border border-slate-700/60 hover:scale-[1.01]">
                                    <Upload className="w-3 h-3" />
                                    <span>{lang === 'ar' ? 'ملف' : 'Upload File'}</span>
                                    <input 
                                      type="file" 
                                      accept="image/*" 
                                      onChange={(e) => handleCinFileUpload(e, 'back')} 
                                      className="hidden" 
                                    />
                                  </label>

                                  {/* Camera capture trigger */}
                                  <button
                                    type="button"
                                    onClick={() => startCamera('back')}
                                    className="flex-1 bg-indigo-600/15 hover:bg-indigo-650 text-indigo-400 hover:text-white text-[10px] font-bold py-1.8 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-indigo-505/30 hover:scale-[1.01]"
                                  >
                                    <Camera className="w-3 h-3" />
                                    <span>{lang === 'ar' ? 'كاميرا' : 'Take Photo'}</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                        </div>

                        {/* Combined triggers */}
                        <div className="space-y-4 pt-3 border-t border-slate-800/80">
                          
                          <button
                            type="button"
                            onClick={() => runCustomerScanner('cin')}
                            className={`w-full py-3.5 rounded-2xl text-xs font-black flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg tracking-wide ${
                              (cinFrontImage || cinBackImage)
                                ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 hover:scale-[1.01] text-white active:scale-[0.99] border-none'
                                : 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-850'
                            }`}
                            disabled={!cinFrontImage && !cinBackImage}
                          >
                            <Sparkles className="w-4 h-4 text-indigo-350 animate-pulse" />
                            <span>
                              {lang === 'ar' 
                                ? 'تشغيل البارسر الذكي لاستخراج وتحليل الهوية الثنائية' 
                                : 'Trigger Dual-Side Gemini Vision OCR Parser'}
                            </span>
                          </button>

                          {/* Quick simulator demo buttons */}
                          <div className="text-center pt-2 border-t border-slate-805/30">
                            <span className="text-[10px] text-slate-400 block mb-2 uppercase tracking-wide font-bold">Use Presets to Simulate Immediately</span>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setCinFrontImage("https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&auto=format&fit=crop&q=80");
                                  setCinBackImage("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&auto=format&fit=crop&q=80");
                                  runCustomerScanner('cin');
                                }}
                                className="bg-indigo-600/10 hover:bg-indigo-600 hover:text-white border border-indigo-505/20 text-indigo-400 font-bold p-2 text-center rounded-xl cursor-pointer transition-all text-[10px] hover:scale-[1.01]"
                              >
                                📥 Moroccan ID Deck (Yassine Benali)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCinFrontImage("https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&auto=format&fit=crop&q=80");
                                  setCinBackImage("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&auto=format&fit=crop&q=80");
                                  runCustomerScanner('cin');
                                }}
                                className="bg-purple-600/10 hover:bg-purple-600 hover:text-white border border-purple-505/20 text-purple-400 font-bold p-2 text-center rounded-xl cursor-pointer transition-all text-[10px] hover:scale-[1.01]"
                              >
                                📥 French License Deck (Marie Dubois)
                              </button>
                            </div>
                          </div>

                        </div>

                      </div>
                    ) : (
                      /* PASSPORT ORIGINAL FLOW */
                      <>
                        <p className="text-slate-350 leading-relaxed text-[11px]">
                          Drop or select your client identity card image. The system uses high-precision OCR vision models to extract legal names, license ID thresholds, and automatically verify active region records.
                        </p>

                        <div 
                          onClick={() => runCustomerScanner('passport')}
                          className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 bg-slate-900/40 hover:bg-slate-950/30 rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 group relative"
                        >
                          <div className="w-12 h-12 bg-indigo-650/15 text-indigo-400 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                            <Upload className="w-6 h-6 animate-pulse" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">
                              {lang === 'ar' ? 'اسحب صورة بطاقة الهوية / جواز السفر هنا' : 'Drag & Drop document image here'}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-1">
                              Supports PNG, JPEG, TIFF high-res files (Max 5MB)
                            </p>
                          </div>
                        </div>

                        {/* Pre-built instant simulation buttons */}
                        <div className="space-y-2 pt-2 border-t border-slate-800/60 text-center">
                          <span className="text-[10px] text-indigo-400 uppercase font-black tracking-widest block mb-2">Simulate With High-Fidelity Mock Documents</span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => runCustomerScanner('passport')}
                              className="bg-teal-650/10 hover:bg-teal-605 hover:text-white border border-teal-505/30 hover:border-transparent text-teal-400 font-bold p-3 text-center rounded-xl cursor-pointer transition-all duration-150"
                            >
                              🌍 European Biometric Passport Sample (Amine Alami)
                            </button>
                            <button
                              type="button"
                              onClick={() => runCustomerScanner('passport')}
                              className="bg-indigo-650/10 hover:bg-indigo-605 hover:text-white border border-indigo-505/30 hover:border-transparent text-indigo-400 font-bold p-3 text-center rounded-xl cursor-pointer transition-all duration-150"
                            >
                              🌍 Morocco National Pass Standard (Fatima Zahra)
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* SCANNING ACTIVE STATE */}
                {scanningState === 'scanning' && (
                  <div className="space-y-5">
                    
                    {/* Visual Card Hologram Scanner */}
                    <div className="relative border border-slate-800 bg-[#0c0d14] h-48 rounded-2xl overflow-hidden flex flex-col justify-center items-center shadow-inner">
                      
                      {/* Scrolling neon sweeping laser line */}
                      <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-450 to-transparent shadow-[0_0_12px_#6366f1] animate-bounce" style={{ top: "45%", animationDuration: "2.2s" }}></div>
                      
                      <div className="flex flex-col items-center gap-2 relative z-10">
                        <ScanFace className="w-12 h-12 text-indigo-400 animate-pulse" />
                        <span className="font-mono text-xs text-indigo-300 font-bold animate-pulse tracking-widest pl-1">
                          CONVERTING MULTIMODAL SENSORS...
                        </span>
                      </div>
                    </div>

                    {/* Simulated terminal logs monitor screen */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-[9px] text-slate-350 text-left space-y-1 h-32 overflow-y-auto shadow-inner leading-relaxed">
                      {scannerLogs.map((log, idx) => (
                        <div key={idx} className={`${idx === scannerLogs.length - 1 ? 'text-indigo-400 font-bold animate-pulse' : 'text-emerald-400/90'}`}>
                          {log}
                        </div>
                      ))}
                    </div>

                    <p className="text-center text-[10.5px] text-slate-450 italic">
                      Please hold on while DriveOS dynamic OCR parser decodes the image coordinates...
                    </p>
                  </div>
                )}

                {/* SCANNING COMPLETED AND READY FOR CONFIRMATION */}
                {scanningState === 'completed' && scannedTempData && (
                  <div className="space-y-4 text-xs text-left animate-fade-in">
                    
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-450 shrink-0" />
                      <div>
                        <h5 className="font-bold text-emerald-400">Gemini Vision OCR Decrypted!</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">Please review the parsed parameters before saving to database registries.</p>
                      </div>
                    </div>

                    {/* Parsed Fields display container */}
                    <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900/50 space-y-3">
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-slate-400 block mb-0.5 text-[10px]">First Name</label>
                          <input
                            type="text"
                            value={scannedTempData.firstName}
                            onChange={(e) => setScannedTempData({ ...scannedTempData, firstName: e.target.value })}
                            className="w-full bg-slate-850 p-2 rounded text-white font-bold"
                          />
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-0.5 text-[10px]">Last Name</label>
                          <input
                            type="text"
                            value={scannedTempData.lastName}
                            onChange={(e) => setScannedTempData({ ...scannedTempData, lastName: e.target.value })}
                            className="w-full bg-slate-850 p-2 rounded text-white font-bold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-slate-400 block mb-0.5 text-[10px]">Extractor Email</label>
                          <input
                            type="email"
                            value={scannedTempData.email}
                            onChange={(e) => setScannedTempData({ ...scannedTempData, email: e.target.value })}
                            className="w-full bg-slate-850 p-2 rounded text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-0.5 text-[10px]">Active Contact</label>
                          <input
                            type="text"
                            value={scannedTempData.phone}
                            onChange={(e) => setScannedTempData({ ...scannedTempData, phone: e.target.value })}
                            className="w-full bg-slate-850 p-2 rounded text-white font-mono font-bold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-slate-400 block mb-0.5 text-[10px]">Parsed License Number</label>
                          <input
                            type="text"
                            value={scannedTempData.licenseNumber}
                            onChange={(e) => setScannedTempData({ ...scannedTempData, licenseNumber: e.target.value })}
                            className="w-full bg-slate-850 p-2 rounded text-white font-mono font-bold"
                          />
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-0.5 text-[10px]">City Origin</label>
                          <input
                            type="text"
                            value={scannedTempData.city}
                            onChange={(e) => setScannedTempData({ ...scannedTempData, city: e.target.value })}
                            className="w-full bg-slate-850 p-2 rounded text-white"
                          />
                        </div>
                      </div>

                      {/* Display Assessed risk level score in bar */}
                      <div className="pt-2">
                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                          <span>AI Predicted Risk Matrix Verdict</span>
                          <span className="font-bold text-emerald-400 font-mono">Confidence Level Low (12%)</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full" style={{ width: '12%' }}></div>
                        </div>
                      </div>

                    </div>

                    {/* Commit actions */}
                    <div className="flex gap-3 pt-3 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => {
                          handleAddNewCustomerDetailed(
                            scannedTempData.firstName || "",
                            scannedTempData.lastName || "",
                            scannedTempData.email || "",
                            scannedTempData.phone || "",
                            scannedTempData.city || "",
                            scannedTempData.licenseNumber || "",
                            scannedTempData.riskScore || 10,
                            scannedTempData.isBlacklisted || false
                          );
                          setShowAddCustomerChoices(false);
                          setScanningState('idle');
                          setScannedTempData(null);
                          setCinFrontImage(null);
                          setCinBackImage(null);
                        }}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-550 py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer shadow-md text-center"
                      >
                        ✓ Confirm and Register Scanned Client
                      </button>
                      <button
                        type="button"
                        onClick={() => setScanningState('idle')}
                        className="bg-slate-800 text-slate-300 px-4 rounded-xl hover:bg-slate-705 text-xs cursor-pointer"
                      >
                        Scan New Page
                      </button>
                    </div>

                  </div>
                )}

                {/* Global Back / Reset footer buttons */}
                {scanningState === 'idle' && (
                  <div className="flex justify-end pt-3 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setAddCustomerStep('choice')}
                      className="bg-slate-800 text-slate-300 px-5 py-2 rounded-xl hover:bg-slate-700 text-xs cursor-pointer"
                    >
                      ← Back to Modes
                    </button>
                  </div>
                )}

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
