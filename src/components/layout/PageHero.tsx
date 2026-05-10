import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: ReactNode;
  copy: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-fp-teal px-0 pt-32 pb-18 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(232,213,163,0.22),transparent_35%),linear-gradient(135deg,#1a4a6b_0%,#245b7f_48%,#2b6cb0_100%)]" />
      <div className="site-shell relative z-10">
        <div className="max-w-3xl space-y-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-[clamp(40px,7vw,68px)] leading-[1.04] font-light tracking-[-0.04em] text-white">
            {title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-white/76">{copy}</p>
        </div>
      </div>
    </section>
  );
}
