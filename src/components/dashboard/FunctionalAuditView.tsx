import React, { useState } from "react";
import { FunctionalAuditTab } from "./function/FunctionalAuditTab";
import { FunctionalReportTab } from "./function/FunctionalReportTab";
import { FunctionalRecommendationsTab } from "./function/FunctionalRecommendationsTab";
// SidebarDropdown component styled like the image

export const FunctionalAuditView: React.FC = () => {
  const [activeTab, setActiveTab] = useState("functional-audit");

  const tabs = [
    {
      id: "functional-audit",
      label: "Functional Audit",
      component: FunctionalAuditTab,
    },
    { id: "report", label: "Тайлан", component: FunctionalReportTab },
    {
      id: "recommendations",
      label: "Зөвлөмж",
      component: FunctionalRecommendationsTab,
    },
  ];

  const ActiveTabComponent =
    tabs.find((tab) => tab.id === activeTab)?.component || (() => null);

  return (
    <div className="flex h-full">
      {/* Sidebar Dropdown */}
  
      {/* Main content */}
      <div className="flex-1 p-6 bg-white">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-50 p-1 rounded-lg mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white"
              }`}>
              {tab.label}
            </button>
          ))}
        </div>
        <ActiveTabComponent />
      </div>
    </div>
  );
};
