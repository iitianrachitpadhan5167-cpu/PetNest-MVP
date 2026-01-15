
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:google_fonts/google_fonts.dart';

import 'package:petnest/providers/cart_provider.dart';
import 'package:petnest/providers/user_provider.dart';
import 'package:petnest/screens/start_screen.dart';
import 'package:petnest/screens/login_screen.dart';
import 'package:petnest/screens/signup_screen.dart';
import 'package:petnest/screens/customer_shell.dart';
import 'package:petnest/screens/shop_screen.dart';
import 'package:petnest/screens/services_screen.dart';
import 'package:petnest/screens/pets_screen.dart';
import 'package:petnest/screens/profile_screen.dart';
import 'package:petnest/screens/cart_screen.dart';

void main() {
  runApp(const PetNestApp());
}

class PetNestApp extends StatelessWidget {
  const PetNestApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (context) => UserProvider()),
        ChangeNotifierProvider(create: (context) => CartProvider()),
      ],
      child: MaterialApp(
        title: 'PetNest',
        theme: ThemeData(
          primarySwatch: Colors.blue,
          scaffoldBackgroundColor: const Color(0xFFF8F9FA),
          textTheme: GoogleFonts.poppinsTextTheme(
            Theme.of(context).textTheme,
          ),
          appBarTheme: const AppBarTheme(
            backgroundColor: Colors.white,
            elevation: 0,
            iconTheme: IconThemeData(color: Colors.black87),
            titleTextStyle: TextStyle(
              color: Colors.black87,
              fontSize: 20,
              fontWeight: FontWeight.bold,
            ),
          ),
          elevatedButtonTheme: ElevatedButtonThemeData(
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.blue[600],
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
              textStyle: const TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
        ),
        debugShowCheckedModeBanner: false,
        initialRoute: '/',
        routes: {
          '/': (context) => const StartScreen(),
          '/login': (context) => const LoginScreen(),
          '/signup': (context) => const SignUpScreen(),
          '/app': (context) => const CustomerShell(),
          '/app/shop': (context) => const ShopScreen(),
          '/app/services': (context) => const ServicesScreen(),
          '/app/pets': (context) => const PetsScreen(),
          '/app/profile': (context) => const ProfileScreen(),
          '/app/cart': (context) => const CartScreen(),
        },
      ),
    );
  }
}
