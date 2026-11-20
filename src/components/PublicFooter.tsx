import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

interface PublicFooterProps {
  variant?: "default" | "landing";
}

export function PublicFooter({ variant = "default" }: PublicFooterProps) {
  const isLanding = variant === "landing";
  const linkCls = isLanding
    ? "text-[#8ca8ac] hover:text-[#f0f9f8] transition-colors"
    : "text-muted-foreground hover:text-foreground transition-colors";
  const headingCls = isLanding
    ? "font-display font-bold text-[#f0f9f8] mb-4"
    : "font-display font-bold text-foreground mb-4";

  return (
    <footer
      className={
        isLanding
          ? "relative z-10 border-t border-teal-300/15 bg-[#040a0e]"
          : "bg-card border-t border-border"
      }
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isLanding ? "bg-teal-400 text-[#041014]" : "bg-primary text-primary-foreground"
                }`}
              >
                <BookOpen className="w-4 h-4" />
              </div>
              <span
                className={`font-display text-lg font-bold ${
                  isLanding ? "text-[#f0f9f8]" : "text-foreground"
                }`}
              >
                FlipClass
              </span>
            </div>
            <p
              className={`text-sm leading-relaxed ${
                isLanding ? "text-[#8ca8ac]" : "text-muted-foreground"
              }`}
            >
              Plataforma de sala de aula invertida com IA pedagógica auditável para professores, educadores e instituições.
            </p>
          </div>

          {/* Produto */}
          <div>
            <h4 className={headingCls}>Produto</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/auth" className={linkCls}>
                  Criar Conta
                </Link>
              </li>
              <li>
                <Link to="/auth" className={linkCls}>
                  Entrar
                </Link>
              </li>
              <li>
                <Link to="/planos" className={linkCls}>
                  Planos
                </Link>
              </li>
              <li>
                <Link to="/funcionalidades" className={linkCls}>
                  Funcionalidades
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h4 className={headingCls}>Recursos</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#enter-room"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("enter-room");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    else window.location.href = "/#enter-room";
                  }}
                  className={linkCls}
                >
                  Sala Virtual (PIN)
                </a>
              </li>
              <li>
                <Link to="/documentacao" className={linkCls}>
                  Documentação
                </Link>
              </li>
              <li>
                <Link to="/contato" className={linkCls}>
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className={headingCls}>Legal</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/termos" className={linkCls}>
                  Termos de Serviço
                </Link>
              </li>
              <li>
                <Link to="/privacidade" className={linkCls}>
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link to="/cookies" className={linkCls}>
                  Política de Cookies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    const stored = localStorage.getItem("flipclass_cookie_consent");
                    if (stored) localStorage.removeItem("flipclass_cookie_consent");
                    window.location.reload();
                  }}
                  className={linkCls}
                >
                  Gerenciar Cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className={`mt-10 pt-6 text-center text-sm border-t ${
            isLanding
              ? "border-teal-300/10 text-[#7c999d]"
              : "border-border text-muted-foreground"
          }`}
        >
          <p>
            © {new Date().getFullYear()} FlipClass. Todos os direitos reservados. — Desenvolvido por{" "}
            <strong className={isLanding ? "text-[#f0f9f8]" : "text-foreground"}>
              Sérgio Araújo
            </strong>
            .{" "}
            <strong className={isLanding ? "text-[#f0f9f8]" : "text-foreground"}>
              Posologia Produções
            </strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
