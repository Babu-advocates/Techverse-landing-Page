import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import PrivacyToc from '@/components/PrivacyToc';
import {
  buildMetadata,
  privacyFaqs,
  privacyHighlights,
  privacyMeta,
  privacySections,
  SITE,
} from '@/content';

export const metadata: Metadata = buildMetadata({
  title: privacyMeta.title,
  description: privacyMeta.description,
  path: privacyMeta.path,
});

export default function PrivacyPolicyPage() {
  const tocItems = privacySections.map((sec) => ({
    id: sec.id,
    number: sec.number,
    title: sec.title,
  }));

  return (
    <div className="privacy-page">
      <PageHero
        eyebrow="Legal & Trust"
        title="Privacy Policy"
        lead="How Techverse Infotech collects, uses, safeguards, and respects your personal and business information across our website, inquiries, AI data services, and careers portal."
      >
        <div className="privacy-hero-pills">
          <span className="privacy-pill">Effective: {privacyMeta.effectiveDate}</span>
          <span className="privacy-pill">Last Updated: {privacyMeta.lastUpdated}</span>
          <a href={`mailto:${SITE.email}`} className="privacy-pill privacy-pill--link">
            Privacy Contact: {SITE.email}
          </a>
        </div>
      </PageHero>

      <section className="section section--tight section--surface">
        <div className="wrap">
          <div className="privacy-glance-head">
            <span className="t-label">Privacy at a glance</span>
            <h2>The essentials, in plain language</h2>
          </div>

          <div className="privacy-glance-grid">
            {privacyHighlights.map((item) => (
              <article key={item.label} className="privacy-glance-card">
                <span className="privacy-glance-card__eyebrow">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="privacy-layout">
            <PrivacyToc items={tocItems} />

            <div className="privacy-body">
              {privacySections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  tabIndex={-1}
                  className="privacy-section"
                >
                  <div className="privacy-section__head">
                    <span className="privacy-section__num">{section.number}</span>
                    <h2>{section.title}</h2>
                  </div>

                  <div className="privacy-section__content">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    {section.bullets ? (
                      <ul className="privacy-list">
                        {section.bullets.map((bullet) => (
                          <li key={bullet.label}>
                            <strong>{bullet.label}:</strong> {bullet.text}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.table ? (
                      <div
                        className="privacy-table-wrap"
                        role="region"
                        aria-label={section.table.caption}
                        tabIndex={0}
                      >
                        <table className="privacy-table">
                          <caption className="privacy-sr-only">{section.table.caption}</caption>
                          <thead>
                            <tr>
                              {section.table.headers.map((header) => (
                                <th key={header} scope="col">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row) => (
                              <tr key={row[0]}>
                                <th scope="row">{row[0]}</th>
                                <td>{row[1]}</td>
                                <td>{row[2]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                  </div>
                </section>
              ))}

              <section
                className="privacy-accordion"
                aria-labelledby="privacy-faq-heading"
              >
                <div className="privacy-section__head" style={{ marginBottom: 20 }}>
                  <span className="privacy-section__num">FAQ</span>
                  <h2 id="privacy-faq-heading">Common Privacy Questions</h2>
                </div>

                <div className="privacy-accordion__list">
                  {privacyFaqs.map((faq) => (
                    <details key={faq.q} className="privacy-details">
                      <summary className="privacy-summary">
                        <span className="privacy-summary__icon" aria-hidden="true" />
                        <span>{faq.q}</span>
                      </summary>
                      <div className="privacy-details__body">
                        <p>{faq.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              <div className="privacy-footer-card">
                <div>
                  <h3>Need to update or remove your data?</h3>
                  <p>
                    Reach our privacy team directly at{' '}
                    <a href={`mailto:${SITE.email}`} className="privacy-inline-link">
                      {SITE.email}
                    </a>{' '}
                    or submit a request through our contact page.
                  </p>
                </div>
                <div className="btn-row" style={{ justifyContent: 'flex-start' }}>
                  <Link href="/contact" className="btn btn--primary">
                    Contact Privacy Team
                  </Link>
                  <a href={`mailto:${SITE.email}`} className="btn btn--ghost">
                    Email {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
