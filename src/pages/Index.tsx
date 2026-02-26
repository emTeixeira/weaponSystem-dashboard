import { useState } from "react";
import { Crosshair, Zap, Target, FileText, Search, X, GitCompare } from "lucide-react";
import { WeaponList } from "@/components/WeaponList";
import { CaliberPanel } from "@/components/CaliberPanel";
import { DamagePanel } from "@/components/DamagePanel";
import { StructurePanel } from "@/components/StructurePanel";
import { VersionPanel } from "@/components/VersionPanel";
import { WeaponComparator } from "@/components/WeaponComparator";
import { DashboardMetrics } from "@/components/DashboardMetrics";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useWeaponStore } from "@/store/weaponStore";
import { CATEGORY_LABELS, CALIBERS } from "@/constants";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  { id: "weapons", label: "Armas", icon: Crosshair },
  { id: "calibers", label: "Calibres", icon: Zap },
  { id: "damage", label: "Dano", icon: Target },
  { id: "compare", label: "Comparar", icon: GitCompare },
  { id: "versions", label: "Versões", icon: FileText },
  { id: "structure", label: "Estrutura", icon: FileText },
] as const;

type TabId = (typeof tabs)[number]["id"];

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabId>("weapons");
  const { searchQuery, setSearchQuery, categoryFilter, setCategoryFilter } = useWeaponStore();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />
      <Breadcrumbs activeTab={activeTab} />

      {/* Metrics overview */}
      <div className="max-w-7xl mx-auto w-full px-6 pt-6">
        <DashboardMetrics />
      </div>

      {/* Sub-tabs */}
      <div className="border-b border-border bg-card/30 mt-6 sticky top-[53px] z-40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs whitespace-nowrap transition-all border-b-2 ${
                    isActive
                      ? "border-primary text-primary font-medium"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search + Filters (weapons tab) */}
          {activeTab === "weapons" && (
            <div className="ml-auto flex items-center gap-2 px-4 py-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar arma..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-muted border border-border rounded-md text-xs pl-8 pr-7 py-1.5 w-44 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-foreground placeholder:text-muted-foreground transition-all"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <select
                value={categoryFilter ?? ""}
                onChange={(e) => setCategoryFilter(e.target.value || null)}
                className="bg-muted border border-border rounded-md text-xs px-2 py-1.5 text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              >
                <option value="">Todas categorias</option>
                {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === "weapons" && <WeaponList />}
            {activeTab === "calibers" && <CaliberPanel />}
            {activeTab === "damage" && <DamagePanel />}
            {activeTab === "compare" && <WeaponComparator />}
            {activeTab === "versions" && <VersionPanel />}
            {activeTab === "structure" && <StructurePanel />}
          </motion.div>
        </AnimatePresence>
      </main>

      <AppFooter />
    </div>
  );
};

export default Index;
