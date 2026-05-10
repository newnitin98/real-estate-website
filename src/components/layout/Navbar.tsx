"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/ui/BrandLockup";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { navItems } from "@/lib/site-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-fp-ghost/80 bg-white/90 shadow-[0_10px_32px_rgba(26,74,107,0.08)] backdrop-blur-xl"
            : "border-b border-white/50 bg-fp-white/72 backdrop-blur-lg"
        }`}
      >
        <div className="site-shell flex min-h-[88px] items-center justify-between gap-6">
          <BrandLockup />
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium uppercase tracking-[0.12em] text-fp-teal/86 hover:text-fp-blue"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/#contact">Get in Touch</ButtonLink>
          </nav>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-fp-ghost bg-white text-fp-teal shadow-sm lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 bg-fp-teal/96 transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="site-shell flex min-h-screen flex-col justify-center gap-10">
          <BrandLockup inverse />
          <nav className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink href="/#contact" variant="ghost" onClick={() => setOpen(false)}>
            Get in Touch
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
