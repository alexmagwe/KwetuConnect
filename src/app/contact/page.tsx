import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { IMG } from "@/lib/images";

export default function ContactPage() {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-12 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <Image src={IMG.heroBillboard} alt="" fill sizes="100vw" className="object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.95))",
            }}
          />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal>
            <div className="eyebrow mb-6">Get in Touch</div>
          </Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[60px] md:text-[88px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              Let&apos;s put your brand
              <br />
              <span className="accent-italic">on the map.</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 text-[17px] md:text-[19px] text-white/65 max-w-2xl leading-[1.55]">
              Ready to advertise? Fill in the form and the Kwetu Connect team
              will get back with a tailored package.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM + DETAILS */}
      <section className="py-12 md:py-20 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <div
                  className="rounded-3xl p-7 md:p-10 lg:p-12 border border-white/10"
                  style={{
                    background: "linear-gradient(160deg,#0a0a0a, #050505)",
                  }}
                >
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delay={120}>
                <div className="rounded-3xl p-7 md:p-9 border border-white/10 card-gold relative overflow-hidden grain">
                  <div className="eyebrow text-black/65 mb-4 flex items-center gap-2">
                    <span className="dot bg-black" />
                    <span>Direct Contact</span>
                  </div>
                  <div className="font-serif text-[26px] md:text-[30px] text-black font-bold leading-tight">
                    Prefer to call or write?
                  </div>
                  <div className="mt-7 space-y-5">
                    <a href="tel:+254757642224" className="block group">
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-black/55">
                        Phone
                      </div>
                      <div className="mt-1.5 font-serif text-[22px] text-black group-hover:underline">
                        +254 757 642 224
                      </div>
                    </a>
                    <a
                      href="mailto:info@kwetuconnectadvertising.co.ke"
                      className="block group"
                    >
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-black/55">
                        Email
                      </div>
                      <div className="mt-1.5 font-serif text-[18px] md:text-[20px] text-black group-hover:underline break-all">
                        info@kwetuconnectadvertising.co.ke
                      </div>
                    </a>
                    <div>
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-black/55">
                        Location
                      </div>
                      <div className="mt-1.5 font-serif text-[22px] text-black">
                        Eldoret, Kenya
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div
                  className="rounded-3xl overflow-hidden border border-white/10 relative"
                  style={{ height: 280 }}
                >
                  <iframe
                    title="Kwetu Connect Location"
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
                  <div className="absolute top-4 left-4 bg-black/85 backdrop-blur px-4 py-3 rounded-xl border border-white/10 pointer-events-none">
                    <div className="text-[10px] tracking-[0.22em] uppercase text-[#EDB347] mb-1">
                      Find Us
                    </div>
                    <div className="font-serif text-[15px] text-white leading-tight">
                      Kisumu Ndogo Rd · Langas Jct.
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="rounded-3xl p-6 md:p-7 border border-white/10 bg-white/[0.02]">
                  <div className="eyebrow mb-3">Hours</div>
                  <div className="space-y-2 text-[14px]">
                    <div className="flex justify-between">
                      <span className="text-white/55">Mon — Fri</span>
                      <span>8:00 — 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/55">Saturday</span>
                      <span>9:00 — 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/55">Sunday</span>
                      <span className="text-white/55">By appointment</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
