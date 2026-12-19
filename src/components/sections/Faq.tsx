import { useState } from "react";
import { Plus } from "lucide-react";
import { WHAT_IS_SRC } from "@/seo";
import { Reveal } from "../fx/Reveal";
import { SectionHead } from "../layout/SectionHead";

export function Faq({
  title = "Questions, answered plainly.",
  id = "faq",
}: {
  title?: string;
  id?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id={id} className="section-y bg-background">
      <div className="container-x grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <Reveal>
          <SectionHead
            kicker="FAQ"
            title={title}
            lead="The essentials of how Self Repay Credit works, for members and businesses."
          />
        </Reveal>
        <div className="divide-y divide-border border-y border-border">
          {WHAT_IS_SRC.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={(i % 4) * 50}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-xl md:text-[1.4rem]">{f.q}</span>
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border border-border transition-all duration-500 ${isOpen ? "rotate-45 border-secondary bg-secondary text-navy" : "text-gold-deep"}`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 text-[0.97rem] leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
