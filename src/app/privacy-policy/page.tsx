import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Placeholder privacy policy for the Freedom Playa demo website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This placeholder policy is suitable for demo presentation. Replace it with final legal copy and jurisdiction-specific review before production launch."
      sections={[
        {
          heading: "Information We Collect",
          body: (
            <p>
              Freedom Playa may collect information you share through the contact
              form, WhatsApp, or email, including your name, contact details, areas
              of interest, location preferences, budget range, and any property goals
              you choose to describe.
            </p>
          ),
        },
        {
          heading: "How We Use Information",
          body: (
            <p>
              Information is used to respond to inquiries, suggest relevant property
              options, continue conversations you request, and improve the digital
              experience. Demo deployments should confirm any email or analytics tools
              before launch.
            </p>
          ),
        },
        {
          heading: "Storage and Third Parties",
          body: (
            <p>
              For the demo, the contact form can be connected to Formspree. In
              production, document where submissions are stored, who can access them,
              how long they are retained, and whether analytics or CRM tools receive
              user data.
            </p>
          ),
        },
      ]}
    />
  );
}
