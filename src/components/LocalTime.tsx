'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/content/site';
import { site } from '@/content/site';

interface LocalTimeProps {
  locale: Locale;
  labels: { mine: string; yours: string; same: string };
}

// Alan's local time next to the visitor's. Renders only after mount so the
// server and browser clocks never disagree during hydration.
export default function LocalTime({ locale, labels }: LocalTimeProps) {
  const [now, setNow] = useState<Date | null>(null);
  const [zone, setZone] = useState('');

  useEffect(() => {
    setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const format = (timeZone?: string) =>
    now?.toLocaleTimeString(locale === 'es' ? 'es-GT' : 'en-US', { timeZone, hour: '2-digit', minute: '2-digit' }) ?? '--:--';

  return (
    <dl className="mt-1 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
      <div>
        <dt className="text-xs text-muted">{labels.mine}</dt>
        <dd className="font-medium text-heading tabular-nums">{format(site.timezone)}</dd>
      </div>
      {zone && zone !== site.timezone ? (
        <div>
          <dt className="text-xs text-muted">{labels.yours}</dt>
          <dd className="font-medium text-heading tabular-nums">{format()}</dd>
        </div>
      ) : (
        <p className="self-end text-xs text-emerald-400">{zone ? labels.same : ''}</p>
      )}
    </dl>
  );
}
