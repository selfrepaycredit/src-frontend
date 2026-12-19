import { useEffect, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import heroImg from "@/assets/src-hero.jpg";
import { HERO_VIDEO_URL } from "@/lib/site-config";
import { hero } from "@/content/home";
import { RippleField } from "../fx/RippleField";
import { PhoneMock } from "../visual/PhoneMock";

export function Hero() {
  const [video, setVideo] = useState(false);

  // The hero film is decoration. Play it only on large screens, with motion allowed and no data-saver.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setVideo(
      window.matchMedia("(min-width: 1024px)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !conn?.saveData,
    );
  }, []);

  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      {/* background: poster → film → colour wash → grid */}
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover opacity-30"
        fetchPriority="high"
      />
      {video && (
        <video
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="absolute inset-0 -z-20 size-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_75%_30%,oklch(0.3_0.07_250_/_0.75),transparent_70%),linear-gradient(180deg,oklch(0.2_0.055_255_/_0.55),oklch(0.2_0.055_255))]" />
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="absolute -left-40 bottom-0 -z-10 size-[30rem] rounded-full bg-secondary/12 blur-[100px]" />
      <RippleField />

      <div className="container-x relative z-[2] grid min-h-[100svh] items-center gap-16 pb-28 pt-36 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <div>
          <p className="kicker kicker-line rise !text-secondary">{hero.kicker}</p>
          <h1 className="display-1 rise mt-7" style={{ ["--rd" as string]: "90ms" }}>
            <span className="sr-only">Self Repay Credit: </span>
            {hero.headline[0]}
            <br />
            <span className="gold-text italic">{hero.headline[1]}</span>
          </h1>
          <p
            className="lead rise mt-8 max-w-xl text-white/75"
            style={{ ["--rd" as string]: "200ms" }}
          >
            {hero.body}
          </p>
          <div className="rise mt-10 flex flex-wrap gap-4" style={{ ["--rd" as string]: "300ms" }}>
            <a href="/download" className="btn btn-gold">
              <Download size={16} /> Download the app
            </a>
            <a href="/#how-it-works" className="btn btn-ghost">
              See how it works <ArrowRight size={16} className="arrow" />
            </a>
          </div>
          <ul
            className="rise mt-14 grid max-w-xl gap-3 border-t border-white/12 pt-7 text-[0.82rem] text-white/70 sm:grid-cols-3"
            style={{ ["--rd" as string]: "420ms" }}
          >
            {hero.proof.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-secondary" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise" style={{ ["--rd" as string]: "350ms" }}>
          <PhoneMock />
        </div>
      </div>

      <a
        href="#summary"
        aria-label="Scroll to the next section"
        className="absolute bottom-8 left-1/2 z-[2] hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-white/45 transition-colors hover:text-white md:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-secondary [animation:float-y_2s_ease-in-out_infinite]" />
        </span>
      </a>
    </section>
  );
}
