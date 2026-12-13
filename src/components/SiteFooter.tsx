import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import type { Dictionary, Project } from '@/content/dictionaries';
import { site, type Locale } from '@/content/site';

interface SiteFooterProps {
  locale: Locale;
  t: Dictionary;
  projects: Project[];
}

const social = 'flex h-10 w-10 items-center justify-center rounded-full border border-ink/40 text-ink/60 transition-colors hover:border-accent hover:text-accent';
const link = 'text-ink/80 transition-colors hover:text-accent';

export default function SiteFooter({ locale, t, projects }: SiteFooterProps) {
  const nav = [
    { href: `/${locale}#about`, label: t.ui.nav.about },
    { href: `/${locale}#automation`, label: t.ui.nav.automation },
    { href: `/${locale}#resume`, label: t.ui.nav.experience },
    { href: `/${locale}#projects`, label: t.ui.nav.projects },
    { href: `/${locale}#contact`, label: t.ui.nav.contact },
  ];

  return (
    <footer className="bg-bg pb-12 text-sm">
      <div className="mx-auto max-w-[1200px] border-t border-line px-5 pt-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={`/${locale}`} className="mb-6 inline-block font-heading text-[28px] font-bold leading-none tracking-wide text-heading">
              Alan Cifuentes<span className="text-accent">.</span>
            </Link>
            <p className="max-w-sm font-heading leading-relaxed">{t.ui.footerAbout}</p>
            <div className="mt-6 flex gap-2.5">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={social}>
                <Linkedin size={16} aria-hidden />
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={social}>
                <Github size={16} aria-hidden />
              </a>
              <a href={`mailto:${site.email}`} aria-label={t.ui.details.email} className={social}>
                <Mail size={16} aria-hidden />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-base font-bold">{t.ui.footerLinks}</h4>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-base font-bold">{t.ui.footerProjects}</h4>
            <ul className="space-y-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${locale}/projects/${p.slug}`} className={`${link} line-clamp-1`}>{p.title.split(' — ')[0]}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-base font-bold">{t.ui.footerContact}</h4>
            <p className="mb-1">{t.hero.location}</p>
            <p className="mb-4 text-emerald-400">{t.hero.openToRemote}</p>
            <a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-center text-ink/70">
          <p>
            © {new Date().getFullYear()} <strong className="px-1 font-semibold text-heading">{site.name}</strong> {t.ui.rights}
          </p>
          <p className="mt-1 text-xs text-muted">{t.footer}</p>
        </div>
      </div>
    </footer>
  );
}
