'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Languages, Menu, X } from 'lucide-react';
import type { Dictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/site';

interface SiteHeaderProps {
  locale: Locale;
  t: Dictionary['ui'];
  switchLanguage: Dictionary['switchLanguage'];
}

const sections = ['hero', 'about', 'automation', 'resume', 'projects', 'contact'] as const;
type SectionId = (typeof sections)[number];

export default function SiteHeader({ locale, t, switchLanguage }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>('hero');

  const otherLocale: Locale = locale === 'en' ? 'es' : 'en';
  const otherPath = pathname.replace(/^\/(en|es)(?=\/|$)/, `/${otherLocale}`);

  const labels: Record<SectionId, string> = {
    hero: t.nav.home,
    about: t.nav.about,
    automation: t.nav.automation,
    resume: t.nav.experience,
    projects: t.nav.projects,
    contact: t.nav.contact,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id as SectionId);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || !isHome;
  const href = (id: SectionId) => (id === 'hero' ? `/${locale}` : `/${locale}#${id}`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ${solid ? 'bg-bg/85 py-3 shadow-[0_0_18px_rgba(0,0,0,0.35)] backdrop-blur-md' : 'bg-transparent py-5'}`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-5">
        <Link href={`/${locale}`} className="me-auto font-heading text-[26px] leading-none text-white">
          Alan Cifuentes<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {sections.map((id) => (
              <li key={id}>
                <Link
                  href={href(id)}
                  aria-current={isHome && active === id ? 'true' : undefined}
                  className={`block px-4 py-2 font-nav text-[15px] font-semibold transition-colors hover:text-accent ${isHome && active === id ? 'text-accent' : 'text-ink'}`}
                >
                  {labels[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={otherPath}
          hrefLang={otherLocale}
          aria-label={switchLanguage.aria}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-nav text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <Languages size={15} aria-hidden />
          {otherLocale.toUpperCase()}
        </Link>

        <Link
          href={`/${locale}#contact`}
          className="hidden rounded-full bg-accent px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:inline-block"
        >
          {t.hireMe}
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.menu}
          aria-expanded={open}
          className="p-1 text-ink transition-colors hover:text-accent xl:hidden"
        >
          <Menu size={28} aria-hidden />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm xl:hidden" onClick={() => setOpen(false)}>
          <button type="button" aria-label={t.closeMenu} className="absolute top-5 right-5 p-1 text-white hover:text-accent">
            <X size={30} aria-hidden />
          </button>
          <nav aria-label="Main" className="absolute inset-x-5 top-20 rounded-xl bg-elevated p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <ul>
              {sections.map((id) => (
                <li key={id}>
                  <Link
                    href={href(id)}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-4 py-3 font-nav text-[17px] font-semibold transition-colors hover:bg-white/5 hover:text-accent ${isHome && active === id ? 'text-accent' : 'text-ink'}`}
                  >
                    {labels[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
