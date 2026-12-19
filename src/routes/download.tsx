import { createFileRoute } from "@tanstack/react-router";
import { Download, RefreshCw, ShieldCheck, Smartphone } from "lucide-react";
import { APK_FILENAME, APK_URL } from "@/lib/site-config";
import { pageHead } from "@/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/fx/Reveal";

export const Route = createFileRoute("/download")({
  head: () =>
    pageHead({
      path: "/download",
      title: "Download the SRC app — Self Repay Credit",
      description:
        "Download the Self Repay Credit Android app. The app checks this website for new versions and prompts you to update.",
    }),
  component: DownloadPage,
});

const steps = [
  {
    i: Smartphone,
    t: "Install",
    b: "Open the downloaded file and, if prompted, allow installation from your browser or file manager.",
  },
  {
    i: ShieldCheck,
    t: "Sign in",
    b: "Open SRC and sign in with the access details issued to you after verification.",
  },
  {
    i: RefreshCw,
    t: "Stay updated",
    b: "When we publish a new version here, the app shows an update prompt and takes you to this page.",
  },
];

function DownloadPage() {
  return (
    <>
      <PageHero
        crumb="Download"
        kicker="SRC Mobile App"
        title="Take your SRC with you."
        actions={
          <>
            <a href={APK_URL} download={APK_FILENAME} data-no-transition className="btn btn-gold">
              <Download size={16} /> Download for Android (APK)
            </a>
            <span className="self-center text-xs uppercase tracking-[0.22em] text-white/50">
              Android only · Free
            </span>
          </>
        }
      >
        <p>
          Members, businesses and the SRC Reserve each have a dedicated portal in the app. Install
          it once — the app tells you when a newer version is available on this page.
        </p>
      </PageHero>

      <section className="section-y bg-background">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 100}>
                <div className="card-pro card-lift h-full p-8">
                  <span className="grid size-12 place-items-center rounded-full bg-navy text-secondary">
                    <s.i size={20} />
                  </span>
                  <p className="tabular mt-6 font-display text-sm text-gold-deep">Step 0{i + 1}</p>
                  <h3 className="display-3 mt-1">{s.t}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{s.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <p className="mx-auto mt-12 max-w-2xl rounded-2xl border border-dashed border-border bg-cream/60 px-6 py-5 text-center text-sm leading-relaxed text-muted-foreground">
              Download the app only from this website. By installing it you agree to our{" "}
              <a
                href="/terms"
                className="font-medium text-foreground underline decoration-secondary underline-offset-4"
              >
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a
                href="/privacy"
                className="font-medium text-foreground underline decoration-secondary underline-offset-4"
              >
                Privacy Policy
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
