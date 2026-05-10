"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircleMore } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { whatsappLinks } from "@/lib/whatsapp";

export function Hero() {
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const y = useTransform(scrollY, [0, 500], [0, prefersReducedMotion ? 0 : 80]);
  const scale = useTransform(scrollY, [0, 500], [1, prefersReducedMotion ? 1 : 1.06]);

  return (
    <section id="hero" className="relative flex min-h-screen items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <Image
          src="/images/hero-coast.png"
          alt="Sun-drenched placeholder artwork of a beachfront villa and pool overlooking the Caribbean coast"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(250,250,248,0.94)_0%,rgba(250,250,248,0.66)_34%,rgba(26,74,107,0.14)_100%)]" />
      <div className="site-shell relative z-10 flex min-h-screen items-end pb-18 pt-36 sm:pb-20">
        <div className="max-w-3xl rounded-[32px] bg-white/46 p-7 shadow-[0_24px_80px_rgba(26,74,107,0.08)] backdrop-blur-[2px] sm:p-9">
          <p className="eyebrow">Playa del Carmen · Tulum · Riviera Maya</p>
          <div className="mt-5 space-y-5">
            <h1 className="max-w-4xl font-display text-[clamp(44px,8vw,76px)] leading-[1.02] font-light tracking-[-0.04em] text-fp-teal">
              Your Life on Mexico&apos;s
              <br />
              Caribbean Coast Starts Here
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-fp-charcoal/82 md:text-xl">
              Luxury villas, beachfront residences, and investment properties in the
              world&apos;s most coveted tropical destination.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/#properties">Explore Properties</ButtonLink>
            <ButtonLink
              href={whatsappLinks.hero}
              variant="ghost"
              className="border-fp-teal/20 bg-white/42 text-fp-teal hover:bg-white/70"
            >
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp Us Now
            </ButtonLink>
          </div>
          <a
            href="#about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-fp-teal/72 hover:text-fp-teal"
          >
            or scroll to discover →
          </a>
        </div>
      </div>
    </section>
  );
}
