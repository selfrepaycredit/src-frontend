/**
 * SEO configuration — the one place to edit everything search engines see.
 *
 *  - Site-wide values (name, address, description, keywords)
 *  - Search-engine verification codes
 *  - What Self Repay Credit is (WHAT_IS_SRC): the single source for the
 *    "What is Self Repay Credit" page, its FAQ and the structured data
 *  - Helpers that every route uses to build its <head>: pageHead(), canonical()
 *
 * Change a value here and every page, the social-share cards and the
 * structured data update together.
 */

/* ───────────────────────── Site ───────────────────────── */

/** Public address of the site. No trailing slash. */
export const SITE_URL = "https://www.selfrepaycredit.co";
export const SITE_NAME = "Self Repay Credit";
export const SITE_SHORT_NAME = "SRC";
export const SITE_LOCALE = "en_KE";
export const CONTACT_EMAIL = "selfrepaycredit@gmail.com";

export const SITE_TITLE =
  "Self Repay Credit (SRC) — Non-debt capital for businesses, self-repaying credit for members";
export const SITE_DESCRIPTION =
  "Self Repay Credit (SRC) is a membership-based commercial framework. Members shop at businesses they trust and build savings plus SRC credit that repays itself, while the business turns customer loyalty into non-debt working capital.";

export const KEYWORDS = [
  "Self Repay Credit",
  "SRC",
  "what is Self Repay Credit",
  "non-debt working capital",
  "self-repaying credit",
  "membership-based commercial framework",
  "customer loyalty",
  "SME financing Kenya",
  "SRC credit",
  "SRC app",
];

/* ───────────────────── Brand images (the logo) ───────────────────── */

/** Square logo, 512×512 — used in structured data (Google shows it in results) and the site header. */
export const LOGO_URL = `${SITE_URL}/logo.png`;
/** Social-share card (1200×630) — what link previews on WhatsApp, Facebook, X and LinkedIn show. */
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = "Self Repay Credit logo";

/* ───────────────────── Search-engine verification ─────────────────────
 *
 * Google Search Console → Add property → "HTML tag": paste ONLY the code
 * (the part after "google-site-verification="). It is rendered on every page as
 *   <meta name="google-site-verification" content="…">
 *
 * The full "google-site-verification=…" string is the form used for a DNS TXT
 * record; if you verify through DNS instead, put that whole string in the TXT
 * record and leave this constant as it is — both can exist together.
 */
export const GOOGLE_SITE_VERIFICATION =
  "google-site-verification=UZnqikvop5lT99gbn8YTvmk_fneof0EwWIpeISk8K7I";
/** Optional. Bing Webmaster Tools "msvalidate.01" code. Leave empty to omit. */
export const BING_SITE_VERIFICATION = "";

/* ───────────────────── What Self Repay Credit is ───────────────────── */

