import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { useLang } from '../i18n';
import { CONTACT } from '../data/content';
import { Accent, Kicker, Reveal, Title } from './ui';

const relatedServices: Record<string, string[]> = {
  event: ['events'],
  exhibition: ['events'],
  activation: ['events', 'advertising'],
};

export function Work({ onPlan }: { onPlan: (ids: string[]) => void }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const item = open !== null ? t.work.items[open] : null;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="work" className="bg-night-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Kicker>{t.work.kicker}</Kicker>
            <Title>
              {t.work.title1} <Accent>{t.work.titleAccent}</Accent>
            </Title>
            <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">{t.work.lead}</p>
          </Reveal>

          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t.work.viewMore}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.work.items.map((w, i) => (
            <Reveal key={w.id} delay={i * 100}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-start"
                aria-label={`${w.category} — ${w.client}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
                  <img
                    src={w.image}
                    alt={`${w.category} — ${w.client}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-950/80 via-transparent to-transparent" />
                  <span className="absolute top-4 start-4 rounded-full bg-night-950/70 px-3 py-1 text-xs font-semibold text-gold backdrop-blur">
                    {w.category}
                  </span>
                  <span className="absolute bottom-4 end-4 grid h-11 w-11 place-items-center rounded-full bg-white text-night-950 transition duration-300 group-hover:scale-110">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                  {w.client}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                  {w.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {w.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* case study */}
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-night-800 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute top-4 end-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-night-950/70 text-white backdrop-blur transition hover:bg-night-950"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={item.image}
              alt={`${item.category} — ${item.client}`}
              className="max-h-[40vh] w-full object-cover"
            />
            <div className="p-6 sm:p-9">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                <span>{item.category}</span>
                <span className="text-white/30">·</span>
                <span>{item.client}</span>
                <span className="text-white/30">·</span>
                <span className="text-white/50">{item.sector}</span>
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {item.title}
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                    {t.work.labels.challenge}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{item.challenge}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                    {t.work.labels.approach}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{item.approach}</p>
                </div>
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-white/45">
                {t.work.labels.deliverables}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {item.deliverables.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-sm text-white/85"
                  >
                    <Check className="h-3.5 w-3.5 text-gold" />
                    {d}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => {
                  onPlan(relatedServices[item.id] ?? []);
                  setOpen(null);
                }}
                className="btn-grad mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5"
              >
                {t.work.modalCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
