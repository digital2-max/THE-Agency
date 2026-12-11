import { useEffect, useState } from 'react';
import { ArrowRight, Globe, Menu, X } from 'lucide-react';
import { useLang } from '../i18n';
import { assets } from '../data/content';

export function Navbar() {
  const { t, lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = [
    ['#services', t.nav.services],
    ['#why', t.nav.why],
    ['#process', t.nav.process],
    ['#work', t.nav.work],
    ['#clients', t.nav.clients],
    ['#team', t.nav.team],
    ['#faq', t.nav.faq],
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[min(1200px,calc(100%-24px))]">
        <nav
          aria-label="Main"
          className={`flex items-center justify-between gap-3 rounded-full py-2 ps-5 pe-2 transition-all duration-300 ${
            scrolled || open
              ? 'border border-white/12 bg-night-900/85 shadow-[0_10px_40px_-15px_rgba(0,0,0,.6)] backdrop-blur-xl'
              : 'border border-transparent'
          }`}
        >
          <a href="#home" aria-label="THE — House of Excellence" className="shrink-0">
            <img src={assets.logoWhite} alt="THE — House of Excellence" className="h-9 w-auto sm:h-10" />
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="block rounded-full px-3.5 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 px-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Globe className="h-4 w-4 text-gold" />
              {t.nav.switch}
            </button>

            <a
              href="#contact"
              className="btn-grad hidden min-h-10 items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition hover:-translate-y-0.5 sm:inline-flex"
            >
              {t.nav.cta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? t.nav.close : t.nav.menu}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-night-950/96 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pt-28 pb-10">
          <ul className="space-y-1">
            {links.map(([href, label], i) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 rounded-2xl px-3 py-3 font-display text-2xl font-bold text-white transition hover:bg-white/8"
                >
                  <span className="text-xs font-semibold text-gold">0{i + 1}</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-grad flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold"
            >
              {t.nav.cta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </a>
            <button
              type="button"
              onClick={toggle}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white"
            >
              <Globe className="h-4 w-4 text-gold" />
              {t.nav.switch}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/** Thin reading-progress bar at the very top of the page. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-teal-light via-flame to-gold"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
