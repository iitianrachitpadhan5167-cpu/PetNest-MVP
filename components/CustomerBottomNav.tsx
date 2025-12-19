
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, StoreIcon, StethoscopeIcon, HeartIcon, ShoppingCartIcon } from './icons';
import { useCart } from '../context/CartContext';


const CustomerBottomNav: React.FC = () => {
    const { getCartItemCount } = useCart();
    const cartItemCount = getCartItemCount();

    const navItems = [
      { path: 'home', icon: HomeIcon, label: 'Home' },
      { path: 'shop', icon: StoreIcon, label: 'Shop' },
      { path: 'vet', icon: StethoscopeIcon, label: 'Vet' },
      { path: 'pets', icon: HeartIcon, label: 'Pets' },
      { path: 'cart', icon: ShoppingCartIcon, label: 'Cart', badge: cartItemCount },
    ];


  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 flex justify-around items-center z-20">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center w-1/5 transition-colors duration-200 ${
              isActive ? 'text-blue-600' : 'text-gray-400'
            }`
          }
        >
          <item.icon className="h-6 w-6" />
          <span className="text-xs mt-1 font-medium">{item.label}</span>
          {item.badge > 0 && (
             <span className="absolute top-0 right-4 bg-red-500 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {item.badge}
            </span>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default CustomerBottomNav;
