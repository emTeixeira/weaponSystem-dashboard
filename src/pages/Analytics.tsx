import { useMemo } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useWeaponStore } from "@/store/weaponStore";
import { CALIBERS, CATEGORY_LABELS, BODY_PARTS, PART_LABELS, PLAYER_HEALTH, BALANCE_PROFILES } from "@/constants";
import { simulateCombat } from "@/utils/damageCalc";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  PieChart, Pie, Cell
} from "recharts";

const CHART_COLORS = [
  "hsl(250, 80%, 58%)", "hsl(210, 80%, 55%)", "hsl(142, 70%, 45%)",
  "hsl(0, 72%, 51%)", "hsl(270, 60%, 55%)", "hsl(45, 90%, 55%)",
];

const Analytics = () => {
  const { weapons, profile } = useWeaponStore();

  const damageData = useMemo(() =>
    Object.entries(weapons).map(([key, w]) => {
      const cal = CALIBERS[w.caliber];
      const baseDmg = w.damageOverride ?? cal?.baseDamage ?? 0;
      return { name: w.name.split(" ").slice(0, 2).join(" "), damage: Math.round(baseDmg * BALANCE_PROFILES[profile].damageMultiplier), fireRate: w.fireRate, magazine: w.magazineSize };
    }), [weapons, profile]);

  const ttkData = useMemo(() =>
    Object.entries(weapons).map(([key, w]) => {
      const r = simulateCombat(key, 15, "chest", null, profile, weapons);
      return { name: w.name.split(" ").slice(0, 2).join(" "), ttk: Number((r.estimatedTTK / 1000).toFixed(2)), shots: r.shotsToKill };
    }), [weapons, profile]);

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(weapons).forEach((w) => { counts[w.category] = (counts[w.category] || 0) + 1; });
    return Object.entries(counts).map(([cat, count]) => ({ name: CATEGORY_LABELS[cat] ?? cat, value: count }));
  }, [weapons]);

  const radarData = useMemo(() => {
    const top5 = Object.entries(weapons).slice(0, 5);
    return Object.entries(BODY_PARTS).map(([part, cfg]) => {
      const row: Record<string, any> = { part: PART_LABELS[part] };
      top5.forEach(([key, w]) => {
        const r = simulateCombat(key, 15, part, null, profile, weapons);
        row[w.name] = Number(r.finalDamage.toFixed(1));
      });
      return row;
    });
  }, [weapons, profile]);

  const top5Names = useMemo(() => Object.values(weapons).slice(0, 5).map((w) => w.name), [weapons]);

  const tooltipStyle = {
    background: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: 8,
    fontSize: 12,
    color: "hsl(var(--foreground))",
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />
      <Breadcrumbs />
      <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full">
        <h2 className="text-lg font-bold text-foreground mb-1">📊 Analytics</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Análise de balanceamento — perfil <span className="text-primary font-medium">{BALANCE_PROFILES[profile].label}</span>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Dano Base por Arma" delay={0}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={damageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} angle={-25} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <RTooltip contentStyle={tooltipStyle} />
                <Bar dataKey="damage" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="TTK ao Peito (15m, sem colete)" delay={0.05}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={ttkData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} angle={-25} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} unit="s" />
                <RTooltip contentStyle={tooltipStyle} />
                <Bar dataKey="ttk" fill="hsl(0,72%,51%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Distribuição por Categoria" delay={0.1}>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <RTooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Dano por Parte do Corpo (Top 5)" delay={0.15}>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="part" tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} />
                <PolarRadiusAxis tick={{ fontSize: 8, fill: "hsl(var(--muted-foreground))" }} />
                {top5Names.map((name, i) => (
                  <Radar key={name} name={name} dataKey={name} stroke={CHART_COLORS[i]} fill={CHART_COLORS[i]} fillOpacity={0.15} />
                ))}
                <RTooltip contentStyle={tooltipStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </main>
      <AppFooter />
    </div>
  );
};

function ChartCard({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-border rounded-lg p-5"
    >
      <h3 className="text-sm font-bold text-foreground mb-4">{title}</h3>
      {children}
    </motion.div>
  );
}

export default Analytics;
