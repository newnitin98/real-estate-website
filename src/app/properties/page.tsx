import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { featuredProperties, siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent",
  description:
    "Browse beachfront villas, jungle retreats, and investment condos in Playa del Carmen and Tulum. Sample listings curated for the Freedom Playa demo.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Properties"
        title="Curated Properties in Playa del Carmen, Tulum & Riviera Maya"
        copy="A premium sample inventory designed to show how Freedom Playa can present listings with more depth, trust, and stronger inquiry paths."
      />
      <section className="section-space bg-fp-cream">
        <div className="site-shell space-y-8">
          <div className="rounded-[28px] border border-fp-gold/28 border-l-4 bg-white/70 px-6 py-5 text-sm italic leading-7 text-fp-charcoal/72">
            ✦ Property listings shown are for demonstration purposes only. Contact us
            at {siteConfig.email} or on WhatsApp for current live inventory.
          </div>
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
