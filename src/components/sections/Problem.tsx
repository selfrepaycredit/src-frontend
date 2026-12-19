import { problem } from "@/content/home";
import { CountUp } from "../fx/CountUp";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

export function Problem() {
  return (
    <section
      id="problem"
      className="section-y relative isolate overflow-hidden bg-navy text-navy-foreground"
    >
      <div className="absolute inset-0 -z-10 opacity-[0.55] [background:repeating-radial-gradient(circle_at_85%_20%,transparent_0_46px,oklch(1_0_0_/_0.05)_47px_48px)]" />
      <div className="absolute -bottom-40 left-1/3 -z-10 size-[30rem] rounded-full bg-secondary/10 blur-[110px]" />
      <div className="container-x">
        <Reveal>
          <SectionHead tone="dark" kicker={problem.kicker} title={problem.title} />
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {problem.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <div className="glass h-full rounded-3xl p-8 md:p-10">
                <p className="display-1 gold-text !leading-[1.05]">
                  <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </p>
                <p className="mt-4 text-white/65">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <p className="lead mt-12 max-w-3xl text-white/75">{problem.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
