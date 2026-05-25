"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { SITE_NAV } from "@/lib/images";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.45)",
        backdropFilter: "blur(14px) saturate(140%)",
        WebkitBackdropFilter: "blur(14px) saturate(140%)",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
        <Logo size={36} />

        <nav className="hidden md:flex items-center gap-1">
          {SITE_NAV.map((it) => {
            const active = isActive(it.href);
            return (
              <Link
                key={it.id}
                href={it.href}
                className="relative px-4 py-2 text-[13.5px] tracking-wide transition-colors"
                style={{ color: active ? "#EDB347" : "rgba(255,255,255,0.85)" }}
              >
                {it.label}
                {active && (
                  <span
                    className="absolute left-4 right-4 -bottom-0.5 h-px"
                    style={{ background: "#EDB347" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            className="text-[12.5px] text-white/60 hover:text-white transition-colors"
            href="tel:+254757642224"
          >
            +254 757 642 224
          </a>
          <Link
            href="/contact"
            className="btn-gold rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-wide"
          >
            Book a Slot →
          </Link>
        </div>

        <button
          className="md:hidden w-10 h-10 grid place-items-center rounded-full border border-white/15"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          <div className="flex flex-col gap-[5px]">
            <span
              className={
                "block h-px w-5 bg-white transition-transform " +
                (open ? "translate-y-[3px] rotate-45" : "")
              }
            />
            <span
              className={
                "block h-px w-5 bg-white transition-opacity " +
                (open ? "opacity-0" : "")
              }
            />
            <span
              className={
                "block h-px w-5 bg-white transition-transform " +
                (open ? "-translate-y-[3px] -rotate-45" : "")
              }
            />
          </div>
        </button>
      </div>

      <div
        className={
          "md:hidden fixed inset-x-0 top-[72px] bottom-0 transition-opacity duration-300 " +
          (open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")
        }
        style={{ background: "rgba(0,0,0,0.96)", backdropFilter: "blur(20px)" }}
      >
        <div className="px-6 pt-6 pb-10 flex flex-col gap-1">
          {SITE_NAV.map((it, i) => (
            <Link
              key={it.id}
              href={it.href}
              onClick={() => setOpen(false)}
              className="py-4 border-b border-white/8 flex items-center justify-between"
              style={{ color: isActive(it.href) ? "#EDB347" : "#fff" }}
            >
              <span className="font-serif text-2xl">{it.label}</span>
              <span className="text-xs text-white/40">0{i + 1}</span>
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-gold rounded-full px-5 py-3.5 mt-8 text-sm font-semibold text-center"
          >
            Book a Slot →
          </Link>
          <div className="mt-8 text-sm text-white/60">
            <div>+254 757 642 224</div>
            <div>info@kwetuconnectadvertising.co.ke</div>
            <div>Eldoret, Kenya</div>
          </div>
        </div>
      </div>
    </header>
  );
}
