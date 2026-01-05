
import type { Product, Service, Doctor, Appointment, SellerOrder, UserBooking } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // Pets for Purchase
  { id: 1, name: 'Simba', price: 25000, category: 'Pets', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80', listingType: 'buy', breed: 'Golden Retriever', age: '2 mos', gender: 'Male', verified: true, description: 'Simba is a playful and friendly Golden Retriever puppy. He is well-socialized with children and other pets, fully vaccinated, and comes from a line of champion show dogs. He loves fetch and cuddles.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', advancePrice: 5000, breederInfo: { name: 'Happy Paws Kennel', location: 'Koramangala, Bengaluru' } },
  { id: 2, name: 'Luna', price: 35000, category: 'Pets', image: 'https://images.unsplash.com/photo-154740713L9-3c921a66005c?w=400&q=80', listingType: 'buy', breed: 'Siberian Husky', age: '3 mos', gender: 'Female', verified: true, description: 'Luna is an energetic Siberian Husky with striking blue eyes. She is adventurous, intelligent, and would be a great companion for an active family. She is leash-trained and crate-trained.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', advancePrice: 7000, breederInfo: { name: 'Arctic Wonders Huskies', location: 'Whitefield, Bengaluru' } },
  { id: 3, name: 'Leo', price: 18000, category: 'Pets', image: 'https://images.unsplash.com/photo-1574158622682-e40e69841006?w=400&q=80', listingType: 'buy', breed: 'Persian Cat', age: '4 mos', gender: 'Male', verified: true, description: 'Leo is a calm and affectionate Persian kitten. He has a beautiful long coat and loves to be pampered. He is litter-trained and enjoys quiet afternoons on the couch.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', advancePrice: 4000, breederInfo: { name: 'Royal Paws Cattery', location: 'Indiranagar, Bengaluru' } },
  { id: 4, name: 'Max', price: 22000, category: 'Pets', image: 'https://images.unsplash.com/photo-1583337130417-2346040878b2?w=400&q=80', listingType: 'buy', breed: 'German Shepherd', age: '2 mos', gender: 'Male', verified: true, description: 'Max is an intelligent and highly trainable German Shepherd puppy. He is alert, loyal, and shows great potential for obedience training. Comes from a working line with excellent temperament.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', advancePrice: 5000, breederInfo: { name: 'K-9 Guardians', location: 'HSR Layout, Bengaluru' } },

  // Pets for Adoption
  { id: 16, name: 'Buddy', price: 1500, category: 'Pets', image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&q=80', listingType: 'adopt', breed: 'Indie Mix', age: '1 yr', gender: 'Male', verified: true, description: 'A friendly stray looking for a home.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
  { id: 17, name: 'Lucy', price: 1000, category: 'Pets', image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&q=80', listingType: 'adopt', breed: 'Domestic Short Hair', age: '6 mos', gender: 'Female', verified: true, description: 'Loves to cuddle and play.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4' },
  { id: 18, name: 'Rocky', price: 2000, category: 'Pets', image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&q=80', listingType: 'adopt', breed: 'Labrador Mix', age: '2 yrs', gender: 'Male', verified: true, description: 'Loves fetch and long walks.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
  { id: 19, name: 'Misty', price: 1000, category: 'Pets', image: 'https://images.unsplash.com/photo-1513245543132-31f507416b26?w=400&q=80', listingType: 'adopt', breed: 'Calico Cat', age: '1.5 yrs', gender: 'Female', verified: true, description: 'Independent but sweet.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4' },
  { id: 20, name: 'Charlie', price: 0, category: 'Pets', image: 'https://images.unsplash.com/photo-1590425295536-fb3063462999?w=400&q=80', listingType: 'adopt', breed: 'Rabbit', age: '5 mos', gender: 'Male', verified: true, description: 'A quiet and gentle house rabbit.', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4' },
  
  // Food & Treats (10 items)
  { id: 5, name: 'Royal Canin Adult Dry Dog Food', price: 2800, mrp: 3000, category: 'Food & Treats', image: 'https://placehold.co/200x200/FFFBEB/B45309?text=Pet+Food', brand: 'Royal Canin', weight: '3kg', deliveryTime: 12, description: 'Balanced nutrition for adult dogs.', rating: 4.8, reviewCount: '5,210', unitPrice: '₹93.33/kg' },
  { id: 7, name: 'Pedigree Pro Puppy Food', price: 650, mrp: 700, category: 'Food & Treats', image: 'https://placehold.co/200x200/EFF6FF/1D4ED8?text=Pet+Food', brand: 'Pedigree', weight: '1.2kg', deliveryTime: 12, description: 'High protein for growing pups.', rating: 4.7, reviewCount: '11,432', unitPrice: '₹54.16/100g', tags: ['Trending'] },
  { id: 10, name: 'Sheba Cat Food - Tuna in Jelly', price: 55, category: 'Food & Treats', image: 'https://placehold.co/200x200/F3E8FF/7E22CE?text=Cat+Food', brand: 'Sheba', weight: '85g', deliveryTime: 15, description: 'Tuna in jelly for adult cats.', rating: 4.9, reviewCount: '8,991', unitPrice: '₹6.47/10g', options: 2 },
  { id: 11, name: 'Himalaya Healthy Pet Food', price: 1200, mrp: 1250, category: 'Food & Treats', image: 'https://placehold.co/200x200/F0FDF4/166534?text=Pet+Food', brand: 'Himalaya', weight: '3kg', deliveryTime: 18, description: 'Chicken & rice for all breeds.', rating: 4.6, reviewCount: '3,104', unitPrice: '₹40.00/100g' },
  { id: 21, name: 'Drools Chicken and Egg Adult Dog Food', price: 1500, mrp: 1650, category: 'Food & Treats', image: 'https://placehold.co/200x200/FEF2F2/DC2626?text=Pet+Food', brand: 'Drools', weight: '10kg', deliveryTime: 20, description: 'For active adult dogs.', rating: 4.5, reviewCount: '7,890', unitPrice: '₹15.00/100g' },
  { id: 22, name: 'Me-O Adult Cat Food Tuna', price: 450, category: 'Food & Treats', image: 'https://placehold.co/200x200/F1F5F9/475569?text=Cat+Food', brand: 'Me-O', weight: '1.2kg', deliveryTime: 15, description: 'Delicious tuna flavor for cats.', rating: 4.8, reviewCount: '6,543', unitPrice: '₹37.50/100g' },
  { id: 23, name: 'N&D Ancestral Grain Dog Food', price: 3500, mrp: 3800, category: 'Food & Treats', image: 'https://placehold.co/200x200/FFF7ED/F97316?text=Pet+Food', brand: 'Farmina N&D', weight: '2.5kg', deliveryTime: 25, description: 'Low-grain formula with chicken.', rating: 4.9, reviewCount: '4,321', unitPrice: '₹140.00/100g' },
  { id: 24, name: 'Purepet Chicken & Veg Adult Dog Food', price: 1100, category: 'Food & Treats', image: 'https://placehold.co/200x200/ECFEFF/06B6D4?text=Pet+Food', brand: 'Purepet', weight: '10kg', deliveryTime: 18, description: 'Economic and nutritious.', rating: 4.3, reviewCount: '15,210', unitPrice: '₹11.00/100g' },
  { id: 25, name: 'Whiskas Kitten (2-12 months) Dry Cat Food', price: 750, mrp: 800, category: 'Food & Treats', image: 'https://placehold.co/200x200/F5F3FF/6D28D9?text=Cat+Food', brand: 'Whiskas', weight: '1.1kg', deliveryTime: 12, description: 'Ocean fish flavor for kittens.', rating: 4.7, reviewCount: '9,876', unitPrice: '₹68.18/100g' },
  { id: 26, name: 'Gnawlers Calcium Milk Bone', price: 350, category: 'Food & Treats', image: 'https://placehold.co/200x200/FEFBF6/7C3AED?text=Treat', brand: 'Gnawlers', weight: '340g', deliveryTime: 20, description: 'Dental treats for dogs.', rating: 4.6, reviewCount: '5,432', unitPrice: '₹10.29/10g' },

  // Toys (10 items)
  { id: 8, name: 'Squeaky Bone Dog Toy', price: 299, mrp: 349, category: 'Toys', image: 'https://placehold.co/200x200/FEF2F2/B91C1C?text=Toy', brand: 'Bone Toy', weight: '1 pc', deliveryTime: 12, description: 'Durable rubber for heavy chewers.', rating: 4.5, reviewCount: '2,500' },
  { id: 12, name: 'Chewable Rubber Ball', price: 199, category: 'Toys', image: 'https://placehold.co/200x200/E0F2FE/0891B2?text=Toy', brand: 'Rubber Ball', weight: '1 pc', deliveryTime: 20, description: 'Bouncy and fun for fetch.', rating: 4.6, reviewCount: '1,830' },
  { id: 13, name: 'Catnip Feather Wand', price: 249, mrp: 299, category: 'Toys', image: 'https://placehold.co/200x200/F5F3FF/5B21B6?text=Toy', brand: 'Cat Wand', weight: '1 pc', deliveryTime: 12, description: 'Interactive toy for playful cats.', rating: 4.8, reviewCount: '4,129' },
  { id: 27, name: 'KONG Classic Dog Toy', price: 899, mrp: 950, category: 'Toys', image: 'https://placehold.co/200x200/FEE2E2/EF4444?text=Toy', brand: 'KONG', weight: '1 pc', deliveryTime: 15, description: 'The gold standard of dog toys.', rating: 4.9, reviewCount: '12,345' },
  { id: 28, name: 'Trixie Cat Tunnel', price: 1299, category: 'Toys', image: 'https://placehold.co/200x200/F0F9FF/0284C7?text=Toy', brand: 'Trixie', weight: '1 pc', deliveryTime: 30, description: 'Crinkle tunnel for cats to play and hide.', rating: 4.7, reviewCount: '3,210' },
  { id: 29, name: 'Nylabone Dura Chew', price: 799, category: 'Toys', image: 'https://placehold.co/200x200/F3F4F6/6B7280?text=Toy', brand: 'Nylabone', weight: '1 pc', deliveryTime: 20, description: 'For powerful chewers.', rating: 4.8, reviewCount: '8,765' },
  { id: 30, name: 'Goofy Tails Interactive Puzzle Toy', price: 699, mrp: 800, category: 'Toys', image: 'https://placehold.co/200x200/FFFBEB/F59E0B?text=Toy', brand: 'Goofy Tails', weight: '1 pc', deliveryTime: 25, description: 'Challenges and entertains your dog.', rating: 4.5, reviewCount: '1,987' },
  { id: 31, name: 'Petstages Dental Health Cat Toy', price: 499, category: 'Toys', image: 'https://placehold.co/200x200/F0FDF4/16A34A?text=Toy', brand: 'Petstages', weight: '1 pc', deliveryTime: 18, description: 'Netting flosses teeth as kitty chews.', rating: 4.6, reviewCount: '2,345' },
  { id: 32, name: 'Chuckit! Ultra Ball', price: 599, mrp: 650, category: 'Toys', image: 'https://placehold.co/200x200/FFEDD5/F97316?text=Toy', brand: 'Chuckit!', weight: '2 pack', deliveryTime: 12, description: 'The best ball for the game of fetch.', rating: 4.9, reviewCount: '15,678' },
  { id: 33, name: 'Gigwi Melody Chaser Cat Toy', price: 450, category: 'Toys', image: 'https://placehold.co/200x200/E5E7EB/4B5563?text=Toy', brand: 'Gigwi', weight: '1 pc', deliveryTime: 22, description: 'Makes realistic bird sounds.', rating: 4.4, reviewCount: '1,234' },

  // Pharmacy (10 items)
  { id: 9, name: 'Flea Guard Spray for Dogs', price: 450, category: 'Pharmacy', image: 'https://placehold.co/200x200/ECFEFF/0E7490?text=Spray', brand: 'Flea Spray', weight: '200ml', deliveryTime: 12, description: 'Kills fleas, ticks, and lice.', rating: 4.7, reviewCount: '6,721', unitPrice: '₹22.50/10ml' },
  { id: 14, name: 'Furglow Skin & Coat Tonic', price: 350, mrp: 375, category: 'Pharmacy', image: 'https://placehold.co/200x200/FDF2F8/BE185D?text=Tonic', brand: 'Furglow', weight: '200ml', deliveryTime: 30, description: 'For a healthy and shiny coat.', rating: 4.8, reviewCount: '9,011', unitPrice: '₹17.50/10ml' },
  { id: 15, name: 'Worm Trap Dewormer Tablets', price: 150, category: 'Pharmacy', image: 'https://placehold.co/200x200/FAFAF9/71717A?text=Tabs', brand: 'Worm Trap', weight: '4 tabs', deliveryTime: 30, description: 'Broad-spectrum dewormer for dogs.', rating: 4.9, reviewCount: '13,440' },
  { id: 34, name: 'Beaphar Tick & Flea Shampoo', price: 550, category: 'Pharmacy', image: 'https://placehold.co/200x200/F7FEE7/65A30D?text=Shampoo', brand: 'Beaphar', weight: '250ml', deliveryTime: 18, description: 'Medicated shampoo for pets.', rating: 4.6, reviewCount: '4,567', unitPrice: '₹22.00/10ml' },
  { id: 35, name: 'Vimeral Multivitamin Syrup', price: 320, mrp: 350, category: 'Pharmacy', image: 'https://placehold.co/200x200/FDF4FF/A855F7?text=Syrup', brand: 'Virbac', weight: '200ml', deliveryTime: 15, description: 'Improves overall health.', rating: 4.8, reviewCount: '10,987', unitPrice: '₹16.00/10ml' },
  { id: 36, name: 'Pet-Tabs Calcium Supplement', price: 480, category: 'Pharmacy', image: 'https://placehold.co/200x200/EFF6FF/2563EB?text=Tabs', brand: 'Pet-Tabs', weight: '60 tabs', deliveryTime: 25, description: 'For strong bones.', rating: 4.9, reviewCount: '11,234' },
  { id: 37, name: 'Savavet Carodyl Carprofen Tablets', price: 250, category: 'Pharmacy', image: 'https://placehold.co/200x200/F1F5F9/64748B?text=Tabs', brand: 'Savavet', weight: '10 tabs', deliveryTime: 20, description: 'Pain relief for dogs.', rating: 4.7, reviewCount: '3,456' },
  { id: 38, name: 'Intas Pomisol Ear Drops', price: 180, mrp: 200, category: 'Pharmacy', image: 'https://placehold.co/200x200/F0F9FF/0EA5E9?text=Drops', brand: 'Intas', weight: '15ml', deliveryTime: 12, description: 'For ear infections in pets.', rating: 4.8, reviewCount: '8,765', unitPrice: '₹120.00/10ml' },
  { id: 39, name: 'Natural Remedies Tear Stain Remover', price: 400, category: 'Pharmacy', image: 'https://placehold.co/200x200/ECFDF5/059669?text=Cleaner', brand: 'Natural Remedies', weight: '100ml', deliveryTime: 22, description: 'Cleans tear stains gently.', rating: 4.4, reviewCount: '2,109', unitPrice: '₹40.00/10ml' },
  { id: 40, name: 'Drools Absolute Salmon Oil', price: 650, mrp: 700, category: 'Pharmacy', image: 'https://placehold.co/200x200/FFF1F2/E11D48?text=Oil', brand: 'Drools', weight: '300ml', deliveryTime: 18, description: 'Promotes healthy skin and coat.', rating: 4.7, reviewCount: '6,543', unitPrice: '₹21.67/10ml' },
];

export const FEATURED_PETS: Product[] = [
    MOCK_PRODUCTS[0], MOCK_PRODUCTS[1], MOCK_PRODUCTS[2]
];

export const MOCK_SERVICES: Service[] = [
    { id: 1, name: 'Video Call Session', duration: '30 min', price: 1299, icon: 'VideoIcon' },
    { id: 2, name: 'Full Grooming', duration: '90 min', price: 1499, icon: 'PawPrintIcon' },
    { id: 3, name: 'Dog Walking', duration: '30 min', price: 199, icon: 'UserIcon' },
    { id: 4, name: 'Pet Sitting', duration: '1 Day', price: 999, icon: 'HomeIcon' },
];

export const MOCK_DOCTORS: Doctor[] = [
    { id: 1, name: 'Dr. Sarah Wilson', specialty: 'General Surgeon', experience: 8, distance: 1.2, rating: 4.9, initials: 'SW', clinicPrice: 500, videoCallPrice: 800 },
    { id: 2, name: 'Dr. Amit Patel', specialty: 'Dermatology', experience: 12, distance: 3.5, rating: 4.7, initials: 'AP', clinicPrice: 800, videoCallPrice: 1100 },
    { id: 3, name: 'Dr. Priya Sharma', specialty: 'Nutritionist', experience: 5, distance: 2.1, rating: 4.8, initials: 'PS', clinicPrice: 600, videoCallPrice: 700 },
    { id: 4, name: 'Dr. Rohan Verma', specialty: 'Orthopedics', experience: 15, distance: 5.0, rating: 4.9, initials: 'RV', clinicPrice: 1000, videoCallPrice: 1500 },
    { id: 5, name: 'Dr. Anjali Singh', specialty: 'Cardiology', experience: 10, distance: 4.2, rating: 4.6, initials: 'AS', clinicPrice: 900, videoCallPrice: 1200 },
    { id: 6, name: 'Dr. Vikram Rao', specialty: 'General Physician', experience: 3, distance: 1.8, rating: 4.5, initials: 'VR', clinicPrice: 350, videoCallPrice: 500 },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
    { id: 1, petName: 'Bruno', ownerName: 'John Doe', service: 'Vaccination', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, petName: 'Milo', ownerName: 'Jane Smith', service: 'Surgery Checkup', time: '11:30 AM', status: 'Pending' },
    { id: 3, petName: 'Kitty', ownerName: 'Mike Ross', service: 'General Checkup', time: '02:00 PM', status: 'Confirmed' },
];

export const MOCK_SELLER_ORDERS: SellerOrder[] = [
    { id: 1, orderNumber: '#1001', customerName: 'Alice W.', items: '2x Royal Canin Adult', price: 5600, status: 'New' },
    { id: 2, orderNumber: '#1002', customerName: 'Bob B.', items: '1x Squeaky Bone', price: 299, status: 'Packed' },
];

export const MOCK_USER_BOOKINGS: UserBooking[] = [
    { id: 1, doctorName: 'Dr. Sarah Wilson', serviceName: 'Clinic Visit', date: 'Tomorrow', time: '11:00 AM', status: 'upcoming', doctorInitials: 'SW' },
    { id: 2, doctorName: 'Dr. Priya Sharma', serviceName: 'Video Call', date: 'Oct 28', time: '02:00 PM', status: 'upcoming', doctorInitials: 'PS' },
    { id: 3, doctorName: 'Dr. Amit Patel', serviceName: 'Clinic Visit', date: 'Sep 15', time: '09:00 AM', status: 'completed', doctorInitials: 'AP' },
    // FIX: Changed `name` to `doctorName` to match the UserBooking interface.
    { id: 4, doctorName: 'Dr. Sarah Wilson', serviceName: 'Video Call', date: 'Aug 02', time: '04:00 PM', status: 'completed', doctorInitials: 'SW' },
];