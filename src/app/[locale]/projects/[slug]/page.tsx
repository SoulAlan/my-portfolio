import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lock, Mail } from 'lucide-react';
import { getDictionary, getProject, getProjects, projectSlugs } from '@/content/dictionaries';
import { isLocale, locales, site } from '@/content/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(locale, slug);
  if (!project) return {};

  const title = `${project.title} — ${site.name}`;
  // Setting openGraph here replaces the layout's, so point back at the locale's generated image.
  const images = [`/${locale}/opengraph-image`];
  return {
    title,
    description: project.summary,
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: { en: `/en/projects/${slug}`, es: `/es/projects/${slug}`, 'x-default': `/en/projects/${slug}` },
    },
    openGraph: {
      type: 'article',
      url: `/${locale}/projects/${slug}`,
      title,
      description: project.summary,
      siteName: site.name,
      images,
    },
    twitter: { card: 'summary_large_image', title, description: project.summary, images },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-14" data-reveal>
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold">
        <span className="h-6 w-1 rounded-full bg-accent" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent" aria-hidden>
            <Check size={13} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps<'/[locale]/projects/[slug]'>) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(locale, slug);
  if (!project) notFound();

  const t = getDictionary(locale);
  const c = t.caseStudy;
  const others = getProjects(locale).filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main id="main" className="min-h-screen pt-[72px]">
      {/* Page title with breadcrumbs */}
      <div className="relative overflow-hidden border-b border-line bg-deep">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_0%,rgba(255,77,79,0.16),transparent_70%)]" />
        <div className="relative mx-auto max-w-[1200px] px-5 py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2.5 text-sm">
              <li><Link href={`/${locale}`} className="text-accent hover:text-accent-hover">{t.ui.nav.home}</Link></li>
              <li className="text-ink/30" aria-hidden>/</li>
              <li><Link href={`/${locale}#projects`} className="text-accent hover:text-accent-hover">{t.ui.nav.projects}</Link></li>
              <li className="text-ink/30" aria-hidden>/</li>
              <li aria-current="page" className="line-clamp-1 text-ink/70">{project.title.split(' — ')[0]}</li>
            </ol>
          </nav>
          {project.isPrivate && (
            <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <Lock size={12} aria-hidden />
              {c.privateNote}
            </p>
          )}
          <h1 className="mb-6 max-w-4xl text-[2.25rem] font-bold leading-tight tracking-tight md:text-5xl">{project.title}</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-ink/80">{project.summary}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          {project.challenge && (
            <Section title={c.challenge}>
              <p className="leading-[1.8]">{project.challenge}</p>
            </Section>
          )}

          <Section title={c.built}>
            <Bullets items={project.details} />
          </Section>

          {project.architecture?.length ? (
            <Section title={c.architecture}>
              <Bullets items={project.architecture} />
            </Section>
          ) : null}

          {project.decisions?.length ? (
            <Section title={c.decisions}>
              <Bullets items={project.decisions} />
            </Section>
          ) : null}

          {project.results?.length ? (
            <Section title={c.results}>
              <Bullets items={project.results} />
            </Section>
          ) : null}

          {project.images?.length ? (
            <Section title={c.screenshots}>
              <div className="grid gap-6">
                {project.images.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt[locale]}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1200px) 800px, 100vw"
                    className="rounded-xl border border-line"
                  />
                ))}
              </div>
            </Section>
          ) : null}
        </div>

        {/* Project sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-7">
            {project.metric && (
              <div className="mb-6 border-b border-line pb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[2px] text-accent">{c.keyResult}</p>
                <p className="text-lg font-semibold text-emerald-400">{project.metric}</p>
              </div>
            )}
            <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-accent">{c.stack}</p>
            <ul className="mb-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="rounded-xl border border-accent/15 bg-accent/[0.08] px-3 py-1 text-xs font-medium text-accent">{tech}</li>
              ))}
            </ul>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                {project.urlRequiresLogin ? c.openApp : c.visitSite}
                <ExternalLink size={16} aria-hidden />
              </a>
            )}
          </div>

          <div className="mt-6 rounded-2xl bg-gradient-to-br from-accent to-[#c4508f] p-7 text-white">
            <h2 className="mb-2 text-xl font-bold text-white">{c.ctaTitle}</h2>
            <p className="mb-5 text-sm text-white/85">{c.ctaText}</p>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all rounded-full bg-white px-5 py-2.5 text-sm font-bold text-accent transition-transform hover:-translate-y-0.5">
              <Mail size={16} aria-hidden />
              {t.contact.emailMe}
            </a>
          </div>
        </aside>
      </div>

      <nav aria-label={c.otherProjects} className="border-t border-line bg-deep">
        <div className="mx-auto max-w-[1200px] px-5 py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold">{c.otherProjects}</h2>
            <Link href={`/${locale}#projects`} className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent">
              <ArrowLeft size={16} aria-hidden />
              {c.back}
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${locale}/projects/${p.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="mb-4 font-semibold text-heading">{p.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 group-hover:text-accent">
                    {t.projects.readCaseStudy}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
}
