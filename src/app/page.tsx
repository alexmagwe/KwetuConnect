import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { GoldStrip } from "@/components/gold-strip";
import { CountUp } from "@/components/count-up";
import { IMG } from "@/lib/images";

const MARQUEE_ITEMS = [
  "Local focus.",
  "Global reach.",
  "One screen.",
  "Maximum impact.",
  "Visibility today.",
  "Sales tomorrow.",
];

const PARTNERS = [
  { label: "Retail & Supermarkets", img: IMG.retail, num: "01" },
  { label: "Real Estate Developers", img: IMG.realestate, num: "02" },
  { label: "Schools & Colleges", img: IMG.school, num: "03" },
  { label: "Events & Promotions", img: IMG.events, num: "04" },
] as const;

const STATS = [
  {
    label: "Daily Traffic Reached",
    sub: "Vehicles + pedestrians across the corridor",
    value: (
      <>
        <CountUp to={35000} />–<CountUp to={55000} />+
      </>
    ),
  },
  {
    label: "Brand Recall Through Repetition",
    sub: "Average commuter sees your ad multiple times daily",
    value: "High",
  },
  {
    label: "Commuter & Foot Traffic Exposure",
    sub: "CBD inbound · Airport outbound · Langas hub",
    value: "Prime",
  },
] as const;

const STATIC_BULLETS = [
  "One static image, days at a time",
  "Limited to daylight visibility",
  "Print cycles, no real-time updates",
  "Fades into surroundings",
];

const LED_BULLETS = [
  "Motion captures attention",
  "Multiple exposures daily",
  "Real-time content updates",
  "Cuts through day & night",
];

