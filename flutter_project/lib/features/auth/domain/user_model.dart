import 'package:freezed_annotation/freezed_annotation.dart';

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
}

@freezed
class AuthPayload with _$AuthPayload {
  const factory AuthPayload({
    required String accessToken,
    required String refreshToken,
    required User user,
  }) = _AuthPayload;

  factory AuthPayload.fromJson(Map<String, dynamic> json) => _$AuthPayloadFromJson(json);
}
