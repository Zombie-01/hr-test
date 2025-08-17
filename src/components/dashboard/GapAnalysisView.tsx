import React, { useState } from "react";
import { GapAnalysisTab } from "./gap/GapAnalysisTab";
import { GapReportTab } from "./gap/GapReportTab";
import { GapRecommendationsTab } from "./gap/GapRecommendationsTab";

export const GapAnalysisView: React.FC = () => {
  const [activeTab, setActiveTab] = useState("gap-analysis");

  const tabs = [
    { id: "gap-analysis", label: "Gap Analysis" },
    { id: "report", label: "Тайлан" },
    { id: "recommendations", label: "Зөвлөмж" },
  ];

  const tabComponents: Record<string, React.FC> = {
    "gap-analysis": GapAnalysisTab,
    "report": GapReportTab,
    "recommendations": GapRecommendationsTab,
  };

  const ActiveTabComponent = tabComponents[activeTab] || (() => null);

  return (
    <div className="flex h-full">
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
     