import { useEffect, useRef } from "react";

interface LatticeNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  phase: number;
}

const NODE_COLORS = [
  "rgba(45, 212, 191, 0.72)", // teal (concepts)
  "rgba(56, 189, 248, 0.68)", // sky (graph links)
  "rgba(251, 146, 60, 0.62)", // amber (active evaluation)
  "rgba(167, 139, 250, 0.58)", // violet (digital twin)
];

/**
 * Domain-specific ambient canvas: Cognitive Knowledge Lattice.
 * Subtle drifting concept nodes linked by delicate semantic edges,
 * with gentle pointer resonance, `document.hidden` pause, and static
 * rendering under `prefers-reduced-motion`.
 */
export function CognitiveGraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let paused = document.hidden;

    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: LatticeNode[] = [];

    const seedNodes = () => {
      const count = Math.min(34, Math.max(16, Math.floor((width * height) / 42000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: 1.6 + (idx % 3) * 0.85,
        color: NODE_COLORS[idx % NODE_COLORS.length],
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const maxDist = Math.min(185, Math.max(120, width * 0.14));

      // Draw cognitive edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw concept nodes + pointer resonance
      for (const n of nodes) {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 12 && d < 170) {
              n.x += (dx / d) * 0.14;
              n.y += (dy / d) * 0.14;
            }
          }
        }

        const pulse = prefersReduced ? 1 : 0.85 + Math.sin(time * 0.0014 + n.phase) * 0.18;

        // Outer soft halo
        ctx.beginPath();
        ctx.fillStyle = n.color.replace(/0\.\d+\)/, "0.14)");
        ctx.arc(n.x, n.y, n.radius * 3.4 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Core node
        ctx.beginPath();
        ctx.fillStyle = n.color;
        ctx.arc(n.x, n.y, n.radius * pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (t: number) => {
      if (!paused) {
        drawFrame(t);
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      paused = document.hidden;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-75"
    />
  );
}
