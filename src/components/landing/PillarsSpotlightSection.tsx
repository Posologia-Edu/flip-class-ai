import { useState, type MouseEvent } from "react";
import {
  AlertTriangle,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  KeyRound,
  Network,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { LANDING_COPY, type SemanticTone } from "./landingCopy";
import { Reveal } from "./Reveal";

const PILLAR_STYLES: Record<SemanticTone, { iconBg: string; border: string; tag: string }> = {
  teal: {
    iconBg: "bg-teal-400/15 text-teal-300 border-teal-400/30",
    border: "hover:border-teal-400/40",
    tag: "border-teal-400/20 bg-teal-400/5 text-teal-200",
  },
  amber: {
    iconBg: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    border: "hover:border-amber-400/40",
    tag: "border-amber-400/20 bg-amber-400/5 text-amber-200",
  },
  sky: {
    iconBg: "bg-sky-400/15 text-sky-300 border-sky-400/30",
    border: "hover:border-sky-400/40",
    tag: "border-sky-400/20 bg-sky-400/5 text-sky-200",
  },
  violet: {
    iconBg: "bg-violet-400/15 text-violet-300 border-violet-400/30",
    border: "hover:border-violet-400/40",
    tag: "border-violet-400/20 bg-violet-400/5 text-violet-200",
  },
  emerald: {
    iconBg: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
    border: "hover:border-emerald-400/40",
    tag: "border-emerald-400/20 bg-emerald-400/5 text-emerald-200",
  },
};

function pillarIcon(id: string) {
  switch (id) {
    case "flipped-room":
      return <KeyRound className="h-5 w-5" />;
    case "active-eval":
      return <Stethoscope className="h-5 w-5" />;
    case "cognitive-map":
      return <Network className="h-5 w-5" />;
    default:
      return <Bot className="h-5 w-5" />;
  }
}

function nodeColor(kind: string, mastery: number | null) {
  if (kind === "material") return "#818cf8";
  if (mastery == null) return "#94a3b8";
  if (mastery >= 0.7) return "#34d399";
  if (mastery >= 0.4) return "#fbbf24";
  return "#f87171";
}

function masteryLabel(kind: string, mastery: number | null) {
  if (kind === "material") return "Material-base";
  if (mastery == null) return "Sem dados";
  const pct = Math.round(mastery * 100);
  if (mastery >= 0.7) return `${pct}% · Consolidado`;
  if (mastery >= 0.4) return `${pct}% · Atenção`;
  return `${pct}% · Lacuna crítica`;
}

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function PillarsSpotlightSection() {
  const { pillars } = LANDING_COPY;
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = pillars.graphSpotlight.presets[presetIdx];
  // Default select the critical-gap node (index 2) so visitors immediately see the value
  const [selectedNodeId, setSelectedNodeId] = useState<string>(preset.nodes[2].id);

  const selectedNode =
    preset.nodes.find((n) => n.id === selectedNodeId) ?? preset.nodes[2] ?? preset.nodes[0];

  const switchPreset = (idx: number) => {
    setPresetIdx(idx);
    setSelectedNodeId(pillars.graphSpotlight.presets[idx].nodes[2].id);
  };

  return (
    <section className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              {pillars.eyebrow}
            </p>
            <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
              {pillars.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
              {pillars.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 4 Semantic Domain Pillars */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.items.map((item, idx) => {
            const style = PILLAR_STYLES[item.tone];
            return (
              <Reveal key={item.id} delay={idx * 70}>
                <div
                  onMouseMove={handleSpotlightMove}
                  className={`lp-card lp-spotlight flex h-full flex-col justify-between rounded-2xl p-5 ${style.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.iconBg}`}
                      >
                        {pillarIcon(item.id)}
                      </span>
                      <span className="lp-mono text-[11px] text-[#749195]">{item.eyebrow}</span>
                    </div>
                    <h3 className="lp-display mt-4 text-lg font-bold text-[#f0f9f8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#93b0b3]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-teal-300/10 pt-3">
                    {item.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${style.tag}`}
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Signature Interactive Spotlight — Real KnowledgeGraph Architecture */}
        <Reveal delay={120}>
          <div className="lp-card mt-12 overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-teal-300/10 pb-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  <Brain className="h-3.5 w-3.5" />
                  {pillars.graphSpotlight.eyebrow}
                </span>
                <h3 className="lp-display mt-3 text-2xl font-bold text-[#f0f9f8] sm:text-3xl">
                  {pillars.graphSpotlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#93b0b3]">
                  {pillars.graphSpotlight.subtitle}
                </p>
              </div>

              {/* Clickable Discipline Presets */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Disciplinas de exemplo">
                {pillars.graphSpotlight.presets.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === presetIdx}
                    onClick={() => switchPreset(idx)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                      idx === presetIdx
                        ? "border-sky-400/50 bg-sky-400/15 text-sky-200 shadow-sm"
                        : "border-teal-300/15 bg-[#061116] text-[#8ca8ac] hover:border-teal-300/35 hover:text-[#f0f9f8]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
              {/* Interactive SVG Knowledge Graph Canvas */}
              <div className="relative rounded-2xl border border-teal-300/15 bg-[#040b0e] p-4 lg:col-span-7 lp-grid-texture">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8ca8ac]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#e2f4f3]">{preset.discipline}</span>
                    <span className="lp-mono rounded bg-white/5 px-2 py-0.5 text-teal-300">
                      PIN {preset.roomCode}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" /> ≥70%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-amber-400" /> 40–69%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-rose-400" /> &lt;40%
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 620 300"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label={`Grafo de Conhecimento interativo da disciplina ${preset.discipline}`}
                >
                  {/* Edges */}
                  {preset.edges.map((edge) => {
                    const from = preset.nodes.find((n) => n.id === edge.from);
                    const to = preset.nodes.find((n) => n.id === edge.to);
                    if (!from || !to) return null;
                    const highlighted =
                      selectedNode.id === from.id || selectedNode.id === to.id;
                    return (
                      <line
                        key={`${edge.from}-${edge.to}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke={highlighted ? "#5eead4" : "rgba(148, 224, 214, 0.22)"}
                        strokeWidth={highlighted ? 2.2 : 1.3}
                        className={highlighted ? "lp-flow-edge" : ""}
                      />
                    );
                  })}

                  {/* Interactive Nodes */}
                  {preset.nodes.map((node) => {
                    const color = nodeColor(node.kind, node.mastery);
                    const isSelected = selectedNode.id === node.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setSelectedNodeId(node.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspecionar conceito ${node.label}`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedNodeId(node.id);
                          }
                        }}
                      >
                        {isSelected && (
                          <circle
                            r={30}
                            fill="none"
                            stroke={color}
                            strokeWidth={1.8}
                            strokeOpacity={0.55}
                          />
                        )}
                        <circle
                          r={node.kind === "material" ? 21 : 19}
                          fill="#08161d"
                          stroke={color}
                          strokeWidth={isSelected ? 3 : 2}
                        />
                        <circle r={6} fill={color} />
                        {node.mastery !== null && (
                          <text
                            y={-26}
                            textAnchor="middle"
                            fill={color}
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {Math.round(node.mastery * 100)}%
                          </text>
                        )}
                        <text
                          y={36}
                          textAnchor="middle"
                          fill={isSelected ? "#ffffff" : "#cfe4e4"}
                          fontSize="11"
                          fontWeight={isSelected ? "700" : "500"}
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <p className="mt-2 text-center text-[11px] text-[#6d8a8f]">
                  Clique em qualquer nó do grafo para inspecionar domínio e micro-aula gerada pela IA
                </p>
              </div>

              {/* Inspector Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-teal-300/15 bg-[#061217] p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="lp-mono text-[11px] uppercase tracking-wider text-[#7c999d]">
                      Nó selecionado · {selectedNode.kind}
                    </span>
                    <span
                      className="lp-mono rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: `${nodeColor(selectedNode.kind, selectedNode.mastery)}22`,
                        color: nodeColor(selectedNode.kind, selectedNode.mastery),
                      }}
                    >
                      {masteryLabel(selectedNode.kind, selectedNode.mastery)}
                    </span>
                  </div>

                  <h4 className="lp-display mt-3 text-xl font-bold text-[#f0f9f8]">
                    {selectedNode.label}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#a8c2c5]">
                    {selectedNode.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      {selectedNode.mastery !== null && selectedNode.mastery < 0.4 ? (
                        <AlertTriangle className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
                      )}
                      Diagnóstico da Turma
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#dcefee]">
                      {selectedNode.gapNote}
                    </p>
                  </div>

                  <div className="mt-3 rounded-xl border border-sky-400/20 bg-sky-400/5 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Micro-aula IA sob demanda
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#e5f6f6]">
                      {selectedNode.microLesson}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-teal-300/10 pt-3 text-[11px] text-[#7c999d]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-teal-300" />
                    Domínio médio da sala
                  </span>
                  <span className="lp-mono font-bold text-[#f0f9f8]">{preset.avgMastery}%</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
