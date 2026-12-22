import Link from 'next/link';
import {
  ArrowUpRight,
  Clock,
  Globe,
  MapPin,
  ShieldCheck,
  Sparkles,
  Layers,
} from 'lucide-react';
import CtaBand from './CtaBand';
import { SITE, softwareServices, dataServices } from '@/content';
import type { MarketPageData } from '@/content/markets';
import './MarketPage.css';

const HIGHLIGHT_ICONS = [Clock, ShieldCheck, Layers];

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

      {/* 1. Asymmetric Editorial Hero */}
      <section className="mk-hero">
        <div className="wrap mk-hero__grid">
          <div>
            <span className="mk-eyebrow">
              <span className="mk-eyebrow__dot" aria-hidden="true" />
              {market.label} · Active Delivery
            </span>
            <h1 className="mk-hero__title">{market.title}</h1>
            <p className="mk-hero__lead">{market.lead}</p>
            <div className="mk-hero__actions">
              <Link href="/contact" className="mk-btn mk-btn--primary">
                Discuss Your Project
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/services" className="mk-btn mk-btn--ghost">
                Explore Services
              </Link>
            </div>
          </div>

          <aside className="mk-snapshot" aria-label={`${market.label} delivery snapshot`}>
            <div className="mk-snapshot__head">
              <span className="mk-snapshot__label">Market Snapshot</span>
              <span className="mk-snapshot__badge">
                <Sparkles size={12} aria-hidden="true" />
                Accepting Projects
              </span>
            </div>
            <ul className="mk-snapshot__list">
              <li className="mk-snapshot__item">
                <span className="mk-snapshot__icon" aria-hidden="true">
                  <Globe size={16} />
                </span>
                <div>
                  <strong>{market.regions.length} Key Areas Covered</strong>
                  <span>{market.regions.slice(0, 4).join(', ')}</span>
                </div>
              </li>
              <li className="mk-snapshot__item">
                <span className="mk-snapshot__icon" aria-hidden="true">
                  <ShieldCheck size={16} />
                </span>
                <div>
                  <strong>100% IP &amp; NDA Ready</strong>
                  <span>Full source-code ownership with clean Git delivery.</span>
                </div>
              </li>
              <li className="mk-snapshot__item">
                <span className="mk-snapshot__icon" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <strong>Fast Response &amp; Weekly Sprints</strong>
                  <span>Clear milestone proposals within 1 business day.</span>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* 2. Left-Aligned Overview Split + Region Pills + Bento Highlights */}
      <section className="mk-section mk-section--white">
        <div className="wrap">
          <div className="mk-overview">
            <div>
              <p className="mk-kicker">Overview</p>
              <h2 className="mk-h2">{market.directAnswerTitle}</h2>
            </div>
            <div>
              <p className="mk-overview__copy">{market.directAnswer}</p>
            </div>
          </div>

          <div className="mk-regions" aria-label={market.regionsTitle}>
            {market.regions.map((region) => (
              <span key={region} className="mk-region-pill">
                <MapPin size={13} aria-hidden="true" />
                {region}
              </span>
            ))}
          </div>

          <div className="mk-bento">
            {market.highlights.map((h, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <article key={h.title} className="mk-bento__card">
                  <div className="mk-bento__top">
                    <span className="mk-bento__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="mk-bento__idx">0{idx + 1}</span>
                  </div>
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Capabilities Grid */}
      <section className="mk-section mk-section--soft">
        <div className="wrap">
          <div className="mk-caps-head">
            <div>
              <p className="mk-kicker">Capabilities</p>
              <h2 className="mk-h2">Software &amp; AI Data Services for {market.label}</h2>
            </div>
            <Link href="/services" className="mk-btn mk-btn--ghost">
              All Services
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mk-caps">
            {softwareServices.map((svc) => (
              <Link key={svc.slug} href={svc.seo.path} className="mk-cap-card">
                <div className="mk-cap-card__top">
                  <span className="mk-cap-tag">Software</span>
                  <span className="mk-cap-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <div>
                  <h3>{svc.title}</h3>
                  <p>{svc.short}</p>
                </div>
              </Link>
            ))}
            {dataServices.slice(0, 4).map((svc) => (
              <Link key={svc.slug} href={svc.seo.path} className="mk-cap-card">
                <div className="mk-cap-card__top">
                  <span className="mk-cap-tag mk-cap-tag--ai">AI Data</span>
                  <span className="mk-cap-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <div>
                  <h3>{svc.title}</h3>
                  <p>{svc.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 2-Column Sticky FAQ */}
      <section className="mk-section mk-section--white">
        <div className="wrap mk-faq-grid">
          <div className="mk-faq-side">
            <p className="mk-kicker">Questions</p>
            <h2 className="mk-h2">Frequently Asked Questions</h2>
            <div className="mk-faq-contact">
              <p>Have a specific project scope for {market.label}? Talk directly with our engineering team.</p>
              <Link href="/contact" className="mk-btn mk-btn--primary">
                Start a Conversation
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mk-faq-list">
            {market.faqs.map((item) => (
              <details key={item.q} className="mk-faq-item">
                <summary>
                  <span>{item.q}</span>
                  <span className="mk-faq-plus" aria-hidden="true">+</span>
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
