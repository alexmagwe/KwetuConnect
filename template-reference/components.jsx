// components.jsx — shared building blocks for Kwetu Connect site

// ─── Logo ────────────────────────────────────────────────────────────────
function Logo({ size = 36, dark = false, compact = false }) {
  return (
    <a href="#/" className="flex items-center gap-2.5 group" onClick={(e) => { e.preventDefault(); window.__nav('home'); }}>
      <div
        className="grid place-items-center rounded-md transition-transform group-hover:rotate-[-4deg]"
        style={{
          width: size, height: size,
          background: 'linear-gradient(160deg,#EDB347 0%,#A97316 65%, #7a5410 100%)',
          boxShadow: '0 4px 18px rgba(237,179,71,0.18), inset 0 1px 0 rgba(255,255,255,.25)'
        }}
      >
        <span className="font-serif font-black text-black" style={{ fontSize: size * 0.58, lineHeight: 1, marginTop: -2 }}>K</span>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-serif font-bold text-white tracking-tight" style={{ fontSize: 15.5 }}>Kwetu Connect</div>
          <div className="text-[10px] tracking-[0.22em] uppercase mt-1" style={{ color: 'rgba(237,179,71,0.85)' }}>Advertising</div>
        </div>
      )}
    </a>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────
function Navbar({ current, onNav }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  React.useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  const items = [
    { id: 'home',      label: 'Home' },
    { id: 'about',     label: 'About' },
    { id: 'services',  label: 'Services' },
    { id: 'billboard', label: 'Billboard' },
    { id: 'contact',   label: 'Contact' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.45)',
        backdropFilter: 'blur(14px) saturate(140%)',
        WebkitBackdropFilter: 'blur(14px) saturate(140%)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
        <Logo size={36} />

        <nav className="hidden md:flex items-center gap-1">
          {items.map((it) => (
            <a
              key={it.id}
              href={'#/' + it.id}
              onClick={(e) => { e.preventDefault(); onNav(it.id); }}
              className="relative px-4 py-2 text-[13.5px] tracking-wide transition-colors"
              style={{ color: current === it.id ? '#EDB347' : 'rgba(255,255,255,0.85)' }}
            >
              {it.label}
              {current === it.id && (
                <span className="absolute left-4 right-4 -bottom-0.5 h-px" style={{ background: '#EDB347' }} />
              )}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a className="text-[12.5px] text-white/60 hover:text-white transition-colors" href="tel:+254757642224">+254 757 642 224</a>
          <button
            className="btn-gold rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-wide"
            onClick={() => onNav('contact')}
          >
            Book a Slot →
          </button>
        </div>

        {/* Mobile */}
        <button className="md:hidden w-10 h-10 grid place-items-center rounded-full border border-white/15"
                onClick={() => setOpen(!open)} aria-label="menu">
          <div className="flex flex-col gap-[5px]">
            <span className={'block h-px w-5 bg-white transition-transform ' + (open ? 'translate-y-[3px] rotate-45' : '')} />
            <span className={'block h-px w-5 bg-white transition-opacity ' + (open ? 'opacity-0' : '')} />
            <span className={'block h-px w-5 bg-white transition-transform ' + (open ? '-translate-y-[3px] -rotate-45' : '')} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={'md:hidden fixed inset-x-0 top-[72px] bottom-0 transition-opacity duration-300 ' + (open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')}
        style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(20px)' }}
      >
        <div className="px-6 pt-6 pb-10 flex flex-col gap-1">
          {items.map((it, i) => (
            <a
              key={it.id} href={'#/' + it.id}
              onClick={(e) => { e.preventDefault(); onNav(it.id); setOpen(false); }}
              className="py-4 border-b border-white/8 flex items-center justify-between"
              style={{ color: current === it.id ? '#EDB347' : '#fff' }}
            >
              <span className="font-serif text-2xl">{it.label}</span>
              <span className="text-xs text-white/40">0{i + 1}</span>
            </a>
          ))}
          <button
            className="btn-gold rounded-full px-5 py-3.5 mt-8 text-sm font-semibold"
            onClick={() => { onNav('contact'); setOpen(false); }}
          >
            Book a Slot →
          </button>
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

// ─── Footer ──────────────────────────────────────────────────────────────
function Footer({ onNav }) {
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
              Eldoret's premier LED billboard advertising platform — putting brands where they can't be ignored.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-5">Quick Links</div>
            <ul className="space-y-3">
              {[['home','Home'],['about','About'],['services','Services'],['billboard','Billboard'],['contact','Contact']].map(([id,label]) => (
                <li key={id}>
                  <a href={'#/' + id} onClick={(e) => { e.preventDefault(); onNav(id); }}
                     className="text-[14px] text-white/75 hover:text-[#EDB347] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-5">Contact</div>
            <ul className="space-y-3 text-[14px]">
              <li><a href="tel:+254757642224" className="text-white/75 hover:text-[#EDB347] transition-colors">+254 757 642 224</a></li>
              <li className="break-all"><a href="mailto:info@kwetuconnectadvertising.co.ke" className="text-white/75 hover:text-[#EDB347] transition-colors">info@kwetuconnectadvertising.co.ke</a></li>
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
          <div className="text-xs text-white/40 tracking-wide">© 2026 Kwetu Connect Advertising. All rights reserved.</div>
          <div className="text-xs text-white/40 tracking-[0.22em] uppercase">Visibility today · Sales tomorrow</div>
        </div>
      </div>
    </footer>
  );
}

// ─── Reveal-on-scroll ────────────────────────────────────────────────────
function Reveal({ children, className = '', delay = 0, slow = false, fast = false, as = 'div' }) {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { setSeen(true); io.disconnect(); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const Cmp = as;
  return (
    <Cmp ref={ref}
      className={'reveal ' + (slow ? 'reveal-slow ' : '') + (fast ? 'reveal-fast ' : '') + (seen ? 'in ' : '') + className}
      style={{ transitionDelay: delay + 'ms' }}>
      {children}
    </Cmp>
  );
}

// ─── Gold CTA strip ──────────────────────────────────────────────────────
function GoldStrip({ text, ctaLabel = 'Get in Touch', onClick }) {
  return (
    <section className="relative overflow-hidden">
      <div className="gold-grad relative">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="font-serif text-[28px] md:text-[40px] leading-[1.05] text-black font-bold max-w-3xl">
            {text}
          </div>
          <button
            onClick={onClick}
            className="bg-black text-white px-7 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-white hover:text-black transition-colors shrink-0"
          >
            {ctaLabel} →
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Section header ──────────────────────────────────────────────────────
function SectionHeader({ eyebrow, headline, sub, align = 'left' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={'max-w-3xl ' + alignCls}>
      {eyebrow && <Reveal><div className={'eyebrow mb-5 flex items-center gap-2 ' + (align === 'center' ? 'justify-center' : '')}>
        <span className="dot" /><span>{eyebrow}</span>
      </div></Reveal>}
      <Reveal delay={80}>
        <h2 className="font-serif text-[40px] md:text-[58px] leading-[1.02] tracking-[-0.015em]">
          {headline}
        </h2>
      </Reveal>
      {sub && <Reveal delay={160}><p className="mt-5 text-[16.5px] md:text-[18px] text-white/65 max-w-2xl leading-[1.55]">{sub}</p></Reveal>}
    </div>
  );
}

// ─── Animated count-up stat ──────────────────────────────────────────────
function CountUp({ to, suffix = '', duration = 1800 }) {
  const ref = React.useRef(null);
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(to * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

Object.assign(window, {
  Logo, Navbar, Footer, Reveal, GoldStrip, SectionHeader, CountUp
});
