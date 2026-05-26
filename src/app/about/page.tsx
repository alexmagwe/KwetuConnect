import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { GoldStrip } from "@/components/gold-strip";
import { IMG } from "@/lib/images";

const REASONS = [
  {
    t: "Local Market Expertise",
    d: "Born in Eldoret. We know the corridors, commuter patterns, and which messages land in this market.",
  },
  {
    t: "Strategic Premium Locations",
    d: "Our screen sits on Eldoret's busiest corridor — CBD-bound, Airport-bound, Langas hub.",
  },
  {
    t: "High-Impact LED Technology",
    d: "Bright, sharp, motion-capable display. Daylight legible. Always on.",
  },
  {
    t: "Affordable & Flexible Packages",
    d: "From entry-level to dominant — there is a tier that fits your campaign and your budget.",
  },
  {
    t: "Personalised Client Service",
    d: "You speak to humans who care about your campaign's outcome, not a ticket queue.",
  },
  {
    t: "Creative Support Included",
    d: "Motion and still ad design available — we can get your campaign live fast.",
  },
];

const AUDIENCES = [
  { label: "Local Residents", sub: "CBD & Estates", img: IMG.residents },
  { label: "Peri-Urban", sub: "Outbound County Residents", img: IMG.periurban },
  { label: "Transit Traffic", sub: "Highway & Commuters", img: IMG.highway },
  { label: "Active Farmers", sub: "Bread Basket of Kenya", img: IMG.farmers },
  { label: "Airport Travelers", sub: "Eldoret Intl. Airport", img: IMG.airport },
];

export default function AboutPage() {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image src={IMG.citySkyline} alt="" fill sizes="100vw" className="object-cover" />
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
            <div className="eyebrow mb-6">About Us</div>
          </Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[64px] md:text-[88px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              Eldoret is growing.
              <br />
              <span className="accent-italic">Visibility</span> is not.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 text-[17px] md:text-[19px] text-white/65 max-w-3xl leading-[1.6]">
              Eldoret is transforming into a regional economic hub — with rapid
              urban expansion, increasing vehicle and foot traffic, and a critical
              gap in quality digital advertising. Brands are competing, but not
              standing out.{" "}
              <span className="text-white">
                Kwetu Connect exists to change that.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="py-24 md:py-28 bg-black border-y border-white/8">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-6 md:gap-8">
          <Reveal>
            <div className="card rounded-2xl p-10 md:p-14 h-full relative overflow-hidden">
              <div className="flex items-center justify-between mb-10">
                <div className="font-serif text-[15px] text-[#EDB347] tracking-wide">
                  Our Mission
                </div>
                <div className="w-10 h-10 rounded-full grid place-items-center border border-[#EDB347]/40">
                  <span className="text-[#EDB347] text-lg">→</span>
                </div>
              </div>
              <h3 className="font-serif text-[28px] md:text-[36px] leading-[1.15]">
                To <span className="accent-italic">connect</span> businesses and
                communities through bold, high-impact LED advertising in strategic
                locations across Eldoret and beyond.
              </h3>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div
              className="card rounded-2xl p-10 md:p-14 h-full relative overflow-hidden"
              style={{ background: "linear-gradient(160deg,#1a1208,#000)" }}
            >
              <div className="flex items-center justify-between mb-10">
                <div className="font-serif text-[15px] text-[#EDB347] tracking-wide">
                  Our Vision
                </div>
                <div className="w-10 h-10 rounded-full grid place-items-center border border-[#EDB347]/40">
                  <span className="text-[#EDB347] text-lg">★</span>
                </div>
              </div>
              <h3 className="font-serif text-[28px] md:text-[36px] leading-[1.15]">
                To become the most{" "}
                <span className="accent-italic">trusted</span> outdoor advertising
                partner in the North Rift region — enabling every brand, local or
                national, to command attention.
              </h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 md:py-32 lines-bg">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Why Kwetu"
            headline={
              <>
                Five reasons brands
                <br />
                <span className="accent-italic">choose us.</span>
              </>
            }
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REASONS.map((c, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card rounded-2xl p-8 h-full group">
                  <div className="flex items-center justify-between mb-8">
                    <div className="font-serif text-[#EDB347] text-[42px] leading-none">
                      0{i + 1}
                    </div>
                    <div className="w-7 h-7 rounded-full grid place-items-center border border-white/20 group-hover:border-[#EDB347] group-hover:rotate-45 transition-all">
                      <span className="text-[#EDB347] text-xs">✓</span>
                    </div>
                  </div>
                  <h4 className="font-serif text-[22px] md:text-[24px] leading-tight">
                    {c.t}
                  </h4>
                  <p className="mt-4 text-[14.5px] text-white/60 leading-[1.6]">
                    {c.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCES */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Audience Reach"
            headline={
              <>
                Who sees
                <br />
                <span className="accent-italic">your brand?</span>
              </>
            }
            sub="We target high-value audiences every day — across multiple touchpoints and demographics."
          />

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-5 gap-4">
            {AUDIENCES.map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="group relative aspect-[3/5] rounded-2xl overflow-hidden">
                  <Image
                    src={c.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 20vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="img-overlay-strong" />
                  <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-end">
                    <div className="font-serif text-[20px] md:text-[22px] leading-tight">
                      {c.label}
                    </div>
                    <div className="mt-1.5 text-[11.5px] tracking-wide text-white/60">
                      {c.sub}
                    </div>
                    <div className="mt-4 h-px bg-[#EDB347]/60 w-6 group-hover:w-full transition-all duration-500" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="mt-14 text-center font-serif text-[28px] md:text-[36px]">
              One screen.{" "}
              <span className="text-[#EDB347] italic">Diverse</span> reach.
              Maximum impact.
            </div>
          </Reveal>
        </div>
      </section>

      <GoldStrip
        text={
          <>
            Ready to be the brand that{" "}
            <em className="not-italic font-serif">cannot be ignored?</em>
          </>
        }
        ctaLabel="Talk to Us"
        ctaHref="/contact"
      />
    </div>
  );
}
