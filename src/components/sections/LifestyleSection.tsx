import Image from "next/image";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { lifestyleParagraphs, locationPills } from "@/lib/site-data";

export function LifestyleSection() {
  return (
    <section id="destinations" className="section-space bg-fp-cream/60">
      <div className="site-shell grid overflow-hidden rounded-[36px] bg-white shadow-card lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="relative min-h-[420px]">
          <Image
            src="/images/riviera-lifestyle.png"
            alt="Sunlit placeholder artwork of the Riviera Maya coastline and destination lifestyle"
            fill
            sizes="(max-width: 1023px) 100vw, 52vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal className="flex flex-col justify-center gap-8 px-7 py-10 md:px-12 md:py-14">
          <SectionHeading
            eyebrow="The Destination"
            title="The Riviera Maya Isn&apos;t Just a Place. It&apos;s a Way of Life."
          />
          <div className="space-y-5">
            {lifestyleParagraphs.map((paragraph) => (
              <p key={paragraph} className="section-copy">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {locationPills.map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-2 rounded-full bg-fp-blue-light px-4 py-2 text-sm text-fp-teal"
              >
                <MapPin className="h-4 w-4 text-fp-gold" />
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
