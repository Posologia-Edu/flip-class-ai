import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { LANDING_COPY, type SemanticTone } from "./landingCopy";
import { Reveal } from "./Reveal";

const TONE_HEX: Record<SemanticTone, string> = {
  teal: "#2dd4bf",
  amber: "#fb923c",
  sky: "#38bdf8",
  violet: "#a78bfa",
  emerald: "#34d399",
};

export function WorkflowGraphSection() {
  const { workflow } = LANDING_COPY;
  const [selectedId, setSelectedId] = useState<string>(workflow.nodes[2].id);

  const activeNode =
    workflow.nodes.find((n) => n.id === selectedId) ?? workflow.nodes[0];
  const activeHex = TONE_HEX[activeNode.tone];

  return (
    <section className="relative z-10 border-t border-teal-300/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="lp-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              {workflow.eyebrow}
            </p>
            <h2 className="lp-display mt-3 text-3xl font-bold text-[#f0f9f8] sm:text-4xl">
              {workflow.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#93b0b3]">
              {workflow.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="lp-card mt-10 rounded-3xl p-5 sm:p-8">
            {/* Stage Column Headers */}
            <div className="mb-4 hidden grid-cols-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c999d] md:grid">
              <span>1. Entradas</span>
              <span>2. Motores de IA</span>
              <span>3. Validação Docente</span>
              <span>4. Resultados</span>
            </div>

            {/* Interactive SVG Bézier Ecosystem Graph */}
            <div className="overflow-x-auto rounded-2xl border border-teal-300/15 bg-[#040b0e] p-3 lp-grid-texture">
              <svg
                viewBox="0 0 880 320"
                className="h-auto min-w-[640px] w-full select-none"
                role="img"
                aria-label="Fluxo conectado do ecossistema FlipClass"
              >
                {/* Curved Bézier Connections */}
                {workflow.edges.map((edge) => {
                  const from = workflow.nodes.find((n) => n.id === edge.from);
                  const to = workflow.nodes.find((n) => n.id === edge.to);
                  if (!from || !to) return null;
                  const x1 = from.x + 78;
                  const y1 = from.y;
                  const x2 = to.x - 78;
                  const y2 = to.y;
                  const cx = (x1 + x2) / 2;
                  const isActive =
                    activeNode.id === from.id || activeNode.id === to.id;
                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={isActive ? activeHex : "rgba(148, 224, 214, 0.24)"}
                      strokeWidth={isActive ? 2.4 : 1.5}
                      className={isActive ? "lp-flow-edge" : ""}
                    />
                  );
                })}

                {/* Interactive Workflow Nodes */}
                {workflow.nodes.map((node) => {
                  const color = TONE_HEX[node.tone];
                  const isSelected = activeNode.id === node.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x - 78}, ${node.y - 34})`}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setSelectedId(node.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspecionar etapa ${node.title}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                    >
                      <rect
                        width={156}
                        height={68}
                        rx={14}
                        fill={isSelected ? "#0d222c" : "#07141a"}
                        stroke={isSelected ? color : "rgba(148, 224, 214, 0.2)"}
                        strokeWidth={isSelected ? 2 : 1.2}
                      />
                      <circle cx={16} cy={20} r={4} fill={color} />
                      <text
                        x={26}
                        y={23}
                        fill={color}
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.stageLabel.toUpperCase()}
                      </text>
                      <text
                        x={14}
                        y={42}
                        fill="#f0f9f8"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="Space Grotesk, sans-serif"
                      >
                        {node.title}
                      </text>
                      <text
                        x={14}
                        y={57}
                        fill="#8ca8ac"
                        fontSize="9.5"
                      >
                        {node.shortDesc}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Live Node Inspection Bar */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-teal-300/15 bg-[#061217] p-5 md:flex-row md:items-center">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2">
                  <span
                    className="lp-mono rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
                    style={{ backgroundColor: `${activeHex}22`, color: activeHex }}
                  >
                    {activeNode.stageLabel}
                  </span>
                  <span className="lp-mono text-xs text-[#7c999d]">{activeNode.routeHint}</span>
                </div>
                <h3 className="lp-display mt-2 text-lg font-bold text-[#f0f9f8]">
                  {activeNode.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#a8c2c5] sm:text-sm">
                  {activeNode.detail}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 text-xs text-[#8ca8ac]">
                <Layers className="h-4 w-4 text-teal-300" />
                <span>Clique nos nós acima</span>
                <ArrowRight className="h-3.5 w-3.5 text-teal-300" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
