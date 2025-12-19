
import React from 'react';
import { NavLink } from 'react-router-dom';
import { DashboardIcon, ScheduleIcon, SettingsIcon } from './icons';

const navItems = [
  { path: 'dashboard', icon: DashboardIcon, label: 'Dashboard' },
  { path: 'schedule', icon: ScheduleIcon, label: 'Schedule' },
  { path: 'settings', icon: SettingsIcon, label: 'Settings' },
];

const ProfessionalBottomNav: React.FC = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 flex justify-around items-center z-20">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-1/3 transition-colors duration-200 ${
              isActive ? 'text-blue-600' : 'text-gray-400'
            }`
          }
        >
          <item.icon className="h-6 w-6" />
          <span className="text-xs mt-1 font-medium">{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default ProfessionalBottomNav;
