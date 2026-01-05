
export interface Product {
  id: number;
  name: string;
  price: number;
  mrp?: number;
  category: string;
  image: string;
  brandLogo?: string;
  weight?: string;
  description?: string;
  brand?: string;
  deliveryTime?: number;
  rating?: number;
  reviewCount?: string;
  tags?: string[];
  unitPrice?: string;
  options?: number;
  
  // Pet-specific properties
  listingType?: 'buy' | 'adopt';
  breed?: string;
  age?: string;
  gender?: 'Male' | 'Female';
  verified?: boolean;
  videoUrl?: string;
  advancePrice?: number;
  breederInfo?: {
      name: string;
      location: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Service {
    id: number;
    name: string;
    duration: string;
    price: number;
    icon: string; // Using string for icon name for simplicity
}

export interface Doctor {
    id: number;
    name: string;
    specialty: string;
    experience: number;
    distance: number;
    rating: number;
    initials: string;
    clinicPrice: number;
    videoCallPrice: number;
}

export interface Appointment {
    id: number;
    petName: string;
    ownerName: string;
    service: string;
    time: string;
    status: 'Confirmed' | 'Pending';
}

export interface SellerOrder {
    id: number;
    orderNumber: string;
    customerName: string;
    items: string;
    price: number;
    status: 'New' | 'Packed';
}

export interface UserBooking {
    id: number;
    doctorName: string;
    serviceName: string;
    date: string;
    time: string;
    status: 'upcoming' | 'completed';
    doctorInitials: string;
}