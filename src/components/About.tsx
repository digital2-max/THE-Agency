import { useLang } from '../i18n';
import { assets } from '../data/content';
import { Accent, Kicker, Reveal, Title } from './ui';

export function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="grid-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Kicker light>{a.kicker}</Kicker>
          <Title light>
            {a.title1} <Accent warm>{a.titleAccent}</Accent>
          </Title>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <blockquote className="font-serif text-2xl leading-[1.3] italic sm:text-3xl lg:text-[2.15rem]">
              {a.quote}
            </blockquote>
            <p className="mt-6 text-base leading-relaxed text-ink/80 sm:text-lg">{a.body}</p>
            <p className="mt-4 text-base leading-relaxed text-ink/80">{a.body2}</p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-ink/15 pt-6">
              {a.pillars.map((p) => (
                <div key={p.title}>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-ink sm:text-base">
                    {p.title}
                  </p>
                  <p className="mt-1 text-sm text-ink/70">{p.text}</p>
                </div>
              ))}
            </div>

            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/15 pt-5">
              {a.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/50">
                    {f.label}
                  </dt>
                  <dd className="font-display text-base font-bold text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -inset-3 -rotate-1 rounded-3xl border-2 border-flame/50" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={assets.aboutTeam}
                  alt={a.imageCaption}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="mt-4 text-sm text-ink/60">{a.imageCaption}</p>
          </Reveal>
        </div>

        {/* Vision & mission */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-ink p-8 text-cream sm:p-10">
            <span className="font-display text-xs font-bold tracking-[0.2em] text-gold">01</span>
            <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{a.vision.title}</h3>
            <p className="mt-4 leading-relaxed text-cream/80">{a.vision.text}</p>
          </Reveal>
          <Reveal
            delay={100}
            className="rounded-3xl border-2 border-ink/15 bg-white/70 p-8 sm:p-10"
          >
            <span className="font-display text-xs font-bold tracking-[0.2em] text-flame">02</span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
              {a.mission.title}
            </h3>
            <p className="mt-4 leading-relaxed text-ink/80">{a.mission.text}</p>
          </Reveal>
        </div>

        {/* Why choose us */}
        <div className="mt-20">
          <Reveal>
            <Kicker light>{a.whyKicker}</Kicker>
            <h3 className="font-display text-3xl font-bold text-ink sm:text-4xl">{a.whyTitle}</h3>
            <p className="mt-3 max-w-2xl text-ink/75">{a.whyLead}</p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {a.why.map((w, i) => (
              <Reveal
                key={w.title}
                delay={i * 90}
                className="rounded-3xl border border-ink/15 bg-white/75 p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-gold to-flame font-display font-bold text-night-950">
                  0{i + 1}
                </span>
                <h4 className="mt-5 font-display text-xl font-bold text-ink">{w.title}</h4>
                <p className="mt-3 leading-relaxed text-ink/75">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
