'use client';

import { useEffect, useRef } from 'react';

export type PrivacyTocItem = {
  id: string;
  number: string;
  title: string;
};

type Props = {
  items: PrivacyTocItem[];
};

export default function PrivacyToc({ items }: Props) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group', 'auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = nav.querySelector('a:target-current');
        links.forEach((link) => {
          link.setAttribute('aria-current', link === currentLink ? 'true' : 'false');
        });
      };

      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => {
        document.removeEventListener('scrollend', syncAriaCurrent);
      };
    }

    // Fallback for browsers without scroll-target-group (Safari / Firefox)
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const setActive = (activeId: string) => {
      links.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('target-current', isActive);
        link.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    };

    // Initialize first item as active
    setActive(items[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="privacy-sidebar">
      <div className="privacy-toc-card">
        <p className="privacy-toc-label">On this page</p>
        <nav ref={navRef} className="privacy-toc" aria-label="Privacy policy sections">
          {items.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="privacy-toc__link">
              <span className="privacy-toc__num">{item.number}</span>
              <span className="privacy-toc__text">{item.title}</span>
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
