import { LEGAL_LAST_UPDATED } from "@/lib/site-config";
import { Reveal } from "../fx/Reveal";
import { PageHero } from "./PageHero";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
};

/** Terms and Privacy share this layout: a hero, a contents list, and numbered sections in comfortable reading width. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero crumb={title} kicker={eyebrow} title={title}>
        <p>{intro}</p>
        <p className="mt-5 text-xs uppercase tracking-[0.22em] text-secondary">
          Last updated · {LEGAL_LAST_UPDATED}
        </p>
      </PageHero>

      <section className="section-y bg-background">
        <div className="container-x grid gap-14 lg:grid-cols-[17rem_1fr] lg:gap-20">
          <aside aria-label="Contents">
            <p className="kicker">Contents</p>
            <ol className="mt-5 space-y-1 border-l border-border">
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a
                    href={`#section-${i + 1}`}
                    className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-secondary hover:text-foreground"
                  >
                    <span className="tabular text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="max-w-3xl space-y-14">
            {sections.map((s, i) => (
              <Reveal key={s.title} as="article" y={16}>
                <div id={`section-${i + 1}`}>
                  <h2 className="display-3 flex items-baseline gap-4">
                    <span className="tabular font-sans text-sm font-semibold tracking-widest text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </h2>
                  <div className="mt-5 space-y-4 text-[0.98rem] leading-[1.8] text-muted-foreground">
                    {s.paragraphs?.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {s.bullets && (
                      <ul className="space-y-3">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-secondary" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {s.after?.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
