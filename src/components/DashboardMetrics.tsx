import { memo, useMemo } from "react";
import { useWeaponStore } from "@/store/weaponStore";
import { CALIBERS, BALANCE_PROFILES, CATEGORY_LABELS } from "@/constants";
import { simulateCombat } from "@/utils/damageCalc";
import { Crosshair, Target, Clock, Layers } from "lucide-react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip as RTooltip,
  CartesianGrid, PieChart, Pie, Cell
} from "recharts";

const CHART_COLORS = [
  "hsl(250, 80%, 58%)", "hsl(210, 80%, 55%)", "hsl(142, 70%, 45%)",
  "hsl(0, 72%, 51%)", "hsl(270, 60%, 55%)", "hsl(45, 90%, 55%)",
];

export const DashboardMetrics = memo(function DashboardMetrics() {
  const { weapons, profile } = useWeaponStore();

  const metrics = useMemo(() => {
    const entries = Object.entries(weapons);
    const totalWeapons = entries.length;
    const categories = new Set(entries.map(([, w]) => w.category)).size;

    let totalDmg = 0;
    let totalTTK = 0;
    let maxDmgWeapon = { name: "", dmg: 0 };

    entries.forEach(([key, w]) => {
      const cal = CALIBERS[w.caliber];
      const dmg = (w.damageOverride ?? cal?.baseDamage ?? 0) * BALANCE_PROFILES[profile].damageMultiplier;
      totalDmg += dmg;
      if (dmg > maxDmgWeapon.dmg) maxDmgWeapon = { name: w.name, dmg };

      const r = simulateCombat(key, 15, "chest", null, profile, weapons);
      totalTTK += r.estimatedTTK;
    });

    return {
      totalWeapons,
      categories,
      avgDamage: Math.round(totalDmg / totalWeapons),
      avgTTK: ((totalTTK / totalWeapons) / 1000).toFixed(2),
      topWeapon: maxDmgWeapon.name,
    };
  }, [weapons, profile]);

  const damageChart = useMemo(() =>
    Object.entries(weapons).map(([, w]) => {
      const cal = CALIBERS[w.caliber];
      return {
        name: w.name.split(" ").slice(0, 2).join(" "),
        damage: Math.round((w.damageOverride ?? cal?.baseDamage ?? 0) * BALANCE_PROFILES[profile].damageMultiplier),
      };
    }), [weapons, profile]);

  const categoryPie = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(weapons).forEach((w) => { counts[w.category] = (counts[w.category] || 0) + 1; });
    return Object.entries(counts).map(([cat, count]) => ({ name: CATEGORY_LABELS[cat] ?? cat, value: count }));
  }, [weapons]);

  const cards = [
    { icon: Crosshair, label: "Total de Armas", value: metrics.totalWeapons, color: "text-primary" },
    { icon: Layers, label: "Categorias", value: metrics.categories, color: "text-badge-blue" },
    { icon: Target, label: "Dano Médio", value: metrics.avgDamage, color: "text-destructive" },
    { icon: Clock, label: "TTK Médio", value: `${metrics.avgTTK}s`, color: "text-badge-yellow" },
  ];

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-lg p-4 card-hover"
          >
            <div className="flex items-center gap-2 mb-2">
              <card.icon className={`w-4 h-4 ${card.color}`} />
              <span className="text-xs text-muted-foreground">{card.label}</span>
            </div>
            <div className={`text-2xl font-bold ${card.color} font-mono-code`}>{card.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-lg p-5"
        >
          <h3 className="text-sm font-bold text-foreground mb-4">Dano por Arma ({BALANCE_PROFILES[profile].label})</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={damageChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} angle={-25} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} />
              <RTooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12, color: "hsl(var(--foreground))" }} />
              <Bar dataKey="damage" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-card border border-border rounded-lg p-5"
        >
          <h3 className="text-sm font-bold text-foreground mb-4">Distribuição por Categoria</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}>
                {categoryPie.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <RTooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12, color: "hsl(var(--foreground))" }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
});
