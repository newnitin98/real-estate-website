import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { PageHero } from "@/components/layout/PageHero";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";

export const metadata: Metadata = {
  title: "About Freedom Playa",
  description:
    "Freedom Playa is a real estate advisory based in Playa del Carmen, helping international buyers, sellers, and investors navigate the Riviera Maya property market.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="We Know This Coast. We&apos;ll Help You Call It Home."
        copy="A premium presence works best when the brand feels human, local, and credible. This page extends that story beyond the homepage."
      />
      <AboutSection />
      <WhyChooseSection />
    </>
  );
}
