import { MessageCircleMore } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-data";

export function WhatsAppBanner() {
  return (
    <section className="section-space bg-fp-cream">
      <Reveal className="site-shell">
        <div className="overflow-hidden rounded-[36px] bg-[radial-gradient(circle_at_top,#ffffff_0%,#f5efe6_48%,#ebf4ff_100%)] px-8 py-14 text-center shadow-card md:px-14">
          <p className="eyebrow">Instant Contact</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-fp-teal md:text-5xl">
            Prefer to Talk? We&apos;re on WhatsApp.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-fp-charcoal/78">
            Sometimes the fastest way to find your perfect property is a conversation.
            Message us anytime - in English or Spanish.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={siteConfig.whatsappHref} variant="whatsapp">
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp Us Now {siteConfig.phoneDisplay}
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-fp-charcoal/64">
            Tap to open WhatsApp - a real person will reply.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
