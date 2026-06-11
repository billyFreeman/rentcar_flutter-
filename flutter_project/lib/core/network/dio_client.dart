import 'package:dio/dio.dart';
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
          // 1. Retrieve the Tenant Info and Auth Token from Secure Storage
          final token = await _storage.read(key: 'access_token');
          final tenant = await _storage.read(key: 'tenant_slug');

          if (token != null) {
            options.headers['Authorization'] = 'Bearer $token';
          }

          if (tenant != null) {
            // Respect Multi-tenancy
            options.headers['X-Tenant-Domain'] = tenant;
          }

          return handler.next(options);
        },
        onResponse: (response, handler) {
          return handler.next(response);
        },
        onError: (DioException error, handler) async {
          // Handle 401 Unauthorized - Token Expiry / Refresh Token Flow
          if (error.response?.statusCode == 401) {
            final refreshToken = await _storage.read(key: 'refresh_token');
            if (refreshToken != null) {
              try {
                // Attempt token refresh
                final refreshResponse = await dio.post(
                  '/auth/refresh',
                  data: {'refresh_token': refreshToken},
                );

                if (refreshResponse.statusCode == 200) {
                  final newAccessToken = refreshResponse.data['data']['access_token'];
                  await _storage.write(key: 'access_token', value: newAccessToken);

                  // Clone the failed request and retry with the updated token
                  final clonedRequest = error.requestOptions;
                  clonedRequest.headers['Authorization'] = 'Bearer $newAccessToken';

                  final retryResponse = await dio.fetch(clonedRequest);
                  return handler.resolve(retryResponse);
                }
              } catch (_) {
                // Refresh failed; clear cache, tokens, and redirect user to log in
                await _storage.deleteAll();
              }
            }
          }
          return handler.next(error);
        },
      ),
    );
  }
}
