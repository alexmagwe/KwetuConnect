// pages-2.jsx — Billboard + Contact pages

// ═══════════════════════════════════════════════════════════════════════
// BILLBOARD
// ═══════════════════════════════════════════════════════════════════════
function BillboardPage({ onNav }) {
  const specs = [
    { label: 'Format',       value: 'LED Digital Billboard' },
    { label: 'Dimensions',   value: '492cm × 379cm' },
    { label: 'Location',     value: 'Kisumu Ndogo Rd, Near Langas Jct.' },
    { label: 'Visibility',   value: 'Inbound CBD · Outbound Airport · Langas' },
    { label: 'Daily Reach',  value: '35,000 – 55,000+ impressions' },
    { label: 'Availability', value: 'Slots Available — Book Now' },
  ];

  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.billboardNight} alt="" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.92))' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(50% 60% at 70% 40%, rgba(237,179,71,0.22), transparent 60%)' }} />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal><div className="eyebrow mb-6">Our Billboard</div></Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[60px] md:text-[88px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              One screen.<br/><span className="accent-italic">Strategically</span> placed.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 text-[17px] md:text-[19px] text-white/65 max-w-3xl leading-[1.6]">
              Positioned in the heart of Eldoret's busiest corridor — capturing traffic inbound to the CBD, outbound to Eldoret International Airport, and the Langas residential hub.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SPECS CARD */}
      <section className="pb-16 md:pb-20 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden border border-white/10" style={{ background: 'linear-gradient(160deg,#0a0a0a, #050505)' }}>
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-5 p-8 md:p-12 lg:p-14 flex flex-col justify-between">
                  <div>
                    <div className="eyebrow mb-5 flex items-center gap-2"><span className="dot"/><span>Live unit · 01</span></div>
                    <h3 className="font-serif text-[32px] md:text-[44px] leading-[1.05]">
                      Billboard<br/>specifications.
                    </h3>
                    <p className="mt-5 text-white/55 text-[15px] leading-[1.6] max-w-md">
                      A high-brightness, daylight-legible LED unit positioned for maximum dwell-time on both inbound and outbound traffic.
                    </p>
                  </div>
                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <button onClick={() => onNav('contact')} className="btn-gold rounded-full px-6 py-3.5 text-[13px] font-semibold">
                      Check Availability →
                    </button>
                    <button onClick={() => onNav('services')} className="btn-ghost rounded-full px-6 py-3.5 text-[13px]">
                      See Packages
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/8">
                  <div className="grid grid-cols-2">
                    {specs.map((s, i) => (
                      <div key={i} className={'p-7 md:p-9 ' + ((i % 2 === 0) ? 'border-r' : '') + ' ' + (i < 4 ? 'border-b' : '') + ' border-white/8'}>
                        <div className="text-[10.5px] tracking-[0.22em] uppercase text-white/45 mb-3">{s.label}</div>
                        <div className="font-serif text-[18px] md:text-[20px] text-white leading-tight">{s.value}</div>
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
            headline={<>See your brand<br/><span className="accent-italic">on screen.</span></>}
            sub="Real-world examples of how a campaign looks on our display."
          />

          <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-5">
            {[
              { src: IMG.mockup1, label: 'Daytime / inbound CBD', tag: 'Live mockup' },
              { src: IMG.mockup2, label: 'Evening / outbound airport', tag: 'Live mockup' },
            ].map((m, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="group relative aspect-[5/4] rounded-2xl overflow-hidden">
                  <img src={m.src} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="img-overlay-strong" />
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-[#EDB347]">{m.tag}</div>
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-white/55">0{i+1} / 02</div>
                    </div>
                    <div>
                      <div className="font-serif text-[24px] md:text-[28px] leading-tight">{m.label}</div>
                      <div className="mt-2 text-[13px] text-white/55">Replace with your brand creative.</div>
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
              <div className="eyebrow mb-4 flex items-center gap-2"><span className="dot"/><span>Find Us</span></div>
              <h2 className="font-serif text-[36px] md:text-[52px] leading-[1.05]">
                Billboard <span className="accent-italic">location.</span>
              </h2>
            </div>
            <div className="text-sm text-white/55 max-w-sm">
              0.4813° N, 35.2649° E · Kisumu Ndogo Rd, Eldoret. <span className="text-white">Near Langas Junction.</span>
            </div>
          </div>

          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-white/10 relative" style={{ height: 480 }}>
              <iframe
                title="Kwetu Connect Billboard Location"
                src="https://www.google.com/maps/embed/v1/place?q=0.4813143,35.2649463&zoom=15&key=AIzaSyA0s1a23OEt1ULkuKak1UYqcN8aGgXvGUk"
                width="100%" height="100%" style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.5)' }}
                loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Fallback overlay if map fails */}
              <div className="absolute top-5 left-5 bg-black/85 backdrop-blur px-5 py-4 rounded-xl border border-white/10 pointer-events-none">
                <div className="text-[10.5px] tracking-[0.22em] uppercase text-[#EDB347] mb-1.5">Billboard Pin</div>
                <div className="font-serif text-[18px] text-white leading-tight">Kisumu Ndogo Road</div>
                <div className="text-[12.5px] text-white/55 mt-1">Near Langas Junction · Eldoret</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PUT YOUR BRAND ON THE MAP */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-black border-t border-white/8">
        <div className="absolute inset-0 opacity-25">
          <img src={IMG.nightCity} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <SectionHeader
            align="center"
            eyebrow="The Opportunity"
            headline={<>Let's put your brand<br/><span className="accent-italic">on the map.</span></>}
          />

          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { t: 'Limited Slots Available', icon: '◔' },
              { t: 'Book Your Space Today',   icon: '◧' },
              { t: 'More Visibility, More Business', icon: '⚡' },
              { t: 'Let\'s Grow Together',    icon: '↗' },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="card rounded-2xl p-6 md:p-7 h-full text-center group">
                  <div className="w-12 h-12 mx-auto rounded-full grid place-items-center border border-[#EDB347]/40 text-[#EDB347] text-xl group-hover:bg-[#EDB347] group-hover:text-black transition-colors">
                    {c.icon}
                  </div>
                  <div className="mt-5 font-serif text-[17px] md:text-[18px] leading-tight">{c.t}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Reveal delay={300}>
              <button onClick={() => onNav('contact')} className="btn-gold rounded-full px-8 py-4 text-[14px] font-semibold">
                Book a Slot →
              </button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// CONTACT
// ═══════════════════════════════════════════════════════════════════════
function ContactPage({ onNav }) {
  const [form, setForm] = React.useState({
    name: '', company: '', phone: '', email: '', brief: '', package: '',
  });
  const [errors, setErrors] = React.useState({});
  const [submitting, setSubmitting] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your full name';
    if (!form.company.trim()) e.company = 'Please enter your company name';
    if (!form.phone.trim() || form.phone.replace(/\D/g,'').length < 7) e.phone = 'Enter a valid phone number';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.brief.trim() || form.brief.trim().length < 12) e.brief = 'Tell us a little about your campaign (min. 12 chars)';
    return e;
  };

  const set = (k) => (ev) => {
    const v = ev.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => { const n = {...er}; delete n[k]; return n; });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSent(true); }, 1100);
  };

  return (
    <div className="page-in">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-12 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <img src={IMG.heroBillboard} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.95))' }} />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8">
          <Reveal><div className="eyebrow mb-6">Get in Touch</div></Reveal>
          <Reveal delay={120} slow>
            <h1 className="font-serif text-[44px] sm:text-[60px] md:text-[88px] leading-[1.0] tracking-[-0.02em] font-bold max-w-5xl">
              Let's put your brand<br/>
              <span className="accent-italic">on the map.</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 text-[17px] md:text-[19px] text-white/65 max-w-2xl leading-[1.55]">
              Ready to advertise? Fill in the form and the Kwetu Connect team will get back with a tailored package.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM + DETAILS */}
      <section className="py-12 md:py-20 bg-black">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
            {/* FORM */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="rounded-3xl p-7 md:p-10 lg:p-12 border border-white/10" style={{ background: 'linear-gradient(160deg,#0a0a0a, #050505)' }}>
                  {sent ? (
                    <div className="py-12 text-center">
                      <div className="w-16 h-16 mx-auto rounded-full grid place-items-center bg-[#EDB347] text-black text-3xl font-serif">✓</div>
                      <h3 className="mt-6 font-serif text-[32px] md:text-[40px] leading-tight">Inquiry sent.</h3>
                      <p className="mt-4 text-white/65 max-w-md mx-auto">
                        Thanks {form.name.split(' ')[0]} — we'll be in touch within one business day with a tailored package for {form.company || 'your brand'}.
                      </p>
                      <button onClick={() => { setSent(false); setForm({ name:'', company:'', phone:'', email:'', brief:'', package:'' }); }}
                              className="mt-8 text-[#EDB347] hover:text-white text-sm tracking-wide transition-colors">
                        Send another inquiry →
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit} noValidate>
                      <div className="flex items-center justify-between mb-8">
                        <div>
                          <div className="eyebrow mb-2 flex items-center gap-2"><span className="dot"/><span>Inquiry Form</span></div>
                          <h2 className="font-serif text-[28px] md:text-[34px] leading-tight">Tell us about your campaign.</h2>
                        </div>
                        <div className="hidden md:block text-right text-[11px] tracking-[0.22em] uppercase text-white/40">
                          Avg. reply<br/><span className="text-[#EDB347] not-italic font-semibold">within 1 day</span>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="field-label">Full Name *</label>
                          <input type="text" className="field" value={form.name} onChange={set('name')} placeholder="Jane Wanjiru" />
                          {errors.name && <div className="field-err">{errors.name}</div>}
                        </div>
                        <div>
                          <label className="field-label">Company / Business *</label>
                          <input type="text" className="field" value={form.company} onChange={set('company')} placeholder="Acme Co." />
                          {errors.company && <div className="field-err">{errors.company}</div>}
                        </div>
                        <div>
                          <label className="field-label">Phone Number *</label>
                          <input type="tel" className="field" value={form.phone} onChange={set('phone')} placeholder="+254 ..." />
                          {errors.phone && <div className="field-err">{errors.phone}</div>}
                        </div>
                        <div>
                          <label className="field-label">Email Address *</label>
                          <input type="email" className="field" value={form.email} onChange={set('email')} placeholder="you@company.co.ke" />
                          {errors.email && <div className="field-err">{errors.email}</div>}
                        </div>
                      </div>

                      <div className="mt-5">
                        <label className="field-label">Preferred Package</label>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                          {['Platinum / Prime','Premium','Standard','Basic','Not Sure'].map((p) => (
                            <button type="button" key={p}
                              onClick={() => setForm((f) => ({ ...f, package: p === form.package ? '' : p }))}
                              className={'rounded-full px-3 py-2.5 text-[12px] font-medium border transition-colors ' +
                                (form.package === p
                                  ? 'bg-[#EDB347] text-black border-[#EDB347]'
                                  : 'border-white/15 text-white/75 hover:border-[#EDB347]/60 hover:text-white')}>
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5">
                        <label className="field-label">Campaign Brief *</label>
                        <textarea rows={5} className="field resize-none"
                          value={form.brief} onChange={set('brief')}
                          placeholder="Tell us about your product, campaign goal, and preferred duration." />
                        {errors.brief && <div className="field-err">{errors.brief}</div>}
                      </div>

                      <button type="submit" disabled={submitting}
                        className="mt-8 btn-gold rounded-full px-7 py-4 text-[14px] font-semibold disabled:opacity-60">
                        {submitting ? 'Sending…' : 'Send Inquiry →'}
                      </button>

                      <div className="mt-5 text-[12.5px] text-white/40 leading-relaxed max-w-md">
                        By submitting, you agree to be contacted by Kwetu Connect Advertising regarding your inquiry. No spam.
                      </div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            {/* DETAILS + MAP */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delay={120}>
                <div className="rounded-3xl p-7 md:p-9 border border-white/10 card-gold relative overflow-hidden grain">
                  <div className="eyebrow text-black/65 mb-4 flex items-center gap-2"><span className="dot bg-black"/><span>Direct Contact</span></div>
                  <div className="font-serif text-[26px] md:text-[30px] text-black font-bold leading-tight">
                    Prefer to call or write?
                  </div>
                  <div className="mt-7 space-y-5">
                    <a href="tel:+254757642224" className="block group">
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-black/55">Phone</div>
                      <div className="mt-1.5 font-serif text-[22px] text-black group-hover:underline">+254 757 642 224</div>
                    </a>
                    <a href="mailto:info@kwetuconnectadvertising.co.ke" className="block group">
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-black/55">Email</div>
                      <div className="mt-1.5 font-serif text-[18px] md:text-[20px] text-black group-hover:underline break-all">info@kwetuconnectadvertising.co.ke</div>
                    </a>
                    <div>
                      <div className="text-[10.5px] tracking-[0.22em] uppercase text-black/55">Location</div>
                      <div className="mt-1.5 font-serif text-[22px] text-black">Eldoret, Kenya</div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="rounded-3xl overflow-hidden border border-white/10 relative" style={{ height: 280 }}>
                  <iframe
                    title="Kwetu Connect Location"
                    src="https://www.google.com/maps/embed/v1/place?q=0.4813143,35.2649463&zoom=15&key=AIzaSyA0s1a23OEt1ULkuKak1UYqcN8aGgXvGUk"
                    width="100%" height="100%" style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.5)' }}
                    loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-4 left-4 bg-black/85 backdrop-blur px-4 py-3 rounded-xl border border-white/10 pointer-events-none">
                    <div className="text-[10px] tracking-[0.22em] uppercase text-[#EDB347] mb-1">Find Us</div>
                    <div className="font-serif text-[15px] text-white leading-tight">Kisumu Ndogo Rd · Langas Jct.</div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="rounded-3xl p-6 md:p-7 border border-white/10 bg-white/[0.02]">
                  <div className="eyebrow mb-3">Hours</div>
                  <div className="space-y-2 text-[14px]">
                    <div className="flex justify-between"><span className="text-white/55">Mon — Fri</span><span>8:00 — 18:00</span></div>
                    <div className="flex justify-between"><span className="text-white/55">Saturday</span><span>9:00 — 14:00</span></div>
                    <div className="flex justify-between"><span className="text-white/55">Sunday</span><span className="text-white/55">By appointment</span></div>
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

Object.assign(window, { BillboardPage, ContactPage });
