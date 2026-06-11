import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class DriveOSTheme {
  DriveOSTheme._();

  // Typography Settings
  static final _baseTextTheme = GoogleFonts.geistTextTheme();
  static final _monoTextTheme = GoogleFonts.geistMonoTextTheme();

  // Exact Hex conversions from OKLCH specifications
  // LIGHT MODE
  static const Color lightBg = Color(0xFFF4F6FA);
  static const Color lightForeground = Color(0xFF1E2330);
  static const Color lightCard = Color(0xFFFEFEFE);
  static const Color lightPrimary = Color(0xFF3355CC);
  static const Color lightSecondary = Color(0xFFF0F2F5);
  static const Color lightSecondaryFg = Color(0xFF30364A);
  static const Color lightBorder = Color(0xFFE2E4EA);
  static const Color lightMutedFg = Color(0xFF7A7F91);
  static const Color lightDestructive = Color(0xFFD1453B);

  // DARK MODE
  static const Color darkBg = Color(0xFF0E1118);
  static const Color darkForeground = Color(0xFFF5F6FA);
  static const Color darkCard = Color(0xFF1A1E2A);
  static const Color darkPrimary = Color(0xFF4F7CE6);
  static const Color darkSecondary = Color(0xFF262D3E);
  static const Color darkBorder = Color(0xFF293045);
  static const Color darkMutedFg = Color(0xFF969BAD);
  static const Color darkDestructive = Color(0xFFD1453B);

  // Semantic Accents
  static const Color successColor = Color(0xFF10B981);
  static const Color warningColor = Color(0xFFF59E0B);
  static const Color infoColor = Color(0xFF3B82F6);

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      scaffoldBackgroundColor: lightBg,
      primaryColor: lightPrimary,
      colorScheme: const ColorScheme.light(
        primary: lightPrimary,
        secondary: lightSecondary,
        surface: lightCard,
        error: lightDestructive,
        onPrimary: Colors.white,
        onSecondary: lightSecondaryFg,
        onSurface: lightForeground,
        onError: Colors.white,
      ),
      cardTheme: CardTheme(
        color: lightCard,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: lightBorder, width: 1),
        ),
      ),
      textTheme: _baseTextTheme.apply(
        bodyColor: lightForeground,
        displayColor: lightForeground,
      ),
      dividerColor: lightBorder,
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: lightBorder),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: lightBorder),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: lightPrimary, width: 2),
        ),
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      scaffoldBackgroundColor: darkBg,
      primaryColor: darkPrimary,
      colorScheme: const ColorScheme.dark(
        primary: darkPrimary,
        secondary: darkSecondary,
        surface: darkCard,
        error: darkDestructive,
        onPrimary: Colors.white,
        onSecondary: Colors.white,
        onSurface: darkForeground,
        onError: Colors.white,
      ),
      cardTheme: CardTheme(
        color: darkCard,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: darkBorder, width: 1),
        ),
      ),
      textTheme: _baseTextTheme.apply(
        bodyColor: darkForeground,
        displayColor: darkForeground,
      ),
      dividerColor: darkBorder,
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: darkCard,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: darkBorder),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: darkBorder),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: darkPrimary, width: 2),
        ),
      ),
    );
  }
}
