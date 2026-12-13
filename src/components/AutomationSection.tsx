import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, Brain, CalendarClock, GitBranch, KeyRound, Plug, Webhook, Workflow } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import type { Dictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/site';

interface AutomationSectionProps {
  locale: Locale;
  t: Dictionary['automation'];
  cta: Dictionary['ui']['automationCta'];
}

// One icon per card, in the same order as the dictionary items.
const icons = [Workflow, Brain, Bot, KeyRound, Webhook, GitBranch, CalendarClock, Plug];

export default function AutomationSection({ locale, t, cta }: AutomationSectionProps) {
  return (
    <section id="automation" className="py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <SectionTitle subtitle={t.eyebrow} title={t.title}>
          <p>{t.intro}</p>
        </SectionTitle>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => {
            const Icon = icons[i] ?? Workflow;
            const featured = i === 0;
            return (
              <li key={item.title} data-reveal="zoom" style={{ '--reveal-delay': `${(i % 4) * 90}ms` } as CSSProperties}>
                <Link
                  href={`/${locale}/projects/${item.project}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-surface px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${featured ? 'border-accent shadow-[0_10px_30px_rgba(255,77,79,0.12)]' : 'border-line'}`}
                >
                  <span aria-hidden className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-accent to-accent/40 transition-transform duration-300 ${featured ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  <span className="mx-auto mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-xl bg-accent/10 text-accent transition-all duration-300 group-hover:rotate-[5deg] group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                    <Icon size={30} aria-hidden />
                  </span>
                  <h3 className="mb-3 text-lg font-bold">{item.title}</h3>
                  <p className="mb-5 text-left text-sm leading-relaxed text-ink/75">{item.body}</p>
                  <span className="mt-auto inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-heading transition-colors group-hover:text-accent">
                    {t.seeCaseStudy}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="relative mt-14 overflow-hidden rounded-[20px] bg-gradient-to-br from-accent to-[#c4508f] px-8 py-11 text-white md:px-12" data-reveal>
          <span aria-hidden className="absolute -top-1/2 -right-[10%] h-[400px] w-[400px] rounded-full bg-white/10" />
          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div>
              <h3 className="mb-2 text-2xl font-bold text-white md:text-[26px]">{cta.title}</h3>
              <p className="text-[15px] text-white/85">{cta.text}</p>
            </div>
            <a href="#flow-demo" className="shrink-0 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-accent shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
              {cta.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
