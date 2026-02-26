import { memo } from "react";
import { ExternalLink, Mail, Heart } from "lucide-react";

export const AppFooter = memo(function AppFooter() {
  return (
    <footer className="border-t border-border bg-card/50 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">V</div>
              <span className="font-bold text-foreground">Vlog Store</span>
            </div>
            <p className="text-xs text-muted-foreground">
              WeaponSystem Dashboard v0.0.1
            </p>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              Feito com amor para a comunidade FiveM!
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Recursos</h4>
            <ul className="space-y-1.5">
              <li>
                <a href="https://docs.vlogstore.com" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> Documentação
                </a>
              </li>
              <li>
                <a href="https://vlogstore.com/tutorials" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> Tutoriais
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2">Suporte</h4>
            <ul className="space-y-1.5">
              <li>
                <a href="mailto:suporte@vlogstore.com"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <Mail className="w-3 h-3" /> suporte@vlogstore.com
                </a>
              </li>
              <li>
                <a href="https://discord.gg/vlogstore" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> Discord
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-4 pt-4 text-center">
          <p className="text-[10px] text-muted-foreground">
            © {new Date().getFullYear()} Vlog Store. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
});
