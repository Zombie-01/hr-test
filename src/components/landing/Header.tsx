import React from "react";
import { Star, Menu } from "lucide-react";

interface HeaderProps {
  onOpenLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLogin }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg mr-3">
              <Star className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <span className="text-xl font-bold text-gray-900">DGTM</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors">
              GTM
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors">
              Нүүр
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors">
              Холбоо барих
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition-colors">
              Хүсэлт илгээх
            </a>
          </nav>

          {/* CTA Button */}
          <button
            onClick={onOpenLogin}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:scale-105">
            Нэвтрэх
          </button>

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-700 hover:text-blue-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
