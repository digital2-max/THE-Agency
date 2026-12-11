import { useState } from 'react';
import { Plus, Quote } from 'lucide-react';
import { useLang } from '../i18n';
import { Accent, Kicker, Reveal, Title } from './ui';

export function Team() {
  const { t } = useLang();

  return (
    <section id="team" className="bg-night-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker>{t.team.kicker}</Kicker>
          <Title>
            {t.team.title1} <Accent>{t.team.titleAccent}</Accent>
          </Title>
          <p className="mt-4 text-base text-white/70 sm:text-lg">{t.team.lead}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.team.members.map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 70}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-white/25"
            >
              <div className="relative h-20 w-20">
                <span
                  className="absolute -inset-1 rounded-full bg-gradient-to-tr from-teal-light via-flame to-gold"
                  aria-hidden="true"
                />
                <span className="relative grid h-full w-full place-items-center rounded-full bg-night-900 font-display text-2xl font-bold text-white">
                  {m.initials}
                </span>
              </div>
              <span className="mt-5 inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
                {m.role}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">{m.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{m.bio}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Client testimonials. Stays hidden until real, approved quotes are added
 * to `voices.items` in src/data/content.ts.
 */
export function Voices() {
  const { t } = useLang();
  const v = t.voices;
  if (v.items.length === 0) return null;

  return (
    <section className="bg-night-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker>{v.kicker}</Kicker>
          <Title>
            {v.title1} <Accent>{v.titleAccent}</Accent>
          </Title>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {v.items.map((it, i) => (
            <Reveal
              key={`${it.name}-${i}`}
              delay={i * 90}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <Quote className="h-7 w-7 text-gold/60" />
              <blockquote className="mt-4 font-serif text-xl leading-relaxed italic text-white/90">
                “{it.quote}”
              </blockquote>
              <p className="mt-5 font-display font-bold text-white">{it.name}</p>
              <p className="text-sm text-white/55">{it.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="grid-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Kicker light>{t.faq.kicker}</Kicker>
          <Title light>
            {t.faq.title1} <Accent warm>{t.faq.titleAccent}</Accent>
          </Title>
        </Reveal>

        <Reveal delay={80} className="mt-10 divide-y divide-ink/15 overflow-hidden rounded-3xl border border-ink/15 bg-white/80">
          {t.faq.items.map((it, i) => {
            const on = open === i;
            return (
              <div key={it.q}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-start transition hover:bg-white"
                >
                  <span className="flex-1 font-display text-lg font-bold text-ink sm:text-xl">
                    {it.q}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20 transition duration-300 ${
                      on ? 'rotate-45 bg-ink text-cream' : 'text-ink'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-ink/75">{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
