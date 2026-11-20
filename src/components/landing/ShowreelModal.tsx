import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Pause, Play, X } from "lucide-react";
import { LANDING_COPY, type SemanticTone } from "./landingCopy";
import { LANDING_MEDIA, LANDING_MEDIA_PATHS } from "./mediaConfig";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

const TONE_ACCENT: Record<SemanticTone, string> = {
  teal: "text-teal-300 border-teal-400/35 bg-teal-400/10",
  amber: "text-amber-300 border-amber-400/35 bg-amber-400/10",
  sky: "text-sky-300 border-sky-400/35 bg-sky-400/10",
  violet: "text-violet-300 border-violet-400/35 bg-violet-400/10",
  emerald: "text-emerald-300 border-emerald-400/35 bg-emerald-400/10",
};

const CHAPTER_DURATION_MS = 5500;

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const navigate = useNavigate();
  const { showreel } = LANDING_COPY;

  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) return;
    setChapterIdx(0);
    setPlaying(true);
    setProgress(0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || LANDING_MEDIA.showreel || !playing) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const stepMs = 100;
    const iv = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / CHAPTER_DURATION_MS) * 100;
        if (next >= 100) {
          setChapterIdx((c) => (c + 1) % showreel.chapters.length);
          return 0;
        }
        return next;
      });
    }, stepMs);

    return () => window.clearInterval(iv);
  }, [open, playing, showreel.chapters.length]);

  if (!open) return null;

  const chapter = showreel.chapters[chapterIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={showreel.title}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-teal-300/25 bg-[#07141a] text-[#f0f9f8] shadow-[0_32px_96px_rgba(0,0,0,0.75)]">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-teal-300/15 px-5 py-4 sm:px-6">
          <div>
            <h3 className="lp-display text-base font-bold sm:text-lg">{showreel.title}</h3>
            <p className="text-xs text-[#8ca8ac]">{showreel.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar demonstração"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#cfe4e4] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body: Real Showreel Video OR Interactive 4-Chapter Tour */}
        {LANDING_MEDIA.showreel ? (
          <div className="aspect-video w-full bg-black">
            <video
              src={LANDING_MEDIA_PATHS.showreel}
              poster={LANDING_MEDIA_PATHS.heroPoster}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="p-5 sm:p-7">
            {/* Segmented Chapter Timeline */}
            <div className="grid grid-cols-4 gap-2">
              {showreel.chapters.map((ch, idx) => {
                const fill =
                  idx < chapterIdx ? 100 : idx === chapterIdx ? progress : 0;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setChapterIdx(idx);
                      setProgress(0);
                    }}
                    className="group text-left"
                    aria-label={`Ir para capítulo ${idx + 1}: ${ch.title}`}
                  >
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-teal-400 transition-all duration-100"
                        style={{ width: `${fill}%` }}
                      />
                    </div>
                    <span className="lp-mono mt-1.5 block text-[10px] text-[#7c999d] group-hover:text-teal-200">
                      {ch.time}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Chapter Stage */}
            <div className="mt-5 rounded-2xl border border-teal-300/15 bg-[#050e13] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`lp-mono rounded-full border px-3 py-1 text-[11px] font-semibold ${TONE_ACCENT[chapter.tone]}`}
                >
                  {chapter.time}
                </span>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-[#7c999d]">
                    {chapter.metricLabel}
                  </div>
                  <div className="lp-mono text-xs font-bold text-teal-300">
                    {chapter.metricValue}
                  </div>
                </div>
              </div>

              <h4 className="lp-display mt-4 text-xl font-bold text-[#f0f9f8] sm:text-2xl">
                {chapter.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#a8c2c5]">
                {chapter.caption}
              </p>

              <ul className="mt-4 space-y-2">
                {chapter.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-[#dcefee] sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-[#091920] px-4 py-2 text-xs font-semibold text-[#f0f9f8] hover:border-teal-300/50"
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pausar tour
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" /> Retomar tour
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate("/auth");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2.5 text-xs font-bold text-[#041014] hover:bg-teal-300"
              >
                Criar conta grátis e testar agora
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
