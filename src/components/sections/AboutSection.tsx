import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutParagraphs, aboutStats } from "@/lib/site-data";
import { whatsappLinks } from "@/lib/whatsapp";

export function AboutSection() {
  return (
    <section id="about" className="section-space bg-fp-white">
      <div className="site-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="relative overflow-hidden rounded-[32px]">
          <Image
            src="/images/editorial-terrace.png"
            alt="Warm editorial placeholder artwork of a couple reviewing plans on a villa terrace"
            width={1200}
            height={1400}
            className="h-full w-full object-cover"
          />
        </Reveal>
        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="About Us"
            title="We Know This Coast. We&apos;ll Help You Call It Home."
          />
          <div className="space-y-5">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="section-copy">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {aboutStats.map((item) => (
              <div key={item.title} className="rounded-[24px] border border-fp-ghost bg-fp-cream/40 p-5">
                <p className="font-display text-3xl leading-none text-fp-gold">{item.title}</p>
                <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-fp-charcoal/70">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs leading-6 text-fp-charcoal/58">
            Demo note: replace these qualitative trust markers with real figures,
            years, and client data before production launch.
          </p>
          <ButtonLink href={whatsappLinks.about} variant="secondary">
            Learn More on WhatsApp
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
