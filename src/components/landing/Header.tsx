import React, { useEffect, useState } from "react";
import { Star, Menu } from "lucide-react";
import Logo from "../logo";

interface HeaderProps {
  onOpenLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLogin }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0077E6]/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo size={40}/>

          {/* Navigation */}
          <nav className={`hidden md:flex items-center space-x-8 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            <a
              href="#"
              className={`${scrolled ? 'text-gray-900 hover:font-bold' : 'text-white hover:text-blue-200'} transition-colors`}
            >
              GTM
            </a>
            <a
              href="#"
              className={`${scrolled ? 'text-gray-900 hover:font-bold' : 'text-white hover:text-blue-200'} transition-colors`}
            >
              Нүүр
            </a>
            <a
              href="#"
              className={`${scrolled ? 'text-gray-900 hover:font-bold' : 'text-white hover:text-blue-200'} transition-colors`}
            >
              Холбоо барих
            </a>
            <a
              href="#"
              className={`${scrolled ? 'text-gray-900 hover:font-bold' : 'text-white hover:text-blue-200'} transition-colors`}
            >
              Хүсэлт илгээх
            </a>
          </nav>

          {/* CTA Button */}
          <button
            onClick={onOpenLogin}
            className={`px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${scrolled ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white font-bold hover:bg-blue-100'}`}
          >
            Нэвтрэх
          </button>

          {/* Mobile menu button */}
          <button className={`md:hidden ${scrolled ? 'text-gray-900 hover:font-bold' : 'text-white hover:text-blue-200'}`}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
