import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Placeholder terms of use for the Freedom Playa demo website.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <LegalPageTemplate
      eyebrow="Legal"
      title="Terms of Use"
      intro="This is a placeholder terms page for a demo website. Review and replace it with final legal language before public launch."
      sections={[
        {
          heading: "Demo Nature of Content",
          body: (
            <p>
              Property listings, imagery, testimonials, pricing examples, and any
              descriptive investment language shown on this website are for
              demonstration purposes only unless explicitly confirmed as live
              inventory by Freedom Playa.
            </p>
          ),
        },
        {
          heading: "No Guarantee or Advice",
          body: (
            <p>
              Website content is intended as general marketing information and should
              not be treated as legal, tax, or investment advice. Buyers and sellers
              should confirm all details with qualified local professionals before
              making real estate decisions.
            </p>
          ),
        },
        {
          heading: "Availability and Updates",
          body: (
            <p>
              Freedom Playa may update, revise, or remove demo content at any time.
              Actual market availability, pricing, rental performance, and ownership
              structures must be verified directly during a live client engagement.
            </p>
          ),
        },
      ]}
    />
  );
}
