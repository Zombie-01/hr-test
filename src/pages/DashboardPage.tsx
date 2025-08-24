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
      <div className="min-h-screen bg-[#F4F9FD]">
        <DashboardHeader onBack={handleBack} />
        <div className="flex w-full gap-4 ">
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
    <div className="min-h-screen bg-[#F4F9FD] ">
      <DashboardHeader />
      {/* Hero Section */}
      <div className="w-full bg-white" style={{ minHeight: 386 }}>
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center pt-16 pb-8">
          <h1
            className="text-center"
            style={{
              fontFamily: "'Tinos', serif",
              fontWeight: 400,
              fontSize: 86.74,
              lineHeight: "100px",
              color: "#3F3F3F",
              marginBottom: 24,
            }}>
            Дижитал Хүний Нөөц
          </h1>
          <p
            className="text-center"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 16,
              lineHeight: "19px",
              color: "#3F3F3F",
              marginBottom: 0,
            }}>
            Чанар, үр дүн бидний бахархал
          </p>
        </div>
      </div>
      {/* Module Section */}
      <main className="max-w-7xl mx-auto px-4 my-10 sm:px-6 lg:px-8 py-0">
        <div className="mb-12">
          <h2
            className="mb-8"
            style={{
              fontFamily: "'Tinos', serif",
              fontWeight: 400,
              fontSize: 48,
              lineHeight: "55px",
              color: "#3F3F3F",
            }}>
            Модуль
          </h2>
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
