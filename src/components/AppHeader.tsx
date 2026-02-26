import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Crosshair, BarChart3, Swords, Undo2, Redo2, RotateCcw, Save, Shield, Moon, Sun, Download, FileJson, FileSpreadsheet, ExternalLink } from "lucide-react";
import { useWeaponStore } from "@/store/weaponStore";
import { BALANCE_PROFILES } from "@/constants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useTheme } from "@/hooks/useTheme";
import { exportAsJSON, exportAsCSV } from "@/utils/exportData";
import { toast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { path: "/", label: "Dashboard", icon: Crosshair },
  { path: "/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/simulator", label: "Simulador", icon: Swords },
];

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-destructive/10 text-destructive",
  balanceador: "bg-badge-yellow/10 text-badge-yellow",
  moderador: "bg-badge-blue/10 text-badge-blue",
};

export const AppHeader = React.memo(function AppHeader() {
  const location = useLocation();
  const { profile, setProfile, role, setRole, undo, redo, resetToDefault, saveSnapshot, canUndo, canRedo, weapons } = useWeaponStore();
  const { theme, toggleTheme } = useTheme();

  const handleSave = () => {
    saveSnapshot(role, "Snapshot manual");
    toast({ title: "Snapshot salvo!", description: "Configuração salva com sucesso." });
  };

  const handleExportJSON = () => {
    exportAsJSON(weapons);
    toast({ title: "Exportado!", description: "Arquivo JSON baixado." });
  };

  const handleExportCSV = () => {
    exportAsCSV(weapons);
    toast({ title: "Exportado!", description: "Arquivo CSV baixado." });
  };

  return (
    <>
      <header className="border-b border-border px-6 py-3 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
              V
            </div>
            <div className="min-w-0 hidden sm:block">
              <h1 className="text-base font-bold text-foreground tracking-tight leading-tight">
                Vlog Store
              </h1>
              <p className="text-[10px] text-muted-foreground leading-tight">
                WeaponSystem Dashboard
              </p>
            </div>
          </Link>

          {/* Nav */}
          <nav className="ml-6 hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-all ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1">
            {/* Undo/Redo/Reset */}
            <div className="flex items-center gap-0.5 mr-1">
              <HeaderIconBtn onClick={undo} disabled={!canUndo()} tip="Desfazer"><Undo2 className="w-3.5 h-3.5" /></HeaderIconBtn>
              <HeaderIconBtn onClick={redo} disabled={!canRedo()} tip="Refazer"><Redo2 className="w-3.5 h-3.5" /></HeaderIconBtn>
              <HeaderIconBtn onClick={resetToDefault} tip="Resetar"><RotateCcw className="w-3.5 h-3.5" /></HeaderIconBtn>
              <HeaderIconBtn onClick={handleSave} tip="Salvar snapshot"><Save className="w-3.5 h-3.5" /></HeaderIconBtn>
            </div>

            {/* Export */}
            <div className="flex items-center gap-0.5 border-l border-border pl-1 mr-1">
              <HeaderIconBtn onClick={handleExportJSON} tip="Exportar JSON"><FileJson className="w-3.5 h-3.5" /></HeaderIconBtn>
              <HeaderIconBtn onClick={handleExportCSV} tip="Exportar CSV"><FileSpreadsheet className="w-3.5 h-3.5" /></HeaderIconBtn>
            </div>

            {/* Theme */}
            <HeaderIconBtn onClick={toggleTheme} tip={theme === "dark" ? "Modo claro" : "Modo escuro"}>
              <AnimatePresence mode="wait">
                <motion.div key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                </motion.div>
              </AnimatePresence>
            </HeaderIconBtn>

            {/* Profile */}
            <select
              value={profile}
              onChange={(e) => setProfile(e.target.value as any)}
              className="text-[10px] uppercase tracking-widest bg-muted text-muted-foreground px-2 py-1 rounded-md border border-border focus:outline-none focus:ring-1 focus:ring-primary ml-1"
            >
              {Object.entries(BALANCE_PROFILES).map(([key, p]) => (
                <option key={key} value={key}>{p.label}</option>
              ))}
            </select>

            {/* Role */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="text-[10px] uppercase tracking-widest bg-muted text-muted-foreground px-2 py-1 rounded-md border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="admin">Admin</option>
              <option value="balanceador">Balanceador</option>
              <option value="moderador">Moderador</option>
            </select>

            <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-md flex items-center gap-1 ${ROLE_COLORS[role]}`}>
              <Shield className="w-3 h-3" />
              {role}
            </span>

            {/* Docs link */}
            <Tooltip>
              <TooltipTrigger asChild>
                <a href="https://docs.vlogstore.com" target="_blank" rel="noopener noreferrer"
                  className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </TooltipTrigger>
              <TooltipContent>Documentação</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className="border-b border-border bg-card/50 md:hidden flex overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs whitespace-nowrap border-b-2 ${
                isActive
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
});

function HeaderIconBtn({ onClick, disabled, tip, children }: { onClick: () => void; disabled?: boolean; tip: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={onClick}
          disabled={disabled}
          className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 transition-all active:scale-95"
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent>{tip}</TooltipContent>
    </Tooltip>
  );
}
