import { useState, useMemo, memo } from "react";
import { useWeaponStore } from "@/store/weaponStore";
import { CALIBERS, CATEGORY_LABELS } from "@/constants";

export const WeaponComparator = memo(function WeaponComparator() {
  const { weapons } = useWeaponStore();
  const weaponKeys = Object.keys(weapons);
  const [leftKey, setLeftKey] = useState(weaponKeys[0] ?? "");
  const [rightKey, setRightKey] = useState(weaponKeys[1] ?? "");

  const left = weapons[leftKey];
  const right = weapons[rightKey];

  const stats = useMemo(() => {
    if (!left || !right) return [];
    const calL = CALIBERS[left.caliber];
    const calR = CALIBERS[right.caliber];
    return [
      { label: "Dano", left: left.damageOverride ?? calL?.baseDamage ?? 0, right: right.damageOverride ?? calR?.baseDamage ?? 0, higher: "better" },
      { label: "Cadência (ms)", left: left.fireRate, right: right.fireRate, higher: "worse" },
      { label: "Pente", left: left.magazineSize, right: right.magazineSize, higher: "better" },
      { label: "Penetração", left: Math.round((calL?.penetration ?? 0) * 100), right: Math.round((calR?.penetration ?? 0) * 100), higher: "better" },
      { label: "Velocidade (m/s)", left: calL?.velocity ?? 0, right: calR?.velocity ?? 0, higher: "better" },
      { label: "Alcance (m)", left: calL?.maxRange ?? 0, right: calR?.maxRange ?? 0, higher: "better" },
      { label: "Perda/Tiro", left: left.durability.lossPerShot, right: right.durability.lossPerShot, higher: "worse" },
      { label: "Chance Emperr. (%)", left: left.durability.jamChanceBase * 100, right: right.durability.jamChanceBase * 100, higher: "worse" },
    ];
  }, [left, right]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Compare duas armas lado a lado.</p>

      <div className="grid grid-cols-2 gap-4">
        <WeaponSelect value={leftKey} onChange={setLeftKey} weapons={weapons} />
        <WeaponSelect value={rightKey} onChange={setRightKey} weapons={weapons} />
      </div>

      {left && right && (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="grid grid-cols-3 text-xs text-muted-foreground uppercase tracking-wider border-b border-border px-4 py-2.5">
            <span>{left.name}</span>
            <span className="text-center">Stat</span>
            <span className="text-right">{right.name}</span>
          </div>
          {stats.map((stat) => {
            const leftBetter = stat.higher === "better" ? stat.left > stat.right : stat.left < stat.right;
            const rightBetter = stat.higher === "better" ? stat.right > stat.left : stat.right < stat.left;
            const equal = stat.left === stat.right;
            return (
              <div key={stat.label} className="grid grid-cols-3 items-center px-4 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <span className={`text-sm font-mono ${!equal && leftBetter ? "text-badge-green font-bold" : "text-foreground"}`}>
                  {typeof stat.left === "number" ? Number(stat.left.toFixed(2)) : stat.left}
                </span>
                <span className="text-center text-xs text-muted-foreground">{stat.label}</span>
                <span className={`text-sm font-mono text-right ${!equal && rightBetter ? "text-badge-green font-bold" : "text-foreground"}`}>
                  {typeof stat.right === "number" ? Number(stat.right.toFixed(2)) : stat.right}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
});

function WeaponSelect({ value, onChange, weapons }: { value: string; onChange: (v: string) => void; weapons: Record<string, any> }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-muted border border-border rounded text-sm px-3 py-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-full"
    >
      {Object.entries(weapons).map(([key, w]) => (
        <option key={key} value={key}>{(w as any).name} ({key})</option>
      ))}
    </select>
  );
}
