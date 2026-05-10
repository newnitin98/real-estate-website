import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Placeholder cookie policy for the Freedom Playa demo website.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageTemplate
      eyebrow="Legal"
      title="Cookie Policy"
      intro="Cookie consent is optional for this demo, but a full production launch should include a consent banner and final cookie disclosures."
      sections={[
        {
          heading: "Essential Cookies",
          body: (
            <p>
              Essential cookies may be used to support navigation, form behavior, and
              general site functionality. The demo does not include advanced
              authentication or account management features.
            </p>
          ),
        },
        {
          heading: "Analytics Cookies",
          body: (
            <p>
              If Vercel Analytics or Google Analytics is added before launch, explain
              what is collected, how visitors can opt out, and how long data is
              retained. No analytics scripts are required for the demo itself.
            </p>
          ),
        },
        {
          heading: "Managing Preferences",
          body: (
            <p>
              Visitors can typically manage cookies through their browser settings. A
              production-ready version of this site should add a visible consent
              mechanism aligned with applicable privacy requirements.
            </p>
          ),
        },
      ]}
    />
  );
}
