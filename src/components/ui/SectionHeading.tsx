import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  inverse = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`section-title ${inverse ? "text-white" : ""}`}>{title}</h2>
      {copy ? (
        <p className={`section-copy ${inverse ? "text-white/76" : ""}`}>{copy}</p>
      ) : null}
    </div>
  );
}
