import React, { createContext, useState, useContext, ReactNode } from 'react';

export type UserRole = 'customer' | 'doctor' | 'seller';

interface UserContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  age: number;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('customer');
  
  const userDetails = {
      customer: {
          name: 'Rachit',
          email: 'rachit.padhan@example.com',
          phone: '+91 98765 43210',
          address: 'Kendumundi Road, Northern Division',
          city: 'Dhanbad, Jharkhand',
          age: 28,
      },
      doctor: {
          name: 'Dr. Rachit',
          email: 'dr.rachit@petnest.pro',
          phone: '+91 91234 56789',
          address: 'Veterinary Clinic, Main St',
          city: 'Dhanbad, Jharkhand',
          age: 35,
      },
      seller: {
          name: 'Rachit',
          email: 'rachit.pets@seller.net',
          phone: '+91 87654 32109',
          address: 'Pet Supply Store, Market Rd',
          city: 'Dhanbad, Jharkhand',
          age: 28,
      }
  }

  const currentUser = userDetails[role];

  return (
    <UserContext.Provider value={{ 
        role, 
        setRole, 
        userName: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone,
        address: currentUser.address,
        city: currentUser.city,
        age: currentUser.age
    }}>
      {children}
    {/* FIX: Corrected typo in closing tag from User-Context to UserContext. */}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
