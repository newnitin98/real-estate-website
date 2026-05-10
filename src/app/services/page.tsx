import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ManagementSection } from "@/components/sections/ManagementSection";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { serviceItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Buy, Sell & Rent in the Riviera Maya",
  description:
    "Real estate services tailored to buyers, sellers, renters, and owners across Playa del Carmen, Tulum, and the Riviera Maya.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Real Estate Services Tailored to Your Goals"
        copy="From first inquiry to property management planning, the Freedom Playa demo shows how a clearer digital offer can support every stage of the client journey."
      />
      <section className="section-space bg-fp-white">
        <div className="site-shell grid gap-8 lg:grid-cols-3">
          {serviceItems.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>
      <ManagementSection />
    </>
  );
}
