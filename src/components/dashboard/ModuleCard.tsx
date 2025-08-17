import React from "react";

type ModuleColor = "blue" | "cyan" | "yellow";

interface ModuleCardProps {
  title: string;
  icon: string;
  color: ModuleColor;
  onClick: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  icon,
  color,
  onClick,
}) => {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 hover:bg-blue-100",
    cyan: "bg-cyan-50 border-cyan-200 hover:bg-cyan-100",
    yellow: "bg-yellow-50 border-yellow-200 hover:bg-yellow-100",
  };

  const iconBgClasses = {
    blue: "bg-blue-500",
    cyan: "bg-cyan-500",
    yellow: "bg-yellow-500",
  };

  return (
    <button
      onClick={onClick}
      className={`w-full p-8 rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${colorClasses[color]}`}>
      <div className="flex flex-col items-center text-center">
        <div
          className={`w-16 h-16 ${iconBgClasses[color]  } rounded-2xl flex items-center justify-center mb-4 text-2xl`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
    </button>
  );
};
