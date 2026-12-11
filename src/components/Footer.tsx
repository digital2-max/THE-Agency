import { useLang } from '../i18n';
import { CONTACT, assets } from '../data/content';
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons';

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const nav = [
    ['#home', 'Home'],
    ['#services', t.nav.services],
    ['#why', t.nav.why],
    ['#process', t.nav.process],
    ['#work', t.nav.work],
    ['#clients', t.nav.clients],
    ['#team', t.nav.team],
    ['#faq', t.nav.faq],
  ];

  const socials = [
    { href: CONTACT.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: CONTACT.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: CONTACT.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  ];

  const heading = 'text-xs font-semibold uppercase tracking-[0.2em] text-gold';
  const link = 'text-sm text-white/70 transition hover:text-white';

  return (
    <footer className="border-t border-white/10 bg-night-950 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" aria-label="THE — House of Excellence">
              <img src={assets.logoWhite} alt="THE — House of Excellence" className="h-16 w-auto" />
            </a>
            <p className="mt-4 font-serif text-2xl italic text-gold">{t.footer.tagline}</p>
            <p className="mt-1 text-sm text-white/60">{t.footer.sub}</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className={heading}>{t.footer.navTitle}</h4>
            <ul className="mt-4 space-y-2.5">
              {nav.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className={heading}>{t.footer.servicesTitle}</h4>
            <ul className="mt-4 space-y-2.5">
              {t.services.items.map((s) => (
                <li key={s.id}>
                  <a href="#services" className={link}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className={heading}>{t.footer.contactTitle}</h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className={link}
                >
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  @theagency.360
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  THE.360agency
                </a>
              </li>
              <li className="text-sm text-white/50">{t.footer.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45">
          <span>
            © {year} THE House of Excellence. {t.footer.rights}
          </span>
          <span dir="ltr">Vision to Reality · 360°</span>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  const { t } = useLang();

  return (
    <a
      href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.wa.quick)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.wa.floating}
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 font-semibold text-[#04141e] shadow-[0_10px_30px_rgba(0,0,0,.45)] transition hover:-translate-y-1"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm sm:inline">{t.wa.floating}</span>
    </a>
  );
}
