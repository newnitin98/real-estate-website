import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseItems } from "@/lib/site-data";

export function WhyChooseSection() {
  return (
    <section className="section-space bg-fp-cream">
      <div className="site-shell space-y-10">
        <Reveal>
          <SectionHeading eyebrow="Why Us" title="What Makes Freedom Playa Different" />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {whyChooseItems.map((item, index) => (
            <Reveal key={item.title}>
              <article className="card-surface h-full p-7">
                <p className="eyebrow">{`0${index + 1}`}</p>
                <h3 className="mt-4 text-xl font-semibold text-fp-teal">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-8 text-fp-charcoal/82">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