export default function HomePage() {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMG.heroBillboard}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.95) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 80% at 80% 30%, rgba(237,179,71,0.18), transparent 60%)",
            }}
          />
        </div>

        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 pb-20 md:pb-28 pt-32 w-full">
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-9">
              <Reveal>
                <div className="eyebrow flex items-center gap-3 mb-6">
                  <span className="w-10 h-px bg-[#EDB347]" />
                  <span>Eldoret · Kenya · LED Outdoor</span>
                </div>
              </Reveal>
              <Reveal delay={120} slow>
                <h1 className="font-serif text-[44px] sm:text-[48px] md:text-[92px] lg:text-[112px] leading-[0.98] tracking-[-0.02em] font-bold">
                  Connecting
                  <br />
                  <span className="accent-italic">brands</span> to community.
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-7 text-[17px] md:text-[20px] text-white/70 max-w-2xl leading-[1.5]">
                  Eldoret&apos;s premier LED billboard advertising platform. Put
                  your brand where it can&apos;t be ignored.
                </p>
              </Reveal>
              <Reveal delay={340}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="btn-gold rounded-full px-7 py-4 text-[14px] font-semibold"
                  >
                    Book a Slot →
                  </Link>
                  <Link
                    href="/billboard"
                    className="btn-ghost rounded-full px-7 py-4 text-[14px] font-medium"
                  >
                    View Our Billboard
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="md:col-span-3 hidden md:block">
              <Reveal delay={400} slow>
                <div className="border-l border-white/20 pl-5">
                  <div className="text-[42px] font-serif leading-none">35K+</div>
                  <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/55">
                    Daily impressions
                  </div>
                  <div className="mt-6 text-[42px] font-serif leading-none">
                    24/7
                  </div>
                  <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/55">
                    Always on
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/40">
          <span>Scroll</span>
          <span className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-white/8 py-6 overflow-hidden bg-black">
        <div className="flex marquee-track whitespace-nowrap">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex items-center gap-12 pr-12 font-serif text-[32px] md:text-[42px] text-white/30"
            >
              {MARQUEE_ITEMS.map((item, j) => (
                <span key={j} className="flex items-center gap-12">
                  <span>{item}</span>
                  <span className="text-[#EDB347]">★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* WHY LED */}
      <section className="relative py-24 md:py-32 lines-bg">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Static vs. LED"
            headline={
              <>
                Static is seen.
                <br />
                <span className="accent-italic">LED is remembered.</span>
              </>
            }
            sub="A printed billboard fades into the background. A bright, moving screen breaks through — every single hour, all day, every day."
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-6 md:gap-8">
            <Reveal>
              <div
                className="card rounded-2xl p-8 md:p-10 h-full relative overflow-hidden grain"
                style={{ background: "#0a0a0a" }}
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="eyebrow text-white/40">Static Billboard</div>
                  <div className="text-white/30 text-xs">— the old way</div>
                </div>
                <h3 className="font-serif text-[36px] md:text-[44px] leading-[1.05] text-white/55 line-through decoration-[#EDB347]/60 decoration-2">
                  Seen once.
                  <br />
                  Easily forgotten.
                </h3>
                <ul className="mt-10 space-y-3 text-white/45">
                  {STATIC_BULLETS.map((t, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="mt-2 w-3 h-px bg-white/30 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="card-gold rounded-2xl p-8 md:p-10 h-full relative overflow-hidden grain">
                <div className="flex items-center justify-between mb-8">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-black/70 font-semibold">
                    LED Billboard
                  </div>
                  <div className="text-black/50 text-xs font-medium">
                    — the Kwetu way
                  </div>
                </div>
                <h3 className="font-serif text-[36px] md:text-[44px] leading-[1.05] text-black font-bold">
                  Dynamic. Bright.
                  <br />
                  Impossible to ignore.
                </h3>
                <ul className="mt-10 space-y-3 text-black/85">
                  {LED_BULLETS.map((t, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-[14.5px] font-medium"
                    >
                      <span className="mt-2 w-3 h-px bg-black shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image
            src={IMG.trafficNight}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/85" />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
            <SectionHeader
              eyebrow="Daily Impact"
              headline={
                <>
                  Numbers that{" "}
                  <span className="accent-italic">deliver</span> results.
                </>
              }
            />
            <Reveal delay={200}>
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#EDB347] flex items-center gap-3">
                <span className="dot" />
                <span>Measured weekly</span>
              </div>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-white/8 border border-white/8 rounded-2xl overflow-hidden">
            {STATS.map((s, i) => (
              <Reveal key={i} delay={i * 100} className="bg-black p-8 md:p-10">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[#EDB347] mb-6">
                  0{i + 1}
                </div>
                <div className="stat-num text-[44px] md:text-[58px] text-white leading-none">
                  {s.value}
                </div>
                <div className="mt-5 font-serif text-[20px] text-white">
                  {s.label}
                </div>
                <div className="mt-3 text-sm text-white/55 leading-relaxed">
                  {s.sub}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-14 text-center font-serif text-[28px] md:text-[36px] text-white/85">
              <span className="text-[#EDB347]">Visibility today.</span> Sales
              tomorrow.
            </div>
          </Reveal>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Our Partners"
            headline={
              <>
                Who we <span className="accent-italic">work</span> with.
              </>
            }
            sub="We partner with businesses and organisations that want to be seen and remembered."
          />

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-5">
            {PARTNERS.map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer">
                  <Image
                    src={c.img}
                    alt={c.label}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="img-overlay-strong" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="text-[11px] tracking-[0.22em] text-white/60">
                      {c.num}
                    </div>
                    <div>
                      <div className="font-serif text-[24px] md:text-[26px] text-white leading-tight">
                        {c.label}
                      </div>
                      <div className="mt-3 h-px bg-[#EDB347]/60 w-8 group-hover:w-full transition-all duration-500" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="mt-12 text-center text-[15px] tracking-wider text-white/55">
              Your industry. Your message.{" "}
              <span className="text-[#EDB347]">Our screen.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <GoldStrip
        text={
          <>
            Limited slots available —{" "}
            <em className="not-italic font-serif">book your space today.</em>
          </>
        }
        ctaLabel="Get in Touch"
        ctaHref="/contact"
      />
    </div>
  );
}
