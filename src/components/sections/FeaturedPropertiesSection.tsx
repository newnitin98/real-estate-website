import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProperties } from "@/lib/site-data";

export function FeaturedPropertiesSection() {
  return (
    <section id="properties" className="section-space bg-fp-cream">
      <div className="site-shell space-y-10">
        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="Properties"
            title="Curated for the Way You Want to Live"
            copy="From oceanfront villas to investment condos - handpicked across the Riviera Maya."
          />
          <div className="rounded-[28px] border border-fp-gold/28 border-l-4 bg-white/65 px-6 py-5 text-sm italic leading-7 text-fp-charcoal/72">
            ✦ Property listings shown are for demonstration purposes only. Contact us
            to receive current available inventory and pricing tailored to your needs.
          </div>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featuredProperties.map((property) => (
            <Reveal key={property.slug}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>
        <div className="flex justify-center">
          <a
            href="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fp-blue hover:text-fp-teal"
          >
            View All Properties
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
