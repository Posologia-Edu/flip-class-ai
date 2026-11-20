import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  FileText,
  KeyRound,
  Network,
  Sparkles,
  Stethoscope,
  Youtube,
  Bot,
} from "lucide-react";
import { LANDING_COPY, type SemanticTone } from "./landingCopy";
import { Reveal } from "./Reveal";

const TONE_ACCENT: Record<SemanticTone, { badge: string; border: string; bar: string }> = {
  teal: {
    badge: "bg-teal-400/15 text-teal-300 border-teal-400/30",
    border: "border-teal-400/40",
    bar: "bg-teal-400",
  },
  amber: {
    badge: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    border: "border-amber-400/40",
    bar: "bg-amber-400",
  },
  sky: {
    badge: "bg-sky-400/15 text-sky-300 border-sky-400/30",
    border: "border-sky-400/40",
    bar: "bg-sky-400",
  },
  violet: {
    badge: "bg-violet-400/15 text-violet-300 border-violet-400/30",
    border: "border-violet-400/40",
    bar: "bg-violet-400",
  },
  emerald: {
    badge: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
    border: "border-emerald-400/40",
    bar: "bg-emerald-400",
  },
};

function ActVisualStage({ activeIndex }: { activeIndex: number }) {
  if (activeIndex === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-teal-300/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
            <FileText className="h-4 w-4" />
            Sala · Farmacologia Clínica II
          </div>
          <span className="lp-mono rounded-full border border-teal-400/30 bg-teal-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-teal-200">
            PIN: FARM4021
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-teal-300/15 bg-[#061116] p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#e4f5f4]">
              <FileText className="h-4 w-4 text-teal-300" />
              Diretriz_Sepse_2026.pdf
            </div>
            <p className="mt-1 text-[11px] text-[#7f9ca0]">24 págs indexadas · 4 conceitos extraídos</p>
          </div>
          <div className="rounded-xl border border-teal-300/15 bg-[#061116] p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#e4f5f4]">
              <Youtube className="h-4 w-4 text-amber-300" />
              Aula_PK_Antibioticos
            </div>
            <p className="mt-1 text-[11px] text-[#7f9ca0]">Transcrição YouTube · 18m concluída</p>
          </div>
        </div>

        <div className="rounded-xl border border-teal-400/25 bg-teal-400/5 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-teal-200">
              <Sparkles className="h-3.5 w-3.5" />
              Pacote Pré-Aula Gerado pela IA
            </span>
            <span className="lp-mono text-[11px] text-teal-300">Pronto</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {[
              "8 questões multinível",
              "2 dissertativas com rubrica",
              "1 ordenação interativa",
              "6 Highlights p/ projetor",
            ].map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-teal-300/20 bg-[#07161c] px-2 py-1 text-[11px] text-[#cfe8e7]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-teal-300/10 bg-[#050e12] px-3.5 py-2.5 text-xs text-[#93b0b3]">
          <span className="inline-flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-teal-300" />
            Desbloqueio agendado · Qui 19:00
          </span>
          <span className="text-emerald-300 font-medium">38 alunos ativos</span>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-amber-300/15 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Stethoscope className="h-4 w-4" />
            Estação OSCE + Arguição Socrática
          </div>
          <span className="lp-mono rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
            03:42 RESTANTES
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-amber-300/20 bg-amber-400/5 px-3.5 py-2.5 text-xs leading-relaxed text-[#f0f9f8]">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Paciente Virtual
            </span>
            “Minha creatinina do mês passado era 2,4 mg/dL e hoje estou com febre alta e calafrios.”
          </div>
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm border border-teal-300/25 bg-teal-400/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#f0f9f8]">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-teal-300">
              Estudante · Turno 3
            </span>
            “Mantenho a dose de ataque plena pelo Vd e ajusto o intervalo de manutenção pelo clearance.”
          </div>
        </div>

        <div className="rounded-xl border border-amber-400/20 bg-[#061116] p-3.5">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#93b0b3]">
            <span>Rubrica Auditável em Tempo Real</span>
            <span className="lp-mono text-emerald-300">9,0 / 10</span>
          </div>
          <div className="space-y-1.5 text-xs">
            {[
              { label: "Checagem de função renal basal", ok: true },
              { label: "Dose de ataque preservada na 1ª hora", ok: true },
              { label: "Justificativa socrática baseada em Vd vs. Cl", ok: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-[#d9efee]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-sky-300/15 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Network className="h-4 w-4" />
          Diagnóstico Pré-Aula · 38 Estudantes
        </div>
        <span className="lp-mono rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
          3 ALERTAS DE RISCO
        </span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {[
          { topic: "Meia-vida & Vd", pct: 84, color: "bg-emerald-400", text: "text-emerald-300" },
          { topic: "Nefrotoxicidade", pct: 56, color: "bg-amber-400", text: "text-amber-300" },
          { topic: "Ajuste Renal", pct: 34, color: "bg-rose-400", text: "text-rose-300" },
        ].map((row) => (
          <div key={row.topic} className="rounded-xl border border-teal-300/10 bg-[#061116] p-3">
            <div className="text-[11px] text-[#93b0b3]">{row.topic}</div>
            <div className={`lp-mono mt-1 text-lg font-bold ${row.text}`}>{row.pct}%</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-violet-400/25 bg-violet-400/10 p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
          <Bot className="h-4 w-4 text-violet-300" />
          Copilot Pedagógico · Recomendação para hoje
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#dcefee]">
          “66% da turma errou o ajuste de vancomicina em CrCl &lt; 30 mL/min. Abra a aula com o{" "}
          <strong className="text-white">Highlight #02 em tela cheia</strong> e acompanhe os 3 alunos sinalizados pelo Gêmeo Digital.”
        </p>
      </div>
    </div>
  );
}

export function StorySection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const manualOverrideUntil = useRef<number>(0);

  const { story } = LANDING_COPY;

  useEffect(() => {
    const mqDesktop = window.matchMedia(
      "(min-width: 960px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)"
    );

    const onScroll = () => {
      if (!mqDesktop.matches) return;
      if (Date.now() < manualOverrideUntil.current) return;
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable));

      if (progress < 0.34) setActiveIndex(0);
      else if (progress < 0.68) setActiveIndex(1);
      else setActiveIndex(2);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectAct = (idx: number) => {
    manualOverrideUntil.current = Date.now() + 900;
    setActiveIndex(idx);
  };

  const activeAct = story.acts[activeIndex];
  const tone = TONE_ACCENT[activeAct.tone];

  return (
    <section
      id="como-funciona"
      className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              {story.eyebrow}
            </p>
            <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
              {story.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
              {story.subtitle}
            </p>
          </div>
        </Reveal>

        <div ref={trackRef} className="lp-story-track mt-10">
          <div className="lp-story-sticky">
            {/* Clickable Step Tabs (accessible on all viewports + mobile/reduced-motion) */}
            <div
              role="tablist"
              aria-label="Atos do fluxo pedagógico FlipClass"
              className="grid gap-3 md:grid-cols-3"
            >
              {story.acts.map((act, idx) => {
                const isActive = idx === activeIndex;
                const actTone = TONE_ACCENT[act.tone];
                return (
                  <button
                    key={act.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectAct(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? `bg-[#0c1e26] ${actTone.border} shadow-[0_12px_32px_rgba(0,0,0,0.35)]`
                        : "border-teal-300/10 bg-[#081319]/70 hover:border-teal-300/25"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="lp-mono text-xs font-bold text-[#7c999d]">
                        ATO {act.step}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          isActive
                            ? actTone.badge
                            : "border-white/10 bg-white/5 text-[#8ca8ac]"
                        }`}
                      >
                        {act.tag.split(" · ")[0]}
                      </span>
                    </div>
                    <div className="lp-display mt-2 text-sm font-semibold text-[#f0f9f8]">
                      {act.tag.split(" · ")[1]}
                    </div>
                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isActive ? actTone.bar : "bg-transparent"
                        }`}
                        style={{ width: isActive ? "100%" : "0%" }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Act Narrative + Live X-Ray Panel */}
            <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
              <div className="lp-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6">
                <div>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tone.badge}`}
                  >
                    ATO {activeAct.step} · {activeAct.tag}
                  </span>
                  <h3 className="lp-display mt-4 text-2xl font-bold leading-snug text-[#f0f9f8] sm:text-3xl">
                    {activeAct.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-teal-200/90">
                    {activeAct.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#9cb8bb]">
                    {activeAct.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {activeAct.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#dcefee]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-teal-300/10 pt-5">
                  {activeAct.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[11px] uppercase tracking-wider text-[#749195]">
                        {m.label}
                      </div>
                      <div className="lp-mono mt-0.5 text-xs font-semibold text-[#f0f9f8] sm:text-sm">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lp-card flex flex-col justify-center rounded-3xl p-6 sm:p-8 lg:col-span-6">
                <ActVisualStage activeIndex={activeIndex} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
