import { audiences, businessBenefits, consumerBenefits, revenueStreams } from "@/content/home";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

function Benefits({ items, dark }: { items: { title: string; body: string }[]; dark?: boolean }) {
  return (
    <ul className="mt-8 space-y-6">
      {items.map((b, i) => (
        <li
          key={b.title}
          className={`flex gap-4 border-t pt-6 first:border-t-0 first:pt-0 ${dark ? "border-white/12" : "border-border"}`}
        >
          <span
            className={`tabular mt-1 font-display text-sm ${dark ? "text-secondary" : "text-gold-deep"}`}
          >
            0{i + 1}
          </span>
          <div>
            <h4 className="font-display text-xl">{b.title}</h4>
            <p
              className={`mt-1.5 text-[0.93rem] leading-relaxed ${dark ? "text-white/65" : "text-muted-foreground"}`}
            >
              {b.body}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Audiences() {
  return (
    <section id="audiences" className="section-y bg-background">
      <div className="container-x">
        <Reveal>
          <SectionHead kicker={audiences.kicker} title={audiences.title} />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article id="members" className="card-pro h-full p-8 md:p-11">
              <p className="kicker">For members</p>
              <h3 className="display-3 mt-4 text-[1.7rem]">{audiences.consumerTitle}</h3>
              <Benefits items={consumerBenefits} />
            </article>
          </Reveal>
          <Reveal delay={130}>
            <article
              id="businesses"
              className="relative h-full overflow-hidden rounded-[var(--radius-2xl)] bg-gradient-to-br from-navy to-navy-2 p-8 text-navy-foreground shadow-[0_40px_80px_-40px_oklch(0.2_0.05_260_/_0.7)] md:p-11"
            >
              <div className="absolute -right-20 -top-20 size-64 rounded-full bg-secondary/15 blur-3xl" />
              <p className="kicker !text-secondary">For businesses</p>
              <h3 className="display-3 relative mt-4 text-[1.7rem]">{audiences.businessTitle}</h3>
              <div className="relative">
                <Benefits items={businessBenefits} dark />
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="mt-6 rounded-[var(--radius-2xl)] border border-border bg-cream p-8 md:p-10">
            <p className="kicker">Three revenue streams for the business</p>
            <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
              {revenueStreams.map((r) => (
                <div key={r.n} className="md:px-8 md:first:pl-0 md:last:pr-0">
                  <span className="tabular font-display text-3xl text-gold-deep">{r.n}</span>
                  <h4 className="mt-3 font-display text-xl">{r.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
