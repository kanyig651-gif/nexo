import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Star, Clock, Phone } from 'lucide-react';
import StationMap from '@/components/Map/StationMap';
import { GasStation } from '@/types';

const StationsFinder: React.FC = () => {
  const [stations, setStations] = useState<GasStation[]>([]);
  const [filteredStations, setFilteredStations] = useState<GasStation[]>([]);
  const [selectedStation, setSelectedStation] = useState<GasStation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGasType, setSelectedGasType] = useState<string>('all');
  const [showMap, setShowMap] = useState(true);
  const [loading, setLoading] = useState(true);

  // Mock data - In real app, this would come from API
  useEffect(() => {
    const mockStations: GasStation[] = [
      {
        id: '1',
        name: 'Total Gas Station',
        address: '123 Uhuru Highway, Nairobi',
        latitude: -1.2921,
        longitude: 36.8219,
        phone: '+254 700 123 456',
        email: 'total@gaslink.com',
        rating: 4.5,
        isOpen: true,
        ownerId: 'owner1',
        operatingHours: { open: '06:00', close: '22:00' },
        gasTypes: [
          {
            type: 'cooking',
            sizes: [
              { size: '6kg', price: 1200, stock: 25 },
              { size: '13kg', price: 2500, stock: 15 },
            ],
          },
          {
            type: 'welding',
            sizes: [
              { size: '10kg', price: 3500, stock: 10 },
            ],
          },
        ],
      },
      {
        id: '2',
        name: 'Shell Gas Center',
        address: '456 Moi Avenue, Nairobi',
        latitude: -1.2841,
        longitude: 36.8155,
        phone: '+254 700 234 567',
        email: 'shell@gaslink.com',
        rating: 4.2,
        isOpen: true,
        ownerId: 'owner2',
        operatingHours: { open: '07:00', close: '20:00' },
        gasTypes: [
          {
            type: 'cooking',
            sizes: [
              { size: '6kg', price: 1250, stock: 20 },
              { size: '13kg', price: 2600, stock: 12 },
            ],
          },
          {
            type: 'oxygen',
            sizes: [
              { size: '5kg', price: 4000, stock: 8 },
            ],
          },
        ],
      },
      {
        id: '3',
        name: 'K-Gas Station',
        address: '789 Tom Mboya Street, Nairobi',
        latitude: -1.2864,
        longitude: 36.8230,
        phone: '+254 700 345 678',
        email: 'kgas@gaslink.com',
        rating: 4.7,
        isOpen: false,
        ownerId: 'owner3',
        operatingHours: { open: '06:30', close: '21:00' },
        gasTypes: [
          {
            type: 'cooking',
            sizes: [
              { size: '6kg', price: 1180, stock: 30 },
              { size: '13kg', price: 2400, stock: 18 },
            ],
          },
          {
            type: 'welding',
            sizes: [
              { size: '10kg', price: 3400, stock: 15 },
            ],
          },
          {
            type: 'oxygen',
            sizes: [
              { size: '5kg', price: 3800, stock: 5 },
            ],
          },
        ],
      },
    ];

    setTimeout(() => {
      setStations(mockStations);
      setFilteredStations(mockStations);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = stations;

    if (searchQuery) {
      filtered = filtered.filter(
        station =>
          station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          station.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedGasType !== 'all') {
      filtered = filtered.filter(station =>
        station.gasTypes.some(gasType => gasType.type === selectedGasType)
      );
    }

    setFilteredStations(filtered);
  }, [stations, searchQuery, selectedGasType]);

  const handleStationSelect = (station: GasStation) => {
    setSelectedStation(station);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-gray-900 mb-2"
          >
            Find Gas Stations
          </motion.h1>
          <p className="text-gray-600">Locate nearby stations and check real-time availability</p>
        </div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by station name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                value={selectedGasType}
                onChange={(e) => setSelectedGasType(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Gas Types</option>
                <option value="cooking">Cooking Gas</option>
                <option value="welding">Welding Gas</option>
                <option value="oxygen">Oxygen Gas</option>
              </select>
              
              <button
                onClick={() => setShowMap(!showMap)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <MapPin className="h-4 w-4" />
                <span>{showMap ? 'Hide Map' : 'Show Map'}</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Station List */}
          <div className="space-y-4 max-h-96 lg:max-h-[600px] overflow-y-auto">
            {filteredStations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleStationSelect(station)}
                className={`bg-white rounded-xl shadow-sm border cursor-pointer transition-all hover:shadow-md p-6 ${
                  selectedStation?.id === station.id 
                    ? 'border-blue-500 ring-2 ring-blue-200' 
                    : 'border-gray-200'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {station.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{station.address}</span>
                    </div>
                  </div>
                  <span 
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      station.isOpen 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {station.isOpen ? 'Open' : 'Closed'}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{station.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{station.operatingHours.open} - {station.operatingHours.close}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Phone className="h-4 w-4" />
                      <span>{station.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {station.gasTypes.map((gasType) => (
                    <span
                      key={gasType.type}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full capitalize"
                    >
                      {gasType.type}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            {filteredStations.length === 0 && (
              <div className="text-center py-12">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No stations found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria or location
                </p>
              </div>
            )}
          </div>

          {/* Map */}
          {showMap && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <StationMap
                stations={filteredStations}
                selectedStation={selectedStation}
                onStationSelect={handleStationSelect}
                className="h-96 lg:h-[600px]"
              />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StationsFinder;