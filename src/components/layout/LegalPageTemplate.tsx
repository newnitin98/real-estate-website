import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";

export function LegalPageTemplate({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: ReactNode }>;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} copy={intro} />
      <section className="section-space bg-fp-white">
        <div className="site-shell max-w-4xl space-y-10">
          {sections.map((section) => (
            <article key={section.heading} className="space-y-4 rounded-[28px] border border-fp-ghost bg-white p-7 shadow-soft">
              <h2 className="font-display text-3xl text-fp-teal">{section.heading}</h2>
              <div className="section-copy">{section.body}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
