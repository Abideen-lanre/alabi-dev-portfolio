import type { Metadata } from "next";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
});

// Home page composing the hero, selected work, services, process, about teaser, and final CTA.
export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Services />
      <Process />
      <AboutTeaser />
      <FinalCta />
    </>
  );
}
