import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import CustomerDashboard from '@/components/Dashboard/CustomerDashboard';
import StationOwnerDashboard from '@/components/Dashboard/StationOwnerDashboard';
import { User, GasStation, Order } from '@/types';

const Dashboard: React.FC = () => {
  const { currentUser, userData, loading } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    // Mock data loading - replace with actual API calls
    const loadDashboardData = async () => {
      if (!currentUser || !userData) return;

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (userData.role === 'customer') {
        setDashboardData({
          recentOrders: [
            {
              id: '1',
              stationName: 'Total Gas Station',
              items: [{ gasType: 'cooking', size: '13kg', quantity: 1, price: 2500 }],
              totalAmount: 2500,
              status: 'delivered',
              orderDate: new Date('2024-01-15'),
            },
            {
              id: '2',
              stationName: 'Shell Gas Center',
              items: [{ gasType: 'cooking', size: '6kg', quantity: 2, price: 1250 }],
              totalAmount: 2500,
              status: 'in_progress',
              orderDate: new Date('2024-01-20'),
            },
          ],
          favoriteStations: [
            {
              id: '1',
              name: 'Total Gas Station',
              address: '123 Uhuru Highway, Nairobi',
              rating: 4.5,
              distance: '2.3 km',
            },
            {
              id: '2',
              name: 'K-Gas Station',
              address: '789 Tom Mboya Street, Nairobi',
              rating: 4.7,
              distance: '3.1 km',
            },
          ],
          stats: {
            totalOrders: 15,
            totalSpent: 37500,
            favoriteStations: 3,
            avgOrderValue: 2500,
          },
        });
      } else {
        setDashboardData({
          station: {
            id: '1',
            name: 'My Gas Station',
            address: '123 Business Street, Nairobi',
            rating: 4.5,
            totalOrders: 150,
            revenue: 375000,
          },
          recentOrders: [
            {
              id: '1',
              customerName: 'John Doe',
              items: [{ gasType: 'cooking', size: '13kg', quantity: 1, price: 2500 }],
              totalAmount: 2500,
              status: 'pending',
              orderDate: new Date('2024-01-20'),
            },
            {
              id: '2',
              customerName: 'Jane Smith',
              items: [{ gasType: 'welding', size: '10kg', quantity: 1, price: 3500 }],
              totalAmount: 3500,
              status: 'confirmed',
              orderDate: new Date('2024-01-19'),
            },
          ],
          inventory: [
            { gasType: 'cooking', size: '6kg', stock: 25, price: 1200 },
            { gasType: 'cooking', size: '13kg', stock: 15, price: 2500 },
            { gasType: 'welding', size: '10kg', stock: 10, price: 3500 },
            { gasType: 'oxygen', size: '5kg', stock: 8, price: 4000 },
          ],
          stats: {
            totalOrders: 150,
            pendingOrders: 5,
            revenue: 375000,
            avgRating: 4.5,
          },
        });
      }
      setDataLoading(false);
    };

    loadDashboardData();
  }, [currentUser, userData]);

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!currentUser || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600">Please log in to access your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 pt-8 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {userData.displayName || currentUser.email}!
          </h1>
          <p className="text-gray-600">
            {userData.role === 'customer' 
              ? 'Manage your gas orders and find nearby stations' 
              : 'Manage your gas station and orders'
            }
          </p>
        </motion.div>

        {userData.role === 'customer' ? (
          <CustomerDashboard data={dashboardData} />
        ) : (
          <StationOwnerDashboard data={dashboardData} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;