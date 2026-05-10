import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonialItems } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <section className="section-space bg-fp-white">
      <div className="site-shell space-y-10">
        <Reveal className="space-y-8">
          <SectionHeading
            eyebrow="What Our Clients Say"
            title="Stories from People Who Found Their Place"
          />
          <div className="rounded-[28px] border border-fp-gold/28 border-l-4 bg-fp-cream/56 px-6 py-5 text-sm italic leading-7 text-fp-charcoal/72">
            ✦ Testimonials shown are illustrative placeholders. Real client reviews
            should be added before launch.
          </div>
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonialItems.map((item) => (
            <Reveal key={item.author}>
              <article className="card-surface h-full p-7">
                <p className="font-display text-[1.9rem] leading-tight text-fp-teal">
                  “{item.quote}”
                </p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-fp-gold">
                  {item.author}
                </p>
                <p className="mt-2 text-sm leading-7 text-fp-charcoal/72">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
