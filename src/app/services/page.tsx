import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { GoldStrip } from "@/components/gold-strip";
import { IMG } from "@/lib/images";

const TIERS = [
  {
    name: "Platinum / Prime",
    freq: "Every loop",
    hourly: "60+",
    best: "Dominant brands seeking maximum screen presence",
    badge: "Most Popular" as const,
  },
  {
    name: "Premium",
    freq: "Every loop",
    hourly: "60",
    best: "High-frequency brand building campaigns",
    badge: null,
  },
  {
    name: "Standard",
    freq: "Every 2 loops",
    hourly: "30",
    best: "Consistent, sustained brand awareness",
    badge: null,
  },
  {
    name: "Basic",
    freq: "Every 3 loops",
    hourly: "15",
    best: "Entry-level or local advertisers",
    badge: null,
  },
];

export default function ServicesPage() {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <Image src={IMG.billboardNight} alt="" fill sizes="100vw" className="object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.95))",
            }}
          />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal>
            <div className="eyebrow mb-6">Services & Packages</div>
          </Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[60px] md:text-[84px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              High-impact LED
              <br />
              in <span className="accent-italic">strategic</span> locations.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 text-[17px] md:text-[19px] text-white/65 max-w-3xl leading-[1.55]">
              Flexible advertising packages designed for businesses of every size
              — from local shops making their first impression to national brands
              amplifying their presence in the North Rift.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PACKAGE TIERS */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow mb-4 flex items-center gap-2">
                <span className="dot" />
                <span>Choose your tier</span>
              </div>
              <h2 className="font-serif text-[36px] md:text-[52px] leading-[1.05]">
                Four ways to be
                <br />
                <span className="accent-italic">on screen.</span>
              </h2>
            </div>
            <div className="text-sm text-white/55 max-w-sm leading-relaxed">
              All tiers include creative review. Contact us for a custom quote
              tailored to your campaign goals.
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIERS.map((t, i) => {
              const featured = t.badge != null;
              return (
                <Reveal key={t.name} delay={i * 90}>
                  <div
                    className={
                      "rounded-2xl p-7 md:p-8 h-full relative flex flex-col " +
                      (featured ? "card-gold text-black" : "card")
                    }
                  >
                    {featured && (
                      <div className="absolute -top-3 left-7 bg-black text-[#EDB347] text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full font-semibold border border-[#EDB347]/40">
                        ★ {t.badge}
                      </div>
                    )}
                    <div
                      className={
                        "text-[11px] tracking-[0.22em] uppercase mb-6 " +
                        (featured ? "text-black/70" : "text-white/45")
                      }
                    >
                      Tier 0{i + 1}
                    </div>
                    <h3
                      className={
                        "font-serif text-[28px] md:text-[32px] leading-tight " +
                        (featured ? "text-black font-bold" : "text-white")
                      }
                    >
                      {t.name}
                    </h3>

                    <div className="mt-8 space-y-4">
                      <div
                        className={
                          "flex items-baseline justify-between border-b pb-3 " +
                          (featured ? "border-black/15" : "border-white/10")
                        }
                      >
                        <div
                          className={
                            "text-[12.5px] tracking-wide " +
                            (featured ? "text-black/60" : "text-white/55")
                          }
                        >
                          Loop frequency
                        </div>
                        <div
                          className={
                            "text-[13.5px] font-semibold " +
                            (featured ? "text-black" : "text-white")
                          }
                        >
                          {t.freq}
                        </div>
                      </div>
                      <div
                        className={
                          "flex items-baseline justify-between border-b pb-3 " +
                          (featured ? "border-black/15" : "border-white/10")
                        }
                      >
                        <div
                          className={
                            "text-[12.5px] tracking-wide " +
                            (featured ? "text-black/60" : "text-white/55")
                          }
                        >
                          Appearances / hour
                        </div>
                        <div
                          className={
                            "font-serif text-[28px] leading-none " +
                            (featured ? "text-black" : "text-white")
                          }
                        >
                          {t.hourly}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 grow">
                      <div
                        className={
                          "text-[11px] tracking-[0.18em] uppercase mb-2 " +
                          (featured ? "text-black/60" : "text-white/45")
                        }
                      >
                        Best for
                      </div>
                      <p
                        className={
                          "text-[14px] leading-[1.55] " +
                          (featured ? "text-black/85" : "text-white/75")
                        }
                      >
                        {t.best}
                      </p>
                    </div>

                    <Link
                      href="/contact"
                      className={
                        "mt-8 rounded-full px-5 py-3 text-[13px] font-semibold transition-colors text-center " +
                        (featured
                          ? "bg-black text-white hover:bg-white hover:text-black"
                          : "bg-white text-black hover:bg-[#EDB347]")
                      }
                    >
                      Request a Quote →
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 p-6 rounded-2xl border border-white/8 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="w-10 h-10 rounded-full grid place-items-center border border-[#EDB347]/40 shrink-0">
                <span className="text-[#EDB347]">i</span>
              </div>
              <div className="text-[14.5px] text-white/70 leading-[1.55]">
                Restricted industries (Politics, Betting) are on a fixed-rate
                package. Custom packages are also available —{" "}
                <span className="text-white">contact us for details.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CUSTOM SERVICES */}
      <section className="py-24 md:py-32 lines-bg">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Beyond Packages"
            headline={
              <>
                Custom builds &
                <br />
                <span className="accent-italic">creative</span> support.
              </>
            }
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="card rounded-2xl p-10 md:p-12 h-full relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(237,179,71,0.18), transparent 70%)",
                  }}
                />
                <div className="relative">
                  <div className="font-serif text-[#EDB347] text-[60px] leading-none">
                    +
                  </div>
                  <h3 className="font-serif text-[30px] md:text-[36px] mt-4 leading-tight">
                    Custom packages
                  </h3>
                  <p className="mt-5 text-white/65 leading-[1.6] text-[15.5px]">
                    Have a unique campaign requirement? We&apos;ll build a package
                    around your goals, timeline, and budget. Multi-month,
                    geo-targeted bursts, product launches — all welcome.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-8 text-[#EDB347] text-sm tracking-wide hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    Discuss your campaign{" "}
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="card rounded-2xl p-10 md:p-12 h-full relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(237,179,71,0.18), transparent 70%)",
                  }}
                />
                <div className="relative">
                  <div className="font-serif text-[#EDB347] text-[60px] leading-none">
                    ▶
                  </div>
                  <h3 className="font-serif text-[30px] md:text-[36px] mt-4 leading-tight">
                    Motion & still ad design
                  </h3>
                  <p className="mt-5 text-white/65 leading-[1.6] text-[15.5px]">
                    Need your creative done? Our team offers motion and still ad
                    design services to get your campaign live fast — bold,
                    on-screen-ready, optimised for LED.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-8 text-[#EDB347] text-sm tracking-wide hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    Brief our creative team{" "}
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GoldStrip
        text={
          <>
            Not sure which tier?{" "}
            <em className="not-italic font-serif">We&apos;ll advise you.</em>
          </>
        }
        ctaLabel="Request a Quote"
        ctaHref="/contact"
      />
    </div>
  );
}
