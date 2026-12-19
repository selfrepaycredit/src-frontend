import type { ReactNode } from "react";

/** Kicker + headline + optional lead, used at the top of every section. */
export function SectionHead({
  kicker,
  title,
  lead,
  tone = "light",
  align = "left",
  className = "",
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p
        className={`kicker ${align === "center" ? "" : "kicker-line"} ${dark ? "!text-secondary" : ""}`}
      >
        {kicker}
      </p>
      <h2 className={`display-2 mt-5 ${dark ? "text-white" : "text-foreground"}`}>{title}</h2>
      {lead && (
        <p className={`lead mt-6 ${dark ? "text-white/70" : "text-muted-foreground"}`}>{lead}</p>
      )}
    </div>
  );
}
