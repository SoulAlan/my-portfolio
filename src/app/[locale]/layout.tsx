import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Mulish, Raleway, Roboto } from 'next/font/google';
import '../globals.css';
import ChatWidget from '@/components/ChatWidget';
import RevealObserver from '@/components/RevealObserver';
import ScrollTop from '@/components/ScrollTop';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { getDictionary, getProjects, skills } from '@/content/dictionaries';
import { SITE_URL, isLocale, locales, site } from '@/content/site';

const roboto = Roboto({ variable: '--font-roboto', subsets: ['latin'], weight: ['300', '400', '500', '700'] });
const mulish = Mulish({ variable: '--font-mulish', subsets: ['latin'] });
const raleway = Raleway({ variable: '--font-raleway', subsets: ['latin'], weight: ['500', '600', '700'] });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: site.name, url: SITE_URL }],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', es: '/es', 'x-default': '/en' },
    },
    openGraph: {
      type: 'profile',
      url: `/${locale}`,
      title: t.meta.title,
      description: t.meta.ogDescription,
      siteName: site.name,
      locale: locale === 'en' ? 'en_US' : 'es_GT',
      alternateLocale: locale === 'en' ? 'es_GT' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.ogDescription,
    },
    robots: { index: true, follow: true },
  };
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: site.name,
  jobTitle: site.jobTitle,
  url: SITE_URL,
  email: `mailto:${site.email}`,
  image: `${SITE_URL}${site.profileImage}`,
  sameAs: [site.linkedin, site.github],
  address: { '@type': 'PostalAddress', addressCountry: 'GT' },
  knowsLanguage: ['es', 'en'],
  knowsAbout: skills.flatMap((group) => group.items),
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll content only when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${roboto.variable} ${mulish.variable} ${raleway.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:-translate-x-1/2 focus:z-[1000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-white">
          {t.skipToContent}
        </a>
        <SiteHeader locale={locale} t={t.ui} switchLanguage={t.switchLanguage} />
        {children}
        <SiteFooter locale={locale} t={t} projects={getProjects(locale).filter((p) => p.flagship).slice(0, 5)} />
        <RevealObserver />
        <ScrollTop label={t.ui.scrollTop} />
        <ChatWidget locale={locale} t={t.chat} email={site.email} />
      </body>
    </html>
  );
}
