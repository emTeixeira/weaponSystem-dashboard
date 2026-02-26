import { memo } from "react";
import { useWeaponStore } from "@/store/weaponStore";
import { Clock, RotateCcw } from "lucide-react";

export const VersionPanel = memo(function VersionPanel() {
  const { snapshots, restoreSnapshot, role } = useWeaponStore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-foreground mb-1 font-display">Histórico de Versões</h2>
        <p className="text-sm text-muted-foreground">
          Snapshots salvos da configuração. Use o botão 💾 no header para criar novos.
        </p>
      </div>

      {snapshots.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Clock className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p className="text-sm">Nenhum snapshot salvo ainda.</p>
          <p className="text-xs mt-1">Clique em 💾 no cabeçalho para salvar o estado atual.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {[...snapshots].reverse().map((snap) => (
            <div key={snap.id} className="bg-card border border-border rounded-lg p-4 flex items-center justify-between card-hover">
              <div>
                <h3 className="text-sm font-bold text-foreground">{snap.description}</h3>
                <div className="flex items-center gap-3 text-[10px] text-muted-foreground mt-1">
                  <span>👤 {snap.author}</span>
                  <span>📅 {new Date(snap.timestamp).toLocaleString("pt-BR")}</span>
                  <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded">{snap.profile}</span>
                  <span>{Object.keys(snap.weapons).length} armas</span>
                </div>
              </div>
              {role !== "moderador" && (
                <button
                  onClick={() => restoreSnapshot(snap.id)}
                  className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 bg-primary/10 px-3 py-1.5 rounded transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restaurar
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});
