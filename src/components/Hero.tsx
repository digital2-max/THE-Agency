import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n';
import { clientNames } from '../data/content';
import { Accent, icons } from './ui';

function Orbit() {
  const { t } = useLang();
  const items = t.services.items;

  return (
    <div className="mx-auto w-full max-w-[540px] p-6 sm:p-10">
      <div className="relative aspect-square w-full">
        <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-teal/50 via-flame/35 to-gold/35 blur-3xl" />

        {/* rings + circular text */}
        <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <path id="orbitPath" d="M100 100m-90 0a90 90 0 1 1 180 0a90 90 0 1 1-180 0" />
          </defs>
          <circle cx="100" cy="100" r="76" fill="none" stroke="rgba(255,255,255,.14)" strokeDasharray="1 4" />
          <circle cx="100" cy="100" r="58" fill="none" stroke="rgba(255,255,255,.08)" />
          <text
            fill="rgba(255,255,255,.6)"
            fontSize="6.4"
            fontWeight="600"
            style={{ letterSpacing: '2.2px' }}
          >
            <textPath href="#orbitPath" startOffset="0%">
              {t.hero.orbitText.repeat(2)}
            </textPath>
          </text>
        </svg>

        {/* service nodes */}
        <div className="spin-slow absolute inset-0">
          {items.map((s, i) => {
            const angle = ((-90 + (i * 360) / items.length) * Math.PI) / 180;
            const Icon = icons[s.icon];
            return (
              <div
                key={s.id}
                style={{ left: `${50 + 43 * Math.cos(angle)}%`, top: `${50 + 43 * Math.sin(angle)}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className="spin-rev flex items-center gap-1.5 rounded-full border border-white/20 bg-night-900/90 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white shadow-lg backdrop-blur sm:px-3 sm:text-xs">
                  <Icon className="h-3.5 w-3.5 text-gold" />
                  {s.short}
                </div>
              </div>
            );
          })}
        </div>

        {/* centre */}
        <div className="absolute inset-[27%] grid place-items-center rounded-full bg-gradient-to-br from-teal via-[#0d4f75] to-flame text-center shadow-[0_30px_80px_-20px_rgba(242,107,58,.65)] ring-1 ring-white/30">
          <div>
            <b className="block font-display text-3xl font-extrabold text-white sm:text-5xl">360°</b>
            <span className="mt-1 block px-3 text-[10px] font-medium text-white/90 sm:text-xs">
              {t.hero.centerSub}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useLang();

  return (
    <section id="home" className="relative overflow-hidden bg-night-950 pt-28 sm:pt-36">
      <div className="mesh absolute -inset-24" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.028)_1px,transparent_1px)] bg-[size:64px_64px]"
        aria-hidden="true"
      />
      <div className="noise pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night-950/30 via-transparent to-night-950"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <span
              className="rise inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur sm:text-sm"
              style={{ animationDelay: '80ms' }}
            >
              <i className="h-2 w-2 rounded-full bg-gold shadow-[0_0_0_4px_rgba(245,185,66,.25)]" />
              {t.hero.badge}
            </span>

            <h1
              className="rise mt-6 font-display text-5xl leading-[1.02] font-extrabold text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
              style={{ animationDelay: '220ms' }}
            >
              {t.hero.title1}
              <br />
              <Accent>{t.hero.titleAccent}</Accent>
            </h1>

            <p
              className="rise mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
              style={{ animationDelay: '380ms' }}
            >
              {t.hero.sub}
            </p>

            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '520ms' }}>
              <a
                href="#contact"
                className="btn-grad inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5"
              >
                {t.hero.cta1}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                {t.hero.cta2}
              </a>
            </div>

            <ul
              className="rise mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70"
              style={{ animationDelay: '640ms' }}
            >
              {t.hero.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise lg:col-span-5" style={{ animationDelay: '420ms' }}>
            <Orbit />
          </div>
        </div>

        {/* stats */}
        <dl
          className="rise mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-16 sm:grid-cols-4"
          style={{ animationDelay: '700ms' }}
        >
          {t.hero.stats.map((s) => (
            <div key={s.label} className="bg-night-900/90 px-5 py-6 backdrop-blur sm:px-7 sm:py-8">
              <dd className="gt font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">{s.value}</dd>
              <dt className="mt-2 text-sm text-white/65">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* client marquee */}
      <div className="relative mt-14 border-y border-white/10 bg-night-900/60 py-5 backdrop-blur">
        <p className="mb-3 px-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          {t.hero.trusted}
        </p>
        <div className="overflow-hidden" dir="ltr">
          <div className="animate-marquee">
            {[...clientNames, ...clientNames].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex items-center gap-10 pe-10 font-display text-lg font-semibold text-white/70 sm:text-xl"
              >
                {name}
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
