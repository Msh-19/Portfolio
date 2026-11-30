"use client";

import { useAsciiCanvas } from "./use-ascii-canvas";

const SPACING = 18;
const MIN_RADIUS = 0.5;
const MAX_RADIUS = 2.2;

function drawWave(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  ink: string
) {
  const cols = Math.floor(width / SPACING);
  const rows = Math.floor(height / SPACING);
  if (cols <= 0 || rows <= 0) return;

  ctx.fillStyle = `rgb(${ink})`;
  const cellW = width / cols;
  const cellH = height / rows;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // Two slow, overlapping waves: one drifting sideways, one diagonal
      const wave1 = Math.sin(x * 0.18 + time * 1.2) * Math.cos(y * 0.22 + time * 0.6);
      const wave2 = Math.sin((x + y) * 0.09 + time * 0.9);
      const level = ((wave1 + wave2) / 2 + 1) / 2; // 0..1

      // Plain dots that change size and shade, instead of mixed glyphs
      const radius = MIN_RADIUS + level * level * (MAX_RADIUS - MIN_RADIUS);
      ctx.globalAlpha = 0.12 + level * 0.55;
      ctx.beginPath();
      ctx.arc((x + 0.5) * cellW, (y + 0.5) * cellH, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

export function AnimatedWave() {
  // Slow drift; the hook pauses it off-screen and holds a still frame
  // for reduced-motion users
  const canvasRef = useAsciiCanvas(drawWave, 0.012);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
    />
  );
}