export const WHAT_IS_SRC = {
  /** One-paragraph definition: used as the page intro and the first FAQ answer. */
  definition:
    "Self Repay Credit (SRC) is a membership-based commercial framework that converts customer loyalty into working capital for a business, and everyday shopping into purchasing power that repays itself for the customer. It works inside normal trade between a business and the people who already buy from it, without introducing traditional borrowing between them.",

  forMembers:
    "A member joins through a business they already trust and shops there as usual. A fixed share of each month's shopping is saved automatically, and the system adds SRC credit on top of those savings. The member can spend that balance at the business at any time. From the second month, a share of new savings settles part of the earlier credit, so the credit repays itself through ordinary shopping and there is nothing new to schedule or repay.",

  forBusinesses:
    "A business sets an annual membership fee and a minimum monthly shop for its members. The fees paid by members form a pool of non-debt working capital that the business can put into bulk purchasing, inventory and growth, instead of borrowed funds. Committed monthly spending makes revenue more predictable, and the credit a business issues is capped by design so the repayment cycle does not erode its margin.",

  /** The plain-language mechanics, in order. */
  steps: [
    {
      title: "Annual membership",
      body: "The business sets an annual membership fee, which makes the customer a member.",
    },
    {
      title: "Monthly shopping commitment",
      body: "Members commit to a minimum monthly shop, set as a share of the annual fee and scheduled on a date the business chooses.",
    },
    {
      title: "Automatic savings",
      body: "A fixed share of each month's shopping is set aside automatically as member savings.",
    },
    {
      title: "Credit allocation",
      body: "A portion of those savings is matched with SRC credit by the system.",
    },
    {
      title: "SRC available balance",
      body: "Savings plus credit form the member's spendable SRC balance, redeemable at the enrolling business at any time.",
    },
    {
      title: "Self-repayment cycle",
      body: "From month two, a share of new savings settles part of the previous month's credit, which keeps the balance stable and the exposure capped.",
    },
  ],

  /** Short definitions of the terms people search for. */
  terms: [
    {
      term: "SRC credit",
      meaning:
        "Usable commercial credit recorded from a fixed portion of a member's monthly spending. It can only be redeemed at the business the member enrolled with, and it carries no repayment obligation.",
    },
    {
      term: "Member savings",
      meaning:
        "The fixed share of each month's shopping that is set aside automatically for the member.",
    },
    {
      term: "Membership fee",
      meaning:
        "The annual fee a business sets for joining. It prepays the economic cost of the structure and forms the business's non-debt capital pool.",
    },
    {
      term: "Non-debt capital pool",
      meaning:
        "Working capital built from membership fees rather than loans, used for bulk procurement, inventory and operations.",
    },
  ],

  faqs: [
    {
      q: "What is Self Repay Credit?",
      a: "Self Repay Credit (SRC) is a membership-based commercial framework. It lets a business turn customer loyalty into non-debt working capital, and lets members build savings and SRC credit that repays itself through their normal shopping.",
    },
    {
      q: "How does SRC credit repay itself?",
      a: "Each month a fixed share of a member's shopping is saved and matched with SRC credit. From the second month, a share of the new savings settles part of the previous month's credit. Because the repayment comes out of normal shopping, the member has no separate repayment to make.",
    },
    {
      q: "Is SRC a loan?",
      a: "No. SRC credit is not a conventional liability. It is a repayment mechanism built into normal purchasing: savings are issued, credit is received, and savings repay earlier credit. The economic cost is prepaid by the member through the annual membership fee.",
    },
    {
      q: "Who can join as a member?",
      a: "Membership is offered through businesses that the customer already trusts. A customer joins a participating business, pays its annual membership fee and commits to its minimum monthly shop.",
    },
    {
      q: "Where can I spend my SRC balance?",
      a: "At the business you enrolled with. SRC credit is redeemable only within the enrolling business.",
    },
    {
      q: "What does a business get from SRC?",
      a: "Structural customer loyalty, predictable recurring revenue, and a pool of non-debt working capital formed from membership fees. Credit exposure is capped by design so margins are protected.",
    },
    {
      q: "Does every business get SRC?",
      a: "No. Every business is assessed and reviewed before it is authorised to issue SRC, and exact rates and thresholds are configured for each business after that assessment.",
    },
    {
      q: "Is there an SRC app?",
      a: "Yes. The Self Repay Credit app is available for Android and can be downloaded from the Download page on this website.",
    },
  ],
} as const;

/* ───────────────────── Head builders ───────────────────── */

type Meta = Record<string, string>;
type Link = Record<string, string>;
type Script = { type: string; children: string };

/** Canonical <link> for a route path, e.g. canonical("/download"). */
export const canonical = (path: string): Link => ({
  rel: "canonical",
  href: `${SITE_URL}${path === "/" ? "" : path}`,
});

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/**
 * Everything a single page needs in its <head>: title, description, canonical,
 * Open Graph + Twitter cards (with the logo card image) and optional JSON-LD.
 *
 *   head: () => pageHead({ path: "/download", title: "...", description: "..." })
 */
export function pageHead({
  path,
  title,
  description,
  image = OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: object | object[];
}): { meta: Meta[]; links: Link[]; scripts?: Script[] } {
  const url = absoluteUrl(path);
  const meta: Meta[] = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
  const out: { meta: Meta[]; links: Link[]; scripts?: Script[] } = {
    meta,
    links: [canonical(path)],
  };
  if (jsonLd) out.scripts = [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }];
  return out;
}

/** Tags that belong on EVERY page. Used once, by the root route. */
export function rootHead(): { meta: Meta[]; scripts: Script[] } {
  const meta: Meta[] = [
    { charSet: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "keywords", content: KEYWORDS.join(", ") },
    { name: "author", content: SITE_NAME },
    { name: "application-name", content: SITE_NAME },
    { name: "theme-color", content: "#0B2540" },
    { name: "format-detection", content: "telephone=no" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: SITE_LOCALE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: OG_IMAGE_ALT },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (GOOGLE_SITE_VERIFICATION)
    meta.push({ name: "google-site-verification", content: GOOGLE_SITE_VERIFICATION });
  if (BING_SITE_VERIFICATION) meta.push({ name: "msvalidate.01", content: BING_SITE_VERIFICATION });

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: SITE_SHORT_NAME,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
        image: OG_IMAGE,
        email: CONTACT_EMAIL,
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE_URL}/#app`,
        name: SITE_NAME,
        operatingSystem: "ANDROID",
        applicationCategory: "FinanceApplication",
        url: absoluteUrl("/download"),
        image: LOGO_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
  return { meta, scripts: [{ type: "application/ld+json", children: JSON.stringify(graph) }] };
}

/** FAQPage structured data built from WHAT_IS_SRC.faqs — lets Google show the answers in results. */
export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: WHAT_IS_SRC.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
