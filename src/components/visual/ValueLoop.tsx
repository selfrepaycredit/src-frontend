/**
 * The closed loop, drawn as an animated ring with five stages. Gold dashes travel round the ring to show
 * value moving from members, through the capital pool and the business, and back to members as credit.
 */
const stages = [
  { t: "Members shop", d: "Committed monthly spending at businesses they trust." },
  { t: "Membership fees", d: "Pooled into non-debt working capital." },
  { t: "Better terms", d: "Capital pre-orders stock and secures supplier terms." },
  { t: "Margin held", d: "Efficiency funds capped savings and credit." },
  { t: "Credit repays itself", d: "Savings settle prior credit; purchasing power renews." },
];

export function ValueLoop() {
  return (
    <>
      {/* Phones: a clean vertical flow, so nothing is cramped. */}
      <ol
        className="relative mx-auto max-w-md space-y-3 sm:hidden"
        aria-label="The closed loop, step by step"
      >
        {stages.map((s, i) => (
          <li key={s.t} className="card-pro relative flex gap-4 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm text-secondary">
              {i + 1}
            </span>
            <div>
              <p className="font-display text-lg leading-tight">{s.t}</p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{s.d}</p>
            </div>
            {i < stages.length - 1 && (
              <span className="absolute -bottom-3 left-8 h-3 w-px bg-secondary" aria-hidden />
            )}
          </li>
        ))}
        <li
          aria-hidden
          className="pt-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep"
        >
          ↻ and the loop begins again
        </li>
      </ol>

      <div
        className="relative mx-auto hidden aspect-square w-full max-w-[34rem] sm:block"
        role="img"
        aria-label="Diagram: members' monthly shopping funds a non-debt capital pool, which secures better supplier terms and protects margin, which funds capped member credit that repays itself — a closed loop."
      >
        <svg viewBox="0 0 560 560" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="oklch(0.86 0.07 80)" />
              <stop offset="1" stopColor="oklch(0.62 0.09 70)" />
            </linearGradient>
          </defs>
          <circle
            cx="280"
            cy="280"
            r="205"
            fill="none"
            stroke="oklch(0.9 0.02 90)"
            strokeWidth="1"
          />
          <circle
            cx="280"
            cy="280"
            r="150"
            fill="none"
            stroke="oklch(0.9 0.02 90 / 0.6)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <circle
            cx="280"
            cy="280"
            r="205"
            fill="none"
            stroke="url(#ring)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="14 50"
            style={{ animation: "flow-dash 3s linear infinite" }}
          />
        </svg>

        <div className="absolute left-1/2 top-1/2 grid size-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-navy to-navy-2 text-center text-navy-foreground shadow-[0_30px_60px_-25px_rgba(10,30,60,0.7)] ring-8 ring-white/70">
          <span>
            <img src="/logo.png" alt="" className="mx-auto size-10 rounded-full" />
            <span className="mt-2 block font-display text-lg leading-none">Closed loop</span>
            <span className="mt-1 block text-[0.55rem] uppercase tracking-[0.25em] text-secondary">
              Self-reinforcing
            </span>
          </span>
        </div>

        {stages.map((s, i) => {
          const a = (-90 + i * 72) * (Math.PI / 180);
          const x = 50 + Math.cos(a) * 36.6;
          const y = 50 + Math.sin(a) * 36.6;
          return (
            <div
              key={s.t}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div className="card-pro w-[10.5rem] rounded-2xl p-4 text-center">
                <span className="mx-auto grid size-7 place-items-center rounded-full bg-navy font-display text-xs text-secondary">
                  {i + 1}
                </span>
                <p className="mt-2 font-display text-base leading-tight">{s.t}</p>
                <p className="mt-1 text-[0.68rem] leading-snug text-muted-foreground">{s.d}</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
