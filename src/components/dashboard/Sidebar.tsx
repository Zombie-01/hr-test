import React from "react";
import { Search, Copy, CheckSquare } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const menuItems = [
    {
      id: "iso-action-plan", // match ModuleKey.ISO_ACTION_PLAN
      icon: Search,
      label: "ISO & Action Plan",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      id: "gap-analysis", // match ModuleKey.GAP_ANALYSIS
      icon: Copy,
      label: "Gap Analysis",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
    },
    {
      id: "functional-audit", // match ModuleKey.FUNCTIONAL_AUDIT
      icon: CheckSquare,
      label: "Functional Audit",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
    },
  ];

  return (
    <div className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-4">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 ${
            activeTab === item.id
              ? `${item.bgColor} ${item.color} shadow-lg`
              : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
          }`}
          title={item.label}>
          <item.icon className="w-6 h-6" />
        </button>
      ))}
    </div>
  );
};
