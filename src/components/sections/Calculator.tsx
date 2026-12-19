import { useEffect, useMemo, useRef, useState } from "react";
import { CHART_MAX, CHART_STEP, SRC_RATE } from "@/lib/site-config";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

const round2 = (n: number) => Math.round(n * 100) / 100;
const fmt = (n: number) =>
  round2(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const rows = Array.from({ length: CHART_MAX / CHART_STEP }, (_, i) => {
  const fee = (i + 1) * CHART_STEP;
  return { fee, src: fee * SRC_RATE };
});
const presets = [1000, 2500, 5000, 10000, 25000];

/** Smoothly animates a number toward its target. */
function useTween(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target);
      from.current = target;
      return;
    }
    const start = from.current,
      t0 = performance.now(),
      dur = 450;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = start + (target - start) * e;
      setV(cur);
      from.current = cur;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export function Calculator() {
  const [raw, setRaw] = useState("10000");
  const fee = useMemo(() => {
    const cleaned = raw.replace(/,/g, "").trim();
    if (cleaned === "") return null;
    const n = Number(cleaned);
    return Number.isFinite(n) && n >= 0 ? n : NaN;
  }, [raw]);
  const valid = fee !== null && !Number.isNaN(fee);
  const src = valid ? fee! * SRC_RATE : 0;
  const shown = useTween(src);
  const activeRow =
    valid && fee! >= CHART_STEP && fee! <= CHART_MAX ? Math.floor(fee! / CHART_STEP) - 1 : -1;
  const sliderValue = valid ? Math.min(Math.max(fee!, 500), 100000) : 500;

  return (
    <section
      id="calculator"
      className="section-y relative isolate overflow-hidden bg-navy text-navy-foreground"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_10%,oklch(0.3_0.07_250_/_0.6),transparent_70%)]" />
      <div className="hairline-grid absolute inset-0 -z-10 opacity-60" />
      <div className="container-x">
        <Reveal>
          <SectionHead
            tone="dark"
            kicker="SRC Value Guide"
            title="Your membership fee, and the SRC it unlocks."
            lead="A general guide for everyone. Move the slider or type an exact amount to see your SRC value — the chart shows the standard range, and the calculator works for any amount."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
          {/* calculator */}
          <Reveal>
            <div className="glass h-full rounded-3xl p-7 md:p-10">
              <label
                htmlFor="src-fee"
                className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-secondary"
              >
                Your annual membership fee
              </label>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/20 px-5 py-4 focus-within:border-secondary">
                <span className="text-sm font-semibold text-secondary">KES</span>
                <input
                  id="src-fee"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={raw}
                  onChange={(e) => setRaw(e.target.value)}
                  aria-invalid={fee !== null && Number.isNaN(fee)}
                  className="tabular w-full bg-transparent font-display text-3xl text-white outline-none placeholder:text-white/25"
                  placeholder="e.g. 12,500"
                />
              </div>
              {fee !== null && Number.isNaN(fee) && (
                <p className="mt-2 text-sm text-red-300">Please enter a valid amount.</p>
              )}

              <input
                type="range"
                min={500}
                max={100000}
                step={500}
                value={sliderValue}
                onChange={(e) => setRaw(e.target.value)}
                aria-label="Annual membership fee"
                className="mt-7 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-secondary"
              />
              <div className="mt-2 flex justify-between text-[0.7rem] text-white/40">
                <span>500</span>
                <span>100,000</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setRaw(String(p))}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${fee === p ? "border-secondary bg-secondary text-navy" : "border-white/20 text-white/75 hover:border-white/50"}`}
                  >
                    {fmt(p)}
                  </button>
                ))}
              </div>

              <div className="mt-9 rounded-2xl bg-gradient-to-br from-[oklch(0.86_0.07_80)] to-[oklch(0.7_0.09_72)] p-7 text-navy">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] opacity-70">
                  Your SRC value · {(SRC_RATE * 100).toFixed(1)}%
                </p>
                <output
                  htmlFor="src-fee"
                  aria-live="polite"
                  className="tabular mt-2 block font-display text-5xl leading-none md:text-6xl"
                >
                  {valid ? `KES ${fmt(shown)}` : "—"}
                </output>
                {valid && fee! > CHART_MAX && (
                  <p className="mt-3 text-sm opacity-75">
                    This amount is above the chart range, and is calculated the same way.
                  </p>
                )}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-white/45">
                Illustrative guide only. SRC is commercial credit usable at the enrolling business;
                it is not cash, a deposit or an investment return. Exact terms are confirmed by the
                business when you join.
              </p>
            </div>
          </Reveal>

          {/* the printed chart */}
          <Reveal delay={120}>
            <div className="rounded-3xl bg-white p-6 text-navy shadow-[0_50px_90px_-40px_rgba(0,0,0,0.8)] md:p-9">
              <p className="text-center font-display text-xl uppercase tracking-[0.32em]">
                Self Repay Credit
              </p>
              <p className="mt-1 text-center font-display text-sm italic text-[oklch(0.5_0.08_75)]">
                Pathway to Business Private Financing
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-center">
                <div>
                  <p className="bg-navy py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-white">
                    Membership fee
                  </p>
                  <p className="border border-[#d9cba0] bg-[#dde4ee] px-1 py-2 text-[0.65rem] font-bold">
                    Annual membership / monthly spending
                  </p>
                </div>
                <div>
                  <p className="bg-[#9c7a22] py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-white">
                    SRC value ({(SRC_RATE * 100).toFixed(1)}%)
                  </p>
                  <p className="border border-[#d9cba0] bg-[#f3ebd3] px-1 py-2 text-[0.65rem] font-bold">
                    SRC (credit)
                  </p>
                </div>
              </div>
              <div className="mt-0 grid grid-cols-2 gap-3 text-center font-display">
                {[0, 1].map((col) => (
                  <ul key={col}>
                    {rows.map((r, i) => (
                      <li
                        key={r.fee}
                        className={`tabular border border-t-0 border-[#d9cba0] py-[0.3rem] text-[0.82rem] font-bold transition-colors duration-300 ${i === activeRow ? "bg-[#f2dfa7]" : i % 2 ? "bg-[#f6f2e6]" : "bg-white"} ${col ? "text-[#9c7a22]" : ""}`}
                      >
                        {fmt(col ? r.src : r.fee)}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
              <p className="mt-6 text-center text-[0.58rem] font-semibold uppercase tracking-[0.35em] text-[#9c7a22]">
                Issued by
              </p>
              <p className="mt-1 text-center font-display text-sm uppercase tracking-[0.28em]">
                Self Repay Credit &amp; Co
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
