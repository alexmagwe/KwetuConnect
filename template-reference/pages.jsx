// pages.jsx — 5 pages for Kwetu Connect

// ── Unsplash imagery ─────────────────────────────────────────────────────
const IMG = {
  heroBillboard: 'https://images.unsplash.com/photo-1572177812156-58036aae439c?auto=format&fit=crop&w=2200&q=80',
  nightCity:     'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=2200&q=80',
  billboardNight:'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=2000&q=80',
  citySkyline:   'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2200&q=80',
  trafficNight:  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2200&q=80',
  retail:        'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1200&q=80',
  realestate:    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  school:        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
  events:        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  residents:     'https://images.unsplash.com/photo-1517630800677-932d836ab680?auto=format&fit=crop&w=1200&q=80',
  periurban:     'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=1200&q=80',
  highway:       'https://images.unsplash.com/photo-1546484959-f9a381d1330d?auto=format&fit=crop&w=1200&q=80',
  farmers:       'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
  airport:       'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
  mockup1:       'https://images.unsplash.com/photo-1601933470928-c4019319fb05?auto=format&fit=crop&w=1600&q=80',
  mockup2:       'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=1600&q=80',
};

// ═══════════════════════════════════════════════════════════════════════
// HOME
// ═══════════════════════════════════════════════════════════════════════
function HomePage({ onNav }) {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.heroBillboard} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.95) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 80% at 80% 30%, rgba(237,179,71,0.18), transparent 60%)' }} />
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
                <h1 className="font-serif text-[44px] sm:text-[64px] md:text-[92px] lg:text-[112px] leading-[0.98] tracking-[-0.02em] font-bold">
                  Connecting<br/>
                  <span className="accent-italic">brands</span> to community.
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-7 text-[17px] md:text-[20px] text-white/70 max-w-2xl leading-[1.5]">
                  Eldoret's premier LED billboard advertising platform. Put your brand where it can't be ignored.
                </p>
              </Reveal>
              <Reveal delay={340}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button onClick={() => onNav('contact')} className="btn-gold rounded-full px-7 py-4 text-[14px] font-semibold">
                    Book a Slot →
                  </button>
                  <button onClick={() => onNav('billboard')} className="btn-ghost rounded-full px-7 py-4 text-[14px] font-medium">
                    View Our Billboard
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="md:col-span-3 hidden md:block">
              <Reveal delay={400} slow>
                <div className="border-l border-white/20 pl-5">
                  <div className="text-[42px] font-serif leading-none">35K+</div>
                  <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/55">Daily impressions</div>
                  <div className="mt-6 text-[42px] font-serif leading-none">24/7</div>
                  <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-white/55">Always on</div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/40">
          <span>Scroll</span>
          <span className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* Marquee taglines */}
      <section className="border-y border-white/8 py-6 overflow-hidden bg-black">
        <div className="flex marquee-track whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 pr-12 font-serif text-[32px] md:text-[42px] text-white/30">
              <span>Local focus.</span>
              <span className="text-[#EDB347]">★</span>
              <span>Global reach.</span>
              <span className="text-[#EDB347]">★</span>
              <span>One screen.</span>
              <span className="text-[#EDB347]">★</span>
              <span>Maximum impact.</span>
              <span className="text-[#EDB347]">★</span>
              <span>Visibility today.</span>
              <span className="text-[#EDB347]">★</span>
              <span>Sales tomorrow.</span>
              <span className="text-[#EDB347]">★</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHY LED */}
      <section className="relative py-24 md:py-32 lines-bg">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Static vs. LED"
            headline={<>Static is seen.<br/><span className="accent-italic">LED is remembered.</span></>}
            sub="A printed billboard fades into the background. A bright, moving screen breaks through — every single hour, all day, every day."
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Static card */}
            <Reveal>
              <div className="card rounded-2xl p-8 md:p-10 h-full relative overflow-hidden grain" style={{ background: '#0a0a0a' }}>
                <div className="flex items-center justify-between mb-8">
                  <div className="eyebrow text-white/40">Static Billboard</div>
                  <div className="text-white/30 text-xs">— the old way</div>
                </div>
                <h3 className="font-serif text-[36px] md:text-[44px] leading-[1.05] text-white/55 line-through decoration-[#EDB347]/60 decoration-2">
                  Seen once.<br/>Easily forgotten.
                </h3>
                <ul className="mt-10 space-y-3 text-white/45">
                  {['One static image, days at a time','Limited to daylight visibility','Print cycles, no real-time updates','Fades into surroundings'].map((t,i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="mt-2 w-3 h-px bg-white/30 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* LED card */}
            <Reveal delay={120}>
              <div className="card-gold rounded-2xl p-8 md:p-10 h-full relative overflow-hidden grain">
                <div className="flex items-center justify-between mb-8">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-black/70 font-semibold">LED Billboard</div>
                  <div className="text-black/50 text-xs font-medium">— the Kwetu way</div>
                </div>
                <h3 className="font-serif text-[36px] md:text-[44px] leading-[1.05] text-black font-bold">
                  Dynamic. Bright.<br/>Impossible to ignore.
                </h3>
                <ul className="mt-10 space-y-3 text-black/85">
                  {['Motion captures attention','Multiple exposures daily','Real-time content updates','Cuts through day & night'].map((t,i) => (
                    <li key={i} className="flex items-start gap-3 text-[14.5px] font-medium">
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
          <img src={IMG.trafficNight} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/85" />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
            <SectionHeader
              eyebrow="Daily Impact"
              headline={<>Numbers that <span className="accent-italic">deliver</span> results.</>}
            />
            <Reveal delay={200}>
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#EDB347] flex items-center gap-3">
                <span className="dot" />
                <span>Measured weekly</span>
              </div>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-white/8 border border-white/8 rounded-2xl overflow-hidden">
            {[
              { v: <><CountUp to={35000} />–<CountUp to={55000} />+</>, label: 'Daily Traffic Reached', sub: 'Vehicles + pedestrians across the corridor' },
              { v: 'High', label: 'Brand Recall Through Repetition', sub: 'Average commuter sees your ad multiple times daily' },
              { v: 'Prime', label: 'Commuter & Foot Traffic Exposure', sub: 'CBD inbound · Airport outbound · Langas hub' },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 100} className="bg-black p-8 md:p-10">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[#EDB347] mb-6">0{i+1}</div>
                <div className="stat-num text-[44px] md:text-[58px] text-white leading-none">{s.v}</div>
                <div className="mt-5 font-serif text-[20px] text-white">{s.label}</div>
                <div className="mt-3 text-sm text-white/55 leading-relaxed">{s.sub}</div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-14 text-center font-serif text-[28px] md:text-[36px] text-white/85">
              <span className="text-[#EDB347]">Visibility today.</span> Sales tomorrow.
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            eyebrow="Our Partners"
            headline={<>Who we <span className="accent-italic">work</span> with.</>}
            sub="We partner with businesses and organisations that want to be seen and remembered."
          />

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: 'Retail & Supermarkets', img: IMG.retail, num: '01' },
              { label: 'Real Estate Developers', img: IMG.realestate, num: '02' },
              { label: 'Schools & Colleges', img: IMG.school, num: '03' },
              { label: 'Events & Promotions', img: IMG.events, num: '04' },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer">
                  <img src={c.img} alt={c.label}
                       className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <div className="img-overlay-strong" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="text-[11px] tracking-[0.22em] text-white/60">{c.num}</div>
                    <div>
                      <div className="font-serif text-[24px] md:text-[26px] text-white leading-tight">{c.label}</div>
                      <div className="mt-3 h-px bg-[#EDB347]/60 w-8 group-hover:w-full transition-all duration-500" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="mt-12 text-center text-[15px] tracking-wider text-white/55">
              Your industry. Your message. <span className="text-[#EDB347]">Our screen.</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GOLD CTA STRIP */}
      <GoldStrip
        text={<>Limited slots available — <em className="not-italic font-serif">book your space today.</em></>}
        ctaLabel="Get in Touch"
        onClick={() => onNav('contact')}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════════════════════════════════════
function AboutPage({ onNav }) {
  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src={IMG.citySkyline} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.95))' }} />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal><div className="eyebrow mb-6">About Us</div></Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[64px] md:text-[88px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              Eldoret is growing.<br/>
              <span className="accent-italic">Visibility</span> is not.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 text-[17px] md:text-[19px] text-white/65 max-w-3xl leading-[1.6]">
              Eldoret is transforming into a regional economic hub — with rapid urban expansion, increasing vehicle and foot traffic, and a critical gap in quality digital advertising. Brands are competing, but not standing out. <span className="text-white">Kwetu Connect exists to change that.</span>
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
                <div className="font-serif text-[15px] text-[#EDB347] tracking-wide">Our Mission</div>
                <div className="w-10 h-10 rounded-full grid place-items-center border border-[#EDB347]/40">
                  <span className="text-[#EDB347] text-lg">→</span>
                </div>
              </div>
              <h3 className="font-serif text-[28px] md:text-[36px] leading-[1.15]">
                To <span className="accent-italic">connect</span> businesses and communities through bold, high-impact LED advertising in strategic locations across Eldoret and beyond.
              </h3>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card rounded-2xl p-10 md:p-14 h-full relative overflow-hidden" style={{ background: 'linear-gradient(160deg,#1a1208,#000)' }}>
              <div className="flex items-center justify-between mb-10">
                <div className="font-serif text-[15px] text-[#EDB347] tracking-wide">Our Vision</div>
                <div className="w-10 h-10 rounded-full grid place-items-center border border-[#EDB347]/40">
                  <span className="text-[#EDB347] text-lg">★</span>
                </div>
              </div>
              <h3 className="font-serif text-[28px] md:text-[36px] leading-[1.15]">
                To become the most <span className="accent-italic">trusted</span> outdoor advertising partner in the North Rift region — enabling every brand, local or national, to command attention.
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
            headline={<>Five reasons brands<br/><span className="accent-italic">choose us.</span></>}
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { t: 'Local Market Expertise', d: 'Born in Eldoret. We know the corridors, commuter patterns, and which messages land in this market.' },
              { t: 'Strategic Premium Locations', d: 'Our screen sits on Eldoret\'s busiest corridor — CBD-bound, Airport-bound, Langas hub.' },
              { t: 'High-Impact LED Technology', d: 'Bright, sharp, motion-capable display. Daylight legible. Always on.' },
              { t: 'Affordable & Flexible Packages', d: 'From entry-level to dominant — there is a tier that fits your campaign and your budget.' },
              { t: 'Personalised Client Service', d: 'You speak to humans who care about your campaign\'s outcome, not a ticket queue.' },
              { t: 'Creative Support Included', d: 'Motion and still ad design available — we can get your campaign live fast.' },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card rounded-2xl p-8 h-full group">
                  <div className="flex items-center justify-between mb-8">
                    <div className="font-serif text-[#EDB347] text-[42px] leading-none">0{i+1}</div>
                    <div className="w-7 h-7 rounded-full grid place-items-center border border-white/20 group-hover:border-[#EDB347] group-hover:rotate-45 transition-all">
                      <span className="text-[#EDB347] text-xs">✓</span>
                    </div>
                  </div>
                  <h4 className="font-serif text-[22px] md:text-[24px] leading-tight">{c.t}</h4>
                  <p className="mt-4 text-[14.5px] text-white/60 leading-[1.6]">{c.d}</p>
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
            headline={<>Who sees<br/><span className="accent-italic">your brand?</span></>}
            sub="We target high-value audiences every day — across multiple touchpoints and demographics."
          />

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: 'Local Residents', sub: 'CBD & Estates', img: IMG.residents },
              { label: 'Peri-Urban', sub: 'Outbound County Residents', img: IMG.periurban },
              { label: 'Transit Traffic', sub: 'Highway & Commuters', img: IMG.highway },
              { label: 'Active Farmers', sub: 'Bread Basket of Kenya', img: IMG.farmers },
              { label: 'Airport Travelers', sub: 'Eldoret Intl. Airport', img: IMG.airport },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="group relative aspect-[3/5] rounded-2xl overflow-hidden">
                  <img src={c.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <div className="img-overlay-strong" />
                  <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-end">
                    <div className="font-serif text-[20px] md:text-[22px] leading-tight">{c.label}</div>
                    <div className="mt-1.5 text-[11.5px] tracking-wide text-white/60">{c.sub}</div>
                    <div className="mt-4 h-px bg-[#EDB347]/60 w-6 group-hover:w-full transition-all duration-500" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="mt-14 text-center font-serif text-[28px] md:text-[36px]">
              One screen. <span className="text-[#EDB347] italic">Diverse</span> reach. Maximum impact.
            </div>
          </Reveal>
        </div>
      </section>

      <GoldStrip
        text={<>Ready to be the brand that <em className="not-italic font-serif">cannot be ignored?</em></>}
        ctaLabel="Talk to Us"
        onClick={() => onNav('contact')}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// SERVICES
// ═══════════════════════════════════════════════════════════════════════
function ServicesPage({ onNav }) {
  const tiers = [
    { name: 'Platinum / Prime', freq: 'Every loop', hourly: '60+', best: 'Dominant brands seeking maximum screen presence', badge: 'Most Popular' },
    { name: 'Premium',          freq: 'Every loop', hourly: '60',  best: 'High-frequency brand building campaigns', badge: null },
    { name: 'Standard',         freq: 'Every 2 loops', hourly: '30', best: 'Consistent, sustained brand awareness', badge: null },
    { name: 'Basic',            freq: 'Every 3 loops', hourly: '15', best: 'Entry-level or local advertisers', badge: null },
  ];

  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <img src={IMG.billboardNight} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.95))' }} />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal><div className="eyebrow mb-6">Services & Packages</div></Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[60px] md:text-[84px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              High-impact LED<br/>in <span className="accent-italic">strategic</span> locations.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 text-[17px] md:text-[19px] text-white/65 max-w-3xl leading-[1.55]">
              Flexible advertising packages designed for businesses of every size — from local shops making their first impression to national brands amplifying their presence in the North Rift.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PACKAGE TIERS */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow mb-4 flex items-center gap-2"><span className="dot"/><span>Choose your tier</span></div>
              <h2 className="font-serif text-[36px] md:text-[52px] leading-[1.05]">
                Four ways to be<br/><span className="accent-italic">on screen.</span>
              </h2>
            </div>
            <div className="text-sm text-white/55 max-w-sm leading-relaxed">
              All tiers include creative review. Contact us for a custom quote tailored to your campaign goals.
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tiers.map((t, i) => {
              const featured = t.badge != null;
              return (
                <Reveal key={t.name} delay={i * 90}>
                  <div className={'rounded-2xl p-7 md:p-8 h-full relative flex flex-col ' + (featured ? 'card-gold text-black' : 'card')}>
                    {featured && (
                      <div className="absolute -top-3 left-7 bg-black text-[#EDB347] text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full font-semibold border border-[#EDB347]/40">
                        ★ {t.badge}
                      </div>
                    )}
                    <div className={'text-[11px] tracking-[0.22em] uppercase mb-6 ' + (featured ? 'text-black/70' : 'text-white/45')}>
                      Tier 0{i+1}
                    </div>
                    <h3 className={'font-serif text-[28px] md:text-[32px] leading-tight ' + (featured ? 'text-black font-bold' : 'text-white')}>
                      {t.name}
                    </h3>

                    <div className="mt-8 space-y-4">
                      <div className={'flex items-baseline justify-between border-b pb-3 ' + (featured ? 'border-black/15' : 'border-white/10')}>
                        <div className={'text-[12.5px] tracking-wide ' + (featured ? 'text-black/60' : 'text-white/55')}>Loop frequency</div>
                        <div className={'text-[13.5px] font-semibold ' + (featured ? 'text-black' : 'text-white')}>{t.freq}</div>
                      </div>
                      <div className={'flex items-baseline justify-between border-b pb-3 ' + (featured ? 'border-black/15' : 'border-white/10')}>
                        <div className={'text-[12.5px] tracking-wide ' + (featured ? 'text-black/60' : 'text-white/55')}>Appearances / hour</div>
                        <div className={'font-serif text-[28px] leading-none ' + (featured ? 'text-black' : 'text-white')}>{t.hourly}</div>
                      </div>
                    </div>

                    <div className="mt-7 grow">
                      <div className={'text-[11px] tracking-[0.18em] uppercase mb-2 ' + (featured ? 'text-black/60' : 'text-white/45')}>Best for</div>
                      <p className={'text-[14px] leading-[1.55] ' + (featured ? 'text-black/85' : 'text-white/75')}>
                        {t.best}
                      </p>
                    </div>

                    <button
                      onClick={() => onNav('contact')}
                      className={'mt-8 rounded-full px-5 py-3 text-[13px] font-semibold transition-colors ' + (featured ? 'bg-black text-white hover:bg-white hover:text-black' : 'bg-white text-black hover:bg-[#EDB347]')}
                    >
                      Request a Quote →
                    </button>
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
                Restricted industries (Politics, Betting) are on a fixed-rate package. Custom packages are also available — <span className="text-white">contact us for details.</span>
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
            headline={<>Custom builds &<br/><span className="accent-italic">creative</span> support.</>}
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="card rounded-2xl p-10 md:p-12 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full" style={{ background: 'radial-gradient(circle, rgba(237,179,71,0.18), transparent 70%)' }} />
                <div className="relative">
                  <div className="font-serif text-[#EDB347] text-[60px] leading-none">+</div>
                  <h3 className="font-serif text-[30px] md:text-[36px] mt-4 leading-tight">Custom packages</h3>
                  <p className="mt-5 text-white/65 leading-[1.6] text-[15.5px]">
                    Have a unique campaign requirement? We'll build a package around your goals, timeline, and budget. Multi-month, geo-targeted bursts, product launches — all welcome.
                  </p>
                  <button onClick={() => onNav('contact')} className="mt-8 text-[#EDB347] text-sm tracking-wide hover:text-white transition-colors inline-flex items-center gap-2 group">
                    Discuss your campaign <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="card rounded-2xl p-10 md:p-12 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full" style={{ background: 'radial-gradient(circle, rgba(237,179,71,0.18), transparent 70%)' }} />
                <div className="relative">
                  <div className="font-serif text-[#EDB347] text-[60px] leading-none">▶</div>
                  <h3 className="font-serif text-[30px] md:text-[36px] mt-4 leading-tight">Motion & still ad design</h3>
                  <p className="mt-5 text-white/65 leading-[1.6] text-[15.5px]">
                    Need your creative done? Our team offers motion and still ad design services to get your campaign live fast — bold, on-screen-ready, optimised for LED.
                  </p>
                  <button onClick={() => onNav('contact')} className="mt-8 text-[#EDB347] text-sm tracking-wide hover:text-white transition-colors inline-flex items-center gap-2 group">
                    Brief our creative team <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GoldStrip
        text={<>Not sure which tier? <em className="not-italic font-serif">We'll advise you.</em></>}
        ctaLabel="Request a Quote"
        onClick={() => onNav('contact')}
      />
    </div>
  );
}

Object.assign(window, { HomePage, AboutPage, ServicesPage, IMG });
