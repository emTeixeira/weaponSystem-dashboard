import { useState, useMemo } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useWeaponStore } from "@/store/weaponStore";
import { CALIBERS, BODY_PARTS, PART_LABELS, VESTS, BALANCE_PROFILES, PLAYER_HEALTH } from "@/constants";
import { simulateCombat } from "@/utils/damageCalc";
import { Swords, Heart, Clock, Crosshair } from "lucide-react";
import { motion } from "framer-motion";

const Simulator = () => {
  const { weapons, profile } = useWeaponStore();
  const weaponKeys = Object.keys(weapons);

  const [weaponKey, setWeaponKey] = useState(weaponKeys[0] ?? "");
  const [distance, setDistance] = useState(20);
  const [bodyPart, setBodyPart] = useState("chest");
  const [vestIndex, setVestIndex] = useState(-1);

  const vest = vestIndex >= 0 ? VESTS[vestIndex] : null;
  const result = useMemo(
    () => simulateCombat(weaponKey, distance, bodyPart, vest, profile, weapons),
    [weaponKey, distance, bodyPart, vest, profile, weapons]
  );
  const weapon = weapons[weaponKey];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />
      <Breadcrumbs />
      <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full">
        <h2 className="text-lg font-bold text-foreground mb-1 flex items-center gap-2">
          <Swords className="w-5 h-5 text-primary" />
          Simulador de Combate
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Calcule dano, tiros para matar e TTK com base nas configurações atuais.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1 space-y-4">
            <FieldGroup label="Arma">
              <select value={weaponKey} onChange={(e) => setWeaponKey(e.target.value)} className="sim-select">
                {weaponKeys.map((k) => (<option key={k} value={k}>{weapons[k].name}</option>))}
              </select>
            </FieldGroup>
            <FieldGroup label={`Distância: ${distance}m`}>
              <input type="range" min={1} max={CALIBERS[weapon?.caliber]?.maxRange ?? 200} value={distance}
                onChange={(e) => setDistance(Number(e.target.value))} className="w-full accent-primary" />
            </FieldGroup>
            <FieldGroup label="Parte do Corpo">
              <select value={bodyPart} onChange={(e) => setBodyPart(e.target.value)} className="sim-select">
                {Object.entries(PART_LABELS).map(([k, v]) => (<option key={k} value={k}>{v} ({BODY_PARTS[k].multiplier}x)</option>))}
              </select>
            </FieldGroup>
            <FieldGroup label="Colete">
              <select value={vestIndex} onChange={(e) => setVestIndex(Number(e.target.value))} className="sim-select">
                <option value={-1}>Sem colete</option>
                {VESTS.map((v, i) => (<option key={i} value={i}>{v.name} ({(v.absorption * 100)}%)</option>))}
              </select>
            </FieldGroup>
            <div className="text-[10px] text-muted-foreground bg-muted/40 rounded-lg p-3 space-y-1">
              <div>Perfil: <span className="text-foreground font-bold">{BALANCE_PROFILES[profile].label}</span></div>
              <div>Multiplicador: <span className="text-foreground font-bold">{BALANCE_PROFILES[profile].damageMultiplier}x</span></div>
              <div>HP: <span className="text-foreground font-bold">{PLAYER_HEALTH}</span></div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <ResultCard icon={<Crosshair className="w-5 h-5" />} label="Dano/Tiro" value={result.finalDamage.toFixed(1)} color="text-destructive" />
              <ResultCard icon={<Heart className="w-5 h-5" />} label="Tiros p/ Matar" value={result.shotsToKill === Infinity ? "∞" : String(result.shotsToKill)} color="text-badge-red" />
              <ResultCard icon={<Clock className="w-5 h-5" />} label="TTK" value={result.estimatedTTK === Infinity ? "∞" : `${(result.estimatedTTK / 1000).toFixed(2)}s`} color="text-badge-yellow" />
            </div>

            <div className="bg-card border border-border rounded-lg p-5 space-y-3">
              <h3 className="text-sm font-bold text-foreground">Breakdown</h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <BreakdownRow label="Dano base" value={result.damageBreakdown.baseDamage} />
                <BreakdownRow label="Mult. corpo" value={`${result.damageBreakdown.bodyMultiplier}x`} />
                <BreakdownRow label="Drop-off" value={`${(result.damageBreakdown.distanceDropoff * 100).toFixed(1)}%`} />
                <BreakdownRow label="Mult. perfil" value={`${result.damageBreakdown.profileMultiplier}x`} />
                <BreakdownRow label="Redução colete" value={`-${result.damageBreakdown.vestReduction}`} highlight />
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                  <span>Progressão</span><span>{PLAYER_HEALTH} HP</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden flex">
                  {Array.from({ length: Math.min(result.shotsToKill, 20) }).map((_, i) => (
                    <div key={i} className="h-full bg-destructive border-r border-background" style={{ width: `${Math.min(100, (result.finalDamage / PLAYER_HEALTH) * 100)}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
};

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 block">{label}</label>
      {children}
    </div>
  );
}

function ResultCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-card border border-border rounded-lg p-4 text-center card-hover"
    >
      <div className={`${color} mb-2 flex justify-center`}>{icon}</div>
      <div className={`text-2xl font-bold ${color} font-mono-code`}>{value}</div>
      <div className="text-[10px] text-muted-foreground mt-1">{label}</div>
    </motion.div>
  );
}

function BreakdownRow({ label, value, highlight }: { label: string; value: string | number; highlight?: boolean }) {
  return (
    <div className="flex justify-between bg-muted/40 rounded-md px-3 py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-mono-code font-bold ${highlight ? "text-destructive" : "text-foreground"}`}>{value}</span>
    </div>
  );
}

export default Simulator;
