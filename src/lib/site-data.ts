import {
  ArrowUpRight,
  Building2,
  ChartNoAxesCombined,
  KeyRound,
  MapPinned,
  MessageCircleMore,
  Palmtree,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { whatsappLinks } from "@/lib/whatsapp";

export type NavItem = {
  href: string;
  label: string;
};

export type PropertyListing = {
  name: string;
  slug: string;
  image: string;
  imageAlt: string;
  transaction: string;
  location: string;
  specs: string;
  price: string;
  description: string;
  badgeColor: string;
  whatsappMessage: string;
};

export type ServiceItem = {
  title: string;
  body: string;
  cta: string;
  icon: LucideIcon;
  href: string;
};

export const siteConfig = {
  name: "Freedom Playa",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://freedomplaya.com",
  email: "info@freedomplaya.com",
  phoneDisplay: "+52 55 6743 6387",
  phoneHref: "tel:+525567436387",
  whatsappHref: whatsappLinks.general,
  meta: {
    title:
      "Freedom Playa | Luxury Real Estate in Playa del Carmen, Tulum & Riviera Maya",
    description:
      "Luxury real estate in Playa del Carmen, Tulum & Riviera Maya. Beachfront villas, investment condos, and rental properties. Local experts. Contact Freedom Playa.",
    ogTitle: "Freedom Playa | Luxury Real Estate in the Riviera Maya",
    ogDescription:
      "Discover beachfront villas, investment condos, and lifestyle properties in Playa del Carmen, Tulum, and the Riviera Maya.",
    keywords: [
      "luxury real estate playa del carmen",
      "tulum villas for sale",
      "riviera maya property investment",
      "beachfront homes mexico",
      "playa del carmen real estate agency",
      "property management tulum",
      "buy property in mexico as a foreigner",
    ],
  },
};

export const navItems: NavItem[] = [
  { label: "Properties", href: "/#properties" },
  { label: "Services", href: "/#services" },
  { label: "Destinations", href: "/#destinations" },
  { label: "About", href: "/#about" },
];

export const footerExplore = [
  { label: "Properties", href: "/properties" },
  { label: "Buy", href: "/services" },
  { label: "Sell", href: "/services" },
  { label: "Rent", href: "/services" },
  { label: "Property Management", href: "/services#management" },
];

export const footerCompany = [
  { label: "About Us", href: "/about" },
  { label: "Riviera Maya Guide", href: "/riviera-maya" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const trustStrip = [
  { label: "Playa del Carmen", icon: Palmtree },
  { label: "Tulum", icon: Waves },
  { label: "Riviera Maya", icon: Building2 },
  { label: "Local Experts", icon: MapPinned },
];

export const aboutParagraphs = [
  "Freedom Playa was born from a love of the Riviera Maya and a belief that finding the right property here should feel as good as living in it.",
  "We work with buyers, sellers, investors, and renters who want more than a transaction - they want a partner who understands both the market and the lifestyle. Whether you're searching for a jungle villa in Tulum, a condo steps from Playa's 5th Avenue, or a smart investment property with rental potential, we're here to guide you every step.",
  "Based in Playa del Carmen. Operating across the full Riviera Maya corridor.",
];

export const aboutStats = [
  { title: "Riviera Maya", label: "Specialists" },
  { title: "Playa del Carmen", label: "Locals" },
  { title: "International", label: "Clientele" },
];

export const featuredProperties: PropertyListing[] = [
  {
    name: "Casa Selva - Jungle Villa",
    slug: "casa-selva",
    image: "/images/properties/jungle-villa.png",
    imageAlt: "Warm placeholder artwork of a jungle villa with pool in Tulum",
    transaction: "For Sale",
    location: "Tulum",
    specs: "4 Bed · 4 Bath · 320 m²",
    price: "From $485,000 USD",
    description:
      "A secluded retreat surrounded by Tulum's biosphere reserve. Private pool, rooftop terrace, smart home ready.",
    badgeColor: "bg-fp-blue",
    whatsappMessage:
      "Hi, I'm interested in Casa Selva in Tulum. Can you share details?",
  },
  {
    name: "Penthouse Azul - Beachfront Residences",
    slug: "penthouse-azul",
    image: "/images/properties/beachfront-penthouse.png",
    imageAlt:
      "Editorial placeholder artwork of a beachfront penthouse terrace in Playa del Carmen",
    transaction: "For Sale / Rent",
    location: "Playa del Carmen",
    specs: "3 Bed · 3 Bath · 210 m²",
    price: "From $320,000 USD · Rental from $3,800/mo",
    description:
      "Steps from the beach on Playa's most desirable strip. Floor-to-ceiling glass, concierge services, income-generating rental history.",
    badgeColor: "bg-fp-gold",
    whatsappMessage:
      "Hi, I'm interested in Penthouse Azul in Playa del Carmen. Can you share details?",
  },
  {
    name: "Marea Residences - Pre-Sale Investment",
    slug: "marea-residences",
    image: "/images/properties/investment-residences.png",
    imageAlt:
      "Coastal placeholder artwork of a boutique investment residence in Playa del Carmen",
    transaction: "Investment Opportunity",
    location: "Playa del Carmen",
    specs: "1-2 Bed · From 75 m²",
    price: "From $145,000 USD",
    description:
      "Pre-sale pricing on a boutique development with projected rental yields. Ideal for investors seeking a foothold in Mexico's fastest-growing coastal market.",
    badgeColor: "bg-fp-charcoal",
    whatsappMessage:
      "Hi, I'm interested in Marea Residences as an investment. Can you share details?",
  },
  {
    name: "Villa Coral - Oceanfront Estate",
    slug: "villa-coral",
    image: "/images/properties/beachfront-penthouse.png",
    imageAlt: "Oceanfront placeholder artwork of a luxury Riviera Maya estate",
    transaction: "For Sale",
    location: "Riviera Maya",
    specs: "5 Bed · 5.5 Bath · 520 m²",
    price: "From $1,200,000 USD",
    description:
      "A rare beachfront estate on a private stretch of the Riviera Maya. Infinity pool, guest house, staff quarters, and direct beach access.",
    badgeColor: "bg-fp-blue",
    whatsappMessage:
      "Hi, I'm interested in Villa Coral. Can you share details?",
  },
  {
    name: "Estudio Luna - Tulum Studio",
    slug: "estudio-luna",
    image: "/images/properties/jungle-villa.png",
    imageAlt: "Bright placeholder artwork of a modern Tulum rental studio",
    transaction: "For Rent",
    location: "Tulum",
    specs: "Studio · 1 Bath · 48 m²",
    price: "From $1,400/mo",
    description:
      "A perfectly appointed studio steps from Tulum's market and restaurants. Fully furnished, fast WiFi, shared rooftop pool. Perfect for digital nomads.",
    badgeColor: "bg-fp-teal",
    whatsappMessage:
      "Hi, I'm interested in Estudio Luna in Tulum. Can you share details?",
  },
  {
    name: "Hacienda Verde - Gated Community Villa",
    slug: "hacienda-verde",
    image: "/images/properties/investment-residences.png",
    imageAlt:
      "Elegant placeholder artwork of a hacienda-style villa in Playa del Carmen",
    transaction: "For Sale",
    location: "Playa del Carmen",
    specs: "3 Bed · 3 Bath · 240 m²",
    price: "From $285,000 USD",
    description:
      "A charming hacienda-style villa in one of Playa's most beloved gated communities. Private garden, pool, and a 5-minute golf cart to the beach.",
    badgeColor: "bg-fp-blue",
    whatsappMessage:
      "Hi, I'm interested in Hacienda Verde in Playa del Carmen. Can you share details?",
  },
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Find Your Property",
    body: "From beachfront villas to jungle retreats and urban condos - we match you with properties that fit your lifestyle, budget, and investment goals. Local knowledge. Zero pressure.",
    cta: "Start Your Search",
    icon: KeyRound,
    href: "/#contact",
  },
  {
    title: "Sell with Confidence",
    body: "We present your property to a qualified international audience of buyers actively seeking homes in the Riviera Maya. Professional photography, bilingual listings, targeted outreach.",
    cta: "List Your Property",
    icon: ChartNoAxesCombined,
    href: "/#contact",
  },
  {
    title: "Rent or Earn from Your Property",
    body: "Looking for a short or long-term rental? Own a property that could generate income? We connect renters and landlords across Playa, Tulum, and beyond.",
    cta: "Explore Rentals",
    icon: Waves,
    href: "/#contact",
  },
];

export const lifestyleParagraphs = [
  "Stretching along Mexico's Caribbean coast, the Riviera Maya offers something rare: the energy of a world-class destination combined with the calm of genuine natural beauty.",
  "Playa del Carmen pulses with boutique restaurants, international community, and beach clubs. Tulum offers eco-luxury, cenote swimming, and a bohemian spirit unlike anywhere on earth. Beyond them lies a coast of undiscovered potential - mangroves, coral reefs, and jungle that remind you why people come here and never fully leave.",
  "Owning or renting property here isn't just a financial decision. It's choosing how you want to live.",
];

export const locationPills = [
  "Playa del Carmen - vibrant, walkable, established",
  "Tulum - eco-luxury, boho-chic, growing fast",
  "Riviera Maya - the full corridor, from Cancun to Bacalar",
];

export const whyChooseItems = [
  {
    title: "Local Knowledge",
    body: "We live and work here. We know the neighborhoods, developers, rental seasons, and hidden gems that no algorithm can surface.",
  },
  {
    title: "International Perspective",
    body: "We speak the language of international buyers - literally and figuratively. Bilingual service, cross-border legal guidance, and zero surprises.",
  },
  {
    title: "Personal, Not Transactional",
    body: "You won't be passed between departments. You'll work directly with someone who treats your goals as seriously as their own.",
  },
  {
    title: "Full-Spectrum Service",
    body: "From first inquiry to final key - and beyond. We guide you through legal process, notary requirements, trust structures, and ongoing management.",
  },
  {
    title: "Curated Inventory",
    body: "We don't list everything. We curate what we'd recommend to our own families - quality over quantity, always.",
  },
  {
    title: "WhatsApp-First Accessibility",
    body: "Reach us instantly. No ticket systems, no queues. A real person, ready to talk when you are.",
  },
];

export const managementBullets = [
  "Rental listing preparation and photography guidance",
  "Tenant and guest screening support",
  "Market pricing advisory",
  "Owner communication in English and Spanish",
  "Referrals to trusted local maintenance and management partners",
];

export const testimonialItems = [
  {
    quote:
      "We'd been searching for a property in Tulum for two years. Freedom Playa found us the right place in three weeks. More than that - they made the whole process feel safe and supported.",
    author: "James & Sophie R., Canada",
    detail: "Purchased: Tulum Jungle Villa, 2024",
  },
  {
    quote:
      "As a first-time buyer in Mexico, I had a thousand questions. Every single one was answered patiently and clearly. I never felt like just another client.",
    author: "Marco V., Italy",
    detail: "Purchased: Playa del Carmen Condo, 2024",
  },
  {
    quote:
      "I came for a rental and ended up buying. That tells you everything about the confidence they gave me.",
    author: "Anika S., Germany",
    detail: "Rented to Purchased: Riviera Maya, 2024",
  },
];

export const faqItems = [
  {
    question: "Can foreigners buy property in Mexico?",
    answer:
      "Yes. Foreign nationals can purchase property in Mexico, including in coastal zones, through a fideicomiso (bank trust) or by forming a Mexican corporation. We guide every international client through this process with trusted legal partners.",
  },
  {
    question: "What's the difference between buying in Playa del Carmen vs. Tulum?",
    answer:
      "Playa del Carmen is more established - walkable, urban, high rental demand year-round. Tulum is growing rapidly, more eco-luxury in character, and attracts a bohemian international crowd. Both offer strong investment potential. Your lifestyle preferences usually determine the right fit.",
  },
  {
    question: "Can I rent out my property when I'm not using it?",
    answer:
      "Absolutely. Short-term rental through platforms like Airbnb and Vrbo is common and can generate significant income in high season. We can advise on positioning and connect you with property management support.",
  },
  {
    question: "How quickly can the buying process move?",
    answer:
      "Once an offer is accepted, the process typically takes 30-90 days depending on financing, legal checks, and notary scheduling. We keep you informed at every step and coordinate with all parties.",
  },
  {
    question: "Do you work with buyers who haven't visited yet?",
    answer:
      "Yes, frequently. We conduct video tours, send detailed documentation, and help remote buyers make confident decisions. Many of our clients complete their first purchase before their first visit.",
  },
  {
    question: "What are the ongoing costs of owning property in Mexico?",
    answer:
      "Typical ongoing costs include annual property tax (predial - relatively low), HOA fees for condos or gated communities, and utilities. We'll give you a full cost-of-ownership picture for any property you're considering.",
  },
  {
    question: "Is WhatsApp really the best way to reach you?",
    answer:
      "It's our preferred channel for fast, personal communication - especially for international clients in different time zones. We also respond to email and this contact form. However you prefer to communicate, we'll meet you there.",
  },
];

export const contactOptions = [
  {
    title: "WhatsApp",
    value: siteConfig.phoneDisplay,
    href: whatsappLinks.general,
    icon: MessageCircleMore,
  },
  {
    title: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: ArrowUpRight,
  },
];

export const realEstateAgentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}/icon`,
  description:
    "Luxury real estate advisory in Playa del Carmen, Tulum, and the Riviera Maya, Mexico.",
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Playa del Carmen",
    addressRegion: "Quintana Roo",
    addressCountry: "MX",
  },
  areaServed: [
    "Playa del Carmen",
    "Tulum",
    "Riviera Maya",
    "Quintana Roo",
  ],
  sameAs: [
    "https://www.instagram.com/freedomplaya",
    "https://www.facebook.com/freedomplaya",
  ],
};
