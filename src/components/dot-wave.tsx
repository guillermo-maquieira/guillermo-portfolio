import { useEffect, useRef } from "react";

const COLORS = ["--lovable-sky", "--lovable-pink", "--lovable-rose", "--lovable-orange"];
const INTRO_MS = 1400;
const POINTER_REACH = 130;

/** How full a dot is, from 0 to 1: a ribbon that rises and falls across the width. */
function ribbon(x: number, y: number) {
  const centre = 0.5 + 0.2 * Math.sin(x * Math.PI * 2.4 + 0.5);
  const thickness = 0.27 + 0.1 * Math.sin(x * Math.PI * 3.3 + 2);
  const distance = Math.abs(y - centre) / thickness;
  const edge = Math.min(1, Math.min(y, 1 - y) / 0.12);
  return Math.max(0, 1 - distance * distance) * edge;
}

/** Decorative wave of dots in Lovable's colours; dots swell near the pointer. */
export function DotWave({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(canvas);
    const colors = COLORS.map((name) => styles.getPropertyValue(name).trim());
    const pointer = { x: 0, y: 0, strength: 0, target: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let start: number | null = null;

    const draw = (now: number) => {
      frame = 0;
      start ??= now;
      const intro = reduced ? 1 : Math.min(1, (now - start) / INTRO_MS);
      pointer.strength += (pointer.target - pointer.strength) * 0.14;

      const gap = width < 640 ? 14 : 20;
      const columns = Math.ceil(width / gap);
      const rows = Math.floor(height / gap);
      const offsetX = (width - (columns - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      context.clearRect(0, 0, width, height);
      context.beginPath();
      for (let column = 0; column < columns; column++) {
        const x = offsetX + column * gap;
        const reveal = Math.min(1, Math.max(0, intro * 1.6 - (x / width) * 0.6));
        const grown = 1 - (1 - reveal) ** 3;
        for (let row = 0; row < rows; row++) {
          const y = offsetY + row * gap;
          const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / POINTER_REACH);
          const size = Math.min(1, ribbon(x / width, y / height) + near * pointer.strength * 0.8);
          const radius = size * grown * gap * 0.46;
          if (radius < 0.5) continue;
          context.moveTo(x + radius, y);
          context.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      const gradient = context.createLinearGradient(0, 0, width, height * 0.5);
      colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
      context.fillStyle = gradient;
      context.fill();

      if (intro < 1 || Math.abs(pointer.target - pointer.strength) > 0.01) schedule();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.target = 1;
      schedule();
    };

    const leave = () => {
      pointer.target = 0;
      schedule();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!reduced) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", leave);
      canvas.addEventListener("pointercancel", leave);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
