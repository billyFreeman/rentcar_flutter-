import 'package:freezed_annotation/freezed_annotation.dart';

part 'vehicle_model.freezed.dart';
part 'vehicle_model.g.dart';

enum VehicleStatus {
  available,
  rented,
  maintenance,
  outOfService
}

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
}
