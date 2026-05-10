import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { managementBullets } from "@/lib/site-data";
import { whatsappLinks } from "@/lib/whatsapp";

export function ManagementSection() {
  return (
    <section id="management" className="section-space bg-fp-white">
      <div className="site-shell grid items-center gap-12 lg:grid-cols-[0.96fr_1.04fr]">
        <Reveal className="relative overflow-hidden rounded-[32px]">
          <Image
            src="/images/editorial-terrace.png"
            alt="Warm placeholder artwork suggesting property advisory and owner lifestyle services"
            width={1200}
            height={1400}
            className="h-full w-full object-cover"
          />
        </Reveal>
        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="For Property Owners"
            title="Own It. Earn from It. Enjoy It."
          />
          <div className="space-y-5">
            <p className="section-copy">
              Already own a property in the Riviera Maya - or thinking about buying
              one as an investment? We offer rental placement and property advisory
              services to help owners get maximum value from their real estate while
              maintaining the quality guests and tenants expect.
            </p>
            <p className="section-copy">
              Whether you&apos;re renting short-term through platforms like Airbnb, or
              looking for a long-term tenant from the international community, we can
              help you position, price, and manage your property with confidence.
            </p>
          </div>
          <ul className="grid gap-3 text-[15px] leading-7 text-fp-charcoal/82">
            {managementBullets.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-fp-gold" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={whatsappLinks.management}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-fp-blue hover:text-fp-teal"
          >
            Talk to Us About Your Property
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
