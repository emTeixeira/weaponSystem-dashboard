import { memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const ROUTE_LABELS: Record<string, string> = {
  "/": "Dashboard",
  "/analytics": "Analytics",
  "/simulator": "Simulador",
};

const TAB_LABELS: Record<string, string> = {
  weapons: "Armas",
  calibers: "Calibres",
  damage: "Dano",
  compare: "Comparar",
  versions: "Versões",
  structure: "Estrutura",
};

export const Breadcrumbs = memo(function Breadcrumbs({ activeTab }: { activeTab?: string }) {
  const location = useLocation();
  const routeLabel = ROUTE_LABELS[location.pathname] ?? "Página";

  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground px-6 py-2 border-b border-border bg-muted/30">
      <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
        <Home className="w-3 h-3" />
        <span>Vlog Store</span>
      </Link>
      <ChevronRight className="w-3 h-3" />
      <span className={!activeTab ? "text-foreground font-medium" : "hover:text-primary"}>
        {location.pathname === "/" ? (
          <Link to="/" className="hover:text-primary transition-colors">{routeLabel}</Link>
        ) : routeLabel}
      </span>
      {activeTab && TAB_LABELS[activeTab] && (
        <>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium">{TAB_LABELS[activeTab]}</span>
        </>
      )}
    </div>
  );
});
