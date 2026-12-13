'use client';

import dynamic from 'next/dynamic';
import SectionTitle from '@/components/SectionTitle';
import type { Dictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/site';

// React Flow only runs in the browser and is not needed for the first paint.
const FlowPlayground = dynamic(() => import('@/components/FlowPlayground'), {
  ssr: false,
  loading: () => <div className="h-[460px] animate-pulse rounded-2xl border border-line bg-surface sm:h-[420px]" />,
});

interface FlowDemoSectionProps {
  locale: Locale;
  t: Dictionary['flowGame'];
  formT: Dictionary['contact']['form'];
}

// Interactive flow builder: connect 1 → 2 → 3 to open the contact form.
export default function FlowDemoSection({ locale, t, formT }: FlowDemoSectionProps) {
  return (
    <section id="flow-demo" className="bg-deep py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <SectionTitle subtitle={t.eyebrow} title={t.title}>
          <p className="mb-3">{t.intro}</p>
          <p className="text-sm text-muted">{t.howTo}</p>
        </SectionTitle>
        <FlowPlayground locale={locale} t={t} formT={formT} />
      </div>
    </section>
  );
}
