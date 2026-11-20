import { useState } from "react";
import { Building2, CheckCircle2, Play, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { LANDING_COPY, type SemanticTone } from "./landingCopy";
import { LANDING_MEDIA, LANDING_MEDIA_PATHS } from "./mediaConfig";
import { Reveal } from "./Reveal";

const PILLAR_ICON_COLOR: Record<SemanticTone, string> = {
  teal: "text-teal-300 bg-teal-400/10 border-teal-400/25",
  sky: "text-sky-300 bg-sky-400/10 border-sky-400/25",
  amber: "text-amber-300 bg-amber-400/10 border-amber-400/25",
  violet: "text-violet-300 bg-violet-400/10 border-violet-400/25",
  emerald: "text-emerald-300 bg-emerald-400/10 border-emerald-400/25",
};

function pillarBadgeIcon(idx: number) {
  if (idx === 0) return <UserCheck className="h-4 w-4" />;
  if (idx === 1) return <ShieldCheck className="h-4 w-4" />;
  if (idx === 2) return <Sparkles className="h-4 w-4" />;
  return <Building2 className="h-4 w-4" />;
}

export function AuthorityVideoSection() {
  const { authority } = LANDING_COPY;
  const [activeChapterId, setActiveChapterId] = useState<string>(authority.chapters[0].id);
  const [videoActivated, setVideoActivated] = useState(false);

  const activeChapter =
    authority.chapters.find((c) => c.id === activeChapterId) ?? authority.chapters[0];

  return (
    <section className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              {authority.eyebrow}
            </p>
            <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
              {authority.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
              {authority.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 5 cols: 4 Credibility Proof Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {authority.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 65}>
                <div className="lp-card flex items-start gap-3.5 rounded-2xl p-4">
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${PILLAR_ICON_COLOR[pillar.tone]}`}
                  >
                    {pillarBadgeIcon(idx)}
                  </span>
                  <div>
                    <h3 className="lp-display text-sm font-bold text-[#f0f9f8] sm:text-base">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#93b0b3]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right 7 cols: 16:9 Founder/Academic Editorial Video Player */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="lp-card overflow-hidden rounded-3xl">
              <div className="relative aspect-video w-full overflow-hidden bg-[#040b0e]">
                {LANDING_MEDIA.founderStory && videoActivated ? (
                  <video
                    src={LANDING_MEDIA_PATHS.founderStory}
                    poster={LANDING_MEDIA_PATHS.authorityPoster}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src={LANDING_MEDIA_PATHS.authorityPoster}
                      alt="Estúdio editorial FlipClass"
                      className="h-full w-full object-cover opacity-85"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050c10] via-[#050c10]/35 to-transparent" />

                    {/* Center Play / Chapter Preview Overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      {LANDING_MEDIA.founderStory ? (
                        <button
                          type="button"
                          onClick={() => setVideoActivated(true)}
                          className="group flex h-16 w-16 items-center justify-center rounded-full border border-teal-300/40 bg-teal-400/90 text-[#041014] shadow-[0_0_40px_rgba(45,212,191,0.45)] transition-transform hover:scale-105"
                          aria-label="Reproduzir vídeo do fundador"
                        >
                          <Play className="ml-1 h-7 w-7 fill-current" />
                        </button>
                      ) : (
                        <div className="max-w-md rounded-2xl border border-teal-300/25 bg-[#061319]/85 px-5 py-4 backdrop-blur-md">
                          <div className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Capítulo {activeChapter.time}
                          </div>
                          <div className="lp-display mt-1.5 text-base font-bold text-[#f0f9f8] sm:text-lg">
                            {activeChapter.title}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#c6e0e0]">
                            {activeChapter.summary}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Bottom Meta Bar */}
                    <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#f0f9f8]">
                        {authority.videoTitle}
                      </span>
                      <span className="lp-mono rounded-full border border-white/15 bg-[#050c10]/80 px-2.5 py-0.5 text-[11px] text-[#93b0b3]">
                        {authority.videoMeta}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Clickable Chapters Strip */}
              <div className="grid gap-2 border-t border-teal-300/10 bg-[#061217] p-4 sm:grid-cols-2">
                {authority.chapters.map((ch) => {
                  const selected = ch.id === activeChapter.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveChapterId(ch.id)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        selected
                          ? "border-teal-400/40 bg-teal-400/10"
                          : "border-white/10 bg-[#08161d] hover:border-teal-300/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="lp-mono text-[11px] font-bold text-teal-300">
                          {ch.time}
                        </span>
                        <span className="lp-mono text-[10px] text-[#7c999d]">
                          {ch.durationSec}s
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#f0f9f8]">
                        {ch.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
