import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { LOGO_URL, WHAT_IS_SRC as SRC, absoluteUrl, faqJsonLd, pageHead } from "@/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/fx/Reveal";
import { Faq } from "@/components/sections/Faq";
import { DownloadBand } from "@/components/sections/DownloadBand";

const PATH = "/what-is-self-repay-credit";
const TITLE = "What is Self Repay Credit (SRC)? How it works — Self Repay Credit";
const DESCRIPTION =
  "Self Repay Credit (SRC) is a membership-based commercial framework: customers build savings and credit that repays itself through normal shopping, and businesses gain non-debt working capital. Here is how it works.";

export const Route = createFileRoute("/what-is-self-repay-credit")({
  head: () =>
    pageHead({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${absoluteUrl(PATH)}#webpage`,
          url: absoluteUrl(PATH),
          name: TITLE,
          description: DESCRIPTION,
          primaryImageOfPage: LOGO_URL,
          isPartOf: { "@id": `${absoluteUrl("/")}#website` },
          about: { "@id": `${absoluteUrl("/")}#organization` },
          inLanguage: "en",
        },
        faqJsonLd(),
      ],
    }),
  component: WhatIsSrcPage,
});

function WhatIsSrcPage() {
  return (
    <>
      <PageHero
        crumb="What is SRC?"
        kicker="What is SRC?"
        title="What is Self Repay Credit?"
        actions={
          <>
            <a href="/download" className="btn btn-gold">
              <Download size={16} /> Download the app
            </a>
            <a href="/#how-it-works" className="btn btn-ghost">
              See the full model <ArrowRight size={16} className="arrow" />
            </a>
          </>
        }
      >
        <p>{SRC.definition}</p>
      </PageHero>

      <section className="section-y bg-background">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="card-pro h-full p-9 md:p-11">
              <p className="kicker">For members</p>
              <h2 className="display-3 mt-4 text-[1.9rem]">Credit that repays itself</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{SRC.forMembers}</p>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className="relative h-full overflow-hidden rounded-[var(--radius-2xl)] bg-gradient-to-br from-navy to-navy-2 p-9 text-navy-foreground md:p-11">
              <div className="absolute -right-16 -top-16 size-56 rounded-full bg-secondary/15 blur-3xl" />
              <p className="kicker !text-secondary">For businesses</p>
              <h2 className="display-3 relative mt-4 text-[1.9rem]">Capital without borrowing</h2>
              <p className="relative mt-5 leading-relaxed text-white/70">{SRC.forBusinesses}</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker="How it works" title="Self Repay Credit, step by step" />
          </Reveal>
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SRC.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 90}>
                <div className="card-pro card-lift h-full p-7">
                  <span className="tabular font-display text-3xl text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display-3 mt-3 text-[1.45rem]">{s.title}</h3>
                  <p className="mt-3 text-[0.94rem] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
              Exact rates and thresholds are configured for each business after it has been
              assessed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <SectionHead kicker="Key terms" title="Terms you will see" />
          </Reveal>
          <dl className="divide-y divide-border border-y border-border">
            {SRC.terms.map((t, i) => (
              <Reveal key={t.term} delay={i * 70}>
                <div className="grid gap-2 py-7 md:grid-cols-[13rem_1fr] md:gap-8">
                  <dt className="font-display text-xl">{t.term}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{t.meaning}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <Faq title="Frequently asked questions about SRC" id="faq" />
      <DownloadBand />
    </>
  );
}
