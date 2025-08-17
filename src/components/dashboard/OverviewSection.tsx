import React from 'react';
import { Plus, ListIcon } from 'lucide-react';

export const OverviewSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Нэр томьёо</h2>
        <div className="flex items-center space-x-2">
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            <ListIcon className="w-4 h-4 mr-2" />
            <span>30401</span>
          </button>
        </div>
      </div>
      
      <div className="text-center py-20">
        <div className="text-gray-400 mb-4">
          <ListIcon className="w-16 h-16 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">Хоосон байна</h3>
        <p className="text-gray-500 mb-6">Энэ хэсэгт одоохондоо ямар ч мэдээлэл байхгүй байна.</p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
          Эхлэх
        </button>
      </div>
    </div>
  );
};