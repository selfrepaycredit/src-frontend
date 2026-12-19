import { ArrowRight, Download } from "lucide-react";
import { APK_FILENAME, APK_URL } from "@/lib/site-config";
import { app } from "@/content/home";
import { RippleField } from "../fx/RippleField";
import { Reveal } from "../fx/Reveal";

export function DownloadBand() {
  return (
    <section
      id="download"
      className="relative isolate overflow-hidden bg-navy text-navy-foreground"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_80%_20%,oklch(0.32_0.08_248_/_0.8),transparent_70%)]" />
      <div className="hairline-grid absolute inset-0 -z-10" />
      <RippleField />
      <div className="container-x section-y relative z-[2] grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="kicker kicker-line !text-secondary">{app.kicker}</p>
          <h2 className="display-2 mt-6">{app.title}</h2>
          <p className="lead mt-6 max-w-xl text-white/70">{app.body}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={APK_URL} download={APK_FILENAME} data-no-transition className="btn btn-gold">
              <Download size={16} /> Download for Android
            </a>
            <a href="/download" className="btn btn-ghost">
              Installation guide <ArrowRight size={16} className="arrow" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <ol className="space-y-4">
            {app.steps.map((s, i) => (
              <li key={s} className="glass flex items-center gap-5 rounded-2xl p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary font-display text-lg text-navy">
                  {i + 1}
                </span>
                <p className="text-[0.95rem] text-white/80">{s}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
