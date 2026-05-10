const WA_BASE = "https://wa.me/525567436387";

export function whatsappUrl(message: string) {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

export const whatsappLinks = {
  general: whatsappUrl("Hello Freedom Playa, I'd like to learn more."),
  hero: whatsappUrl(
    "Hello Freedom Playa, I'd like to explore real estate options in the Riviera Maya.",
  ),
  about: whatsappUrl(
    "Hello, I'd like to know more about Freedom Playa and what you offer.",
  ),
  management: whatsappUrl(
    "Hi, I own a property in the area and I'd like to discuss rental management options.",
  ),
  property: (name: string) =>
    whatsappUrl(`Hi, I'm interested in ${name}. Can you share details?`),
};
