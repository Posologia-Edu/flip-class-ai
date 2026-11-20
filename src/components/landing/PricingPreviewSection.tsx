import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { LANDING_COPY } from "./landingCopy";
import { Reveal } from "./Reveal";

export function PricingPreviewSection() {
  const navigate = useNavigate();
  const { pricingPreview } = LANDING_COPY;

  return (
    <section className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              {pricingPreview.eyebrow}
            </p>
            <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
              {pricingPreview.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
              {pricingPreview.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {pricingPreview.plans.map((plan, idx) => (
            <Reveal key={plan.key} delay={idx * 70}>
              <div
                className={`lp-card flex h-full flex-col justify-between rounded-3xl p-6 ${
                  plan.featured
                    ? "border-teal-400/50 shadow-[0_0_40px_rgba(45,212,191,0.14)]"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="lp-display text-xl font-bold text-[#f0f9f8]">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-teal-400/35 bg-teal-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-200">
                        <Sparkles className="h-3 w-3" /> Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="lp-display text-4xl font-bold text-[#f0f9f8]">
                      {plan.price}
                    </span>
                    <span className="text-sm text-[#8ca8ac]">{plan.period}</span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#93b0b3]">
                    {plan.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-teal-300/10 pt-5">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-[#dcefee]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(plan.to)}
                  className={`mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition-all ${
                    plan.featured
                      ? "bg-teal-400 text-[#041014] hover:bg-teal-300"
                      : "border border-teal-300/25 bg-[#07151b] text-[#f0f9f8] hover:border-teal-300/50 hover:bg-[#0d222c]"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Final Conversion Banner */}
        <Reveal delay={120}>
          <div className="lp-card mt-12 overflow-hidden rounded-3xl border-teal-400/25 p-8 text-center sm:p-10">
            <h3 className="lp-display text-2xl font-bold text-[#f0f9f8] sm:text-3xl">
              Pronto para transformar sua próxima aula?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#9cb8bb]">
              Crie sua sala gratuita agora, compartilhe o PIN com seus alunos e veja o Grafo de Conhecimento ganhar vida antes mesmo do encontro presencial.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/auth")}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal-400 px-6 text-sm font-bold text-[#041014] shadow-[0_0_28px_rgba(45,212,191,0.3)] transition-all hover:bg-teal-300"
              >
                Criar Conta Grátis
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate("/planos")}
                className="inline-flex h-12 items-center justify-center rounded-full border border-teal-300/25 bg-[#07151b] px-6 text-sm font-semibold text-[#f0f9f8] transition-colors hover:border-teal-300/50"
              >
                Comparar todos os planos
              </button>
              <button
                type="button"
                onClick={() => navigate("/funcionalidades")}
                className="inline-flex h-12 items-center justify-center rounded-full px-4 text-sm font-medium text-[#93b0b3] hover:text-[#f0f9f8]"
              >
                Explorar funcionalidades →
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
