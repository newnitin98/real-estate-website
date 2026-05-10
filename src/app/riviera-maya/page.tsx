import type { Metadata } from "next";
import { LifestyleSection } from "@/components/sections/LifestyleSection";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Living in the Riviera Maya",
  description:
    "Explore the lifestyle promise behind Playa del Carmen, Tulum, and the wider Riviera Maya through the Freedom Playa destination guide demo.",
  alternates: { canonical: "/riviera-maya" },
};

export default function RivieraMayaPage() {
  return (
    <>
      <PageHero
        eyebrow="Riviera Maya"
        title="Playa del Carmen, Tulum & Beyond"
        copy="This destination page is intentionally aspirational: part market entry point, part lifestyle editorial, and part trust builder for international buyers."
      />
      <LifestyleSection />
    </>
  );
}
