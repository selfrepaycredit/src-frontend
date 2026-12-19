import { useEffect, useRef } from "react";
import { useRouter } from "@tanstack/react-router";
import { getFontEmbedCSS, toCanvas } from "html-to-image";
import { buildShards, type Shard } from "@/lib/shatter-geometry";

/**
 * Glass-shatter page transition.
 *
 * When a visitor follows a link to another page, the page they are looking at is photographed, cut into
 * glass shards radiating from the spot they clicked, and the shards crack, then fall away to reveal the
 * next page that has already been rendered underneath.
 *
 *  1. click   → snapshot of the visible page (`#page-root`, plus the fixed header drawn on top of it)
 *  2. paint   → the snapshot is drawn on a full-screen canvas, pixel-identical to the page, so nothing jumps
 *  3. navigate→ the router swaps the page underneath the canvas
 *  4. shatter → cracks flash, shards fall outward from the click point, the new page is revealed
 *
 * If the snapshot is unavailable or slow (> 900 ms) the shards are drawn as frosted navy glass instead, so a
 * click never waits. Visitors who prefer reduced motion get a plain navigation. Same-page #links scroll smoothly.
 */

const SNAPSHOT_TIMEOUT = 900;
const TOTAL_MS = 1250;

let fontCss: string | undefined;

/** Fonts are cached once, in the background, so a click never waits for them. */
function warmFonts() {
  if (fontCss !== undefined || typeof document === "undefined") return;
  fontCss = "";
  getFontEmbedCSS(document.body)
    .then((css) => (fontCss = css))
    .catch(() => (fontCss = ""));
}

const ignore = (node: HTMLElement) => {
  if (node.dataset?.["captureIgnore"] !== undefined) return false;
  return node.tagName !== "VIDEO"; // video frames can't be photographed; the poster image beneath is used instead
};

async function snapshot(w: number, h: number, dpr: number): Promise<HTMLCanvasElement | null> {
  const root = document.getElementById("page-root");
  if (!root) return null;
  const header = document.getElementById("site-nav");
  const common = {
    pixelRatio: dpr,
    ...(fontCss ? { fontEmbedCSS: fontCss } : {}),
    skipFonts: !fontCss,
    filter: ignore,
    cacheBust: false,
  };
  try {
    const [page, nav] = await Promise.all([
      toCanvas(root, {
        ...common,
        width: w,
        height: h,
        backgroundColor: getComputedStyle(document.body).backgroundColor,
        // show the part of the page that is currently on screen
        style: {
          transform: `translateY(${-window.scrollY}px)`,
          transformOrigin: "top left",
          width: `${root.clientWidth}px`,
          margin: "0",
        },
      }),
      header ? toCanvas(header, common) : Promise.resolve(null),
    ]);
    const out = document.createElement("canvas");
    out.width = page.width;
    out.height = page.height;
    const ctx = out.getContext("2d")!;
    ctx.drawImage(page, 0, 0);
    if (nav) ctx.drawImage(nav, 0, 0);
    return out;
  } catch {
    return null;
  }
}

const withTimeout = <T,>(p: Promise<T>, ms: number): Promise<T | null> =>
  Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), ms))]);

const ease = {
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inQuad: (t: number) => t * t,
  inOutSine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
};

interface Piece extends Shard {
  delay: number; // seconds before this shard lets go (further from the impact = later)
  vx: number;
  vy: number;
  spin: number;
}

function makePieces(shards: Shard[], w: number, h: number, ix: number, iy: number): Piece[] {
  const scale = Math.max(w, h) * 0.9;
  return shards.map((s) => {
    const dx = s.cx - ix,
      dy = s.cy - iy;
    const len = Math.hypot(dx, dy) || 1;
    const speed = scale * (0.12 + Math.random() * 0.22) * (1.15 - s.reach * 0.5);
    return {
      ...s,
      delay: 0.16 + s.reach * 0.3 + Math.random() * 0.06,
      vx: (dx / len) * speed + (Math.random() - 0.5) * 60,
      vy: (dy / len) * speed * 0.55 - scale * 0.05,
      spin: (Math.random() - 0.5) * (1.7 - s.reach * 0.8),
    };
  });
}

function drawPath(ctx: CanvasRenderingContext2D, poly: Shard["poly"]) {
  ctx.beginPath();
  poly.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
}

