import React from 'react';
import { Bell, ChevronDown, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface DashboardHeaderProps {
  onBack?: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onBack }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg mr-3">
              <div className="w-5 h-5 bg-white rounded transform rotate-45"></div>
            </div>
            <span className="text-xl font-bold text-gray-900">DGTM</span>
          </div>
        </div>

        {/* Top Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">GTM</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Нүүр</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Холбоо барих</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Хусалт илгээх</a>
        </nav>

        {/* User section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User profile */}
          <div className="flex items-center space-x-3 cursor-pointer group">
            <img
              src={user?.avatar || 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
              alt={user?.name}
              className="w-8 h-8 rounded-full border-2 border-gray-200"
            />
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.role}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
};