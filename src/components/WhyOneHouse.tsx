import { Check, FileCheck2, ShieldCheck, Target, Users } from 'lucide-react';
import { useLang } from '../i18n';
import { Accent, Kicker, Reveal, Title } from './ui';

const commitmentIcons = [FileCheck2, Users, Target, ShieldCheck];

export function WhyOneHouse() {
  const { t } = useLang();
  const c = t.compare;

  return (
    <section id="why" className="grid-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <Kicker light>{c.kicker}</Kicker>
          <Title light>
            {c.title1} <Accent warm>{c.titleAccent}</Accent>
          </Title>
          <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">{c.lead}</p>
        </Reveal>

        {/* Desktop / tablet: comparison table */}
        <Reveal
          delay={80}
          className="mt-12 hidden overflow-hidden rounded-3xl border border-ink/15 bg-white/85 shadow-sm sm:block"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse">
              <thead>
                <tr>
                  <th className="w-[18%] p-5" />
                  <th className="w-[26%] p-5 text-start font-display text-sm font-bold text-ink/50">
                    {c.colA}
                  </th>
                  <th className="w-[26%] p-5 text-start font-display text-sm font-bold text-ink/50">
                    {c.colB}
                  </th>
                  <th className="w-[30%] bg-ink p-5 text-start font-display text-sm font-bold text-gold">
                    {c.colUs}
                  </th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.label} className="border-t border-ink/10">
                    <th
                      scope="row"
                      className="p-5 text-start align-top font-display text-base font-bold text-ink"
                    >
                      {r.label}
                    </th>
                    <td className="p-5 align-top text-sm leading-relaxed text-ink/65 sm:text-base">
                      {r.a}
                    </td>
                    <td className="p-5 align-top text-sm leading-relaxed text-ink/65 sm:text-base">
                      {r.b}
                    </td>
                    <td className="bg-ink p-5 align-top text-sm leading-relaxed font-medium text-cream sm:text-base">
                      <span className="flex gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-gold" />
                        {r.us}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile: stacked cards */}
        <div className="mt-10 space-y-4 sm:hidden">
          {c.rows.map((r, i) => (
            <Reveal key={r.label} delay={i * 50} className="rounded-2xl border border-ink/15 bg-white/85 p-5">
              <h4 className="font-display text-lg font-bold text-ink">{r.label}</h4>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed">
                <div className="rounded-xl bg-ink p-3.5 text-cream">
                  <span className="mb-1 block text-[11px] font-semibold text-gold">{c.colUs}</span>
                  {r.us}
                </div>
                <p className="text-ink/65">
                  <span className="me-1.5 font-semibold text-ink/45">{c.colA}:</span>
                  {r.a}
                </p>
                <p className="text-ink/65">
                  <span className="me-1.5 font-semibold text-ink/45">{c.colB}:</span>
                  {r.b}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Commitments */}
        <div className="mt-20">
          <Reveal className="max-w-2xl">
            <Kicker light>{c.commitmentsKicker}</Kicker>
            <h3 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {c.commitmentsTitle1} <Accent warm>{c.commitmentsTitleAccent}</Accent>
            </h3>
            <p className="mt-3 text-ink/75">{c.commitmentsLead}</p>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.commitments.map((m, i) => {
              const Icon = commitmentIcons[i];
              return (
                <Reveal
                  key={m.title}
                  delay={i * 80}
                  className="rounded-3xl bg-ink p-6 text-cream transition duration-300 hover:-translate-y-1.5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                    <Icon className="h-5 w-5 text-gold" />
                  </span>
                  <h4 className="mt-5 font-display text-lg font-bold">{m.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">{m.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
