import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/domain/user_model.dart';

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
        if (!isAuthenticated) {
          return loggingIn ? null : '/login';
        }
        if (loggingIn) {
          return '/dashboard';
        }
        return null;
      },
      routes: [
        // Out of Dashboard Routes
        GoRoute(
          path: '/login',
          builder: (context, state) => const Placeholder(child: Text('Login Screen')),
        ),
        GoRoute(
          path: '/register',
          builder: (context, state) => const Placeholder(child: Text('Register Screen')),
        ),

        // Navigation Shell for Dashboard & Multi-module Launcher
        ShellRoute(
          navigatorKey: shellNavigatorKey,
          builder: (context, state, child) {
            return Scaffold(
              body: SafeArea(child: child),
              // Interactive multi-device layout handled at screen body level
            );
          },
          routes: [
            GoRoute(
              path: '/dashboard',
              builder: (context, state) => const Placeholder(child: Text('Dashboard Home')),
            ),
            GoRoute(
              path: '/dashboard/fleet',
              builder: (context, state) => const Placeholder(child: Text('Fleet List Screen')),
            ),
            GoRoute(
              path: '/dashboard/fleet/:id',
              builder: (context, state) {
                final id = state.pathParameters['id'] ?? '';
                return Placeholder(child: Text('Vehicle Detail Profile: $id'));
              },
            ),
            GoRoute(
              path: '/dashboard/customers',
              builder: (context, state) => const Placeholder(child: Text('Customer List Screen')),
            ),
            GoRoute(
              path: '/dashboard/reservations',
              builder: (context, state) => const Placeholder(child: Text('Reservations Module')),
            ),
            GoRoute(
              path: '/dashboard/contracts',
              builder: (context, state) => const Placeholder(child: Text('Contracts Archive')),
            ),
            GoRoute(
              path: '/dashboard/payments',
              builder: (context, state) => const Placeholder(child: Text('Payments Ledger')),
            ),
            GoRoute(
              path: '/dashboard/tracking',
              builder: (context, state) => const Placeholder(child: Text('GPS & Telematics')),
            ),
            GoRoute(
              path: '/dashboard/settings',
              builder: (context, state) => const Placeholder(child: Text('Settings Panel')),
            ),
          ],
        ),
      ],
    );
  }
}
