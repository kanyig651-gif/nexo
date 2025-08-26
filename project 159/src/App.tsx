import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuthProvider, AuthContext } from '@/hooks/useAuth';
import Navbar from '@/components/Layout/Navbar';
import MobileBottomNav from '@/components/Layout/MobileBottomNav';
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import LoginForm from '@/components/Auth/LoginForm';
import RegisterForm from '@/components/Auth/RegisterForm';
import StationsFinder from '@/pages/StationsFinder';

function App() {
  const auth = useAuthProvider();

  if (auth.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading GasLink...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={auth}>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <main className="pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/stations" element={<StationsFinder />} />
            <Route path="/orders" element={<div className="p-8 text-center">Orders page coming soon!</div>} />
            <Route path="/profile" element={<div className="p-8 text-center">Profile page coming soon!</div>} />
          </Routes>
        </main>

        <MobileBottomNav />
      </div>
    </AuthContext.Provider>
  );
}

export default App;