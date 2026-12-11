import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useLang } from '../i18n';
import { CONTACT } from '../data/content';
import { Accent, Kicker, Title } from './ui';
import { WhatsAppIcon } from './SocialIcons';

/**
 * Growth Check — Model A
 * Restored layout: two-column editorial intro on the left, quiz card on the right.
 */
export function GrowthCheckA({ onPlan }: { onPlan: (ids: string[]) => void }) {
  const { t } = useLang();
  const c = t.check;
  const questions = c.questions;
  const total = questions.length;

  const [answers, setAnswers] = useState<(number | undefined)[]>(() =>
    Array(total).fill(undefined),
  );
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const choose = (option: number) => {
    setAnswers((prev) => prev.map((answer, i) => (i === step ? option : answer)));
  };

  const next = () => {
    if (answers[step] === undefined) return;
    if (step < total - 1) setStep(step + 1);
    else setDone(true);
  };

  const back = () => {
    if (done) setDone(false);
    else if (step > 0) setStep(step - 1);
  };

  const restart = () => {
    setAnswers(Array(total).fill(undefined));
    setStep(0);
    setDone(false);
  };

  const score = answers.reduce<number>(
    (sum, answer, i) =>
      sum + (answer === undefined ? 0 : questions[i].options[answer].score),
    0,
  );

  const tier = c.tiers.find((item) => score >= item.min && score <= item.max) ?? c.tiers[0];

  const recommended = tier.services
    .map((id) => t.services.items.find((service) => service.id === id)?.title)
    .filter(Boolean) as string[];

  const waMessage = [
    c.waIntro,
    `${c.waScore}: ${score}/12 — ${tier.name}`,
    `${c.waAnswers}:`,
    ...questions.map(
      (question, i) => `${i + 1}. ${question.options[answers[i] ?? 0].label}`,
    ),
  ].join('\n');

  const stepLabel = c.step
    .replace('{n}', String(step + 1))
    .replace('{total}', String(total));

  const current = questions[step];

  return (
    <section id="check" className="relative overflow-hidden bg-night-950 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-teal/20 via-transparent to-flame/20"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial intro */}
          <div className="lg:col-span-5">
            <Kicker>{c.kicker}</Kicker>

            <Title>
              {c.title1} <Accent>{c.titleAccent}</Accent>
            </Title>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {c.lead}
            </p>

            <div className="mt-8 flex max-w-md gap-1.5" aria-hidden="true">
              {questions.map((question, i) => (
                <span
                  key={question.q}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    done || i < step
                      ? 'bg-gold'
                      : i === step
                        ? 'bg-gold/60'
                        : 'bg-white/15'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Quiz card */}
          <div className="min-w-0 lg:col-span-7">
            {!done ? (
              <div className="rounded-3xl border border-white/12 bg-night-800 p-6 shadow-2xl sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {stepLabel}
                </p>

                <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                  {current.q}
                </h3>

                <div className="mt-6 space-y-3">
                  {current.options.map((option, i) => {
                    const selected = answers[step] === i;

                    return (
                      <button
                        key={option.label}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => choose(i)}
                        className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-start transition ${
                          selected
                            ? 'border-gold bg-gold/15 text-white'
                            : 'border-white/15 text-white/80 hover:border-white/30 hover:bg-white/5'
                        }`}
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${
                            selected
                              ? 'border-gold bg-gold text-night-950'
                              : 'border-white/25'
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </span>
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={back}
                    disabled={step === 0}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                    {c.back}
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    disabled={answers[step] === undefined}
                    className="btn-grad inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-semibold transition hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-40"
                  >
                    {step === total - 1 ? c.seeResult : c.next}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-gold/40 bg-gradient-to-b from-night-700 to-night-800 p-6 shadow-2xl sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {c.resultLabel}
                </p>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="gt font-display text-5xl font-extrabold sm:text-6xl">
                    {score}
                  </span>
                  <span className="text-white/60">{c.scoreLabel}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  {tier.name}
                </h3>

                <p className="mt-2 leading-relaxed text-white/75">{tier.text}</p>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-white/45">
                  {c.recommended}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {recommended.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-grad inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {c.cta}
                  </a>

                  <a
                    href="#contact"
                    onClick={() => onPlan(tier.services)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    {c.brief}
                  </a>

                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex min-h-12 items-center gap-2 px-3 py-3 text-sm font-semibold text-white/60 transition hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {c.restart}
                  </button>
                </div>

                <p className="mt-4 text-xs text-white/45">{c.ctaNote}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
