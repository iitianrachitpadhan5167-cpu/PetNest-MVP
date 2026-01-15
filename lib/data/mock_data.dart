
import 'package:petnest/models/product.dart';
import 'package:petnest/models/service_data.dart';
import 'package:petnest/models/doctor.dart';
import 'package:petnest/models/user_booking.dart';

final List<Product> mockProducts = [
  // Pets for Purchase
  Product(id: 1, name: 'Simba', price: 25000, category: 'Pets', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80', listingType: 'buy', breed: 'Golden Retriever', age: '2 mos', gender: 'Male', verified: true, description: 'Simba is a playful and friendly Golden Retriever puppy...', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', advancePrice: 5000, breederInfo: {'name': 'Happy Paws Kennel', 'location': 'Koramangala, Bengaluru'}),
  Product(id: 2, name: 'Luna', price: 35000, category: 'Pets', image: 'https://images.unsplash.com/photo-154740713L9-3c921a66005c?w=400&q=80', listingType: 'buy', breed: 'Siberian Husky', age: '3 mos', gender: 'Female', verified: true, description: 'Luna is an energetic Siberian Husky with striking blue eyes...', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', advancePrice: 7000, breederInfo: {'name': 'Arctic Wonders Huskies', 'location': 'Whitefield, Bengaluru'}),
  // ... more pets ...
  
  // Food & Treats
  Product(id: 5, name: 'Royal Canin Adult Dry Dog Food', price: 2800, mrp: 3000, category: 'Food & Treats', image: 'https://placehold.co/200x200/FFFBEB/B45309?text=Pet+Food', brand: 'Royal Canin', weight: '3kg', deliveryTime: 12, description: 'Balanced nutrition for adult dogs.', rating: 4.8, reviewCount: '5,210', unitPrice: '₹93.33/kg'),
  Product(id: 7, name: 'Pedigree Pro Puppy Food', price: 650, mrp: 700, category: 'Food & Treats', image: 'https://placehold.co/200x200/EFF6FF/1D4ED8?text=Pet+Food', brand: 'Pedigree', weight: '1.2kg', deliveryTime: 12, description: 'High protein for growing pups.', rating: 4.7, reviewCount: '11,432', unitPrice: '₹54.16/100g', tags: ['Trending']),
  // ... more food items ...

  // Toys
  Product(id: 8, name: 'Squeaky Bone Dog Toy', price: 299, mrp: 349, category: 'Toys', image: 'https://placehold.co/200x200/FEF2F2/B91C1C?text=Toy', brand: 'Bone Toy', weight: '1 pc', deliveryTime: 12, description: 'Durable rubber for heavy chewers.', rating: 4.5, reviewCount: '2,500'),
  // ... more toys ...

  // Pharmacy
  Product(id: 9, name: 'Flea Guard Spray for Dogs', price: 450, category: 'Pharmacy', image: 'https://placehold.co/200x200/ECFEFF/0E7490?text=Spray', brand: 'Flea Spray', weight: '200ml', deliveryTime: 12, description: 'Kills fleas, ticks, and lice.', rating: 4.7, reviewCount: '6,721', unitPrice: '₹22.50/10ml'),
  // ... more pharmacy items ...
];

final List<ServiceData> mockServices = [
    ServiceData(id: 1, name: 'Video Call Session', duration: '30 min', price: 1299, icon: 'video'),
    ServiceData(id: 2, name: 'Full Grooming', duration: '90 min', price: 1499, icon: 'paw_print'),
    ServiceData(id: 3, name: 'Dog Walking', duration: '30 min', price: 199, icon: 'user'),
    ServiceData(id: 4, name: 'Pet Sitting', duration: '1 Day', price: 999, icon: 'home'),
];

final List<Doctor> mockDoctors = [
    Doctor(id: 1, name: 'Dr. Sarah Wilson', specialty: 'General Surgeon', experience: 8, distance: 1.2, rating: 4.9, initials: 'SW', clinicPrice: 500, videoCallPrice: 800),
    Doctor(id: 2, name: 'Dr. Amit Patel', specialty: 'Dermatology', experience: 12, distance: 3.5, rating: 4.7, initials: 'AP', clinicPrice: 800, videoCallPrice: 1100),
    Doctor(id: 3, name: 'Dr. Priya Sharma', specialty: 'Nutritionist', experience: 5, distance: 2.1, rating: 4.8, initials: 'PS', clinicPrice: 600, videoCallPrice: 700),
    // ... more doctors ...
];

final List<UserBooking> mockUserBookings = [
    UserBooking(id: 1, doctorName: 'Dr. Sarah Wilson', serviceName: 'Clinic Visit', date: 'Tomorrow', time: '11:00 AM', status: 'upcoming', doctorInitials: 'SW'),
    UserBooking(id: 2, doctorName: 'Dr. Priya Sharma', serviceName: 'Video Call', date: 'Oct 28', time: '02:00 PM', status: 'upcoming', doctorInitials: 'PS'),
    UserBooking(id: 3, doctorName: 'Dr. Amit Patel', serviceName: 'Clinic Visit', date: 'Sep 15', time: '09:00 AM', status: 'completed', doctorInitials: 'AP'),
    UserBooking(id: 4, doctorName: 'Dr. Sarah Wilson', serviceName: 'Video Call', date: 'Aug 02', time: '04:00 PM', status: 'completed', doctorInitials: 'SW'),
];
