import { CALIBERS } from "@/constants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { memo } from "react";

export const CaliberPanel = memo(function CaliberPanel() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Cada calibre define penetração, velocidade, dano base e drop-off de distância.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(CALIBERS).map(([key, cal]) => (
          <div key={key} className="bg-card border border-border rounded-lg p-5 card-hover">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground">{cal.name}</h3>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-mono">
                {key}
              </span>
            </div>
            <div className="space-y-3">
              <BarStat label="Penetração" value={cal.penetration} max={1} color="primary" tooltip="Capacidade de penetrar coletes" />
              <BarStat label="Dano Base" value={cal.baseDamage} max={60} color="destructive" tooltip="Dano base antes de multiplicadores" />
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                <MiniStat label="Velocidade" value={`${cal.velocity} m/s`} />
                <MiniStat label="Alcance" value={`${cal.maxRange}m`} />
                <MiniStat label="Drop Start" value={`${cal.dropoffStart}m`} />
                <MiniStat label="Drop End" value={`${cal.dropoffEnd}m`} />
                <MiniStat label="Dano Mín." value={`${(cal.dropoffMinDamage * 100).toFixed(0)}%`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

function BarStat({ label, value, max, color, tooltip }: { label: string; value: number; max: number; color: string; tooltip: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="cursor-help">
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
            <span>{label}</span>
            <span>{value <= 1 ? `${(value * 100).toFixed(0)}%` : value}</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${color === "primary" ? "bg-primary" : "bg-destructive"}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center bg-muted/40 rounded p-1.5">
      <div className="text-xs font-bold text-foreground">{value}</div>
      <div className="text-[9px] text-muted-foreground">{label}</div>
    </div>
  );
}
