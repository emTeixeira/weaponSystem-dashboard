import { BODY_PARTS, PART_LABELS, EFFECT_LABELS, VESTS } from "@/constants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { memo } from "react";

export const DamagePanel = memo(function DamagePanel() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-bold text-foreground mb-2 font-display">
          Multiplicadores por Parte do Corpo
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Headshot é quase fatal (4x). Braço reduz precisão, perna reduz velocidade.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(BODY_PARTS).map(([key, part]) => (
            <Tooltip key={key}>
              <TooltipTrigger asChild>
                <div className="bg-card border border-border rounded-lg p-4 card-hover text-center cursor-help">
                  <div className="text-2xl mb-2">
                    {key === "head" ? "🧠" : key.includes("arm") ? "💪" : key.includes("leg") ? "🦵" : key === "neck" ? "🫁" : key === "stomach" ? "🫄" : "🫀"}
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{PART_LABELS[key]}</h3>
                  <div className={`text-xl font-bold mt-1 ${part.multiplier >= 3 ? "text-destructive" : part.multiplier >= 1 ? "text-primary" : "text-muted-foreground"}`}>
                    {part.multiplier}x
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-2 space-y-0.5">
                    <div>Efeito: {EFFECT_LABELS[part.effect]}</div>
                    {part.effectIntensity && <div>Intensidade: {(part.effectIntensity * 100).toFixed(0)}%</div>}
                    <div>Sangramento: {(part.bleedChance * 100).toFixed(0)}%</div>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Multiplicador de dano aplicado quando atingido nesta parte</p>
                {part.effect !== "none" && <p>Efeito: {EFFECT_LABELS[part.effect]} ({((part.effectIntensity ?? 0) * 100).toFixed(0)}%)</p>}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-foreground mb-2 font-display">Sistema de Coletes</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {VESTS.map((vest, i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-4 card-hover">
              <div className="text-center mb-2">🛡️</div>
              <h3 className="text-sm font-bold text-foreground text-center">{vest.name}</h3>
              <div className="text-[10px] text-muted-foreground mt-2 space-y-1">
                <div className="flex justify-between"><span>Absorção</span><span className="text-foreground">{(vest.absorption * 100)}%</span></div>
                <div className="flex justify-between"><span>Durabilidade</span><span className="text-foreground">{vest.durability}</span></div>
                <div className="flex justify-between"><span>Resist. Penetr.</span><span className="text-foreground">{(vest.resist * 100)}%</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
});
