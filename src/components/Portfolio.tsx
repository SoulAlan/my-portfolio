import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  ChevronDown,
  Code,
  Cpu,
  Download,
  Github,
  Languages,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import AIAcceleratedSection from '@/components/AIAcceleratedSection';
import AutomationSection from '@/components/AutomationSection';
import ContactSection from '@/components/ContactSection';
import FlowDemoSection from '@/components/FlowDemoSection';
import ProjectsSection from '@/components/ProjectsSection';
import SectionTitle, { Tag } from '@/components/SectionTitle';
import Typed from '@/components/Typed';
import type { Dictionary, Project, skills as skillsData } from '@/content/dictionaries';
import { site, type Locale } from '@/content/site';

interface PortfolioProps {
  locale: Locale;
  t: Dictionary;
  projects: Project[];
  skills: typeof skillsData;
}

const areaIcons = [Code, Server, Users, Briefcase];
const skillIcons = [Sparkles, Bot, Layers, Server, Smartphone, Cpu];

const container = 'mx-auto max-w-[1200px] px-5';

export default function Portfolio({ locale, t, projects, skills }: PortfolioProps) {
  const cvUrl = site.cv[locale];

  const details = [
    { icon: Briefcase, label: t.ui.details.experience, value: t.ui.details.experienceValue },
    { icon: MapPin, label: t.ui.details.basedIn, value: t.hero.location },
    { icon: Mail, label: t.ui.details.email, value: site.email, href: `mailto:${site.email}` },
    { icon: CalendarCheck, label: t.ui.details.availability, value: t.hero.openToRemote },
    { icon: Languages, label: t.ui.details.languages, value: t.ui.details.languagesValue },
    { icon: Sparkles, label: t.ui.details.aiSince, value: t.ui.details.aiSinceValue },
  ];

  return (
    <main id="main">
      {/* Hero */}
      <section id="hero" className="relative flex min-h-svh items-center justify-center overflow-hidden bg-deep px-5 pt-24 pb-20 text-white">
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,77,79,0.18),transparent_70%)]" />
          <div className="absolute -right-40 bottom-[-20%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(255,107,157,0.10),transparent_65%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_30%,transparent_80%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center" data-reveal>
          <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-ink">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden />
            {t.hero.openToRemote}
            <span className="hidden sm:inline">· {t.hero.location}</span>
          </p>
          <h1 className="text-[34px] font-bold leading-tight text-white md:text-[56px]">
            {t.ui.greeting} {site.name}
          </h1>
          <p className="mt-3 min-h-[2.2em] text-xl text-white/80 md:text-2xl">
            {t.ui.iAm} <Typed items={t.ui.roles} />
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/75">{t.hero.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover">
              <Mail size={18} aria-hidden />
              {t.contact.emailMe}
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent">
              {t.projects.title}
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            {[
              { href: site.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
              { href: site.github, label: 'GitHub', Icon: Github, external: true },
              { href: `mailto:${site.email}`, label: t.ui.details.email, Icon: Mail, external: false },
            ].map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.08] text-ink transition-all hover:-translate-y-1 hover:bg-accent hover:text-white"
              >
                <Icon size={19} aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <a href="#about" aria-label={t.ui.nav.about} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/40 hover:text-accent">
          <ChevronDown size={28} aria-hidden />
        </a>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden py-24">
        <div aria-hidden className="pointer-events-none absolute -top-1/3 -right-[15%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,77,79,0.15)_0%,transparent_70%)]" />
        <div className={`${container} relative`}>
          <SectionTitle subtitle={t.ui.aboutTag} title={t.about.title} />

          <div className="grid gap-12 lg:grid-cols-12">
            {/* Profile card */}
            <div className="lg:col-span-4" data-reveal="zoom">
              <div className="rounded-3xl bg-surface p-8 shadow-[0_8px_30px_rgba(0,0,0,0.25)] sm:p-10 lg:sticky lg:top-24">
                <div className="border-b border-line pb-8 text-center">
                  <div className="relative mx-auto mb-6 h-36 w-36 rounded-full bg-gradient-to-br from-accent to-blush p-1.5">
                    <Image
                      src={site.profileImage}
                      alt={t.hero.photoAlt}
                      width={288}
                      height={288}
                      preload
                      sizes="144px"
                      className="h-full w-full rounded-full border-4 border-surface object-cover"
                    />
                    <span className="absolute right-2 bottom-2 h-6 w-6 animate-pulse rounded-full border-4 border-surface bg-emerald-500" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold">{site.name}</h3>
                  <p className="text-[15px] font-medium text-accent">{site.jobTitle}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-b border-line py-8 text-center">
                  {t.hero.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="mb-1 font-heading text-[26px] font-bold text-accent">{stat.value}</p>
                      <p className="text-xs uppercase tracking-wide text-ink/70">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 border-b border-line py-8">
                  <a href="#contact" className="flex items-center justify-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg">
                    <Mail size={18} aria-hidden />
                    {t.ui.hireMe}
                  </a>
                  {cvUrl ? (
                    <a href={cvUrl} download className="flex items-center justify-center gap-2.5 rounded-xl bg-accent/10 px-6 py-3.5 text-[15px] font-semibold text-accent transition-colors hover:bg-accent/15">
                      <Download size={18} aria-hidden />
                      {t.contact.downloadCv}
                    </a>
                  ) : (
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2.5 rounded-xl bg-accent/10 px-6 py-3.5 text-[15px] font-semibold text-accent transition-colors hover:bg-accent/15">
                      <Linkedin size={18} aria-hidden />
                      {t.contact.linkedin}
                    </a>
                  )}
                </div>

                <div className="flex justify-center gap-3 pt-8">
                  {[
                    { href: site.linkedin, label: 'LinkedIn', Icon: Linkedin },
                    { href: site.github, label: 'GitHub', Icon: Github },
                  ].map(({ href, label, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-ink transition-all hover:-translate-y-1 hover:bg-accent hover:text-white">
                      <Icon size={18} aria-hidden />
                    </a>
                  ))}
                  <a href={`mailto:${site.email}`} aria-label={t.ui.details.email} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-ink transition-all hover:-translate-y-1 hover:bg-accent hover:text-white">
                    <Mail size={18} aria-hidden />
                  </a>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-8">
              <div className="mb-12" data-reveal>
                <Tag>{t.about.title}</Tag>
                <h3 className="mb-6 text-[28px] font-bold leading-tight md:text-4xl">{t.ui.aboutHeading}</h3>
                <div className="space-y-4">
                  {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)} className="leading-[1.8]">{paragraph}</p>
                  ))}
                </div>
              </div>

              <ul className="mb-12 grid gap-5 sm:grid-cols-2">
                {details.map(({ icon: Icon, label, value, href }, i) => (
                  <li
                    key={label}
                    data-reveal
                    style={{ '--reveal-delay': `${(i % 2) * 80}ms` } as CSSProperties}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent"
                  >
                    <Icon size={26} className="shrink-0 text-accent" aria-hidden />
                    <div className="min-w-0">
                      <span className="mb-1 block text-xs uppercase tracking-wide text-ink/60">{label}</span>
                      {href ? (
                        <a href={href} className="block truncate font-semibold text-heading hover:text-accent">{value}</a>
                      ) : (
                        <strong className="block font-semibold text-heading">{value}</strong>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div data-reveal>
                <Tag>{t.ui.focusTag}</Tag>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {t.about.areas.map((area, i) => {
                    const Icon = areaIcons[i] ?? Code;
                    return (
                      <li key={area} className="flex items-center gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                          <Icon size={20} aria-hidden />
                        </span>
                        <span className="font-semibold text-heading">{area}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AIAcceleratedSection language={locale} tag={t.ui.aiTag} />

      <AutomationSection locale={locale} t={t.automation} cta={t.ui.automationCta} />

      <FlowDemoSection locale={locale} t={t.flowGame} formT={t.contact.form} />

      {/* Resume: experience cards + skills timeline */}
      <section id="resume" className="py-24">
        <div className={container}>
          <SectionTitle subtitle={t.ui.resumeTag} title={t.experience.title}>
            <p>{t.ui.resumeIntro}</p>
          </SectionTitle>

          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <header className="mb-10" data-reveal>
                <span className="mb-4 inline-block rounded-full bg-gradient-to-br from-accent to-[#d64563] px-5 py-2 text-sm font-semibold uppercase tracking-widest text-white">
                  {t.ui.experienceBadge}
                </span>
                <h3 className="text-3xl font-bold tracking-tight md:text-[2.2rem]">{t.ui.experienceHeading}</h3>
              </header>

              <div className="flex flex-col gap-6">
                {t.experience.items.map((exp, i) => {
                  const current = i === 0;
                  return (
                    <article
                      key={exp.period}
                      data-reveal="zoom"
                      className={`group relative overflow-hidden rounded-2xl border-2 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_15px_45px_rgba(0,0,0,0.35)] ${current ? 'border-accent/30 bg-gradient-to-br from-surface to-accent/[0.06]' : 'border-white/5 bg-surface'}`}
                    >
                      <span aria-hidden className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-300 ${current ? 'translate-x-0' : '-translate-x-full group-hover:translate-x-0'}`} />
                      <div className="mb-5 flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#d64563] text-white">
                          {current ? <Sparkles size={20} aria-hidden /> : <Building2 size={20} aria-hidden />}
                        </span>
                        {current && (
                          <span className="rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">{t.ui.current}</span>
                        )}
                      </div>
                      <h4 className="mb-1.5 text-[1.35rem] font-semibold tracking-tight">{exp.title}</h4>
                      <p className="mb-2 font-medium text-ink/75">{exp.company}</p>
                      <span className="mb-4 inline-block rounded-xl bg-accent/10 px-3 py-0.5 text-sm font-semibold text-accent">{exp.period}</span>
                      <p className="mb-5 text-[15px] leading-relaxed text-ink/70">{exp.description}</p>
                      <ul className="flex flex-wrap gap-2">
                        {exp.highlights.map((h) => (
                          <li key={h} className="rounded-2xl border border-accent/15 bg-accent/[0.08] px-3 py-1 text-xs font-medium text-accent">{h}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>

            <div>
              <header className="mb-10" data-reveal>
                <span className="mb-4 inline-block rounded-full bg-gradient-to-br from-accent to-[#d64563] px-5 py-2 text-sm font-semibold uppercase tracking-widest text-white">
                  {t.ui.skillsBadge}
                </span>
                <h3 className="text-3xl font-bold tracking-tight md:text-[2.2rem]">{t.ui.skillsHeading}</h3>
              </header>

              <ol className="relative pl-12 before:absolute before:top-0 before:bottom-0 before:left-[22px] before:w-0.5 before:bg-gradient-to-b before:from-accent before:to-accent/30">
                {skills.map((group, i) => {
                  const Icon = skillIcons[i] ?? Code;
                  const isAI = 'isAI' in group && group.isAI;
                  return (
                    <li key={group.category} className="relative mb-10 last:mb-0" data-reveal>
                      <span className="absolute top-0 -left-12 flex h-[46px] w-[46px] items-center justify-center rounded-full border-4 border-bg bg-gradient-to-br from-accent to-[#d64563] text-white shadow-[0_0_0_3px_rgba(255,77,79,0.2)]">
                        <Icon size={18} aria-hidden />
                      </span>
                      <div className="rounded-xl border border-white/5 bg-surface p-6 transition-all duration-300 hover:translate-x-1 hover:border-accent/25">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <h4 className="text-xl font-semibold tracking-tight">{group.category}</h4>
                          {isAI && <span className="rounded-full bg-accent/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent">AI</span>}
                        </div>
                        <ul className="flex flex-wrap gap-2">
                          {group.items.map((skill) => (
                            <li key={skill} className="rounded-lg border border-line bg-bg/60 px-2.5 py-1 text-sm text-ink/85">{skill}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <ProjectsSection locale={locale} t={t} projects={projects} />

      <ContactSection locale={locale} t={t.contact} ui={t.ui} time={t.time} openToRemote={t.hero.openToRemote} location={t.hero.location} />
    </main>
  );
}
