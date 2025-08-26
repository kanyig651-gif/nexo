import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MapPin, ShoppingBag, User, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';

const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const { currentUser } = useAuth();

  const guestNavItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/stations', icon: MapPin, label: 'Stations' },
    { path: '/login', icon: User, label: 'Login' },
  ];

  const userNavItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/stations', icon: MapPin, label: 'Stations' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const navItems = currentUser ? userNavItems : guestNavItems;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around py-2">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center py-2 px-3 relative ${
                isActive ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-full"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon className="h-5 w-5" />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;