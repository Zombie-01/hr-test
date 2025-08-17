import React, { useState, useEffect, useCallback } from "react";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { ModuleCard } from "../components/dashboard/ModuleCard";
import { ISOStandardView } from "../components/dashboard/ISOStandardView";
import { GapAnalysisView } from "../components/dashboard/GapAnalysisView";
import { FunctionalAuditView } from "../components/dashboard/FunctionalAuditView";
import { DashboardStats } from "../types/dashboard";
import { apiService } from "../services/api";
import { Sidebar } from "../components/dashboard/Sidebar";

enum ModuleKey {
  ISO_ACTION_PLAN = "iso-action-plan",
  GAP_ANALYSIS = "gap-analysis",
  FUNCTIONAL_AUDIT = "functional-audit",
}

const modules: Record<
  ModuleKey,
  { title: string; icon: string; color: string; component: React.ReactNode }
> = {
  [ModuleKey.ISO_ACTION_PLAN]: {
    title: "ISO & Action Plan",
    icon: "🔍",
    color: "blue",
    component: <ISOStandardView />,
  },
  [ModuleKey.GAP_ANALYSIS]: {
    title: "Gap Analysis",
    icon: "📊",
    color: "cyan",
    component: <GapAnalysisView />,
  },
  [ModuleKey.FUNCTIONAL_AUDIT]: {
    title: "Functional Audit",
    icon: "✅",
    color: "yellow",
    component: <FunctionalAuditView />,
  },
};

export const DashboardPage: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleKey | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await apiService.getDashboardStats();
        if (response.success && response.data) {
          setStats(response.data);
        }
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      }
    };

    fetchStats();
  }, []);
  console.log(stats);

  const handleModuleSelect = useCallback((module: ModuleKey) => {
    setActiveModule(module);
  }, []);

  const handleBack = useCallback(() => {
    setActiveModule(null);
  }, []);

  if (activeModule) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader onBack={handleBack} />
        <div className="flex w-full gap-4">
          <Sidebar
            activeTab={activeModule}
            setActiveTab={(tab) => setActiveModule(tab as ModuleKey)}
          />
          <main className="p-6 flex-1">{modules[activeModule]?.component}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <div className="text-center mb-16 py-10 md:py-20">
          <h1 className=" text-4xl md:text-[86px] text-[#3F3F3F] mb-4 md:mb-10">
            Дижитал Хүний Нөөц
          </h1>
          <p className="text-lg text-gray-600">Чанар, үр дүн бүхий байдлаар</p>
        </div>
        {/* Module Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Модуль</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(modules).map(([key, mod]) => (
              <ModuleCard
                key={key}
                title={mod.title}
                icon={mod.icon}
                color={mod.color}
                onClick={() => handleModuleSelect(key as ModuleKey)}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
