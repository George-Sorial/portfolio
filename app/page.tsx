import { AboutGrid } from "@/components/AboutGrid";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { WorkSection } from "@/components/WorkSection";
import { personJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <WorkSection />
      <ExperienceSection />
      <AboutGrid />
    </>
  );
}
