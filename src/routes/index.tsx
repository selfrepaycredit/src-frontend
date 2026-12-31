import { createFileRoute } from "@tanstack/react-router";
import { APK_FILENAME, APK_URL } from "@/lib/site-config";
import { SITE_DESCRIPTION, SITE_TITLE, pageHead } from "@/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead({ path: "/", title: SITE_TITLE, description: SITE_DESCRIPTION }),
  component: Home,
});

function Home() {
  return (
    <main className="home">
      <img src="/logo.png" alt="Self Repay Credit" width="80" height="80" />
      <h1>What an honor to finance our own.</h1>
      <a className="download" href={APK_URL} download={APK_FILENAME}>
        Download app
      </a>
      <nav>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </nav>
    </main>
  );
}
