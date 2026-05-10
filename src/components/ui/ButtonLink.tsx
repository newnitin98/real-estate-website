import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "text";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
} & ComponentPropsWithoutRef<"a">;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-fp-blue text-white hover:bg-fp-teal shadow-soft hover:-translate-y-0.5",
  secondary:
    "border border-fp-blue text-fp-blue hover:bg-fp-blue-light hover:-translate-y-0.5",
  ghost:
    "border border-white/70 bg-white/10 text-white hover:bg-white/18 hover:-translate-y-0.5",
  whatsapp:
    "bg-fp-whatsapp text-white hover:brightness-95 shadow-float hover:-translate-y-0.5",
  text: "px-0 text-fp-blue hover:text-fp-teal",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  const shared =
    variant === "text"
      ? "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em]"
      : "inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.16em]";

  const external = href.startsWith("http") || href.startsWith("mailto:");

  if (external) {
    return (
      <a
        href={href}
        className={`${shared} ${variants[variant]} ${className}`}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${shared} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}
