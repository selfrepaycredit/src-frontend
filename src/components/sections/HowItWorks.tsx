import { useEffect, useRef, useState } from "react";
import { mechanics, metrics, steps } from "@/content/home";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

/** 0 → 1 as the element's body passes through the middle of the screen. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      setP(Math.min(Math.max((mid - r.top) / Math.max(r.height, 1), 0), 1));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return [ref, p] as const;
}

export function HowItWorks() {
  const [listRef, progress] = useScrollProgress<HTMLOListElement>();

  return (
    <section id="how-it-works" className="section-y bg-cream">
      <div className="container-x grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <Reveal>
            <SectionHead kicker={mechanics.kicker} title={mechanics.title} lead={mechanics.note} />
          </Reveal>
          <Reveal delay={140}>
            <blockquote className="relative mt-12 overflow-hidden rounded-3xl bg-navy p-8 text-navy-foreground">
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-secondary/20 blur-2xl" />
              <span className="font-display text-6xl leading-none text-secondary/70">“</span>
              <p className="-mt-3 text-[0.95rem] leading-relaxed text-white/80">
                {mechanics.callout}
              </p>
            </blockquote>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative space-y-5 pl-10 sm:pl-14">
          <span
            className="absolute bottom-4 left-[0.95rem] top-4 w-px bg-border sm:left-[1.45rem]"
            aria-hidden
          />
          <span
            className="absolute left-[0.95rem] top-4 w-px origin-top bg-gradient-to-b from-secondary to-gold-deep sm:left-[1.45rem]"
            style={{
              height: `calc((100% - 2rem) * ${progress})`,
              transition: "height 0.15s linear",
            }}
            aria-hidden
          />
          {steps.map((s, i) => {
            const reached = progress >= (i + 0.4) / steps.length;
            return (
              <Reveal as="li" key={s.n} delay={(i % 3) * 70} className="relative">
                <span
                  className={`absolute -left-10 top-6 grid size-8 place-items-center rounded-full border text-[0.7rem] font-semibold transition-all duration-500 sm:-left-14 sm:size-10 sm:text-xs ${reached ? "border-secondary bg-secondary text-navy shadow-[0_0_0_6px_color-mix(in_oklab,var(--secondary)_25%,transparent)]" : "border-border bg-card text-muted-foreground"}`}
                >
                  {s.n}
                </span>
                <div className="card-pro card-lift p-6 md:p-7">
                  <h3 className="display-3">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>

      <div className="container-x mt-20">
        <Reveal>
          <dl className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.value} className="bg-navy p-7 text-navy-foreground md:p-8">
                <dt className="gold-text font-display text-3xl">{m.value}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-white/60">{m.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
