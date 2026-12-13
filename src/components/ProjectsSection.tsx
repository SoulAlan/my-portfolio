'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Church,
  Code,
  Cpu,
  FileSpreadsheet,
  Lock,
  MessageCircle,
  PenLine,
  Route,
  Send,
  ShoppingBag,
  Sparkles,
  Store,
  Ticket,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import type { Dictionary, Project } from '@/content/dictionaries';
import type { Locale } from '@/content/site';

interface ProjectsSectionProps {
  locale: Locale;
  t: Dictionary;
  projects: Project[];
}

type Filter = 'all' | 'flagship' | 'ai' | 'live';

const filters: Record<Filter, (p: Project) => boolean> = {
  all: () => true,
  flagship: (p) => Boolean(p.flagship),
  ai: (p) => p.badge === 'enhanced',
  live: (p) => Boolean(p.url && !p.urlRequiresLogin),
};

// Cover icon for projects without screenshots.
const coverIcons: Record<string, LucideIcon> = {
  'adventist-church-guatemala': Church,
  'manyconnect-lead-routing': Route,
  'leadquality-whatsapp-platform': MessageCircle,
  'aire-libre-firearms-catalog': Store,
  'shopify-fel-ecommerce': ShoppingBag,
  'cinema-ticketing-platform': Ticket,
  'sap-quotation-platform': FileSpreadsheet,
  'luzea-real-estate-landing': Building2,
  'aumenta-tasks-telegram-bot': Send,
  'corporate-email-signatures': PenLine,
  'workspace-booking-suite': CalendarCheck,
  'ai-assisted-portfolio': Sparkles,
};

function Cover({ project, locale }: { project: Project; locale: Locale }) {
  const image = project.images?.[0];
  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt[locale]}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  const Icon = coverIcons[project.slug] ?? Code;
  return (
    <div aria-hidden className="relative flex h-full w-full items-center justify-center overflow-hidden bg-elevated transition-transform duration-500 group-hover:scale-105">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,77,79,0.28),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(255,107,157,0.16),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:16px_16px]" />
      <span className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-bg/60 text-accent shadow-2xl backdrop-blur">
        <Icon size={38} strokeWidth={1.5} />
      </span>
      <span className="absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-widest text-white/50">
        {project.tech.slice(0, 2).join(' · ')}
      </span>
    </div>
  );
}

export default function ProjectsSection({ locale, t, projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = projects.filter(filters[filter]);

  return (
    <section id="projects" className="bg-deep py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <SectionTitle subtitle={t.ui.projectsTag} title={t.projects.title}>
          <p>{t.ui.projectsIntro}</p>
        </SectionTitle>

        <ul className="mb-12 flex flex-wrap justify-center gap-3" data-reveal>
          {(Object.keys(filters) as Filter[]).map((key) => (
            <li key={key}>
              <button
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={`rounded-md border px-5 py-2.5 text-sm font-medium transition-all ${filter === key ? 'border-accent bg-accent text-white' : 'border-ink/20 text-ink hover:border-accent hover:text-accent'}`}
              >
                {t.ui.filters[key]}
                <span className="ml-2 text-xs opacity-60">{projects.filter(filters[key]).length}</span>
              </button>
            </li>
          ))}
        </ul>

        <ul className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/${locale}/projects/${project.slug}`}
                className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg border border-line">
                  <Cover project={project} locale={locale} />

                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {project.flagship && (
                      <span className="rounded bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">{t.projects.flagship}</span>
                    )}
                    {project.url && !project.urlRequiresLogin && (
                      <span className="inline-flex items-center gap-1.5 rounded bg-black/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-300 backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                        {t.projects.live}
                      </span>
                    )}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-b from-transparent to-black/80 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-sm font-semibold text-white">{t.projects.readCaseStudy}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-accent transition-transform group-hover:scale-110">
                      <ArrowRight size={16} aria-hidden />
                    </span>
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {project.badge && (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-accent/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-accent">
                      {project.badge === 'enhanced' ? <Cpu size={11} aria-hidden /> : <Zap size={11} aria-hidden />}
                      {t.projects.badges[project.badge]}
                    </span>
                  )}
                  {project.isPrivate && (
                    <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wide text-muted">
                      <Lock size={11} aria-hidden />
                      {t.projects.privateProject}
                    </span>
                  )}
                </div>

                <h3 className="mb-2 text-lg font-semibold leading-snug transition-colors group-hover:text-accent">{project.title}</h3>
                {project.metric && <p className="mb-2 text-sm font-medium text-emerald-400">↗ {project.metric}</p>}
                <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-ink/70">{project.summary}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <li key={tech} className="rounded-xl bg-white/[0.05] px-2.5 py-1 text-[11px] text-ink/75">{tech}</li>
                  ))}
                  {project.tech.length > 4 && <li className="px-1 py-1 text-[11px] text-muted">+{project.tech.length - 4}</li>}
                </ul>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-20 border-t border-line pt-12" data-reveal>
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="mb-2 text-2xl font-bold md:text-[28px]">{t.ui.bottomTitle}</h3>
              <p className="text-ink/75">{t.ui.bottomText}</p>
            </div>
            <a href="#contact" className="shrink-0 rounded-full bg-accent px-8 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover">
              {t.ui.bottomCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
