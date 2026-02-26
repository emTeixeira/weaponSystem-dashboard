export function StructurePanel() {
  const files = [
    { path: "fxmanifest.lua", desc: "Manifesto do recurso FiveM", type: "config" },
    { path: "config/calibers.lua", desc: "Definição de calibres + perfis de balanceamento", type: "config" },
    { path: "config/weapons.lua", desc: "Todas as armas com propriedades", type: "config" },
    { path: "config/damage.lua", desc: "Multiplicadores de corpo + coletes", type: "config" },
    { path: "config/recoil.lua", desc: "Recoil e spread por arma", type: "config" },
    { path: "config/economy.lua", desc: "Preços, licenças e manutenção", type: "config" },
    { path: "client/recoil.lua", desc: "Aplica recuo progressivo durante spray", type: "client" },
    { path: "client/spread.lua", desc: "Dispersão baseada em movimento", type: "client" },
    { path: "client/effects.lua", desc: "Efeitos de dano + emperramento visual", type: "client" },
    { path: "server/damage_sync.lua", desc: "Cálculo e validação de dano server-side", type: "server" },
    { path: "server/ammo_system.lua", desc: "Munição separada por calibre", type: "server" },
    { path: "server/durability.lua", desc: "Desgaste e emperramento", type: "server" },
    { path: "server/anti_cheat.lua", desc: "Validação de cadência, dano, distância", type: "server" },
    { path: "server/logs.lua", desc: "Logs completos + Discord webhook", type: "server" },
  ];

  const typeColors: Record<string, string> = {
    config: "bg-badge-yellow/10 text-badge-yellow",
    client: "bg-badge-blue/10 text-badge-blue",
    server: "bg-badge-green/10 text-badge-green",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-foreground mb-1 font-display">Estrutura do Recurso</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Todos os arquivos Lua estão em <code className="bg-muted px-1.5 py-0.5 rounded text-xs text-foreground">/public/weaponsystem/</code> — prontos para copiar para a pasta <code className="bg-muted px-1.5 py-0.5 rounded text-xs text-foreground">resources</code>.
        </p>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_auto] text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border px-4 py-2">
          <span>Tipo</span>
          <span className="pl-4">Arquivo</span>
          <span>Descrição</span>
        </div>
        {files.map((file) => (
          <div
            key={file.path}
            className="grid grid-cols-[auto_1fr_auto] items-center px-4 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
          >
            <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded ${typeColors[file.type]}`}>
              {file.type}
            </span>
            <span className="pl-4 text-sm font-mono text-foreground">{file.path}</span>
            <span className="text-xs text-muted-foreground">{file.desc}</span>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-lg p-5">
        <h3 className="text-sm font-bold text-foreground mb-3 font-display">Instalação</h3>
        <ol className="space-y-2 text-sm text-muted-foreground">
          <li><span className="text-primary font-mono mr-2">1.</span> Copie a pasta <code className="bg-muted px-1 rounded text-foreground">weaponsystem/</code> para <code className="bg-muted px-1 rounded text-foreground">resources/</code></li>
          <li><span className="text-primary font-mono mr-2">2.</span> Adicione <code className="bg-muted px-1 rounded text-foreground">ensure weaponsystem</code> no <code className="bg-muted px-1 rounded text-foreground">server.cfg</code></li>
          <li><span className="text-primary font-mono mr-2">3.</span> Ajuste <code className="bg-muted px-1 rounded text-foreground">Config.BalanceProfile</code> em <code className="bg-muted px-1 rounded text-foreground">config/calibers.lua</code></li>
          <li><span className="text-primary font-mono mr-2">4.</span> Reinicie o servidor</li>
        </ol>
      </div>
    </div>
  );
}
