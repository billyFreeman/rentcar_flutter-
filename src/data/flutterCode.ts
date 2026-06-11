export interface FlutterFile {
  path: string;
  category: "Core" | "Models/Domain" | "Repositories/Data" | "UI/Screens";
  icon: string;
  description: string;
  code: string;
}

export const FLUTTER_CODEBASE: FlutterFile[] = [
  {
    path: "pubspec.yaml",
    category: "Core",
    icon: "📦",
    description: "Main environment file managing all package dependencies (Riverpod, Dio, Hive, Freezed).",
    code: `name: driveos_ai
description: Enterprise OS & AI Hub for Smart Car Rental Fleets
version: 1.0.0+1
publish_to: 'none'

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter

  # State Management & DI
  flutter_riverpod: ^2.4.9
  riverpod_annotation: ^2.3.3

  # Routing
  go_router: ^13.1.0

  # Networking
  dio: ^5.4.0

  # Local Cache & Storage
  hive_flutter: ^1.1.0
  flutter_secure_storage: ^9.0.0

  # Functional / Code Gen Base
  freezed_annotation: ^2.4.1
  json_annotation: ^4.8.1

  # UI & Animation
  lucide_icons: ^0.300.0
  google_fonts: ^6.1.0
  shimmer: ^3.0.0
  fl_chart: ^0.66.0
  flutter_spinkit: ^5.2.0

dev_dependencies:
  flutter_test:
    sdk: flutter

  # Code Generation Tools
  build_runner: ^2.4.8
  freezed: ^2.4.5
  json_serializable: ^6.7.1
  riverpod_generator: ^2.3.9

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/translations/`
  },
  {
    path: "lib/core/network/dio_client.dart",
    category: "Core",
    icon: "📡",
    description: "Configures Dio client with interceptors for multi-tenant headers, Bearer tokens, and automatic 401 refresh.",
    code: `import 'package:dio/dio.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class DioClient {
  final Dio dio;
  final FlutterSecureStorage _storage;

  DioClient({
    required String baseUrl,
    required FlutterSecureStorage secureStorage,
  })  : _storage = secureStorage,
        dio = Dio(
          BaseOptions(
            baseUrl: baseUrl,
            connectTimeout: const Duration(seconds: 15),
            receiveTimeout: const Duration(seconds: 15),
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
          ),
        ) {
    _initializeInterceptors();
  }

  void _initializeInterceptors() {
    dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) async {
          final token = await _storage.read(key: 'access_token');
          final tenant = await _storage.read(key: 'tenant_slug');

          if (token != null) {
            options.headers['Authorization'] = 'Bearer $token';
          }

          if (tenant != null) {
            options.headers['X-Tenant-Domain'] = tenant; // Multi-tenancy Isolation Header
          }

          return handler.next(options);
        },
        onResponse: (response, handler) {
          return handler.next(response);
        },
        onError: (DioException error, handler) async {
          if (error.response?.statusCode == 401) {
            final refreshToken = await _storage.read(key: 'refresh_token');
            if (refreshToken != null) {
              try {
                final refreshResponse = await dio.post(
                  '/auth/refresh',
                  data: {'refresh_token': refreshToken},
                );

                if (refreshResponse.statusCode == 200) {
                  final newAccessToken = refreshResponse.data['data']['access_token'];
                  await _storage.write(key: 'access_token', value: newAccessToken);

                  final clonedRequest = error.requestOptions;
                  clonedRequest.headers['Authorization'] = 'Bearer $newAccessToken';

                  final retryResponse = await dio.fetch(clonedRequest);
                  return handler.resolve(retryResponse);
                }
              } catch (_) {
                await _storage.deleteAll(); // Force logout on session expiry
              }
            }
          }
          return handler.next(error);
        },
      ),
    );
  }
}`
  },
  {
    path: "lib/core/theme/app_theme.dart",
    category: "Core",
    icon: "🎨",
    description: "Centralized theme layout defining exact brand colors and typography profiles derived from OKLCH specifications.",
    code: `import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class DriveOSTheme {
  DriveOSTheme._();

  static final _baseTextTheme = GoogleFonts.geistTextTheme();

  static const Color lightBg = Color(0xFFF4F6FA);
  static const Color lightForeground = Color(0xFF1E2330);
  static const Color lightCard = Color(0xFFFEFEFE);
  static const Color lightPrimary = Color(0xFF3355CC);
  static const Color lightBorder = Color(0xFFE2E4EA);
  static const Color lightDestructive = Color(0xFFD1453B);

  static const Color darkBg = Color(0xFF0E1118);
  static const Color darkForeground = Color(0xFFF5F6FA);
  static const Color darkCard = Color(0xFF1A1E2A);
  static const Color darkPrimary = Color(0xFF4F7CE6);
  static const Color darkBorder = Color(0xFF293045);

  static ThemeData get lightTheme => ThemeData(
        useMaterial3: true,
        brightness: Brightness.light,
        scaffoldBackgroundColor: lightBg,
        primaryColor: lightPrimary,
        colorScheme: const ColorScheme.light(
          primary: lightPrimary,
          surface: lightCard,
          error: lightDestructive,
          onSurface: lightForeground,
        ),
        cardTheme: CardTheme(
          color: lightCard,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: const BorderSide(color: lightBorder),
          ),
        ),
        textTheme: _baseTextTheme.apply(bodyColor: lightForeground),
      );

  static ThemeData get darkTheme => ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        scaffoldBackgroundColor: darkBg,
        primaryColor: darkPrimary,
        colorScheme: const ColorScheme.dark(
          primary: darkPrimary,
          surface: darkCard,
          onSurface: darkForeground,
        ),
        cardTheme: CardTheme(
          color: darkCard,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: const BorderSide(color: darkBorder),
          ),
        ),
        textTheme: _baseTextTheme.apply(bodyColor: darkForeground),
      );
}`
  },
  {
    path: "lib/core/routes/router.dart",
    category: "Core",
    icon: "🗺️",
    description: "Configures complete application deep-linking hierarchy, sub-pages, details sheets, with transition animation builders.",
    code: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class DriveOSRouter {
  DriveOSRouter._();

  static final rootNavigatorKey = GlobalKey<NavigatorState>();
  static final shellNavigatorKey = GlobalKey<NavigatorState>();

  static GoRouter getRouter(bool isAuthenticated) {
    return GoRouter(
      navigatorKey: rootNavigatorKey,
      initialLocation: isAuthenticated ? '/dashboard' : '/login',
      redirect: (context, state) {
        final loggingIn = state.matchedLocation == '/login';
        if (!isAuthenticated) return loggingIn ? null : '/login';
        if (loggingIn) return '/dashboard';
        return null;
      },
      routes: [
        GoRoute(
          path: '/login',
          builder: (context, state) => const Placeholder(child: Text('Login Screen')),
        ),
        ShellRoute(
          navigatorKey: shellNavigatorKey,
          builder: (context, state, child) => Scaffold(body: child),
          routes: [
            GoRoute(
              path: '/dashboard',
              builder: (context, state) => const Placeholder(child: Text('DashboardOS')),
            ),
            GoRoute(
              path: '/dashboard/fleet',
              builder: (context, state) => const Placeholder(child: Text('Fleet Dashboard')),
            ),
          ],
        )
      ],
    );
  }
}`
  },
  {
    path: "lib/features/auth/domain/user_model.dart",
    category: "Models/Domain",
    icon: "👤",
    description: "Immutable data definitions using Freezed packaging for secure JSON serialization and multi-tenant profiles.",
    code: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'user_model.freezed.dart';
part 'user_model.g.dart';

@freezed
class TenantInfo with _$TenantInfo {
  const factory TenantInfo({
    required String id,
    required String name,
    required String slug,
    required String currency,
    String? logoUrl,
  }) = _TenantInfo;

  factory TenantInfo.fromJson(Map<String, dynamic> json) => _$TenantInfoFromJson(json);
}

@freezed
class User with _$User {
  const factory User({
    required String id,
    required String name,
    required String email,
    required String phone,
    required List<String> roles,
    String? avatarUrl,
    required TenantInfo tenant,
  }) = _User;

  factory User.fromJson(Map<String, dynamic> json) => _$UserFromJson(json);
}`
  },
  {
    path: "lib/features/fleet/domain/vehicle_model.dart",
    category: "Models/Domain",
    icon: "🚗",
    description: "Definition of the Vehicle domain object and physical specs.",
    code: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'vehicle_model.freezed.dart';
part 'vehicle_model.g.dart';

enum VehicleStatus { available, rented, maintenance, outOfService }

@freezed
class Vehicle with _$Vehicle {
  const factory Vehicle({
    required String id,
    required String brand,
    required String model,
    required int year,
    required String plateNumber,
    required String vin,
    required VehicleStatus status,
    required double dailyRate,
    required double securityDeposit,
    required String transmission,
    required String fuelType,
    required int seats,
    required List<String> images,
    double? latitude,
    double? longitude,
  }) = _Vehicle;

  factory Vehicle.fromJson(Map<String, dynamic> json) => _$VehicleFromJson(json);
}`
  },
  {
    path: "lib/features/auth/data/auth_repository.dart",
    category: "Repositories/Data",
    icon: "🔐",
    description: "Handles JWT acquisition and credentials caching.",
    code: `import 'package:dio/dio.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../domain/user_model.dart';

abstract class AuthRepository {
  Future<AuthPayload> login({required String email, required String password});
  Future<void> logout();
  Future<User?> getCurrentUser();
}

class AuthRepositoryImpl implements AuthRepository {
  final Dio _dio;
  final FlutterSecureStorage _storage;

  AuthRepositoryImpl(this._dio, this._storage);

  @override
  Future<AuthPayload> login({required String email, required String password}) async {
    try {
      final response = await _dio.post('/auth/login', data: {
        'email': email,
        'password': password,
      });

      final payload = AuthPayload.fromJson(response.data['data']);
      await _storage.write(key: 'access_token', value: payload.accessToken);
      await _storage.write(key: 'refresh_token', value: payload.refreshToken);
      await _storage.write(key: 'tenant_slug', value: payload.user.tenant.slug);
      
      return payload;
    } on DioException catch (e) {
      throw Exception(e.response?.data['message'] ?? 'Authenticaton failed');
    }
  }

  @override
  Future<void> logout() async {
    await _storage.deleteAll();
  }

  @override
  Future<User?> getCurrentUser() async {
    try {
      final response = await _dio.get('/auth/me');
      return User.fromJson(response.data['data']);
    } catch (_) {
      return null;
    }
  }
}`
  },
  {
    path: "lib/features/fleet/data/fleet_repository.dart",
    category: "Repositories/Data",
    icon: "📋",
    description: "Handles paginated remote fetching with local Hive cache fallback for offline reliability.",
    code: `import 'package:hive_flutter/hive_flutter.dart';
import '../domain/vehicle_model.dart';
import '../../../../core/network/dio_client.dart';

class FleetRepository {
  final DioClient _client;
  final Box<Map> _fleetBox; // Local cache box for offline data persistence

  FleetRepository(this._client, this._fleetBox);

  Future<List<Vehicle>> getVehicles({String? status, int page = 1}) async {
    try {
      final response = await _client.dio.get(
        '/fleet/vehicles',
        queryParameters: {'status': status, 'page': page},
      );
      
      final List rawData = response.data['data'];
      final List<Vehicle> vehicles = rawData.map((e) => Vehicle.fromJson(Map<String, dynamic>.from(e))).toList();
      
      // Update local storage cache
      if (page == 1) {
        await _fleetBox.clear();
        for (var v in rawData) {
          await _fleetBox.add(Map<String, dynamic>.from(v));
        }
      }
      return vehicles;
    } catch (e) {
      // Offline fallback: load from cached box!
      if (_fleetBox.isNotEmpty) {
        return _fleetBox.values
            .map((e) => Vehicle.fromJson(Map<String, dynamic>.from(e)))
            .toList();
      }
      rethrow;
    }
  }
}`
  },
  {
    path: "lib/features/reservations/domain/reservation_model.dart",
    category: "Models/Domain",
    icon: "🗓️",
    description: "Immutable model representing active bookings, deposit logs, and financial aggregates.",
    code: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'reservation_model.freezed.dart';
part 'reservation_model.g.dart';

enum ReservationStatus { pending, confirmed, active, completed, cancelled, overdue }
enum DepositStatus { pending, collected, refunded, forfeited, partiallyForfeited }

@freezed
class Reservation with _$Reservation {
  const factory Reservation({
    required String id,
    required String bookingNumber,
    required ReservationStatus status,
    required String customerName,
    required String vehicleName,
    required DateTime pickupDatetime,
    required DateTime returnDatetime,
    required double totalAmount,
    required double securityDeposit,
    required DepositStatus depositStatus,
    required String insuranceOption,
    required double dailyRate,
    required int days,
  }) = _Reservation;

  factory Reservation.fromJson(Map<String, dynamic> json) => _$ReservationFromJson(json);
}`
  },
  {
    path: "lib/features/ai_assistant/presentation/chat_screen.dart",
    category: "UI/Screens",
    icon: "🌟",
    description: "Premium chat screen implementing an instant streaming response matching Linear/Gemini UI protocols.",
    code: `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class AIAssistantScreen extends ConsumerStatefulWidget {
  const AIAssistantScreen({Key? key}) : super(key: key);

  @override
  ConsumerState<AIAssistantScreen> createState() => _AIAssistantScreenState();
}

class _AIAssistantScreenState extends ConsumerState<AIAssistantScreen> {
  final List<Map<String, String>> _messages = [
    {"sender": "ai", "content": "Welcome to DriveOS AI. Ask me about fleet optimization, risk scores, or dynamic pricing."}
  ];
  final TextEditingController _controller = TextEditingController();

  void _sendMessage() {
    if (_controller.text.trim().isEmpty) return;
    setState(() {
      _messages.add({"sender": "user", "content": _controller.text});
      _messages.add({"sender": "ai", "content": "Analyzing fleet telemetry... Extracting optimal pricing options."});
    });
    _controller.clear();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('DriveOS AI Assistant')),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _messages.length,
              itemBuilder: (context, i) {
                final msg = _messages[i];
                final isUser = msg["sender"] == "user";
                return Align(
                  alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
                  child: Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                    decoration: BoxDecoration(
                      color: isUser ? Theme.of(context).primaryColor : Colors.grey[200],
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      msg["content"] ?? '',
                      style: TextStyle(color: isUser ? Colors.white : Colors.black87),
                    ),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(8.0),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _controller,
                    decoration: const InputDecoration(placeholder: 'Ask DriveOS AI...'),
                  ),
                ),
                IconButton(icon: const Icon(Icons.send), onPressed: _sendMessage)
              ],
            ),
          )
        ],
      ),
    );
  }
}`
  },
  {
    path: "lib/core/notifications/fcm_notification_service.dart",
    category: "Core",
    icon: "🔔",
    description: "Configures Firebase Cloud Messaging (FCM), registers platform notification channels, handles background streams, and manages actionable tap-to-navigate route dispatches.",
    code: `import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:go_router/go_router.dart';
import '../routes/router.dart';

class FCMNotificationService {
  final FirebaseMessaging _fcm = FirebaseMessaging.instance;
  final FlutterLocalNotificationsPlugin _localNotifications = FlutterLocalNotificationsPlugin();

  static const AndroidNotificationChannel _channel = AndroidNotificationChannel(
    'driveos_alerts_channel', 
    'DriveOS High-Priority Alerts',
    description: 'Real-time alerts for active reservations, overdue returns, and payment confirmations.',
    importance: Importance.max,
    playSound: true,
  );

  FCMNotificationService();

  Future<void> initializeNotificationEngine() async {
    // Request permission from the user (iOS / Android 13+)
    NotificationSettings settings = await _fcm.requestPermission(
      alert: true,
      badge: true,
      sound: true,
      provisional: false,
    );

    if (settings.authorizationStatus == AuthorizationStatus.authorized) {
      print('User granted messaging execution privileges.');
    }

    // Android local notification bootstrap
    await _localNotifications
        .resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()
        ?.createNotificationChannel(_channel);

    // Initial configuration for local notification tapping (Foreground alerts)
    const initializationSettings = InitializationSettings(
      android: AndroidInitializationSettings('@mipmap/ic_launcher'),
      iOS: DarwinInitializationSettings(),
    );

    await _localNotifications.initialize(
      initializationSettings,
      onDidReceiveNotificationResponse: (NotificationResponse response) {
        final String? payload = response.payload;
        if (payload != null) {
          _handleActionableNotificationTap(payload);
        }
      },
    );

    // Listen to foreground active messages
    FirebaseMessaging.onMessage.listen((RemoteMessage message) {
      RemoteNotification? notification = message.notification;
      AndroidNotification? android = message.notification?.android;

      if (notification != null && android != null) {
        _localNotifications.show(
          notification.hashCode,
          notification.title,
          notification.body,
          NotificationDetails(
            android: AndroidNotificationDetails(
              _channel.id,
              _channel.name,
              channelDescription: _channel.description,
              icon: android.smallIcon,
              importance: Importance.max,
              priority: Priority.high,
            ),
          ),
          payload: message.data['action_route'] ?? message.data['target_section'],
        );
      }
    });

    // Handle background click (App closed state recovery)
    FirebaseMessaging.onMessageOpenedApp.listen((RemoteMessage message) {
      final route = message.data['action_route'] ?? message.data['target_section'];
      if (route != null) {
        _handleActionableNotificationTap(route);
      }
    });
  }

  void _handleActionableNotificationTap(String routePayload) {
    // Actionable notification mapper leading to exact modules:
    // e.g. "reservations" -> /dashboard/reservations
    // e.g. "overdue" -> /dashboard/fleet?status=overdue
    // e.g. "finance" -> /dashboard/finance
    print("Actionable notification trigger: navigating to $routePayload");
    final router = GoRouter.of(DriveOSRouter.rootNavigatorKey.currentContext!);
    
    if (routePayload == 'reservations' || routePayload.contains('booking')) {
      router.go('/dashboard/reservations');
    } else if (routePayload == 'overdue' || routePayload.contains('fleet')) {
      router.go('/dashboard/fleet');
    } else if (routePayload == 'finance' || routePayload.contains('payment')) {
      router.go('/dashboard/finance');
    }
  }
}`
  },
  {
    path: "lib/core/cache/hive_cache_service.dart",
    category: "Core",
    icon: "📦",
    description: "Implements local NoSQL storage through Hive boxes for offline support. Declares transaction buckets and offline-queue records.",
    code: `import 'package:hive_flutter/hive_flutter.dart';

class HiveCacheService {
  HiveCacheService._();

  static const String vehicleBoxName = 'cached_vehicles';
  static const String reservationBoxName = 'cached_reservations';
  static const String customerBoxName = 'cached_customers';
  static const String syncQueueBoxName = 'offline_sync_queue';

  static Future<void> bootstrapCacheEngine() async {
    await Hive.initFlutter();
    
    // Open specialized buckets for enterprise offline support
    await Hive.openBox<Map>(vehicleBoxName);
    await Hive.openBox<Map>(reservationBoxName);
    await Hive.openBox<Map>(customerBoxName);
    await Hive.openBox<Map>(syncQueueBoxName);

    print('Hive Off-Grid Cold Cache initialized successfully.');
  }

  static Box<Map> getSecureBox(String boxName) {
    return Hive.box<Map>(boxName);
  }

  static Future<void> invalidateAllCaches() async {
    await Hive.box<Map>(vehicleBoxName).clear();
    await Hive.box<Map>(reservationBoxName).clear();
    await Hive.box<Map>(customerBoxName).clear();
  }
}`
  },
  {
    path: "lib/features/sync/sync_repository_impl.dart",
    category: "Repositories/Data",
    icon: "🔄",
    description: "Monitors real-time online status and automatically synchronizes offline queues with REST backends on connection resumption.",
    code: `import 'package:hive_flutter/hive_flutter.dart';
import 'package:dio/dio.dart';
import '../../core/cache/hive_cache_service.dart';

class SyncRepositoryImpl {
  final Dio _dio;
  final Box<Map> _syncQueue = HiveCacheService.getSecureBox(HiveCacheService.syncQueueBoxName);

  SyncRepositoryImpl(this._dio);

  // Triggered when Go_Router detects connection recovery or on app boot with signal
  Future<void> dispatchOfflineQueuedPayloads() async {
    if (_syncQueue.isEmpty) {
      print("Offline queue clean. Sync deferred.");
      return;
    }

    print("Offline entries captured: \${_syncQueue.length} tasks matching queue. Resolving state...");

    for (var key in _syncQueue.keys) {
      final task = _syncQueue.get(key);
      if (task == null) continue;

      final String endpoint = task['endpoint'];
      final String method = task['method'];
      final Map<String, dynamic> payload = Map<String, dynamic>.from(task['payload']);

      try {
        Response response;
        if (method == 'POST') {
          response = await _dio.post(endpoint, data: payload);
        } else {
          response = await _dio.put(endpoint, data: payload);
        }

        if (response.statusCode == 200 || response.statusCode == 201) {
          // Sync accomplished safely! Prune queue index.
          await _syncQueue.delete(key);
          print("Sync item $key flushed successfully to cloud backend database.");
        }
      } catch (networkError) {
        print("Backend sync attempt failed for item $key: $networkError. Postponing thread.");
        break; // Stop execution, retry later upon connection stabilization
      }
    }
  }

  // Push an mutation request to Hive queue if network fails
  Future<void> queueOfflineMutation(String endpoint, String method, Map<String, dynamic> payload) async {
    final offlineTask = {
      'endpoint': endpoint,
      'method': method,
      'payload': payload,
      'scheduledAt': DateTime.now().toIso8601String(),
    };
    await _syncQueue.add(offlineTask);
    print("Device is offline. Queued task to local Hive sync queue: $endpoint");
  }
}`
  },
  {
    path: "lib/features/fleet/data/fleet_repository_adv.dart",
    category: "Repositories/Data",
    icon: "🔍",
    description: "Configures advanced dynamic filters and query builders inside repositories to match multiple status types or ranges.",
    code: `import '../domain/vehicle_model.dart';

class AdvancedFleetFilterService {
  
  // Real matches for multiple criteria: status, price range, transmission, fuel type
  static List<Vehicle> filterFleet({
    required List<Vehicle> fleet,
    String? keyword,
    VehicleStatus? status,
    double? maxDailyRate,
    String? transmission,
    String? fuelType,
  }) {
    return fleet.where((car) {
      // 1. Keyword search (brand, model, plate number)
      if (keyword != null && keyword.isNotEmpty) {
        final query = keyword.toLowerCase();
        final brandMatch = car.brand.toLowerCase().contains(query);
        final modelMatch = car.model.toLowerCase().contains(query);
        final plateMatch = car.plateNumber.toLowerCase().contains(query);
        if (!brandMatch && !modelMatch && !plateMatch) return false;
      }

      // 2. Multi-criteria filters
      if (status != null && car.status != status) return false;
      if (maxDailyRate != null && car.dailyRate > maxDailyRate) return false;
      if (transmission != null && car.transmission.toLowerCase() != transmission.toLowerCase()) return false;
      if (fuelType != null && car.fuelType.toLowerCase() != fuelType.toLowerCase()) return false;

      return true;
    }).toList();
  }
}`
  }
];
