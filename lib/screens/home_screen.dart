
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:petnest/data/mock_data.dart';
import 'package:petnest/models/service_data.dart';
import 'package:petnest/widgets/product_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final bestsellers = mockProducts
        .where((p) =>
            ['Food & Treats', 'Toys', 'Pharmacy'].contains(p.category))
        .take(4)
        .toList();

    return SingleChildScrollView(
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _buildSearchBar(),
            const SizedBox(height: 24),
            _buildOfferCarousel(),
            const SizedBox(height: 24),
            _buildServicesSection(context),
            const SizedBox(height: 24),
            _buildBestsellersSection(bestsellers),
          ],
        ),
      ),
    );
  }
  
  Widget _buildSearchBar() {
    return TextField(
      decoration: InputDecoration(
        hintText: "Search 'dog food' or 'grooming'...",
        prefixIcon: const Icon(Icons.search),
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide.none,
        ),
      ),
    );
  }

  Widget _buildOfferCarousel() {
    return AspectRatio(
      aspectRatio: 2 / 1,
      child: Container(
        decoration: BoxDecoration(
          color: Colors.cyan[100],
          borderRadius: BorderRadius.circular(16),
          image: const DecorationImage(
            image: NetworkImage('https://placehold.co/600x300/E0F2FE/0891B2?text=50%25+OFF%0APet+Food'),
            fit: BoxFit.cover,
          ),
        ),
      ),
    );
  }

  Widget _buildServicesSection(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text('Services near you', style: Theme.of(context).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold)),
            TextButton(
              onPressed: () { /* Navigate to all services */ },
              child: const Text('SEE ALL'),
            ),
          ],
        ),
        const SizedBox(height: 8),
        SizedBox(
          height: 180,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            itemCount: mockServices.length,
            itemBuilder: (context, index) {
              return ServiceCard(service: mockServices[index]);
            },
          ),
        ),
      ],
    );
  }

   Widget _buildBestsellersSection(List<dynamic> bestsellers) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Bestsellers', style: Theme.of(context).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold)),
        const SizedBox(height: 16),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            crossAxisSpacing: 16,
            mainAxisSpacing: 16,
            childAspectRatio: 0.65,
          ),
          itemCount: bestsellers.length,
          itemBuilder: (context, index) {
            return ProductCard(product: bestsellers[index]);
          },
        ),
      ],
    );
  }
}

class ServiceCard extends StatelessWidget {
  final ServiceData service;
  const ServiceCard({super.key, required this.service});

  @override
  Widget build(BuildContext context) {
    final Map<String, String> iconMap = {
      'video': 'assets/icons/video.svg',
      'paw_print': 'assets/icons/paw_print.svg',
      'user': 'assets/icons/user.svg',
      'home': 'assets/icons/home.svg',
    };
    final iconPath = iconMap[service.icon] ?? 'assets/icons/paw_print.svg';

    return Container(
      width: 150,
      margin: const EdgeInsets.only(right: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: Colors.grey.withOpacity(0.1),
            spreadRadius: 1,
            blurRadius: 5,
          )
        ],
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.spaceAround,
        children: [
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.blue[100],
              shape: BoxShape.circle,
            ),
            child: SvgPicture.asset(iconPath, width: 24, height: 24, colorFilter: ColorFilter.mode(Colors.blue[600]!, BlendMode.srcIn)),
          ),
          Text(service.name, textAlign: TextAlign.center, style: const TextStyle(fontWeight: FontWeight.bold)),
          Text(service.duration, style: const TextStyle(fontSize: 12, color: Colors.grey)),
          ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              minimumSize: const Size(0, 36)
            ),
            child: Text('Book ₹${service.price.toInt()}'),
          ),
        ],
      ),
    );
  }
}