async function shatterTo(go: () => void, originX: number, originY: number) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const small = w < 720;
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    zIndex: "9999",
    pointerEvents: "auto",
    cursor: "progress",
  } as CSSStyleDeclaration);
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset["captureIgnore"] = "";
  const ctx = canvas.getContext("2d");
  if (!ctx) return go();
  ctx.scale(dpr, dpr);

  // 1 — photograph the page the visitor is looking at
  const bitmap = await withTimeout(snapshot(w, h, dpr), SNAPSHOT_TIMEOUT);
  const shards = buildShards(
    w,
    h,
    originX,
    originY,
    small ? { rings: 4, spokes: 10 } : { rings: 5, spokes: 14 },
  );
  const pieces = makePieces(shards, w, h, originX, originY);

  const paintStill = () => {
    ctx.clearRect(0, 0, w, h);
    if (bitmap) ctx.drawImage(bitmap, 0, 0, w, h);
    else {
      // no snapshot: frosted navy glass instead
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#0c2a4a");
      g.addColorStop(1, "#071a30");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  };

  paintStill();
  document.body.appendChild(canvas);

  // 2 — swap the page underneath the glass, then give it a moment to paint
  go();
  await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

  // 3 — crack, then fall
  const start = performance.now();
  await new Promise<void>((resolve) => {
    const frame = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      const crack = Math.min(t / 0.16, 1); // 0 → 1 during the first 160 ms: cracks appear

      let alive = 0;
      for (const p of pieces) {
        const local = t - p.delay;
        const falling = local > 0;
        const k = falling ? Math.min(local / 0.95, 1) : 0;
        if (k >= 1) continue;
        alive++;
        const g = 1900 * local * local * 0.5; // gravity
        const dx = falling ? p.vx * local : (Math.random() - 0.5) * 1.4 * crack * (1 - p.reach);
        const dy = falling ? p.vy * local + g : 0;
        const rot = falling ? p.spin * ease.inQuad(k) * 2.4 : 0;
        const alpha = 1 - ease.inQuad(Math.max(0, (k - 0.35) / 0.65));
        const [x0, y0, x1, y1] = p.bbox;

        ctx.save();
        ctx.globalAlpha = Math.max(alpha, 0);
        ctx.translate(p.cx + dx, p.cy + dy);
        ctx.rotate(rot);
        ctx.translate(-p.cx, -p.cy);
        drawPath(ctx, p.poly);
        ctx.clip();
        if (bitmap)
          ctx.drawImage(
            bitmap,
            x0 * dpr,
            y0 * dpr,
            (x1 - x0) * dpr,
            (y1 - y0) * dpr,
            x0,
            y0,
            x1 - x0,
            y1 - y0,
          );
        else {
          ctx.fillStyle = "#0a2340";
          ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        }

        // glass: a diagonal sheen across each piece…
        const sheen = ctx.createLinearGradient(x0, y0, x1, y1);
        const a = 0.05 + 0.12 * (1 - p.reach);
        sheen.addColorStop(0, `rgba(255,255,255,${a + 0.1 * crack})`);
        sheen.addColorStop(0.45, "rgba(255,255,255,0.02)");
        sheen.addColorStop(1, `rgba(214,181,131,${0.07 * crack})`);
        ctx.fillStyle = sheen;
        ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        ctx.restore();

        // …and a bright crack line along its edges
        ctx.save();
        ctx.globalAlpha = Math.max(alpha, 0) * (0.25 + 0.55 * crack);
        ctx.translate(p.cx + dx, p.cy + dy);
        ctx.rotate(rot);
        ctx.translate(-p.cx, -p.cy);
        drawPath(ctx, p.poly);
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.shadowColor = "rgba(214,181,131,0.9)";
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.restore();
      }

      // impact flash
      if (t < 0.4) {
        const f = 1 - t / 0.4;
        const rad = 60 + 520 * ease.outCubic(Math.min(t / 0.4, 1));
        const grd = ctx.createRadialGradient(originX, originY, 0, originX, originY, rad);
        grd.addColorStop(0, `rgba(255,255,255,${0.5 * f})`);
        grd.addColorStop(0.4, `rgba(214,181,131,${0.18 * f})`);
        grd.addColorStop(1, "rgba(214,181,131,0)");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);
      }

      if (alive === 0 || t * 1000 > TOTAL_MS + 400) resolve();
      else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });

  canvas.remove();
}

/** Anchor clicks that should shatter: same-origin, different page, plain left-click. */
export function ShatterTransition() {
  const router = useRouter();
  const busy = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const warm = () => warmFonts();
    const idle: (fn: () => void) => void =
      "requestIdleCallback" in window
        ? (fn) => window.requestIdleCallback(fn)
        : (fn) => void setTimeout(fn, 1200);
    idle(warm);

    const scrollToHash = (hash: string, instant = false) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      if (!id) {
        window.scrollTo({ top: 0, behavior: instant ? "instant" : "smooth" });
        return;
      }
      let tries = 0;
      const attempt = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: instant ? "instant" : "smooth", block: "start" });
        else if (tries++ < 30) requestAnimationFrame(attempt);
      };
      attempt();
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (
        !a ||
        a.target === "_blank" ||
        a.hasAttribute("download") ||
        a.dataset["noTransition"] !== undefined
      )
        return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const samePage = url.pathname === window.location.pathname;
      if (samePage) {
        // jump links on the current page: smooth scroll, no glass
        if (url.hash) {
          e.preventDefault();
          history.pushState(null, "", url.pathname + url.hash);
          scrollToHash(url.hash);
        } else if (!url.search || url.search === window.location.search) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      e.preventDefault();
      if (busy.current) return;

      const navigate = () => {
        router.navigate({
          to: url.pathname as never,
          ...(url.hash ? { hash: url.hash.slice(1) } : {}),
        } as never);
        if (url.hash) scrollToHash(url.hash, true);
        else window.scrollTo({ top: 0, behavior: "instant" });
      };
      if (reduced.matches) {
        navigate();
        return;
      }

      busy.current = true;
      const x = e.clientX || window.innerWidth / 2;
      const y = e.clientY || window.innerHeight / 2;
      shatterTo(navigate, x, y).finally(() => {
        busy.current = false;
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return null;
}
