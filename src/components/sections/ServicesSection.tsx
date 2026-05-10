import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { serviceItems } from "@/lib/site-data";

export function ServicesSection() {
  return (
    <section id="services" className="section-space bg-fp-white">
      <div className="site-shell space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Whether You&apos;re Buying, Selling, or Renting -
                <br className="hidden md:block" />
                We Have You Covered
              </>
            }
          />
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-3">
          {serviceItems.map((service) => (
            <Reveal key={service.title}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
