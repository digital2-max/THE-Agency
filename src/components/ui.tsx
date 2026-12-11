import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Building2,
  Clapperboard,
  Gift,
  Megaphone,
  Palette,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export const icons: Record<string, LucideIcon> = {
  palette: Palette,
  clapperboard: Clapperboard,
  trending: TrendingUp,
  megaphone: Megaphone,
  sparkles: Sparkles,
  billboard: Building2,
  gift: Gift,
};

/** Fades content in when it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`rv ${inView ? 'in' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/** Small label above section titles. */
export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className={`mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${
        light ? 'text-ink/70' : 'text-gold'
      }`}
    >
      <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-teal-light via-flame to-gold" />
      {children}
    </div>
  );
}

/** Section heading. */
export function Title({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <h2
      className={`font-display text-4xl font-bold sm:text-5xl lg:text-6xl ${
        light ? 'text-ink' : 'text-cream'
      }`}
    >
      {children}
    </h2>
  );
}

/** Italic serif accent word used inside headings. */
export function Accent({ children, warm = false }: { children: ReactNode; warm?: boolean }) {
  return (
    <span className={`font-serif text-[1.1em] font-normal italic ${warm ? 'gt-warm' : 'gt'}`}>
      {children}
    </span>
  );
}
