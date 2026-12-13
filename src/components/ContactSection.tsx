'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { Calendar, Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import LocalTime from '@/components/LocalTime';
import SectionTitle from '@/components/SectionTitle';
import type { Dictionary } from '@/content/dictionaries';
import { site, type Locale } from '@/content/site';

interface ContactSectionProps {
  locale: Locale;
  t: Dictionary['contact'];
  ui: Dictionary['ui'];
  time: Dictionary['time'];
  openToRemote: string;
  location: string;
}

function InfoItem({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 rounded-2xl border border-line bg-surface p-6" data-reveal>
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">{icon}</span>
      <div className="min-w-0 flex-1">
        <h3 className="mb-1 text-lg font-bold">{title}</h3>
        {children}
      </div>
    </div>
  );
}

export default function ContactSection({ locale, t, ui, time, openToRemote, location }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const cvUrl = site.cv[locale];

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pill = 'inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent';

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <SectionTitle subtitle={ui.contactTag} title={t.title}>
          <p>{t.text}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden />
            {openToRemote}
          </p>
        </SectionTitle>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <InfoItem icon={<Mail size={24} aria-hidden />} title={ui.details.email}>
              {/* Shown as text so recruiters can copy it without leaving the page */}
              <a href={`mailto:${site.email}`} className="block break-all font-mono text-[15px] text-ink hover:text-accent">{site.email}</a>
              <button type="button" onClick={copyEmail} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-ink transition-colors hover:bg-accent hover:text-white">
                {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
                <span aria-live="polite">{copied ? t.copied : t.copy}</span>
              </button>
            </InfoItem>

            <InfoItem icon={<MapPin size={24} aria-hidden />} title={ui.location}>
              <p className="mb-2">{location}</p>
              <LocalTime locale={locale} labels={{ mine: time.mine, yours: time.yours, same: time.same }} />
            </InfoItem>

            <div className="flex flex-wrap gap-3" data-reveal>
              {site.bookingUrl && (
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover">
                  <Calendar size={16} aria-hidden />
                  {t.bookCall}
                </a>
              )}
              {cvUrl && (
                <a href={cvUrl} download className={pill}>
                  <Download size={16} aria-hidden />
                  {t.downloadCv}
                </a>
              )}
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={pill}>
                <Linkedin size={16} aria-hidden />
                {t.linkedin}
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className={pill}>
                <Github size={16} aria-hidden />
                {t.github}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 md:p-9 lg:col-span-7" data-reveal>
            <ContactForm locale={locale} t={t.form} idPrefix="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
