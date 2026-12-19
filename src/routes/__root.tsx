import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { ShatterTransition } from "../components/fx/ShatterTransition";

import appCss from "../styles.css?url";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, OG_IMAGE, SITE_URL, rootHead } from "../seo";

function NotFoundComponent() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-navy px-6 pb-20 pt-36 text-navy-foreground">
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="mx-auto max-w-xl text-center">
        <p className="gold-text display-1">404</p>
        <h1 className="display-3 mt-4">This page can’t be found.</h1>
        <p className="mt-4 text-white/65">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <a href="/" className="btn btn-gold mt-10">
          Back to the home page
        </a>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-navy px-6 pb-20 pt-36 text-navy-foreground">
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="mx-auto max-w-xl text-center">
        <h1 className="display-3">This page didn’t load.</h1>
        <p className="mt-4 text-white/65">
          Something went wrong on our side. Try again, or head back home.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn btn-gold"
          >
            Try again
          </button>
          <a href="/" className="btn btn-ghost">
            Go home
          </a>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const base = rootHead();
    return {
      meta: [
        ...base.meta,
        { title: SITE_TITLE },
        { name: "description", content: SITE_DESCRIPTION },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:title", content: SITE_TITLE },
        { property: "og:description", content: SITE_DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: SITE_URL },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:title", content: SITE_TITLE },
        { name: "twitter:description", content: SITE_DESCRIPTION },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      // marks the page as scripted, so scroll-reveal only hides content when it can also show it again
      scripts: [{ children: "document.documentElement.classList.add('js')" }, ...base.scripts],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Nav />
      {/* #page-root is what the page-transition snapshot photographs; the header is photographed separately. */}
      <div id="page-root">
        <main id="main">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <Footer />
      </div>
      <ShatterTransition />
    </QueryClientProvider>
  );
}
