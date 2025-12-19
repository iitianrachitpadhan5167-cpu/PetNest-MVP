
import type { Product, Service, Doctor, Appointment, SellerOrder } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // Pets for Purchase
  { id: 1, name: 'Simba', price: 25000, category: 'Pets', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80', listingType: 'buy', breed: 'Golden Retriever', age: '2 mos', gender: 'Male', verified: true, description: 'Playful and friendly puppy.' },
  { id: 2, name: 'Luna', price: 35000, category: 'Pets', image: 'https://images.unsplash.com/photo-1547407139-3c921a66005c?w=400&q=80', listingType: 'buy', breed: 'Siberian Husky', age: '3 mos', gender: 'Female', verified: true, description: 'Energetic and striking blue eyes.' },
  { id: 3, name: 'Leo', price: 18000, category: 'Pets', image: 'https://images.unsplash.com/photo-1574158622682-e40e69841006?w=400&q=80', listingType: 'buy', breed: 'Persian Cat', age: '4 mos', gender: 'Male', verified: true, description: 'Calm and affectionate lap cat.' },
  { id: 4, name: 'Max', price: 22000, category: 'Pets', image: 'https://images.unsplash.com/photo-1583337130417-2346040878b2?w=400&q=80', listingType: 'buy', breed: 'German Shepherd', age: '2 mos', gender: 'Male', verified: true, description: 'Intelligent and highly trainable.' },

  // Pets for Adoption
  { id: 16, name: 'Buddy', price: 1500, category: 'Pets', image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&q=80', listingType: 'adopt', breed: 'Indie Mix', age: '1 yr', gender: 'Male', verified: true, description: 'A friendly stray looking for a home.' },
  { id: 17, name: 'Lucy', price: 1000, category: 'Pets', image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&q=80', listingType: 'adopt', breed: 'Domestic Short Hair', age: '6 mos', gender: 'Female', verified: true, description: 'Loves to cuddle and play.' },
  { id: 18, name: 'Rocky', price: 2000, category: 'Pets', image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&q=80', listingType: 'adopt', breed: 'Labrador Mix', age: '2 yrs', gender: 'Male', verified: true, description: 'Loves fetch and long walks.' },
  { id: 19, name: 'Misty', price: 1000, category: 'Pets', image: 'https://images.unsplash.com/photo-1513245543132-31f507416b26?w=400&q=80', listingType: 'adopt', breed: 'Calico Cat', age: '1.5 yrs', gender: 'Female', verified: true, description: 'Independent but sweet.' },
  { id: 20, name: 'Charlie', price: 0, category: 'Pets', image: 'https://images.unsplash.com/photo-1590425295536-fb3063462999?w=400&q=80', listingType: 'adopt', breed: 'Rabbit', age: '5 mos', gender: 'Male', verified: true, description: 'A quiet and gentle house rabbit.' },
  
  // Food & Treats
  { id: 5, name: 'Royal Canin Adult', price: 2800, category: 'Food & Treats', image: '', brand: 'Royal Canin', weight: '3kg', deliveryTime: 12, description: 'Balanced nutrition for adult dogs.'},
  { id: 7, name: 'Pedigree Pro Puppy', price: 650, category: 'Food & Treats', image: '', brand: 'Pedigree', weight: '1.2kg', deliveryTime: 12, description: 'High protein for growing pups.'},
  { id: 10, name: 'Sheba Cat Food', price: 55, category: 'Food & Treats', image: '', brand: 'Sheba', weight: '85g', deliveryTime: 15, description: 'Tuna in jelly for adult cats.' },
  { id: 11, name: 'Himalaya Healthy Pet', price: 1200, category: 'Food & Treats', image: '', brand: 'Himalaya', weight: '3kg', deliveryTime: 18, description: 'Chicken & rice for all breeds.'},
  
  // Toys
  { id: 8, name: 'Squeaky Bone', price: 299, category: 'Toys', image: '', brand: 'Bone Toy', weight: '1 pc', deliveryTime: 12, description: 'Durable rubber for heavy chewers.'},
  { id: 12, name: 'Chewable Rubber Ball', price: 199, category: 'Toys', image: '', brand: 'Rubber Ball', weight: '1 pc', deliveryTime: 20, description: 'Bouncy and fun for fetch.'},
  { id: 13, name: 'Catnip Feather Wand', price: 249, category: 'Toys', image: '', brand: 'Cat Wand', weight: '1 pc', deliveryTime: 12, description: 'Interactive toy for playful cats.'},

  // Pharmacy
  { id: 9, name: 'Flea Guard Spray', price: 450, category: 'Pharmacy', image: '', brand: 'Flea Spray', weight: '200ml', deliveryTime: 12, description: 'Kills fleas, ticks, and lice.'},
  { id: 14, name: 'Furglow Skin Tonic', price: 350, category: 'Pharmacy', image: '', brand: 'Furglow', weight: '200ml', deliveryTime: 30, description: 'For a healthy and shiny coat.'},
  { id: 15, name: 'Worm Trap Tablets', price: 150, category: 'Pharmacy', image: '', brand: 'Worm Trap', weight: '4 tabs', deliveryTime: 30, description: 'Broad-spectrum dewormer for dogs.'},
];

export const FEATURED_PETS: Product[] = [
    MOCK_PRODUCTS[0], MOCK_PRODUCTS[1], MOCK_PRODUCTS[2]
];

export const MOCK_SERVICES: Service[] = [
    { id: 1, name: 'Home Vet Visit', duration: '60 min', price: 2499, icon: 'VetIcon' },
    { id: 2, name: 'Full Grooming', duration: '90 min', price: 1499, icon: 'PawPrintIcon' },
    { id: 3, name: 'Dog Walking', duration: '30 min', price: 199, icon: 'UserIcon' },
    { id: 4, name: 'Pet Sitting', duration: '1 Day', price: 999, icon: 'HomeIcon' },
];

export const MOCK_DOCTORS: Doctor[] = [
    { id: 1, name: 'Dr. Sarah Wilson', specialty: 'General Surgeon', experience: 8, distance: 1.2, rating: 4.9, initials: 'SW', clinicPrice: 500, homePrice: 1000 },
    { id: 2, name: 'Dr. Amit Patel', specialty: 'Dermatology', experience: 12, distance: 3.5, rating: 4.7, initials: 'AP', clinicPrice: 800, homePrice: 1300 },
    { id: 3, name: 'Dr. Priya Sharma', specialty: 'Nutritionist', experience: 5, distance: 2.1, rating: 4.8, initials: 'PS', clinicPrice: 600, homePrice: 900 },
    { id: 4, name: 'Dr. Rohan Verma', specialty: 'Orthopedics', experience: 15, distance: 5.0, rating: 4.9, initials: 'RV', clinicPrice: 1000, homePrice: 1800 },
    { id: 5, name: 'Dr. Anjali Singh', specialty: 'Cardiology', experience: 10, distance: 4.2, rating: 4.6, initials: 'AS', clinicPrice: 900, homePrice: 1500 },
    { id: 6, name: 'Dr. Vikram Rao', specialty: 'General Physician', experience: 3, distance: 1.8, rating: 4.5, initials: 'VR', clinicPrice: 350, homePrice: 700 },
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