import { createFileRoute } from "@tanstack/react-router";
import { SITE_DESCRIPTION, SITE_TITLE, faqJsonLd, pageHead } from "@/seo";
import { Hero } from "@/components/sections/Hero";
import { Summary } from "@/components/sections/Summary";
import { Problem } from "@/components/sections/Problem";
import { Model } from "@/components/sections/Model";
import { Audiences } from "@/components/sections/Audiences";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Financing } from "@/components/sections/Financing";
import { Calculator } from "@/components/sections/Calculator";
import { Assessment } from "@/components/sections/Assessment";
import { Faq } from "@/components/sections/Faq";
import { DownloadBand } from "@/components/sections/DownloadBand";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({ path: "/", title: SITE_TITLE, description: SITE_DESCRIPTION, jsonLd: faqJsonLd() }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Summary />
      <Problem />
      <Model />
      <Audiences />
      <HowItWorks />
      <Financing />
      <Calculator />
      <Assessment />
      <Faq />
      <DownloadBand />
    </>
  );
}
