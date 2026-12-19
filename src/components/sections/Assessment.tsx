import { ArrowRight, ShieldCheck } from "lucide-react";
import { CONTACT_EMAIL } from "@/seo";
import { assessment } from "@/content/home";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

export function Assessment() {
  return (
    <section id="assessment" className="section-y bg-cream">
      <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHead kicker={assessment.kicker} title={assessment.title} />
          </Reveal>
          <div className="mt-8 space-y-5">
            {assessment.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                <p className="lead text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-[var(--radius-2xl)] bg-gradient-to-br from-navy to-navy-2 p-8 text-navy-foreground md:p-10">
            <div className="absolute -right-16 -top-16 size-56 rounded-full bg-secondary/20 blur-3xl" />
            <span className="relative grid size-12 place-items-center rounded-full bg-secondary/15 text-secondary ring-1 ring-secondary/40">
              <ShieldCheck size={22} />
            </span>
            <p className="kicker relative mt-7 !text-secondary">{assessment.cardKicker}</p>
            <h3 className="display-3 relative mt-3">{assessment.cardTitle}</h3>
            <p className="relative mt-4 text-[0.95rem] leading-relaxed text-white/70">
              {assessment.cardBody}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=SRC%20business%20assessment%20request`}
              className="btn btn-gold relative mt-9"
            >
              {assessment.cta} <ArrowRight size={16} className="arrow" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
