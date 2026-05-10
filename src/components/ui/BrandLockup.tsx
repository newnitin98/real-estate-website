import Link from "next/link";

export function BrandLockup({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="inline-flex flex-col leading-none">
      <span
        className={`font-display text-[2rem] tracking-[-0.03em] ${
          inverse ? "text-white" : "text-fp-teal"
        }`}
      >
        Freedom Playa
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-fp-gold">
        Playa del Carmen · Tulum · Riviera Maya
      </span>
    </Link>
  );
}
