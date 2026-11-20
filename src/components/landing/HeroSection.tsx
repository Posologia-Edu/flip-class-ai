import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  KeyRound,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { LANDING_COPY, type SemanticTone } from "./landingCopy";
import { LANDING_MEDIA, LANDING_MEDIA_PATHS } from "./mediaConfig";

interface HeroSectionProps {
  onOpenShowreel: () => void;
}

const TONE_BADGE: Record<SemanticTone, string> = {
  teal: "bg-teal-400/10 text-teal-300 border-teal-400/25",
  amber: "bg-amber-400/10 text-amber-300 border-amber-400/25",
  sky: "bg-sky-400/10 text-sky-300 border-sky-400/25",
  violet: "bg-violet-400/10 text-violet-300 border-violet-400/25",
  emerald: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
};

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function HeroSection({ onOpenShowreel }: HeroSectionProps) {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Real student room entry flow (preserved 1:1 from original Index.tsx)
  const [pin, setPin] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [step, setStep] = useState<"pin" | "info">("pin");
  const [loading, setLoading] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [hasGroups, setHasGroups] = useState(false);
  const [groupMode, setGroupMode] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handlePinSubmit = async () => {
    if (pin.length < 6) {
      toast({
        title: "PIN inválido",
        description: "Digite o PIN fornecido pelo professor.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("rooms")
      .select("id, expire_at, last_student_activity_at")
      .eq("pin_code", pin.toUpperCase())
      .maybeSingle();
    setLoading(false);

    if (error || !data) {
      toast({
        title: "Sala não encontrada",
        description: "Verifique o PIN e tente novamente.",
        variant: "destructive",
      });
      return;
    }

    const now = new Date();
    const isExpiredByDate = data.expire_at && new Date(data.expire_at) < now;
    const isExpiredByIdle =
      data.last_student_activity_at &&
      now.getTime() - new Date(data.last_student_activity_at).getTime() >
        7 * 24 * 60 * 60 * 1000;

    if (isExpiredByDate || isExpiredByIdle) {
      toast({
        title: "Sala expirada",
        description: "Esta sala não está mais ativa. Entre em contato com o professor.",
        variant: "destructive",
      });
      return;
    }

    setRoomId(data.id);

    const { data: groups } = await supabase
      .from("room_groups")
      .select("id")
      .eq("room_id", data.id)
      .limit(1);
    setHasGroups(!!(groups && groups.length > 0));
    setGroupMode(false);
    setStep("info");
  };

  const handleInfoSubmit = async () => {
    const trimmedName = studentName.trim();
    const trimmedEmail = studentEmail.trim().toLowerCase();

    if (!trimmedName || trimmedName.length < 2) {
      toast({
        title: "Nome obrigatório",
        description: "Digite seu nome (mínimo 2 caracteres).",
        variant: "destructive",
      });
      return;
    }
    if (trimmedName.length > 100) {
      toast({
        title: "Nome muito longo",
        description: "O nome deve ter no máximo 100 caracteres.",
        variant: "destructive",
      });
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast({
        title: "Email inválido",
        description: "Digite um email válido para continuar.",
        variant: "destructive",
      });
      return;
    }
    if (trimmedEmail.length > 255) {
      toast({
        title: "Email muito longo",
        description: "O email deve ter no máximo 255 caracteres.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data: result, error } = await supabase.functions.invoke("student-session", {
        body: {
          action: "create_session",
          roomId,
          data: {
            student_name: trimmedName,
            student_email: trimmedEmail,
          },
          ...(groupMode ? { mode: "group" } : {}),
        },
      });
      setLoading(false);

      if (error || result?.error) {
        toast({
          title: "Erro",
          description: result?.error || "Não foi possível entrar na sala.",
          variant: "destructive",
        });
        return;
      }

      if (result.token) {
        sessionStorage.setItem(`session_token_${result.sessionId}`, result.token);
      }
      navigate(`/room/${roomId}/student/${result.sessionId}`);
    } catch {
      setLoading(false);
      toast({
        title: "Erro",
        description: "Não foi possível entrar na sala.",
        variant: "destructive",
      });
    }
  };

  const { hero } = LANDING_COPY;

  return (
    <section
      id="enter-room"
      className="relative z-10 overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pt-16 scroll-mt-24"
    >
      {/* Bespoke Poster + Crossfade-Ready Ambient Loop */}
      <div className="lp-hero-media-wrap" aria-hidden="true">
        <img
          src={LANDING_MEDIA_PATHS.heroPoster}
          alt=""
          className="lp-hero-poster"
          loading="eager"
          decoding="async"
        />
        {LANDING_MEDIA.heroAmbient && !prefersReducedMotion && (
          <video
            className={`lp-hero-video ${videoReady ? "is-ready" : ""}`}
            src={LANDING_MEDIA_PATHS.heroAmbient}
            poster={LANDING_MEDIA_PATHS.heroPoster}
            preload="auto"
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
          />
        )}
        <div className="lp-hero-vignette" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 cols — Editorial Value Proposition */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-teal-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="lp-pulse-ring absolute inline-flex h-full w-full rounded-full bg-teal-300" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-300" />
              </span>
              {hero.eyebrow}
            </div>

            <h1 className="lp-display text-4xl font-bold leading-[1.06] text-[#f0f9f8] sm:text-5xl lg:text-[3.5rem]">
              {hero.headlineStart}{" "}
              <span className="lp-text-gradient">{hero.headlineAccent}</span>{" "}
              {hero.headlineEnd}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a8c2c5] sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/auth")}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal-400 px-6 text-sm font-semibold text-[#041014] shadow-[0_0_28px_rgba(45,212,191,0.32)] transition-all hover:bg-teal-300 hover:shadow-[0_0_36px_rgba(94,234,212,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                {hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenShowreel}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-teal-300/25 bg-[#09161c]/80 px-5 text-sm font-semibold text-[#f0f9f8] backdrop-blur-md transition-all hover:border-teal-300/50 hover:bg-[#0f242e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-400/20 text-teal-300">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                {hero.secondaryCta}
              </button>

              <button
                type="button"
                onClick={() => navigate("/planos")}
                className="inline-flex h-12 items-center justify-center rounded-full px-4 text-sm font-medium text-[#93b0b3] transition-colors hover:text-[#f0f9f8]"
              >
                {hero.tertiaryCta} →
              </button>
            </div>

            {/* Trust / Capability Strip */}
            <div className="mt-8 grid gap-3 border-t border-teal-300/10 pt-6 sm:grid-cols-3">
              {hero.trustStrip.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#6e8c90]">
                    {item.label}
                  </div>
                  <div className="text-xs font-semibold text-[#d7eceb] sm:text-[13px]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 cols — Functional Student Room PIN Instrument Card */}
          <div className="lg:col-span-5">
            <div
              onMouseMove={handleSpotlightMove}
              className="lp-card lp-spotlight rounded-3xl p-6 shadow-[0_24px_64px_rgba(0,0,0,0.55)] sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  <KeyRound className="h-3.5 w-3.5" />
                  {hero.pinCard.eyebrow}
                </span>
                <span className="lp-mono text-[11px] text-teal-300/80">
                  {step === "pin" ? "ETAPA 1/2" : "ETAPA 2/2"}
                </span>
              </div>

              <h2 className="lp-display text-2xl font-bold text-[#f0f9f8]">
                {step === "pin" ? hero.pinCard.titlePin : hero.pinCard.titleInfo}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#93b0b3]">
                {step === "pin" ? hero.pinCard.subtitlePin : hero.pinCard.subtitleInfo}
              </p>

              {step === "pin" ? (
                <div className="mt-5 space-y-4">
                  <div className="relative">
                    <label htmlFor="room-pin-input" className="sr-only">
                      PIN da Sala
                    </label>
                    <input
                      id="room-pin-input"
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      placeholder={hero.pinCard.placeholderPin}
                      value={pin}
                      onChange={(e) =>
                        setPin(
                          e.target.value
                            .replace(/[^A-Za-z0-9]/g, "")
                            .slice(0, 8)
                            .toUpperCase()
                        )
                      }
                      onKeyDown={(e) => e.key === "Enter" && handlePinSubmit()}
                      maxLength={8}
                      className="lp-mono h-16 w-full rounded-2xl border border-teal-300/20 bg-[#040b0e]/90 px-4 text-center text-2xl font-bold tracking-[0.3em] text-[#f0f9f8] placeholder:text-[#3b5459] focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/30 sm:text-3xl"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handlePinSubmit}
                    disabled={loading || pin.length < 6}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 px-5 text-sm font-bold text-[#041014] shadow-lg transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Verificando sala...
                      </>
                    ) : (
                      <>
                        {hero.pinCard.ctaPin}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-3.5">
                  <div>
                    <label htmlFor="student-name-input" className="sr-only">
                      Seu nome completo
                    </label>
                    <input
                      id="student-name-input"
                      type="text"
                      placeholder="Seu nome completo"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      autoFocus
                      className="h-12 w-full rounded-xl border border-teal-300/20 bg-[#040b0e]/90 px-4 text-sm text-[#f0f9f8] placeholder:text-[#5c787c] focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="student-email-input" className="sr-only">
                      Seu email
                    </label>
                    <input
                      id="student-email-input"
                      type="email"
                      placeholder="seu.email@instituicao.edu.br"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleInfoSubmit()}
                      className="h-12 w-full rounded-xl border border-teal-300/20 bg-[#040b0e]/90 px-4 text-sm text-[#f0f9f8] placeholder:text-[#5c787c] focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/30"
                    />
                  </div>

                  {hasGroups && (
                    <div className="flex items-center justify-between rounded-xl border border-teal-300/15 bg-[#061217] px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Users className="h-4 w-4 text-teal-300" />
                        <div>
                          <Label
                            htmlFor="group-mode"
                            className="cursor-pointer text-xs font-semibold text-[#f0f9f8]"
                          >
                            {hero.pinCard.groupLabel}
                          </Label>
                          <p className="text-[11px] text-[#7c999d]">{hero.pinCard.groupHint}</p>
                        </div>
                      </div>
                      <Switch
                        id="group-mode"
                        checked={groupMode}
                        onCheckedChange={setGroupMode}
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleInfoSubmit}
                    disabled={loading || !studentName.trim() || !studentEmail.trim()}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 px-5 text-sm font-bold text-[#041014] shadow-lg transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Entrando na sala...
                      </>
                    ) : (
                      <>
                        {hero.pinCard.ctaInfo}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep("pin")}
                    className="w-full py-1 text-center text-xs font-medium text-[#93b0b3] transition-colors hover:text-[#f0f9f8]"
                  >
                    {hero.pinCard.backLabel}
                  </button>
                </div>
              )}

              <div className="mt-5 flex items-center gap-2 border-t border-teal-300/10 pt-4 text-[11px] text-[#7c999d]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-300" />
                <span>{hero.pinCard.helperNote}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Spotlight Quick-Action Entry Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {hero.quickRoutes.map((card) => (
            <button
              key={card.id}
              type="button"
              onMouseMove={handleSpotlightMove}
              onClick={() => {
                if (card.to === "#enter-room") {
                  const input = document.getElementById("room-pin-input");
                  input?.focus();
                } else {
                  navigate(card.to);
                }
              }}
              className="lp-card lp-spotlight group rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${TONE_BADGE[card.tone]}`}
                >
                  {card.id === "teacher" && <Sparkles className="h-3 w-3" />}
                  {card.id === "student" && <CheckCircle2 className="h-3 w-3" />}
                  {card.id === "institution" && <Brain className="h-3 w-3" />}
                  {card.badge}
                </span>
                <ArrowRight className="h-4 w-4 text-[#6d8a8f] transition-transform group-hover:translate-x-1 group-hover:text-teal-300" />
              </div>
              <div className="lp-display mt-3 text-base font-semibold text-[#f0f9f8]">
                {card.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#93b0b3]">{card.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
