import { useEffect, useRef } from "react";

/**
 * Water ripple that follows the cursor — restrained on purpose.
 *
 * Used only on the dark sections (hero and closing call-to-action), where a few thin gold rings expanding from
 * the pointer read as water on a deep surface. It is never drawn on light, text-heavy sections. It switches
 * itself off for touch screens, for visitors who prefer reduced motion, and when the section is off screen.
 */
interface Ring {
  x: number;
  y: number;
  born: number;
  life: number;
  max: number;
}

export function RippleField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rings: Ring[] = [];
    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      visible = true,
      lastX = -999,
      lastY = -999,
      lastT = 0;

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(host);

    const spawn = (x: number, y: number, strong = false) => {
      rings.push({
        x,
        y,
        born: performance.now(),
        life: strong ? 1700 : 1300,
        max: strong ? 210 : 130,
      });
      if (rings.length > 14) rings.shift();
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left,
        y = e.clientY - r.top;
      const now = performance.now();
      if (Math.hypot(x - lastX, y - lastY) > 46 && now - lastT > 70) {
        spawn(x, y);
        lastX = x;
        lastY = y;
        lastT = now;
        if (!raf) raf = requestAnimationFrame(draw);
      }
    };
    const onDown = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top, true);
      if (!raf) raf = requestAnimationFrame(draw);
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onDown);

    function draw(now: number) {
      raf = 0;
      ctx!.clearRect(0, 0, w, h);
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        if (!r) continue;
        const t = (now - r.born) / r.life;
        if (t >= 1) {
          rings.splice(i, 1);
          continue;
        }
        const e = 1 - Math.pow(1 - t, 3); // ease-out: fast at first, then settles
        const radius = r.max * e;
        const fade = Math.pow(1 - t, 1.6);
        // a main ring and a fainter echo behind it, like a real ripple
        for (const [scale, a, lw] of [
          [1, 0.5, 1.3],
          [0.72, 0.22, 1],
        ] as const) {
          ctx!.beginPath();
          ctx!.arc(r.x, r.y, radius * scale, 0, Math.PI * 2);
          ctx!.strokeStyle = `rgba(222, 190, 140, ${a * fade})`;
          ctx!.lineWidth = lw;
          ctx!.stroke();
        }
        // soft light inside the ring
        const g = ctx!.createRadialGradient(r.x, r.y, radius * 0.6, r.x, r.y, radius);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(1, `rgba(214,181,131,${0.07 * fade})`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx!.fill();
      }
      if (rings.length && visible) raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      data-capture-ignore
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-[1] h-full w-full ${className}`}
    />
  );
}
