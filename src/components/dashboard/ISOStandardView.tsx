import React, { useState } from "react";
import { TerminologyTab } from "./iso/TerminologyTab";
import { ISOStandardTab } from "./iso/ISOStandardTab";
import { ActionPlanTab } from "./iso/ActionPlanTab";
import { RecommendationsTab } from "./iso/RecommendationsTab";

export const ISOStandardView: React.FC = () => {
  const [activeTab, setActiveTab] = useState("terminology");

  const tabs = [
    { id: "terminology", label: "Нэр томьёо", component: TerminologyTab },
    { id: "iso-standard", label: "ISO Стандарт", component: ISOStandardTab },
    { id: "action-plan", label: "Action Plan", component: ActionPlanTab },
    { id: "recommendations", label: "Зөвлөмж", component: RecommendationsTab },
  ];

  // Find the active tab object
  const activeTabObj = tabs.find((tab) => tab.id === activeTab);
  const ActiveTabComponent = activeTabObj?.component || (() => null);

  return (
    <div className="flex h-full">


      {/* Main content */}
      <div className="flex-1 p-6">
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
        {/* Tab Content */}
        <ActiveTabComponent />
      </div>
    </div>
  );
};
