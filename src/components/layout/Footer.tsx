import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { BrandLockup } from "@/components/ui/BrandLockup";
import { footerCompany, footerExplore, siteConfig } from "@/lib/site-data";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/freedomplaya",
    icon: ArrowUpRight,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/freedomplaya",
    icon: ArrowUpRight,
  },
  {
    label: "WhatsApp",
    href: siteConfig.whatsappHref,
    icon: MessageCircle,
  },
];

export function Footer() {
  return (
    <footer className="bg-fp-teal text-white">
      <div className="site-shell grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="space-y-5">
          <BrandLockup inverse />
          <p className="max-w-sm text-sm leading-7 text-white/74">
            Real estate and lifestyle advisory across Playa del Carmen, Tulum, and
            the Riviera Maya.
          </p>
          <div className="space-y-3 text-sm text-white/80">
            <a
              className="flex items-center gap-3 hover:text-white"
              href={`mailto:${siteConfig.email}`}
            >
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </a>
            <a
              className="flex items-center gap-3 hover:text-white"
              href={siteConfig.phoneHref}
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fp-gold">
            Explore
          </p>
          <div className="flex flex-col gap-3 text-sm text-white/80">
            {footerExplore.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fp-gold">
            Company
          </p>
          <div className="flex flex-col gap-3 text-sm text-white/80">
            {footerCompany.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fp-gold">
            Connect
          </p>
          <div className="flex flex-col gap-4 text-sm text-white/80">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {social.label}
                </a>
              );
            })}
          </div>
          <p className="max-w-xs text-sm leading-7 text-white/66">
            Follow us for property updates, lifestyle inspiration, and market insights.
          </p>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="site-shell flex flex-col gap-6 py-6 text-xs leading-6 text-white/66 md:flex-row md:items-center md:justify-between">
          <p>(c) 2025 Freedom Playa. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="hover:text-white">
              Terms of Use
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
        <div className="site-shell pb-8 text-xs leading-6 text-white/58">
          Property images, listings, and testimonials shown on this site are for
          demonstration purposes only. Pricing and availability are sample content and
          subject to change before production launch.
        </div>
      </div>
    </footer>
  );
}
