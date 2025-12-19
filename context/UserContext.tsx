
import React, { createContext, useState, useContext, ReactNode } from 'react';

export type UserRole = 'customer' | 'doctor' | 'seller';

interface UserContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('customer');
  
  const userName = role === 'doctor' ? 'Dr. Rachit' : 'Rachit';

  return (
    <UserContext.Provider value={{ role, setRole, userName }}>
      {children}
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
