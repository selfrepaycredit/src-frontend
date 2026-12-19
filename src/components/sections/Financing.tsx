import { financing } from "@/content/home";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

export function Financing() {
  return (
    <section id="financing" className="section-y bg-background">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <Reveal>
            <SectionHead kicker={financing.kicker} title={financing.title} />
          </Reveal>
          <Reveal delay={120}>
            <p className="lead text-muted-foreground">{financing.body}</p>
          </Reveal>
        </div>

        <ol className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <span
            className="absolute left-0 right-0 top-[3.1rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden
          />
          {financing.items.map((it, i) => (
            <Reveal as="li" key={it.n} delay={i * 100}>
              <div className="card-pro card-lift relative h-full p-7">
                <span className="relative grid size-12 place-items-center rounded-full bg-navy font-display text-lg text-secondary">
                  {it.n}
                </span>
                <h3 className="display-3 mt-6 text-[1.4rem]">{it.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-muted-foreground">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={100}>
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-cream/60 px-6 py-4 text-sm text-muted-foreground">
            {financing.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
