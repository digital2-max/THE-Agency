import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n';
import { Accent, Kicker, Reveal, Title, icons } from './ui';

export function Services({ onSelect }: { onSelect: (ids: string[]) => void }) {
  const { t } = useLang();
  const items = t.services.items;
  const [active, setActive] = useState(0);
  const current = items[active];
  const Icon = icons[current.icon];

  return (
    <section id="services" className="relative bg-night-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Kicker>{t.services.kicker}</Kicker>
          <Title>
            {t.services.title1} <Accent>{t.services.titleAccent}</Accent>
          </Title>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {t.services.lead}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* service list */}
          <Reveal className="min-w-0 -mx-4 px-4 lg:col-span-5 lg:mx-0 lg:px-0">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {items.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={on}
                    onClick={(e) => {
                      setActive(i);
                      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' });
                    }}
                    onMouseEnter={() => setActive(i)}
                    className={`group flex shrink-0 items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-start transition lg:w-full ${
                      on
                        ? 'border-white/25 bg-white/10'
                        : 'border-white/8 bg-transparent hover:border-white/15 hover:bg-white/5'
                    }`}
                  >
                    <span className={`font-display text-sm font-bold ${on ? 'gt' : 'text-white/40'}`}>
                      {s.num}
                    </span>
                    <span
                      className={`font-display text-base font-semibold sm:text-lg ${
                        on ? 'text-white' : 'text-white/65'
                      }`}
                    >
                      {s.title}
                    </span>
                    <ArrowRight
                      className={`ms-auto hidden h-4 w-4 transition lg:block rtl:rotate-180 ${
                        on ? 'text-gold' : 'text-white/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* detail panel */}
          <div className="min-w-0 lg:col-span-7 lg:sticky lg:top-28">
            <article
              key={current.id}
              className="overflow-hidden rounded-3xl border border-white/12 bg-night-800"
            >
              <div className="relative h-56 overflow-hidden sm:h-72">
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-800 via-night-800/30 to-transparent" />
                <div className="absolute bottom-4 start-5 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-night-900/70 backdrop-blur">
                    <Icon className="h-6 w-6 text-gold" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-white/30">
                    {current.num}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-9">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-2 font-serif text-xl italic text-gold sm:text-2xl">
                  {current.tagline}
                </p>
                <p className="mt-4 leading-relaxed text-white/75">{current.desc}</p>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                  {t.services.capsLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.caps.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelect([current.id])}
                  className="btn-grad mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5"
                >
                  {t.services.cta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Egypt market snapshot — shows the agency researches before it recommends. */
export function MarketPulse() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden bg-night-950 py-16 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-teal/20 via-transparent to-flame/20"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker>{t.market.kicker}</Kicker>
          <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl lg:text-5xl">
            {t.market.title}
          </h2>
          <p className="mt-4 leading-relaxed text-white/70">{t.market.lead}</p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {t.market.stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur"
            >
              <p className="gt font-display text-2xl font-extrabold sm:text-[1.75rem] xl:text-3xl">
                {s.value}
              </p>
              <p className="mt-3 font-semibold text-white">{s.label}</p>
              <p className="mt-1.5 text-sm text-white/60">{s.note}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-white/40">{t.market.source}</p>
      </div>
    </section>
  );
}
