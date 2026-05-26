import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { IMG } from "@/lib/images";

const SPECS = [
  { label: "Format", value: "LED Digital Billboard" },
  { label: "Dimensions", value: "492cm × 379cm" },
  { label: "Location", value: "Kisumu Ndogo Rd, Near Langas Jct." },
  { label: "Visibility", value: "Inbound CBD · Outbound Airport · Langas" },
  { label: "Daily Reach", value: "35,000 – 55,000+ impressions" },
  { label: "Availability", value: "Slots Available — Book Now" },
];

const MOCKUPS = [
  { src: IMG.mockup1, label: "Daytime / inbound CBD", tag: "Live mockup" },
  { src: IMG.mockup2, label: "Evening / outbound airport", tag: "Live mockup" },
];

const OPPORTUNITY_CARDS = [
  { t: "Limited Slots Available", icon: "◔" },
  { t: "Book Your Space Today", icon: "◧" },
  { t: "More Visibility, More Business", icon: "⚡" },
  { t: "Let's Grow Together", icon: "↗" },
];

export default function BillboardPage() {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMG.billboardNight}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.92))",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 60% at 70% 40%, rgba(237,179,71,0.22), transparent 60%)",
            }}
          />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal>
            <div className="eyebrow mb-6">Our Billboard</div>
          </Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[60px] md:text-[88px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              One screen.
              <br />
              <span className="accent-italic">Strategically</span> placed.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 text-[17px] md:text-[19px] text-white/65 max-w-3xl leading-[1.6]">
              Positioned in the heart of Eldoret&apos;s busiest corridor —
              capturing traffic inbound to the CBD, outbound to Eldoret
              International Airport, and the Langas residential hub.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SPECS CARD */}
      <section className="pb-16 md:pb-20 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal>
            <div
              className="relative rounded-3xl overflow-hidden border border-white/10"
              style={{ background: "linear-gradient(160deg,#0a0a0a, #050505)" }}
            >
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-5 p-8 md:p-12 lg:p-14 flex flex-col justify-between">
                  <div>
                    <div className="eyebrow mb-5 flex items-center gap-2">
                      <span className="dot" />
                      <span>Live unit · 01</span>
                    </div>
                    <h3 className="font-serif text-[32px] md:text-[44px] leading-[1.05]">
                      Billboard
                      <br />
                      specifications.
                    </h3>
                    <p className="mt-5 text-white/55 text-[15px] leading-[1.6] max-w-md">
                      A high-brightness, daylight-legible LED unit positioned for
                      maximum dwell-time on both inbound and outbound traffic.
                    </p>
                  </div>
                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="btn-gold rounded-full px-6 py-3.5 text-[13px] font-semibold"
                    >
                      Check Availability →
                    </Link>
                    <Link
                      href="/services"
                      className="btn-ghost rounded-full px-6 py-3.5 text-[13px]"
                    >
                      See Packages
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/8">
                  <div className="grid grid-cols-2">
                    {SPECS.map((s, i) => (
                      <div
                        key={i}
                        className={
                          "p-7 md:p-9 " +
                          (i % 2 === 0 ? "border-r " : "") +
                          (i < 4 ? "border-b " : "") +
                          "border-white/8"
                        }
                      >
                        <div className="text-[10.5px] tracking-[0.22em] uppercase text-white/45 mb-3">
                          {s.label}
                        </div>
                        <div className="font-serif text-[18px] md:text-[20px] text-white leading-tight">
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MOCKUPS */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Mockups"
            headline={
              <>
                See your brand
                <br />
                <span className="accent-italic">on screen.</span>
              </>
            }
            sub="Real-world examples of how a campaign looks on our display."
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-5">
            {MOCKUPS.map((m, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="group relative aspect-[5/4] rounded-2xl overflow-hidden">
                  <Image
                    src={m.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="img-overlay-strong" />
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-[#EDB347]">
                        {m.tag}
                      </div>
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-white/55">
                        0{i + 1} / 02
                      </div>
                    </div>
                    <div>
                      <div className="font-serif text-[24px] md:text-[28px] leading-tight">
                        {m.label}
                      </div>
                      <div className="mt-2 text-[13px] text-white/55">
                        Replace with your brand creative.
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-24 md:pb-32 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow mb-4 flex items-center gap-2">
                <span className="dot" />
                <span>Find Us</span>
              </div>
              <h2 className="font-serif text-[36px] md:text-[52px] leading-[1.05]">
                Billboard <span className="accent-italic">location.</span>
              </h2>
            </div>
            <div className="text-sm text-white/55 max-w-sm">
              0.4813° N, 35.2649° E · Kisumu Ndogo Rd, Eldoret.{" "}
              <span className="text-white">Near Langas Junction.</span>
            </div>
          </div>

          <Reveal>
            <div
              className="rounded-3xl overflow-hidden border border-white/10 relative"
              style={{ height: 480 }}
            >
              <iframe
                title="Kwetu Connect Billboard Location"
                src="https://www.google.com/maps?q=0.4813143,35.2649463&z=15&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(0.92) hue-rotate(180deg) saturate(0.5)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-5 left-5 bg-black/85 backdrop-blur px-5 py-4 rounded-xl border border-white/10 pointer-events-none">
                <div className="text-[10.5px] tracking-[0.22em] uppercase text-[#EDB347] mb-1.5">
                  Billboard Pin
                </div>
                <div className="font-serif text-[18px] text-white leading-tight">
                  Kisumu Ndogo Road
                </div>
                <div className="text-[12.5px] text-white/55 mt-1">
                  Near Langas Junction · Eldoret
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PUT YOUR BRAND ON THE MAP */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-black border-t border-white/8">
        <div className="absolute inset-0 opacity-25">
          <Image src={IMG.nightCity} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            align="center"
            eyebrow="The Opportunity"
            headline={
              <>
                Let&apos;s put your brand
                <br />
                <span className="accent-italic">on the map.</span>
              </>
            }
          />

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
            {OPPORTUNITY_CARDS.map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="card rounded-2xl p-6 md:p-7 h-full text-center group">
                  <div className="w-12 h-12 mx-auto rounded-full grid place-items-center border border-[#EDB347]/40 text-[#EDB347] text-xl group-hover:bg-[#EDB347] group-hover:text-black transition-colors">
                    {c.icon}
                  </div>
                  <div className="mt-5 font-serif text-[17px] md:text-[18px] leading-tight">
                    {c.t}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Reveal delay={300}>
              <Link
                href="/contact"
                className="btn-gold rounded-full px-8 py-4 text-[14px] font-semibold inline-block"
              >
                Book a Slot →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
