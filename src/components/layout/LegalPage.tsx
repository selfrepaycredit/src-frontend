import { LEGAL_LAST_UPDATED } from "@/lib/site-config";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
};

export function LegalPage({ title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: LegalSection[] }) {
  return (
    <main className="legal">
      <a href="/">← Home</a>
      <h1>{title}</h1>
      <p>Last updated {LEGAL_LAST_UPDATED}</p>
      <p>{intro}</p>
      {sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          {s.after?.map((p) => <p key={p}>{p}</p>)}
        </section>
      ))}
    </main>
  );
}
