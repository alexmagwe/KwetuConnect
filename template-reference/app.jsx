// app.jsx — main router + tweaks integration

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "headlineFont": "Playfair Display",
  "accent": "#EDB347"
}/*EDITMODE-END*/;

const FONT_OPTIONS = [
  { label: 'Playfair', value: 'Playfair Display' },
  { label: 'Fraunces', value: 'Fraunces' },
  { label: 'Instrument', value: 'Instrument Serif' },
  { label: 'Bricolage', value: 'Bricolage Grotesque' },
];

const ACCENT_OPTIONS = [
  '#EDB347', // bright gold (default)
  '#A97316', // burnt gold
  '#F5C56A', // pale gold
  '#D49A3A', // amber
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [page, setPage] = React.useState(() => {
    const h = window.location.hash.replace(/^#\//, '');
    return ['home','about','services','billboard','contact'].includes(h) ? h : 'home';
  });

  const nav = React.useCallback((id) => {
    setPage(id);
    window.location.hash = '/' + id;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, []);

  // Expose nav for Logo component
  React.useEffect(() => { window.__nav = nav; }, [nav]);

  React.useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace(/^#\//, '');
      if (['home','about','services','billboard','contact'].includes(h)) setPage(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Apply tweaks via CSS variables
  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--serif', `'${t.headlineFont}', Georgia, serif`);
    root.style.setProperty('--gold-2', t.accent);
  }, [t.headlineFont, t.accent]);

  const PAGES = {
    home:      <HomePage onNav={nav} />,
    about:     <AboutPage onNav={nav} />,
    services:  <ServicesPage onNav={nav} />,
    billboard: <BillboardPage onNav={nav} />,
    contact:   <ContactPage onNav={nav} />,
  };

  return (
    <div data-screen-label={page} className="min-h-screen bg-black">
      <Navbar current={page} onNav={nav} />
      <main key={page}>
        {PAGES[page]}
      </main>
      <Footer onNav={nav} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Typography" />
        <TweakRadio
          label="Headline font"
          value={t.headlineFont}
          options={FONT_OPTIONS}
          onChange={(v) => setTweak('headlineFont', v)}
        />
        <TweakSection label="Brand color" />
        <TweakColor
          label="Gold accent"
          value={t.accent}
          options={ACCENT_OPTIONS}
          onChange={(v) => setTweak('accent', v)}
        />
        <TweakSection label="Pages" />
        <div className="grid grid-cols-2 gap-1.5">
          {['home','about','services','billboard','contact'].map((id) => (
            <button key={id} onClick={() => nav(id)}
              className={'rounded-md px-2 py-1.5 text-[11px] capitalize transition ' +
                (page === id ? 'bg-[#29261b] text-[#EDB347]' : 'bg-black/5 hover:bg-black/10')}>
              {id}
            </button>
          ))}
        </div>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
