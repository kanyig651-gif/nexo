import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search,
  Fuel,
  Wrench,
  Truck,
  Star, 
  Clock, 
  TrendingUp, 
  Heart,
  Package,
  Navigation
} from 'lucide-react';

interface CustomerDashboardProps {
  data: {
    recentOrders: any[];
    favoriteStations: any[];
    stats: {
      totalOrders: number;
      totalSpent: number;
      favoriteStations: number;
      avgOrderValue: number;
    };
  };
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ data }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      {/* Main Action Panels */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        {/* First Row - Two Panels */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Choose Your Gas Panel */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-full">
                <Fuel className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold">Choose Your Gas</h2>
            </div>
            <p className="text-blue-100 mb-4">Select from cooking, welding, or oxygen gas options</p>
            <div className="flex flex-wrap gap-2">
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-2 rounded-lg transition-all text-sm">
                Cooking Gas
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-2 rounded-lg transition-all text-sm">
                Welding Gas
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-2 rounded-lg transition-all text-sm">
                Oxygen Gas
              </button>
            </div>
          </motion.div>

          {/* Ask for a Mechanic Panel */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-full">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold">Ask for a Mechanic</h2>
            </div>
            <p className="text-green-100 mb-4">Get professional gas appliance repair and maintenance</p>
            <button className="bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-all font-semibold">
              Request Mechanic
            </button>
          </motion.div>
        </div>

        {/* Second Row - One Panel */}
        <div className="flex justify-center">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-6 shadow-lg w-full md:w-1/2"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-full">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold">Schedule Gas Delivery</h2>
            </div>
            <p className="text-purple-100 mb-4">Book a convenient time for gas delivery to your location</p>
            <button className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-all font-semibold">
              Schedule Delivery
            </button>
          </motion.div>
        </div>

        {/* Where To Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center"
        >
          <Link
            to="/stations"
            className="bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-xl shadow-sm hover:shadow-md transition-all transform hover:scale-105 flex items-center space-x-3"
          >
            <Search className="h-6 w-6" />
            <span className="text-lg font-semibold">Where To</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Recent Orders Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link to="/orders" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            View All
          </Link>
        </div>

        <div className="space-y-4">
          {data.recentOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{order.stationName}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              
              <div className="text-sm text-gray-600 mb-2">
                {order.items.map((item: any, idx: number) => (
                  <span key={idx}>
                    {item.quantity}x {item.size} {item.gasType} gas
                    {idx < order.items.length - 1 && ', '}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-1 text-gray-500">
                  <Clock className="h-4 w-4" />
                  <span>{formatDate(order.orderDate)}</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {formatCurrency(order.totalAmount)}
                </span>
              </div>
            </motion.div>
          ))}

          {data.recentOrders.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No orders yet
              </h3>
              <p className="text-gray-600">
                Start by choosing your gas type above
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default CustomerDashboard;