import { trustStrip } from "@/lib/site-data";

export function TrustBar() {
  return (
    <section className="border-y border-fp-ghost bg-fp-cream/70">
      <div className="site-shell grid gap-5 py-5 sm:grid-cols-2 lg:grid-cols-4">
        {trustStrip.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.14em] text-fp-teal/78">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-fp-gold shadow-soft">
                <Icon className="h-5 w-5" />
              </div>
              {item.label}
            </div>
          );
        })}
      </div>
    </section>
  );
}
