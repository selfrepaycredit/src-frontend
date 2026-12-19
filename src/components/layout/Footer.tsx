import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, SITE_NAME } from "@/seo";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/what-is-self-repay-credit", label: "What is SRC?" },
      { href: "/#model", label: "The model" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#financing", label: "Private financing" },
      { href: "/#calculator", label: "SRC calculator" },
    ],
  },
  {
    title: "For you",
    links: [
      { href: "/#audiences", label: "Members" },
      { href: "/#audiences", label: "Businesses" },
      { href: "/#assessment", label: "Request an assessment" },
      { href: "/download", label: "Download the app" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/privacy", label: "Privacy Policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[oklch(0.17_0.05_255)] text-navy-foreground">
      <div className="pointer-events-none absolute -left-32 -top-32 size-[28rem] rounded-full bg-secondary/10 blur-3xl" />
      <div className="container-x relative grid gap-14 py-20 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo size={48} />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            A membership-based commercial framework: non-debt working capital for businesses, and
            credit that repays itself for the people who shop with them.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-8 inline-flex items-center gap-2 border-b border-secondary/50 pb-1 text-sm text-secondary transition-colors hover:border-secondary"
          >
            {CONTACT_EMAIL} <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-secondary">
                {c.title}
              </p>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x relative flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE_NAME} &amp; Co. All rights reserved.
        </p>
        <p>Nairobi, Kenya · Serving SMEs across East Africa</p>
      </div>
    </footer>
  );
}
