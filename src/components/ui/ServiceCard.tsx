import type { ServiceItem } from "@/lib/site-data";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = service.icon;

  return (
    <article className="card-surface flex h-full flex-col gap-6 p-7">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fp-cream text-fp-gold">
        <Icon className="h-7 w-7" />
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-fp-teal">{service.title}</h3>
        <p className="text-[15px] leading-8 text-fp-charcoal/82">{service.body}</p>
      </div>
      <ButtonLink href={service.href} variant="text" className="mt-auto">
        {service.cta}
      </ButtonLink>
    </article>
  );
}
