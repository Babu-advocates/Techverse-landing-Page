'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, footerQuickLinks, softwareNav, dataNav } from '@/content';

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid site-footer__grid--wide">
          <div className="site-footer__brand">
            <strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    display: 'inline-block',
                    background: '#fff',
                  }}
                >
                  <Image
                    src="/images/techverse-logo.jpg"
                    alt=""
                    width={28}
                    height={28}
                    style={{ objectFit: 'cover' }}
                  />
                </span>
                {SITE.name}
              </span>
            </strong>
            <p className="muted" style={{ color: 'var(--p-inv-muted)', fontSize: 14, maxWidth: '32ch' }}>
              {SITE.positioning}
            </p>
          </div>

          <div className="site-footer__col">
            <p className="footer-col-title">Company</p>
            {footerQuickLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="site-footer__col">
            <p className="footer-col-title">Software</p>
            {softwareNav.items.slice(0, 5).map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label.replace(' & Business Management Systems', '').replace(' Development', '')}
              </Link>
            ))}
          </div>

          <div className="site-footer__col">
            <p className="footer-col-title">AI data</p>
            {dataNav.items.slice(0, 5).map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="site-footer__col">
            <p className="footer-col-title">Contact</p>
            <a href={`mailto:${SITE.email}`} style={{ display: 'block', marginBottom: 8 }}>
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              style={{ display: 'block', marginBottom: 8, color: 'var(--p-inv-fg, #fff)' }}
            >
              {SITE.phone}
            </a>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#25D366', fontWeight: 500 }}
            >
              WhatsApp: {SITE.phoneDisplay}
            </a>
            <p style={{ margin: '10px 0 0', color: 'var(--p-inv-muted)', fontSize: 13, lineHeight: 1.5 }}>
              {SITE.address}
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div>
            © {year} {SITE.name}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
            <Link href="/privacy-policy" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Privacy Policy
            </Link>
            <span>{SITE.addressShort}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
