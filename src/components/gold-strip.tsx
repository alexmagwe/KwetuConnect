import Link from "next/link";
import type { ReactNode } from "react";

type GoldStripProps = {
  text: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
};

export function GoldStrip({
  text,
  ctaLabel = "Get in Touch",
  ctaHref = "/contact",
}: GoldStripProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="gold-grad relative">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="font-serif text-[28px] md:text-[40px] leading-[1.05] text-black font-bold max-w-3xl">
            {text}
          </div>
          <Link
            href={ctaHref}
            className="bg-black text-white px-7 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-white hover:text-black transition-colors shrink-0"
          >
            {ctaLabel} →
          </Link>
        </div>
      </div>
    </section>
  );
}
