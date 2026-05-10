import type { Metadata } from "next";
import { LeadCaptureSection } from "@/components/sections/LeadCaptureSection";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Contact Freedom Playa",
  description:
    "Reach Freedom Playa by WhatsApp, email, or inquiry form. Demo contact experience for real estate leads in Playa del Carmen, Tulum, and the Riviera Maya.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in Touch with Freedom Playa"
        copy="Built for low-friction lead capture with a personal feel, whether the prospect prefers WhatsApp, email, or a more detailed property brief."
      />
      <LeadCaptureSection />
    </>
  );
}
