import Link from "next/link";
import { Logo } from "./logo";
import { SITE_NAV } from "@/lib/images";

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/8 pt-20 pb-10 mt-0">
      <div className="absolute top-0 left-0 right-0 gold-rule opacity-60" />
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Logo size={42} />
            <p className="mt-6 font-serif text-[26px] md:text-[30px] leading-[1.15] text-white max-w-md">
              Connecting <span className="accent-italic">brands</span> to community.
            </p>
            <p className="mt-5 text-sm text-white/55 max-w-sm leading-relaxed">
              Eldoret&apos;s premier LED billboard advertising platform — putting
              brands where they can&apos;t be ignored.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-5">Quick Links</div>
            <ul className="space-y-3">
              {SITE_NAV.map((it) => (
                <li key={it.id}>
                  <Link
                    href={it.href}
                    className="text-[14px] text-white/75 hover:text-[#EDB347] transition-colors"
                  >
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-5">Contact</div>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a
                  href="tel:+254757642224"
                  className="text-white/75 hover:text-[#EDB347] transition-colors"
                >
                  +254 757 642 224
                </a>
              </li>
              <li className="break-all">
                <a
                  href="mailto:info@kwetuconnectadvertising.co.ke"
                  className="text-white/75 hover:text-[#EDB347] transition-colors"
                >
                  info@kwetuconnectadvertising.co.ke
                </a>
              </li>
              <li className="text-white/75">Eldoret, Kenya</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-5">Location</div>
            <ul className="space-y-3 text-[14px] text-white/75">
              <li>Kisumu Ndogo Rd</li>
              <li>Near Langas Junction</li>
              <li>Eldoret, Kenya</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-xs text-white/40 tracking-wide">
            © 2026 Kwetu Connect Advertising. All rights reserved.
          </div>
          <div className="text-xs text-white/40 tracking-[0.22em] uppercase">
            Visibility today · Sales tomorrow
          </div>
        </div>
      </div>
    </footer>
  );
}
