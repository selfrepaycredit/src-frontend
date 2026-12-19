import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "/what-is-self-repay-credit", label: "What is SRC?" },
  { href: "/#model", label: "The model" },
  { href: "/#audiences", label: "Members & businesses" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#financing", label: "Financing" },
  { href: "/#calculator", label: "Calculator" },
];

/**
 * Fixed header. Transparent over the hero, then frosted navy glass once the page is scrolled.
 * Lives outside `#page-root` so the page-transition snapshot can photograph it separately.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        data-no-transition
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-secondary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-navy"
      >
        Skip to content
      </a>
      <header
        id="site-nav"
        className={`fixed inset-x-0 top-0 z-50 text-navy-foreground transition-[background-color,box-shadow,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? "border-b border-white/10 bg-[oklch(0.2_0.055_255_/_0.82)] shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <a href="/" aria-label="Self Repay Credit — home" className="relative z-[70]">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative rounded-full px-3.5 py-2 text-[0.8rem] font-medium tracking-wide text-white/75 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-secondary transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="relative z-[70] flex items-center gap-3">
            <a
              href="/#assessment"
              className="hidden items-center gap-1.5 text-[0.8rem] font-medium text-white/75 transition-colors hover:text-white xl:inline-flex"
            >
              Request assessment <ArrowUpRight size={14} />
            </a>
            <a href="/download" className="btn btn-gold !px-5 !py-2.5 text-[0.72rem]">
              <Download size={14} /> <span className="hidden sm:inline">Download app</span>
              <span className="sm:hidden">App</span>
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-full border border-white/20 bg-white/5 xl:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] overflow-y-auto bg-[oklch(0.18_0.05_255)] px-6 pb-10 pt-28 text-navy-foreground transition-[opacity,visibility] duration-500 xl:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="pointer-events-none absolute -right-24 top-24 size-80 rounded-full bg-secondary/15 blur-3xl" />
        <nav aria-label="Mobile" className="relative flex flex-col">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={`border-b border-white/10 py-5 font-display text-3xl transition-all duration-700 ease-[var(--ease-out-expo)] ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="relative mt-10 flex flex-col gap-3">
          <a href="/download" className="btn btn-gold" tabIndex={open ? 0 : -1}>
            <Download size={16} /> Download the app
          </a>
          <a href="/#assessment" className="btn btn-ghost" tabIndex={open ? 0 : -1}>
            Request an assessment
          </a>
        </div>
      </div>
    </>
  );
}
