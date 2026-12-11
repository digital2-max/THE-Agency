import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n';
import { assets } from '../data/content';
import { Accent, Kicker, Reveal, Title } from './ui';

export function Clients() {
  const { t } = useLang();

  return (
    <section id="clients" className="grid-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker light>{t.clients.kicker}</Kicker>
          <Title light>
            {t.clients.title1} <Accent warm>{t.clients.titleAccent}</Accent>
          </Title>
          <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">{t.clients.lead}</p>
        </Reveal>

        <Reveal
          delay={80}
          className="mt-10 overflow-hidden rounded-3xl border border-ink/10 shadow-xl"
        >
          <img
            src={assets.partners}
            alt={t.clients.stripAlt}
            className="block h-auto w-full"
            loading="lazy"
          />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {t.clients.partners.map((p, i) => (
            <Reveal
              key={p.name}
              delay={(i % 5) * 60}
              className="rounded-2xl border border-ink/12 bg-white/80 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-display text-base font-bold text-ink">{p.name}</h3>
              <span className="mt-2 inline-block rounded-full bg-ink/8 px-2.5 py-0.5 text-[11px] font-semibold text-ink/70">
                {p.sector}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const engageServices: Record<string, string[]> = {
  launch: ['branding'],
  growth: ['content', 'digital'],
  partner: ['branding', 'content', 'digital', 'pr', 'events', 'advertising', 'gifts'],
};

export function Engage({ onSelect }: { onSelect: (ids: string[]) => void }) {
  const { t } = useLang();

  return (
    <section className="bg-night-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker>{t.engage.kicker}</Kicker>
          <Title>
            {t.engage.title1} <Accent>{t.engage.titleAccent}</Accent>
          </Title>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">{t.engage.lead}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {t.engage.items.map((it, i) => (
            <Reveal
              key={it.id}
              delay={i * 90}
              className={`relative flex flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-1.5 ${
                it.popular
                  ? 'border-2 border-gold/60 bg-gradient-to-b from-night-700 to-night-800 shadow-[0_30px_80px_-30px_rgba(245,185,66,.35)]'
                  : 'border border-white/10 bg-white/5'
              }`}
            >
              {it.popular && (
                <span className="btn-grad absolute -top-3.5 start-8 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                  {t.engage.popular}
                </span>
              )}
              <h3 className="font-display text-2xl font-bold text-white">{it.name}</h3>
              <p className="mt-2 font-serif text-xl italic text-gold">{it.tagline}</p>
              <p className="mt-3 text-white/70">{it.desc}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {it.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-white/85 sm:text-base">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() => onSelect(engageServices[it.id] ?? [])}
                className={`mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition ${
                  it.popular
                    ? 'btn-grad hover:-translate-y-0.5'
                    : 'border border-white/25 text-white hover:bg-white/10'
                }`}
              >
                {t.engage.cta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
