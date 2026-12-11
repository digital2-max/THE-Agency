import { useLang } from '../i18n';
import { Accent, Kicker, Reveal, Title } from './ui';

export function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="bg-night-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker>{t.process.kicker}</Kicker>
          <Title>
            {t.process.title1} <Accent>{t.process.titleAccent}</Accent>
          </Title>
          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">{t.process.lead}</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {t.process.steps.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 80}
              className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:border-white/25"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold to-flame font-display text-sm font-bold text-night-950">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 mb-4 text-sm leading-relaxed text-white/65 sm:text-base">{s.text}</p>
              <div className="mt-auto border-t border-white/10 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/40">
                  {t.process.youGet}
                </p>
                <p className="mt-1 text-sm font-semibold text-gold">{s.get}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
