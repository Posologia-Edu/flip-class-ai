import { useEffect, useRef } from "react";
import { Bot, Brain, Network, Presentation, Stethoscope } from "lucide-react";
import { LANDING_COPY, type BentoItem, type SemanticTone } from "./landingCopy";
import { LANDING_MEDIA, LANDING_MEDIA_PATHS } from "./mediaConfig";
import { Reveal } from "./Reveal";

const TONE_CHIP: Record<SemanticTone, string> = {
  teal: "border-teal-400/30 bg-teal-400/10 text-teal-200",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  sky: "border-sky-400/30 bg-sky-400/10 text-sky-200",
  violet: "border-violet-400/30 bg-violet-400/10 text-violet-200",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
};

function AutoPauseVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
    />
  );
}

function BentoMicroPreview({ id }: { id: BentoItem["id"] }) {
  if (id === "osce-socratic") {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-amber-400/20 bg-[#050e13] p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
            <Stethoscope className="h-3.5 w-3.5" />
            Estação OSCE · Chat + Rubrica
          </span>
          <span className="lp-mono text-amber-200">04:12</span>
        </div>
        <div className="my-3 space-y-2">
          <div className="w-4/5 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-[11px] text-[#e7f6f6]">
            Paciente Virtual: “Pressão 88/54 mmHg, calafrios há 12h...”
          </div>
          <div className="ml-auto w-4/5 rounded-lg border border-teal-400/25 bg-teal-400/10 px-3 py-2 text-[11px] text-[#e7f6f6]">
            Estudante: “Solicito hemocultura + dose de ataque plena.”
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Anamnese ✓", "Segurança ✓", "Conduta 9.2"].map((tag) => (
            <div
              key={tag}
              className="lp-mono rounded-md border border-emerald-400/25 bg-emerald-400/10 py-1 text-center text-[10px] font-semibold text-emerald-300"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "knowledge-graph") {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-sky-400/20 bg-[#050e13] p-4 lp-grid-texture">
        <div className="flex items-center justify-between text-[11px] text-sky-300">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Network className="h-3.5 w-3.5" />
            Force-Directed Graph
          </span>
          <span className="lp-mono text-[10px] text-[#8ca8ac]">5 nós</span>
        </div>
        <svg viewBox="0 0 240 110" className="my-1 h-24 w-full" aria-hidden="true">
          <line x1="36" y1="55" x2="112" y2="26" stroke="#5eead4" strokeOpacity="0.4" strokeWidth="1.5" className="lp-flow-edge" />
          <line x1="36" y1="55" x2="118" y2="82" stroke="#f87171" strokeOpacity="0.6" strokeWidth="1.6" className="lp-flow-edge" />
          <line x1="112" y1="26" x2="198" y2="52" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="118" y1="82" x2="198" y2="52" stroke="#fbbf24" strokeOpacity="0.5" strokeWidth="1.5" />
          <circle cx="36" cy="55" r="10" fill="#08161d" stroke="#818cf8" strokeWidth="2" />
          <circle cx="112" cy="26" r="10" fill="#08161d" stroke="#34d399" strokeWidth="2" />
          <circle cx="118" cy="82" r="11" fill="#08161d" stroke="#f87171" strokeWidth="2.5" />
          <circle cx="198" cy="52" r="10" fill="#08161d" stroke="#fbbf24" strokeWidth="2" />
        </svg>
        <div className="flex items-center justify-between text-[10px] text-[#93b0b3]">
          <span>Lacuna detectada: 34%</span>
          <span className="text-sky-300 font-semibold">Gerar micro-aula →</span>
        </div>
      </div>
    );
  }

  if (id === "student-twin") {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-violet-400/20 bg-[#050e13] p-4">
        <div className="flex items-center justify-between text-[11px] text-violet-300">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Brain className="h-3.5 w-3.5" />
            Decaimento de Memória
          </span>
          <span className="lp-mono text-rose-300">RISCO 76</span>
        </div>
        <div className="my-2 flex h-20 items-end gap-2 px-1">
          {[88, 72, 61, 49, 34, 42, 78].map((h, i) => (
            <div
              key={i}
              className="lp-bento-bar flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                animationDelay: `${i * 180}ms`,
                background:
                  h < 45
                    ? "linear-gradient(180deg, #f87171, rgba(248,113,113,0.25))"
                    : h < 65
                    ? "linear-gradient(180deg, #fbbf24, rgba(251,191,36,0.25))"
                    : "linear-gradient(180deg, #a78bfa, rgba(167,139,250,0.25))",
              }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#93b0b3]">
          <span>Estilo: Visual (87%)</span>
          <span className="text-violet-300">Revisão recomendada</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-teal-400/20 bg-[#050e13] p-4">
      <div className="flex items-center justify-between text-[11px] text-teal-300">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Presentation className="h-3.5 w-3.5" />
          Modo Apresentação · Slide 2 / 6
        </span>
        <span className="lp-mono text-[10px] text-[#8ca8ac]">[Espaço] Revelar</span>
      </div>
      <div className="my-3 rounded-lg border border-teal-400/20 bg-teal-400/5 p-3 text-center">
        <p className="lp-display text-sm font-semibold text-[#f0f9f8]">
          “Por que a dose de ataque independe do clearance renal?”
        </p>
        <p className="mt-1.5 text-[11px] text-teal-200/85">
          Resposta revelada em tela cheia com navegação ← → na lousa
        </p>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#08161d] px-3 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-[#cfe4e4]">
          <Bot className="h-3.5 w-3.5 text-teal-300" />
          Copilot: “3 questões extras prontas”
        </span>
        <span className="lp-mono text-[10px] text-teal-300">LIVE</span>
      </div>
    </div>
  );
}

export function ProductShowcaseBento() {
  const { bento } = LANDING_COPY;

  return (
    <section className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              {bento.eyebrow}
            </p>
            <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
              {bento.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
              {bento.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {bento.items.map((item, idx) => {
            const clipEnabled = !!LANDING_MEDIA.bentoClips[item.id];
            const clipSrc = LANDING_MEDIA_PATHS.bentoClips[item.id];
            return (
              <Reveal
                key={item.id}
                delay={idx * 75}
                className={item.wide ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article className="lp-card flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="lp-mono text-[11px] uppercase tracking-wider text-[#7c999d]">
                        {item.eyebrow}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${TONE_CHIP[item.tone]}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="lp-display mt-3 text-xl font-bold text-[#f0f9f8]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#93b0b3] sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 h-52 overflow-hidden rounded-2xl">
                    {clipEnabled && clipSrc ? (
                      <AutoPauseVideo src={clipSrc} />
                    ) : (
                      <BentoMicroPreview id={item.id} />
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
