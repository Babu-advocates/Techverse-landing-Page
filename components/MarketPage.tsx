import Link from 'next/link';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import { SITE, softwareServices, dataServices } from '@/content';
import type { MarketPageData } from '@/content/markets';

export default function MarketPage({ market }: { market: MarketPageData }) {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: market.label, item: `${SITE.url}${market.path}` },
        ],
      },
      {
        '@type': 'Service',
        name: market.title,
        provider: { '@id': `${SITE.url}/#organization` },
        areaServed: market.regions.map((r) => ({ '@type': 'Place', name: r })),
        description: market.seo.description,
      },
      {
        '@type': 'FAQPage',
        mainEntity: market.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        label={market.label}
        title={market.title}
        lead={market.lead}
      />

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Overview</p>
            <h2>{market.directAnswerTitle}</h2>
            <p className="lead" style={{ maxWidth: '68ch' }}>{market.directAnswer}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }} aria-label={market.regionsTitle}>
            {market.regions.map((region) => (
              <span
                key={region}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: '1px solid var(--p-line, rgba(0,0,0,0.12))',
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {region}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
              marginTop: 40,
            }}
          >
            {market.highlights.map((h) => (
              <div key={h.title} className="card-plain">
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Capabilities</p>
            <h2>Software &amp; AI Data Services for {market.label}</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {softwareServices.map((svc) => (
              <Link key={svc.slug} href={svc.seo.path} className="card-plain" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <h3>{svc.title}</h3>
                <p>{svc.short}</p>
              </Link>
            ))}
            {dataServices.slice(0, 4).map((svc) => (
              <Link key={svc.slug} href={svc.seo.path} className="card-plain" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <h3>{svc.title}</h3>
                <p>{svc.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Questions</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq">
            {market.faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={market.ctaTitle}
        copy={market.ctaCopy}
        primary={{ label: 'Discuss Your Project', href: '/contact' }}
        secondary={{ label: 'Explore Services', href: '/services' }}
      />
    </>
  );
}
