import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Cookie, Settings2, Shield, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import type { CookiePreferences } from "@/hooks/useCookieConsent";

interface Props {
  show: boolean;
  onAcceptAll: () => void;
  onAcceptEssential: () => void;
  onSaveCustom: (prefs: Partial<Omit<CookiePreferences, "essential" | "timestamp">>) => void;
  currentPreferences: CookiePreferences | null;
  isAdmin?: boolean;
}

export function CookieConsentBanner({ show, onAcceptAll, onAcceptEssential, onSaveCustom, currentPreferences, isAdmin = false }: Props) {
  const location = useLocation();
  const isLanding = location.pathname === "/";
  const [showCustomize, setShowCustomize] = useState(false);
  const [functional, setFunctional] = useState(currentPreferences?.functional ?? false);
  const [analytical, setAnalytical] = useState(currentPreferences?.analytical ?? false);

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-[100] p-3 sm:p-4"
      >
        <div
          className={`pointer-events-auto mx-auto overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl ${
            isLanding
              ? "max-w-3xl border-teal-300/20 bg-[#07151c]/95 text-[#f0f9f8]"
              : "max-w-xl border-border/80 bg-card/95 md:ml-6 md:mr-auto"
          }`}
        >
          {/* Main banner */}
          <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isLanding ? "bg-teal-400/15 text-teal-300" : "bg-primary/10 text-primary"
                }`}
              >
                <Cookie className="w-4 h-4" />
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  isLanding ? "text-[#a8c2c5]" : "text-muted-foreground"
                }`}
              >
                <strong className={isLanding ? "text-[#f0f9f8]" : "text-foreground"}>
                  Cookies:
                </strong>{" "}
                usamos para autenticação e melhorias.{" "}
                <Link
                  to="/cookies"
                  className={isLanding ? "text-teal-300 hover:underline" : "text-primary hover:underline"}
                >
                  Saiba mais
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                size="sm"
                className={
                  isLanding
                    ? "h-8 rounded-full bg-teal-400 px-3.5 text-xs font-semibold text-[#041014] hover:bg-teal-300"
                    : "h-8 text-xs"
                }
                onClick={onAcceptAll}
              >
                Aceitar
              </Button>
              <Button
                size="sm"
                variant="outline"
                className={
                  isLanding
                    ? "h-8 rounded-full border-teal-300/25 bg-transparent px-3 text-xs text-[#dcefee] hover:bg-teal-400/10 hover:text-white"
                    : "h-8 text-xs"
                }
                onClick={onAcceptEssential}
              >
                Essenciais
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowCustomize(!showCustomize)}
                className={
                  isLanding
                    ? "h-8 rounded-full px-2.5 text-xs text-[#8ca8ac] hover:bg-white/5 hover:text-white"
                    : "h-8 text-xs text-muted-foreground"
                }
              >
                <Settings2 className="w-3.5 h-3.5 mr-1" />
                Opções
              </Button>
            </div>
          </div>

          {/* Customize panel */}
          <AnimatePresence>
            {showCustomize && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div
                  className={`border-t px-4 py-3.5 space-y-3 ${
                    isLanding
                      ? "border-teal-300/15 bg-[#050e13]"
                      : "border-border bg-muted/30"
                  }`}
                >
                  {/* Essential */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Shield className={`w-4 h-4 ${isLanding ? "text-teal-300" : "text-primary"}`} />
                      <div>
                        <p className={`text-xs font-medium ${isLanding ? "text-[#f0f9f8]" : "text-foreground"}`}>
                          Essenciais
                        </p>
                        <p className={`text-[11px] ${isLanding ? "text-[#8ca8ac]" : "text-muted-foreground"}`}>
                          Autenticação, sessão do aluno, tema
                        </p>
                      </div>
                    </div>
                    <Switch checked disabled />
                  </div>

                  {/* Functional */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Settings2 className={`w-4 h-4 ${isLanding ? "text-amber-300" : "text-accent"}`} />
                      <div>
                        <p className={`text-xs font-medium ${isLanding ? "text-[#f0f9f8]" : "text-foreground"}`}>
                          Funcionalidade
                        </p>
                        <p className={`text-[11px] ${isLanding ? "text-[#8ca8ac]" : "text-muted-foreground"}`}>
                          Estado do sidebar, preferências de exibição
                        </p>
                      </div>
                    </div>
                    <Switch checked={functional} onCheckedChange={setFunctional} />
                  </div>

                  {/* Analytical - only shown to admin */}
                  {isAdmin && (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <BarChart3 className="w-4 h-4 text-destructive" />
                        <div>
                          <p className={`text-xs font-medium ${isLanding ? "text-[#f0f9f8]" : "text-foreground"}`}>
                            Analítica
                          </p>
                          <p className={`text-[11px] ${isLanding ? "text-[#8ca8ac]" : "text-muted-foreground"}`}>
                            Rastreamento de navegação e métricas de uso
                          </p>
                        </div>
                      </div>
                      <Switch checked={analytical} onCheckedChange={setAnalytical} />
                    </div>
                  )}

                  <Button
                    size="sm"
                    className={
                      isLanding
                        ? "w-full h-8 rounded-full bg-teal-400 text-xs font-semibold text-[#041014] hover:bg-teal-300"
                        : "w-full h-8 text-xs"
                    }
                    onClick={() => onSaveCustom({ functional, analytical })}
                  >
                    Salvar preferências
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
