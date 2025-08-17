import React, { useState } from "react";
import { Bell, ChevronDown, ArrowLeft, X, Camera } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

interface DashboardHeaderProps {
  onBack?: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onBack }) => {
  const { user, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);

  // Profile modal state
  const [profile, setProfile] = useState({
    lastName: user?.lastName || "Батаа",
    firstName: user?.name || "Мөнх-Эрдэнэ",
    email: user?.email || "buyankhishig@gmail.com",
    phone: user?.phone || "88026645",
    organization: user?.organization || "DGTM",
    position: user?.role || "Захирал",
  });

  const handleProfileChange = (key: string, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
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
              Хусалт илгээх
            </a>
          </nav>

          {/* User section */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>

            {/* User profile */}
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => setShowProfile(true)}>
              <img
                src={
                  user?.avatar ||
                  "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1"
                }
                alt={user?.name}
                className="w-8 h-8 rounded-full border-2 border-gray-200"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500">{user?.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-20">
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => setShowProfile(false)}>
              <X className="w-7 h-7" />
            </button>
            {/* Title and avatar */}
            <div className="flex items-center justify-center mb-8">
              <div className="relative">
                <img
                  src={
                    user?.avatar ||
                    "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1"
                  }
                  alt={user?.name}
                  className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                />
                <span className="absolute bottom-1 right-1 bg-blue-500 rounded-full p-1 cursor-pointer">
                  <Camera className="w-4 h-4 text-white" />
                </span>
              </div>
              <div className="ml-8">
                <h2 className="text-2xl font-semibold text-gray-900">
                  {profile.firstName}
                </h2>
              </div>
            </div>
            {/* Form */}
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Овог
                </label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={profile.lastName}
                  onChange={(e) =>
                    handleProfileChange("lastName", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Нэр
                </label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={profile.firstName}
                  onChange={(e) =>
                    handleProfileChange("firstName", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  E-mail хаяг
                </label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={profile.email}
                  onChange={(e) => handleProfileChange("email", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Утасны дугаар
                </label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={profile.phone}
                  onChange={(e) => handleProfileChange("phone", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Байгууллага
                </label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={profile.organization}
                  onChange={(e) =>
                    handleProfileChange("organization", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Албан тушаал
                </label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={profile.position}
                  onChange={(e) =>
                    handleProfileChange("position", e.target.value)
                  }
                />
              </div>
            </form>
            {/* Save button */}
            <div className="flex justify-center">
              <button
                type="button"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-3 rounded-lg shadow transition-all"
                onClick={() => setShowProfile(false)}>
                Хадгалах
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
