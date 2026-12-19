import { summary } from "@/content/home";
import { Reveal } from "../fx/Reveal";

export function Summary() {
  return (
    <section id="summary" className="section-y bg-background">
      <div className="container-x grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <Reveal>
          <p className="kicker kicker-line">{summary.kicker}</p>
          <h2 className="display-2 mt-6">{summary.title}</h2>
        </Reveal>
        <Reveal delay={120} className="lg:pt-14">
          <p className="lead text-muted-foreground">{summary.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
