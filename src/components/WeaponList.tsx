import { useMemo, memo } from "react";
import { CALIBERS, CATEGORY_LABELS, CATEGORY_ICONS, BODY_PARTS } from "@/constants";
import { useWeaponStore } from "@/store/weaponStore";
import { Shield, AlertTriangle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { motion } from "framer-motion";

export const WeaponList = memo(function WeaponList() {
  const { weapons, searchQuery, categoryFilter } = useWeaponStore();

  const categories = useMemo(() => {
    const result: Record<string, Array<{ key: string } & typeof weapons[string]>> = {};
    Object.entries(weapons).forEach(([key, weapon]) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!weapon.name.toLowerCase().includes(q) && !key.toLowerCase().includes(q)) return;
      }
      if (categoryFilter && weapon.category !== categoryFilter) return;
      if (!result[weapon.category]) result[weapon.category] = [];
      result[weapon.category].push({ key, ...weapon });
    });
    return result;
  }, [weapons, searchQuery, categoryFilter]);

  if (Object.keys(categories).length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-sm">Nenhuma arma encontrada.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {Object.entries(categories).map(([category, weaponList]) => (
        <section key={category}>
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <span>{CATEGORY_ICONS[category]}</span>
            {CATEGORY_LABELS[category]}
            <span className="text-xs text-muted-foreground font-normal ml-2">({weaponList.length})</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {weaponList.map((weapon, i) => {
              const caliber = CALIBERS[weapon.caliber];
              const effectiveDamage = weapon.damageOverride ?? caliber?.baseDamage ?? 0;
              const durabilityPct = 100 - weapon.durability.jamThreshold;
              const isLowDurability = weapon.durability.jamChanceBase > 0.03;
              const headDmg = effectiveDamage * (BODY_PARTS.head?.multiplier ?? 4);
              const chestDmg = effectiveDamage * (BODY_PARTS.chest?.multiplier ?? 1);
              const limbDmg = effectiveDamage * (BODY_PARTS.left_arm?.multiplier ?? 0.55);

              return (
                <motion.div
                  key={weapon.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-card border border-border rounded-lg p-4 card-hover relative"
                >
                  {/* Low durability warning */}
                  {isLowDurability && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="absolute top-3 right-3">
                          <AlertTriangle className="w-4 h-4 text-badge-yellow animate-pulse" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>Alta chance de emperramento ({(weapon.durability.jamChanceBase * 100).toFixed(1)}%)</TooltipContent>
                    </Tooltip>
                  )}

                  <div className="flex items-start justify-between mb-3 pr-6">
                    <div>
                      <h3 className="font-bold text-foreground text-sm">{weapon.name}</h3>
                      <p className="text-[10px] text-muted-foreground font-mono-code">{weapon.key}</p>
                    </div>
                    <Tooltip>
                      <TooltipTrigger>
                        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-md font-mono-code">
                          {weapon.caliber}
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Calibre: {caliber?.name}</p>
                        <p>Penetração: {((caliber?.penetration ?? 0) * 100).toFixed(0)}%</p>
                        <p>Alcance: {caliber?.maxRange}m</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <StatBlock label="Dano" value={effectiveDamage} icon="💀" tooltip="Dano base do calibre ou override" />
                    <StatBlock label="Cadência" value={`${weapon.fireRate}ms`} icon="⚡" tooltip="Intervalo entre disparos" />
                    <StatBlock label="Pente" value={weapon.magazineSize} icon="📦" tooltip="Capacidade do carregador" />
                  </div>

                  {/* Body part damage row */}
                  <div className="grid grid-cols-3 gap-2 mb-3 text-[10px]">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="bg-destructive/10 text-destructive rounded px-2 py-1 text-center cursor-help">
                          🧠 {headDmg.toFixed(0)}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>Dano na cabeça (4.0x)</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="bg-primary/10 text-primary rounded px-2 py-1 text-center cursor-help">
                          🫀 {chestDmg.toFixed(0)}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>Dano no peito (1.0x)</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="bg-muted text-muted-foreground rounded px-2 py-1 text-center cursor-help">
                          💪 {limbDmg.toFixed(0)}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>Dano no braço (0.55x)</TooltipContent>
                    </Tooltip>
                  </div>

                  {/* Durability bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                      <span>Durabilidade</span>
                      <span>Emperr: {(weapon.durability.jamChanceBase * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${isLowDurability ? "bg-badge-yellow" : "bg-primary"}`}
                        style={{ width: `${durabilityPct}%` }}
                      />
                    </div>
                  </div>

                  {/* License + Range */}
                  <div className="flex items-center justify-between text-[10px]">
                    {weapon.requiresLicense ? (
                      <span className="flex items-center gap-1 text-badge-green">
                        <Shield className="w-3 h-3" />
                        {weapon.licenseType?.replace(/_/g, " ")}
                      </span>
                    ) : (
                      <span className="text-destructive font-medium">⚠ Ilegal</span>
                    )}
                    <span className="text-muted-foreground">
                      Alcance: {caliber?.maxRange ?? "?"}m
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
});

function StatBlock({ label, value, icon, tooltip }: { label: string; value: string | number; icon: string; tooltip: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="bg-muted/50 rounded-md p-2 text-center cursor-help hover:bg-muted transition-colors">
          <div className="text-sm mb-0.5">{icon}</div>
          <div className="text-xs font-bold text-foreground font-mono-code">{value}</div>
          <div className="text-[9px] text-muted-foreground">{label}</div>
        </div>
      </TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}
