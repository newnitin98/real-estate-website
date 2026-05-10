import Image from "next/image";
import { MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { PropertyListing } from "@/lib/site-data";
import { whatsappUrl } from "@/lib/whatsapp";

export function PropertyCard({ property }: { property: PropertyListing }) {
  return (
    <article className="card-surface overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={property.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-5 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white ${property.badgeColor}`}
          >
            {property.transaction}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-fp-blue-light px-3 py-1 text-[11px] font-medium text-fp-teal">
            <MapPin className="h-3.5 w-3.5" />
            {property.location}
          </span>
        </div>
        <div className="space-y-3">
          <h3 className="font-display text-[2rem] leading-tight tracking-[-0.02em] text-fp-teal">
            {property.name}
          </h3>
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-fp-charcoal/66">
            {property.specs}
          </p>
          <p className="text-xl font-bold text-fp-teal">{property.price}</p>
          <p className="text-[15px] leading-7 text-fp-charcoal/82">
            {property.description}
          </p>
        </div>
        <ButtonLink href={whatsappUrl(property.whatsappMessage)} className="w-full">
          Inquire via WhatsApp
        </ButtonLink>
      </div>
    </article>
  );
}
