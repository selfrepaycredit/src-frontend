# Self Repay Credit — website

TanStack Start (React + TypeScript) · Tailwind CSS v4 · Vite · Nitro. Fonts are self-hosted (DM Sans, DM Serif Display).

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # production build → .output/
npm start          # run the built server
npm run lint
```

## Structure

```
src/
  routes/            pages: index, what-is-self-repay-credit, download, privacy, terms  (+ __root: header, footer, effects)
  components/
    layout/          Nav, Footer, PageHero, SectionHead, LegalPage, Logo
    sections/        the home page, one file per section: Hero, Summary, Problem, Model, Audiences,
                     HowItWorks, Financing, Calculator, Assessment, Faq, DownloadBand
    visual/          PhoneMock (app illustration), ValueLoop (animated closed-loop diagram)
    fx/              ShatterTransition, RippleField, Reveal, CountUp
  content/home.ts    ALL the home-page wording — edit copy here, not in the components
  seo/index.ts       ALL search/SEO settings, verification code, "What is SRC" content, structured data
  lib/               site-config.ts (app download link, rates, chart), shatter-geometry.ts
  styles.css         design tokens (colours unchanged) + type scale, buttons, glass, motion
public/              logo, icons, sitemap, robots, app-version.json (read by the mobile app), videos/src-hero.mp4
```

## The two effects

**Glass-shatter page transition** (`components/fx/ShatterTransition.tsx`). Clicking any link to another page photographs the
page, breaks it into glass shards radiating from the click, and drops them to reveal the next page. Anchor (`#`) links on the
same page just scroll smoothly. Add `data-no-transition` to a link to opt out. It switches itself off for visitors who
prefer reduced motion, and falls back to frosted-glass shards if the snapshot takes longer than 0.9 s.

**Water ripple** (`components/fx/RippleField.tsx`). Thin gold rings follow the cursor — only on the dark sections (the
home hero, the app download band and the inner-page headers), never on light text-heavy sections. Desktop pointers only;
off for touch screens and reduced motion. To remove it everywhere, delete the `<RippleField />` lines.

## Things to know

- **Hero film**: `public/videos/src-hero.mp4` is ~18 MB. It only plays on large screens without data-saver, but compress it
  (aim for under 5 MB) before launch. Without it the hero shows its still image.
- **Shipping an app update**: build the APK, publish it as a GitHub release, then update `APK_URL` in `src/lib/site-config.ts`
  and `apkUrl` + `version` in `public/app-version.json`, and redeploy.
- **Search verification**: the Google code lives in `src/seo/index.ts` (`GOOGLE_SITE_VERIFICATION`).
