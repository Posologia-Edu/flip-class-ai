import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { LANDING_COPY } from "./landingCopy";
import { Reveal } from "./Reveal";

type DemoTab = "twin" | "osce" | "grading";

function formatClock(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function InteractiveDemoSection() {
  const { demo } = LANDING_COPY;
  const [activeTab, setActiveTab] = useState<DemoTab>("twin");

  // Tab 1: Student Digital Twin state
  const [selectedTwinId, setSelectedTwinId] = useState(demo.twins[0].id);
  const activeTwin = demo.twins.find((t) => t.id === selectedTwinId) ?? demo.twins[0];

  // Tab 2: Live Timed OSCE + Socratic Playback state
  const [osceStep, setOsceStep] = useState(2);
  const [oscePlaying, setOscePlaying] = useState(false);

  useEffect(() => {
    if (!oscePlaying) return;
    if (osceStep >= demo.osceSimulation.steps.length) {
      setOscePlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setOsceStep((prev) => {
        const next = prev + 1;
        if (next >= demo.osceSimulation.steps.length) setOscePlaying(false);
        return Math.min(next, demo.osceSimulation.steps.length);
      });
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [oscePlaying, osceStep, demo.osceSimulation.steps.length]);

  const visibleSteps = demo.osceSimulation.steps.slice(0, osceStep);
  const unlockedCriteria = new Set(
    visibleSteps.map((s) => s.criterionUnlocked).filter(Boolean) as string[]
  );
  const criteriaWeights: Record<string, number> = {
    c1: 2.5,
    c2: 2.5,
    c3: 3.0,
    c4: 2.0,
  };
  const unlockedScore = Array.from(unlockedCriteria).reduce(
    (sum, id) => sum + (criteriaWeights[id] ?? 0),
    0
  );
  const currentTimeLeft =
    visibleSteps.length > 0
      ? visibleSteps[visibleSteps.length - 1].atSec
      : demo.osceSimulation.durationTotalSec;

  // Tab 3: Essay AI Grading + Teacher Copilot state
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = demo.essayScenarios[scenarioIdx];
  const [teacherAdjustedScore, setTeacherAdjustedScore] = useState<number>(
    scenario.suggestedScore
  );

  const switchScenario = (idx: number) => {
    setScenarioIdx(idx);
    setTeacherAdjustedScore(demo.essayScenarios[idx].suggestedScore);
  };

  return (
    <section className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                {demo.eyebrow}
              </p>
              <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
                {demo.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
                {demo.subtitle}
              </p>
            </div>

            {/* 3 Interactive Module Tabs */}
            <div
              role="tablist"
              aria-label="Módulos interativos do playground"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-teal-300/15 bg-[#071319] p-1.5"
            >
              {[
                { id: "twin" as DemoTab, label: "Gêmeo Digital", icon: Brain },
                { id: "osce" as DemoTab, label: "OSCE & Socrático", icon: Stethoscope },
                { id: "grading" as DemoTab, label: "Correção IA & Copilot", icon: ClipboardCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-teal-400 text-[#041014] shadow-sm"
                        : "text-[#93b0b3] hover:bg-white/5 hover:text-[#f0f9f8]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="lp-card mt-8 rounded-3xl p-5 sm:p-8">
            {/* TAB 1: Student Digital Twin */}
            {activeTab === "twin" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#7c999d]">
                    Selecione um perfil da turma
                  </div>
                  {demo.twins.map((twin) => {
                    const selected = twin.id === activeTwin.id;
                    const badgeCls =
                      twin.riskLevel === "high"
                        ? "border-rose-400/40 bg-rose-400/15 text-rose-300"
                        : twin.riskLevel === "medium"
                        ? "border-amber-400/40 bg-amber-400/15 text-amber-300"
                        : "border-emerald-400/40 bg-emerald-400/15 text-emerald-300";
                    return (
                      <button
                        key={twin.id}
                        type="button"
                        onClick={() => setSelectedTwinId(twin.id)}
                        className={`w-full rounded-2xl border p-4 text-left transition-all ${
                          selected
                            ? "border-teal-400/50 bg-[#0c212a]"
                            : "border-teal-300/10 bg-[#061217] hover:border-teal-300/30"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-semibold text-[#f0f9f8]">{twin.name}</div>
                            <div className="text-[11px] text-[#7c999d]">{twin.email}</div>
                          </div>
                          <span
                            className={`lp-mono rounded-full border px-2 py-0.5 text-[10px] font-bold ${badgeCls}`}
                          >
                            {twin.riskLabel} {twin.riskScore}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-2 text-[11px] text-[#93b0b3]">
                          {twin.cognitiveStyle === "Visual" && <Eye className="h-3.5 w-3.5 text-teal-300" />}
                          {twin.cognitiveStyle === "Prático" && <Activity className="h-3.5 w-3.5 text-amber-300" />}
                          {twin.cognitiveStyle === "Leitor" && <BookOpen className="h-3.5 w-3.5 text-sky-300" />}
                          Estilo cognitivo: <strong className="text-[#f0f9f8]">{twin.cognitiveStyle}</strong> (
                          {twin.styleConfidence}%)
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-5 rounded-2xl border border-teal-300/15 bg-[#050f14] p-5 sm:grid-cols-2 lg:col-span-8">
                  {/* Risk Gauge & Risk Factors */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold uppercase tracking-wider text-[#7c999d]">
                          Score de Risco Preditivo
                        </span>
                        <span className="lp-mono text-base font-bold text-[#f0f9f8]">
                          {activeTwin.riskScore} / 100
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            activeTwin.riskLevel === "high"
                              ? "bg-gradient-to-r from-amber-400 to-rose-500"
                              : activeTwin.riskLevel === "medium"
                              ? "bg-gradient-to-r from-teal-400 to-amber-400"
                              : "bg-gradient-to-r from-emerald-400 to-teal-300"
                          }`}
                          style={{ width: `${activeTwin.riskScore}%` }}
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-amber-400/15 bg-[#09181f] p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Fatores detectados
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#cfe4e4]">
                        {activeTwin.riskFactors.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-300" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Intervenções recomendadas
                      </div>
                      <div className="mt-2 space-y-2">
                        {activeTwin.recommendations.map((rec) => (
                          <div
                            key={rec.action}
                            className="rounded-lg border border-teal-300/10 bg-[#061217] px-3 py-2 text-xs text-[#e3f4f4]"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10px] text-[#8ca8ac]">
                              <span className="font-semibold text-teal-300">
                                Prioridade {rec.priority}
                              </span>
                              <span className="lp-mono">{rec.duration}</span>
                            </div>
                            <p className="mt-1">{rec.action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Memory Decay Curves */}
                  <div className="flex flex-col justify-between rounded-xl border border-teal-300/10 bg-[#08161c] p-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                        Curva de Retenção & Decaimento
                      </div>
                      <p className="mt-1 text-xs text-[#8ca8ac]">
                        Estimativa de força de memória por tópico com janela ideal de revisão.
                      </p>

                      <div className="mt-4 space-y-4">
                        {activeTwin.memoryDecay.map((item) => {
                          const barColor =
                            item.strength >= 70
                              ? "bg-emerald-400"
                              : item.strength >= 45
                              ? "bg-amber-400"
                              : "bg-rose-400";
                          return (
                            <div key={item.topic}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-[#e5f5f5]">{item.topic}</span>
                                <span className="lp-mono font-bold text-[#f0f9f8]">
                                  {item.strength}%
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                                  style={{ width: `${item.strength}%` }}
                                />
                              </div>
                              <div className="mt-1 text-[11px] text-[#7c999d]">
                                Próxima revisão: <strong className="text-[#c5dfdf]">{item.reviewDue}</strong>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-teal-300/10 pt-3 text-[11px] text-[#7c999d]">
                      Atualizado em lote para toda a turma via <span className="lp-mono text-teal-300">StudentTwinPanel</span>.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Timed OSCE + Socratic Simulation */}
            {activeTab === "osce" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col rounded-2xl border border-amber-400/20 bg-[#050f14] p-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-300/10 pb-3">
                    <div className="text-xs font-semibold text-amber-300">
                      {demo.osceSimulation.stationTitle}
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 lp-mono text-xs font-bold text-amber-200">
                      <Clock className="h-3.5 w-3.5" />
                      {formatClock(currentTimeLeft)}
                    </div>
                  </div>

                  {/* Transcript */}
                  <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1" style={{ maxHeight: "310px" }}>
                    {visibleSteps.map((step, i) => {
                      const isStudent = step.role === "student";
                      const isExaminer = step.role === "examiner";
                      return (
                        <div
                          key={i}
                          className={`flex ${isStudent ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[88%] rounded-2xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                              isStudent
                                ? "rounded-tr-sm border-teal-400/30 bg-teal-400/10 text-[#effafa]"
                                : isExaminer
                                ? "rounded-tl-sm border-sky-400/30 bg-sky-400/10 text-[#effafa]"
                                : "rounded-tl-sm border-amber-400/25 bg-amber-400/5 text-[#effafa]"
                            }`}
                          >
                            <div
                              className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${
                                isStudent
                                  ? "text-teal-300"
                                  : isExaminer
                                  ? "text-sky-300"
                                  : "text-amber-300"
                              }`}
                            >
                              {step.speaker}
                            </div>
                            {step.text}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Playback controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-teal-300/10 pt-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (osceStep >= demo.osceSimulation.steps.length) {
                            setOsceStep(1);
                            setOscePlaying(true);
                          } else {
                            setOscePlaying((p) => !p);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-[#091216] hover:bg-amber-300"
                      >
                        {oscePlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" /> Pausar
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" />{" "}
                            {osceStep >= demo.osceSimulation.steps.length
                              ? "Reproduzir novamente"
                              : "Simular próximo turno"}
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOscePlaying(false);
                          setOsceStep((s) =>
                            Math.min(s + 1, demo.osceSimulation.steps.length)
                          );
                        }}
                        disabled={osceStep >= demo.osceSimulation.steps.length}
                        className="rounded-lg border border-teal-300/20 bg-[#08161c] px-3 py-1.5 text-xs font-medium text-[#d7eceb] hover:border-teal-300/40 disabled:opacity-40"
                      >
                        +1 turno
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOscePlaying(false);
                          setOsceStep(1);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-[#8ca8ac] hover:text-[#f0f9f8]"
                        aria-label="Reiniciar simulação OSCE"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="lp-mono text-[11px] text-[#8ca8ac]">
                      Turno {osceStep}/{demo.osceSimulation.steps.length}
                    </span>
                  </div>
                </div>

                {/* Real-Time Scoring Rubric */}
                <div className="flex flex-col justify-between rounded-2xl border border-teal-300/15 bg-[#061217] p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                        Checklist de Rubrica OSCE
                      </span>
                      <span className="lp-mono text-sm font-bold text-emerald-300">
                        {unlockedScore.toFixed(1).replace(".", ",")} / 10
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#8ca8ac]">
                      Cada critério é auditado automaticamente a partir da transcrição do estudante.
                    </p>

                    <div className="mt-4 space-y-2.5">
                      {demo.osceSimulation.criteria.map((c) => {
                        const hit = unlockedCriteria.has(c.id);
                        return (
                          <div
                            key={c.id}
                            className={`flex items-start justify-between gap-3 rounded-xl border p-3 transition-all ${
                              hit
                                ? "border-emerald-400/35 bg-emerald-400/10"
                                : "border-white/10 bg-[#08151b]"
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  hit ? "text-emerald-400" : "text-[#40595e]"
                                }`}
                              />
                              <span
                                className={`text-xs ${
                                  hit ? "font-medium text-[#f0f9f8]" : "text-[#7d9a9e]"
                                }`}
                              >
                                {c.label}
                              </span>
                            </div>
                            <span className="lp-mono shrink-0 text-[11px] text-[#93b0b3]">
                              {c.weight}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-sky-400/20 bg-sky-400/5 p-3 text-xs text-[#cfe8e7]">
                    O professor visualiza a transcrição completa, pontos fortes, lacunas e pode ajustar a nota final a qualquer momento.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Essay AI Grading + Teacher Copilot */}
            {activeTab === "grading" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {demo.essayScenarios.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => switchScenario(idx)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        idx === scenarioIdx
                          ? "border-violet-400/50 bg-violet-400/15 text-violet-200"
                          : "border-teal-300/15 bg-[#061217] text-[#8ca8ac] hover:text-[#f0f9f8]"
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Essay + AI Grading with Teacher Override */}
                  <div className="space-y-4 rounded-2xl border border-teal-300/15 bg-[#050f14] p-5 lg:col-span-7">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                        Questão Dissertativa
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#f0f9f8]">
                        {scenario.question}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#08171e] p-3.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#7c999d]">
                        Resposta enviada pelo aluno
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#d7eceb]">
                        “{scenario.studentAnswer}”
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3">
                        <div className="text-[11px] font-semibold text-emerald-300">
                          Pontos fortes (IA)
                        </div>
                        <ul className="mt-1.5 space-y-1 text-xs text-[#d7eceb]">
                          {scenario.strengths.map((s) => (
                            <li key={s}>• {s}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3">
                        <div className="text-[11px] font-semibold text-amber-300">
                          Sugestão construtiva
                        </div>
                        <ul className="mt-1.5 space-y-1 text-xs text-[#d7eceb]">
                          {scenario.improvements.map((s) => (
                            <li key={s}>• {s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Teacher Authority Slider */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-400/25 bg-[#071820] px-4 py-3">
                      <div>
                        <div className="text-xs font-semibold text-[#f0f9f8]">
                          Controle Docente da Nota Final
                        </div>
                        <div className="text-[11px] text-[#8ca8ac]">
                          Sugestão IA: <span className="lp-mono text-teal-300">{scenario.suggestedScore.toFixed(1)}</span> · Arraste para ajustar como professor
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={0}
                          max={scenario.maxScore}
                          step={0.1}
                          value={teacherAdjustedScore}
                          onChange={(e) => setTeacherAdjustedScore(Number(e.target.value))}
                          aria-label="Ajustar nota final do professor"
                          className="w-28 accent-teal-400"
                        />
                        <span className="lp-mono rounded-lg border border-teal-400/30 bg-teal-400/15 px-2.5 py-1 text-sm font-bold text-teal-200">
                          {teacherAdjustedScore.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Teacher Copilot Context Card */}
                  <div className="flex flex-col justify-between rounded-2xl border border-violet-400/25 bg-[#07121b] p-5 lg:col-span-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                        <Bot className="h-4 w-4" />
                        Copilot Pedagógico (Contexto Real da Sala)
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#0b1a25] p-3 text-xs text-[#d7eceb]">
                        <div className="mb-1 text-[10px] font-bold uppercase text-[#8ca8ac]">
                          Pergunta do Professor
                        </div>
                        {scenario.copilotPrompt}
                      </div>

                      <div className="rounded-xl border border-violet-400/25 bg-violet-400/10 p-3.5 text-xs leading-relaxed text-[#effafa]">
                        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase text-violet-200">
                          <Sparkles className="h-3 w-3" />
                          Resposta contextualizada
                        </div>
                        {scenario.copilotResponse}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-violet-400/15 pt-3 text-[11px] text-[#8ca8ac]">
                      Conectado diretamente a notas, atividades, materiais e gêmeos digitais da sala ativa.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
