import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-plus-jakarta',
});
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SITE, homeSeo } from '@/content';

export const viewport: Viewport = {
  themeColor: '#f7f7f5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: homeSeo.title,
    template: `%s | ${SITE.name}`,
  },
  description: homeSeo.description,
  keywords: [
    'Techverse Infotech',
    'custom software development',
    'ERP software development',
    'website development company',
    'mobile app development',
    'AI automation services',
    'data annotation services',
    'data labelling services',
    'AI training data services',
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  metadataBase: new URL(SITE.url),
  alternates: { canonical: '/' },
  openGraph: {
    title: homeSeo.title,
    description: homeSeo.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: '/images/techverse-logo.jpg', width: 1200, height: 630, alt: SITE.name }],
    locale: 'en_IN',
    alternateLocale: ['en_US', 'en_GB', 'en_AU'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: homeSeo.title,
    description: homeSeo.description,
    images: ['/images/techverse-logo.jpg'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/images/techverse-logo.jpg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: `${SITE.url}/images/techverse-logo.jpg`,
        image: `${SITE.url}/images/techverse-logo.jpg`,
        email: SITE.email,
        telephone: SITE.phone,
        priceRange: '$$',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE.phone,
          contactType: 'sales',
          email: SITE.email,
          areaServed: ['IN', 'US', 'GB', 'AE', 'AU'],
          availableLanguage: ['English', 'Tamil'],
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Tenkasi',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        description: SITE.tagline,
        knowsAbout: [
          'Custom Software Development',
          'ERP Software Development',
          'Website Development',
          'Mobile App Development',
          'AI Development & Automation',
          'Data Annotation Services',
          'Data Labelling Services',
          'AI Training Data Services',
        ],
        areaServed: [
          { '@type': 'City', name: 'Tenkasi' },
          { '@type': 'City', name: 'Tirunelveli' },
          { '@type': 'City', name: 'Thoothukudi' },
          { '@type': 'City', name: 'Madurai' },
          { '@type': 'City', name: 'Virudhunagar' },
          { '@type': 'City', name: 'Nagercoil' },
          { '@type': 'City', name: 'Ramanathapuram' },
          { '@type': 'City', name: 'Sivagangai' },
          { '@type': 'City', name: 'Chennai' },
          { '@type': 'City', name: 'Coimbatore' },
          { '@type': 'AdministrativeArea', name: 'South Tamil Nadu' },
          { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'City', name: 'Dubai' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Country', name: 'Australia' },
          { '@type': 'AdministrativeArea', name: 'Africa' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        publisher: { '@id': `${SITE.url}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <SmoothScroll>
          <Navbar />
          <main id="top">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-58WHBMZD"
          strategy="lazyOnload"
        />
        <Script id="gtm-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
