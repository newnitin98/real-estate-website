import { AboutSection } from "@/components/sections/AboutSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FeaturedPropertiesSection } from "@/components/sections/FeaturedPropertiesSection";
import { Hero } from "@/components/sections/Hero";
import { LeadCaptureSection } from "@/components/sections/LeadCaptureSection";
import { LifestyleSection } from "@/components/sections/LifestyleSection";
import { ManagementSection } from "@/components/sections/ManagementSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { WhatsAppBanner } from "@/components/sections/WhatsAppBanner";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <AboutSection />
      <FeaturedPropertiesSection />
      <ServicesSection />
      <LifestyleSection />
      <WhyChooseSection />
      <ManagementSection />
      <LeadCaptureSection />
      <WhatsAppBanner />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
