"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems } from "@/lib/site-data";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-space bg-fp-cream">
      <div className="site-shell space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Frequently Asked"
            title="Questions We Hear Most Often"
          />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          {faqItems.map((item, index) => {
            const open = openIndex === index;

            return (
              <Reveal key={item.question}>
                <article className="overflow-hidden rounded-[26px] border border-fp-ghost bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="text-lg font-semibold text-fp-teal">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-fp-gold transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-[15px] leading-8 text-fp-charcoal/82">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
