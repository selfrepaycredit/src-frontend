import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { RippleField } from "../fx/RippleField";

/** The dark band that opens every inner page: breadcrumb, headline and optional supporting content. */
export function PageHero({
  crumb,
  kicker,
  title,
  children,
  actions,
}: {
  crumb: string;
  kicker?: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-navy to-navy-2 text-navy-foreground">
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="absolute -right-32 -top-24 -z-10 size-[34rem] rounded-full bg-secondary/12 blur-3xl" />
      <RippleField />
      <div className="container-x relative pb-20 pt-40 md:pb-28">
        <nav aria-label="Breadcrumb" className="rise flex items-center gap-2 text-xs text-white/55">
          <a href="/" className="transition-colors hover:text-white">
            Home
          </a>
          <ChevronRight size={13} />
          <span className="text-white/85">{crumb}</span>
        </nav>
        {kicker && (
          <p
            className="kicker kicker-line rise mt-8 !text-secondary"
            style={{ ["--rd" as string]: "80ms" }}
          >
            {kicker}
          </p>
        )}
        <h1 className="display-2 rise mt-5 max-w-4xl" style={{ ["--rd" as string]: "140ms" }}>
          {title}
        </h1>
        {children && (
          <div
            className="rise lead mt-7 max-w-2xl text-white/75"
            style={{ ["--rd" as string]: "220ms" }}
          >
            {children}
          </div>
        )}
        {actions && (
          <div className="rise mt-10 flex flex-wrap gap-4" style={{ ["--rd" as string]: "300ms" }}>
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}
