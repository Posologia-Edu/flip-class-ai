import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, KeyRound, Menu, X } from "lucide-react";
import FloatingAuth from "@/components/FloatingAuth";

const navItems = [
  { label: "Recursos", to: "/funcionalidades" },
  { label: "Como funciona", to: "/#como-funciona" },
  { label: "Sobre", to: "/contato" },
  { label: "Planos", to: "/planos" },
  { label: "Documentação", to: "/documentacao" },
];

function isActivePath(currentPath: string, targetPath: string) {
  if (targetPath.startsWith("/#")) return false;
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

interface PublicHeaderProps {
  variant?: "default" | "landing";
}

export function PublicHeader({ variant = "default" }: PublicHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLanding = variant === "landing";

  const handleHashNav = (hashTarget: string) => {
    setMobileOpen(false);
    const id = hashTarget.replace(/^\/#/, "");
    if (location.pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate("/");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto max-w-6xl rounded-[2rem] border p-2 backdrop-blur-xl transition-colors ${
          isLanding
            ? "border-teal-300/20 bg-[#07141a]/85 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "border-border/70 bg-card/90 shadow-[var(--shadow-elevated)]"
        }`}
      >
        <div className="flex min-h-14 items-center justify-between gap-2 px-1 sm:px-2">
          <Link
            to="/"
            className={`flex shrink-0 items-center gap-2 rounded-full px-2.5 py-2 transition-colors sm:px-3 ${
              isLanding
                ? "bg-teal-400/10 text-[#f0f9f8] hover:bg-teal-400/15"
                : "bg-primary/10 text-foreground hover:bg-primary/15"
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${
                isLanding
                  ? "bg-teal-400 text-[#041014]"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-bold leading-tight sm:text-base">
              <span className="hidden sm:block">FlipClass</span>
              <span className="sm:hidden">Flip</span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              if (item.to.startsWith("/#")) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleHashNav(item.to)}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors xl:px-4 ${
                      isLanding
                        ? "text-[#9cb8bb] hover:bg-teal-400/10 hover:text-[#f0f9f8]"
                        : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }

              const active = isActivePath(location.pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors xl:px-4 ${
                    isLanding
                      ? active
                        ? "bg-teal-400/15 text-teal-200"
                        : "text-[#9cb8bb] hover:bg-teal-400/10 hover:text-[#f0f9f8]"
                      : active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {isLanding ? (
              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById("room-pin-input");
                  if (input) {
                    input.scrollIntoView({ behavior: "smooth", block: "center" });
                    input.focus();
                  } else {
                    handleHashNav("/#enter-room");
                  }
                }}
                className="hidden items-center gap-1.5 rounded-full border border-teal-300/25 bg-teal-400/10 px-3.5 py-2 text-xs font-semibold text-teal-200 transition-colors hover:border-teal-300/50 hover:bg-teal-400/15 sm:inline-flex"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Entrar com PIN
              </button>
            ) : (
              <div className="hidden items-center gap-0.5 rounded-full bg-secondary/70 p-1 sm:flex" aria-label="Idioma">
                <span className="rounded-full bg-card px-2.5 py-1.5 text-[10px] font-semibold text-foreground shadow-sm">BR</span>
                <span className="px-2 py-1.5 text-[10px] font-medium text-muted-foreground">US</span>
                <span className="px-2 py-1.5 text-[10px] font-medium text-muted-foreground">ES</span>
              </div>
            )}

            <div className="hidden sm:block">
              <FloatingAuth
                showChevron={false}
                className={
                  isLanding
                    ? "h-10 rounded-full border-0 bg-teal-400 px-5 font-semibold text-[#041014] shadow-sm hover:bg-teal-300 hover:text-[#041014]"
                    : "h-10 rounded-full border-0 bg-foreground px-5 text-background shadow-sm hover:bg-foreground/90 hover:text-background"
                }
              />
            </div>

            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                isLanding
                  ? "border-teal-300/25 bg-[#091920] text-[#f0f9f8] hover:bg-teal-400/15"
                  : "border-border bg-background text-foreground hover:bg-secondary"
              }`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-public-navigation"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-public-navigation"
            aria-label="Navegação principal"
            className={`border-t px-2 pb-2 pt-2 lg:hidden ${
              isLanding ? "border-teal-300/15" : "border-border/70"
            }`}
          >
            <div className="grid gap-1 sm:grid-cols-2">
              {navItems.map((item) =>
                item.to.startsWith("/#") ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleHashNav(item.to)}
                    className={`rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isLanding
                        ? "text-[#9cb8bb] hover:bg-teal-400/10 hover:text-[#f0f9f8]"
                        : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isLanding
                        ? isActivePath(location.pathname, item.to)
                          ? "bg-teal-400/15 text-teal-200"
                          : "text-[#9cb8bb] hover:bg-teal-400/10 hover:text-[#f0f9f8]"
                        : isActivePath(location.pathname, item.to)
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
            <div
              className={`mt-2 flex items-center justify-between border-t px-1 pt-2 sm:hidden ${
                isLanding ? "border-teal-300/15" : "border-border/70"
              }`}
            >
              {isLanding ? (
                <button
                  type="button"
                  onClick={() => handleHashNav("/#enter-room")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/25 bg-teal-400/10 px-3 py-2 text-xs font-semibold text-teal-200"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  Entrar com PIN
                </button>
              ) : (
                <div className="flex items-center gap-1 rounded-full bg-secondary/70 p-1" aria-label="Idioma">
                  <span className="rounded-full bg-card px-2.5 py-1.5 text-[10px] font-semibold text-foreground shadow-sm">BR</span>
                  <span className="px-2 py-1.5 text-[10px] font-medium text-muted-foreground">US</span>
                  <span className="px-2 py-1.5 text-[10px] font-medium text-muted-foreground">ES</span>
                </div>
              )}
              <FloatingAuth
                showChevron={false}
                className={
                  isLanding
                    ? "h-10 rounded-full border-0 bg-teal-400 px-5 font-semibold text-[#041014] shadow-sm hover:bg-teal-300 hover:text-[#041014]"
                    : "h-10 rounded-full border-0 bg-foreground px-5 text-background shadow-sm hover:bg-foreground/90 hover:text-background"
                }
              />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
