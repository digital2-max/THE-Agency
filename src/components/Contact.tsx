import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { CONTACT } from '../data/content';
import { Accent, Kicker, Reveal, Title } from './ui';
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons';

const NOT_SURE = 'not-sure';

const inputCls =
  'w-full rounded-xl border border-white/15 bg-night-900 px-4 py-3 text-white placeholder:text-white/30 transition focus:border-gold';
const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60';

export function Contact({
  selected,
  setSelected,
}: {
  selected: string[];
  setSelected: (ids: string[]) => void;
}) {
  const { t, lang } = useLang();
  const f = t.contact.form;

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleService = (id: string) => {
    if (id === NOT_SURE) {
      setSelected(selected.includes(NOT_SURE) ? [] : [NOT_SURE]);
      return;
    }
    const base = selected.filter((s) => s !== NOT_SURE);
    setSelected(base.includes(id) ? base.filter((s) => s !== id) : [...base, id]);
  };

  const message = useMemo(() => {
    const sep = lang === 'ar' ? '، ' : ', ';
    const names = selected
      .map((id) => (id === NOT_SURE ? f.notSure : t.services.items.find((s) => s.id === id)?.title))
      .filter(Boolean) as string[];

    const lines: string[] = [f.hello];
    const intro = [f.iAm, name.trim(), company.trim() ? `${f.from} ${company.trim()}` : '']
      .filter(Boolean)
      .join(' ');
    if (name.trim() || company.trim()) lines.push(intro);
    if (names.length) lines.push(`${f.interested}: ${names.join(sep)}`);
    if (goal) lines.push(`${f.goalLine}: ${goal}`);
    if (budget) lines.push(`${f.budgetLine}: ${budget}`);
    if (timeline) lines.push(`${f.timelineLine}: ${timeline}`);
    if (phone.trim()) lines.push(`${f.phoneLine}: ${phone.trim()}`);
    if (notes.trim()) lines.push(notes.trim());
    return lines.join('\n');
  }, [lang, t, f, selected, name, company, goal, budget, timeline, phone, notes]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError(f.required);
      return;
    }
    setError('');
    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard unavailable
    }
  };

  const chipCls = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition ${
      on ? 'border-gold bg-gold text-night-950' : 'border-white/20 text-white/80 hover:bg-white/10'
    }`;

  return (
    <section id="contact" className="relative overflow-hidden bg-night-900 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal/15 via-transparent to-flame/15"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* left: context + direct channels */}
          <Reveal className="lg:col-span-5">
            <Kicker>{t.contact.kicker}</Kicker>
            <Title>
              {t.contact.title1} <Accent>{t.contact.titleAccent}</Accent>
            </Title>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              {t.contact.lead}
            </p>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-display text-lg font-bold text-white">{t.contact.nextTitle}</h3>
              <ol className="mt-4 space-y-3">
                {t.contact.next.map((n, i) => (
                  <li key={n} className="flex gap-3 text-white/80">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 font-display text-xs font-bold text-gold">
                      {i + 1}
                    </span>
                    {n}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-lg font-bold text-white">{t.contact.direct.title}</h3>
              <p className="mt-2 text-sm text-white/65">{t.contact.direct.text}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.wa.quick)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25d366] px-4 py-2.5 text-sm font-semibold text-[#04141e] transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={`tel:+${CONTACT.whatsapp}`}
                  dir="ltr"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <InstagramIcon className="h-4 w-4 text-gold" />
                  {t.contact.direct.instagram}
                </a>
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <FacebookIcon className="h-4 w-4 text-gold" />
                  {t.contact.direct.facebook}
                </a>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <LinkedinIcon className="h-4 w-4 text-gold" />
                  {t.contact.direct.linkedin}
                </a>
              </div>
            </div>
          </Reveal>

          {/* right: brief builder */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={submit}
              className="scheme-dark rounded-3xl border border-white/12 bg-night-800 p-6 shadow-2xl sm:p-9"
            >
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{f.title}</h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className={labelCls}>{f.name} *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={f.namePh}
                    autoComplete="name"
                    className={inputCls}
                  />
                </label>
                <label className="block">
                  <span className={labelCls}>{f.company}</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={f.companyPh}
                    autoComplete="organization"
                    className={inputCls}
                  />
                </label>
                <label className="block">
                  <span className={labelCls}>{f.phone} *</span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={f.phonePh}
                    autoComplete="tel"
                    className={inputCls}
                  />
                </label>
              </div>

              <fieldset className="mt-6">
                <legend className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  {f.services}{' '}
                  <span className="font-normal normal-case text-white/35">— {f.servicesHint}</span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.services.items.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={selected.includes(s.id)}
                      onClick={() => toggleService(s.id)}
                      className={chipCls(selected.includes(s.id))}
                    >
                      {s.title}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-pressed={selected.includes(NOT_SURE)}
                    onClick={() => toggleService(NOT_SURE)}
                    className={chipCls(selected.includes(NOT_SURE))}
                  >
                    {f.notSure}
                  </button>
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className={labelCls}>{f.goal}</span>
                  <select value={goal} onChange={(e) => setGoal(e.target.value)} className={inputCls}>
                    <option value="">—</option>
                    {f.goalOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className={labelCls}>{f.budget}</span>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">—</option>
                    {f.budgetOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className={labelCls}>{f.timeline}</span>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">—</option>
                    {f.timelineOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-4 block">
                <span className={labelCls}>{f.notes}</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={f.notesPh}
                  className={`${inputCls} resize-y`}
                />
              </label>

              <div className="mt-6 rounded-2xl border border-white/10 bg-night-900/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                  {f.preview}
                </p>
                <pre className="mt-2 font-sans text-sm leading-relaxed whitespace-pre-wrap text-white/75">
                  {message}
                </pre>
              </div>

              {error && (
                <p role="alert" className="mt-4 text-sm font-medium text-flame">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="btn-grad inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {f.submit}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-teal-light" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? f.copied : f.copy}
                </button>
              </div>

              <p className="mt-4 text-xs text-white/45">{f.note}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
