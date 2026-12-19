import { useEffect, useRef } from "react";
import { Check, ShieldCheck, Sparkles } from "lucide-react";

/**
 * An illustration of the SRC app, built in HTML/CSS (not a screenshot) so it stays sharp on every screen.
 * The figures follow the standard rate: a KES 10,000 membership unlocks 19.5% = KES 1,950 of SRC.
 * It tilts gently toward the pointer on devices that have one.
 */
export function PhoneMock() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const host = el?.closest("section");
    if (!el || !host) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      className="relative mx-auto w-full max-w-[22rem] [perspective:1500px] sm:max-w-[24rem]"
      aria-hidden
    >
      <div className="absolute left-1/2 top-1/2 size-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/20 blur-[90px]" />

      <div
        ref={wrap}
        className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d]"
        style={{ transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))" }}
      >
        {/* floating chips */}
        <div className="glass absolute -left-6 top-[18%] z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-3 text-xs text-white sm:flex [animation:float-y_7s_ease-in-out_infinite]">
          <span className="grid size-7 place-items-center rounded-full bg-secondary text-navy">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>
            <b className="block text-[0.8rem]">Credit repays itself</b>
            <span className="text-white/60">Savings settle prior credit</span>
          </span>
        </div>
        <div className="glass absolute -right-4 bottom-[16%] z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-3 text-xs text-white sm:flex [animation:float-y_8s_ease-in-out_-3s_infinite]">
          <span className="grid size-7 place-items-center rounded-full bg-white/15 text-secondary">
            <ShieldCheck size={15} />
          </span>
          <span>
            <b className="block text-[0.8rem]">Exposure capped</b>
            <span className="text-white/60">By design</span>
          </span>
        </div>

        {/* device */}
        <div className="relative rounded-[3rem] border border-white/15 bg-gradient-to-b from-[#16304f] to-[#0a1a2e] p-[0.6rem] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.05)_inset]">
          <div className="relative overflow-hidden rounded-[2.4rem] bg-gradient-to-b from-[oklch(0.27_0.06_252)] to-[oklch(0.2_0.055_255)] px-5 pb-6 pt-4 text-white">
            <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-black/60" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src="/logo.png" alt="" className="size-8 rounded-full" />
                <div className="leading-tight">
                  <p className="text-[0.62rem] uppercase tracking-[0.2em] text-white/50">Member</p>
                  <p className="text-sm font-semibold">My SRC</p>
                </div>
              </div>
              <Sparkles size={16} className="text-secondary" />
            </div>

            <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[oklch(0.86_0.07_80)] via-[oklch(0.79_0.08_76)] to-[oklch(0.68_0.09_72)] p-5 text-navy shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
              <div className="absolute -right-10 -top-10 size-36 rounded-full bg-white/25 blur-2xl" />
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] opacity-70">
                SRC available balance
              </p>
              <p className="tabular mt-2 font-display text-[2.1rem] leading-none">KES 1,950</p>
              <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-navy/15">
                <span className="w-[66%] bg-navy/80" />
                <span className="w-[34%] bg-white/70" />
              </div>
              <div className="mt-2 flex justify-between text-[0.62rem] font-semibold uppercase tracking-wider opacity-75">
                <span>Savings</span>
                <span>SRC credit</span>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {[
                "Monthly shop committed",
                "Savings set aside automatically",
                "Credit matched by SRC",
              ].map((t, i) => (
                <li
                  key={t}
                  className="flex items-center gap-3 rounded-2xl bg-white/[0.07] px-3.5 py-3 text-[0.8rem]"
                  style={{ animation: `rise 0.9s var(--ease-out-expo) ${700 + i * 140}ms both` }}
                >
                  <span className="grid size-6 place-items-center rounded-full bg-secondary/90 text-navy">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
      <p className="mt-6 text-center text-[0.68rem] uppercase tracking-[0.22em] text-white/45">
        Illustration · KES 10,000 membership
      </p>
    </div>
  );
}
