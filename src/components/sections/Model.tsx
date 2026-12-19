import { model } from "@/content/home";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";
import { ValueLoop } from "../visual/ValueLoop";

export function Model() {
  return (
    <section id="model" className="section-y bg-cream">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHead kicker={model.kicker} title={model.title} />
          </Reveal>
          <ol className="mt-12 space-y-4">
            {model.parts.map((p, i) => (
              <Reveal key={p.t} as="li" delay={i * 110}>
                <div className="card-pro card-lift flex gap-5 p-6 md:p-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy font-display text-lg text-secondary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="display-3">{p.t}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {p.b}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={150}>
          <ValueLoop />
        </Reveal>
      </div>
    </section>
  );
}
