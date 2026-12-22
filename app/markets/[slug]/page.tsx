import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/content';
import { INTERNATIONAL_MARKETS } from '@/content/markets';
import MarketPage from '@/components/MarketPage';

export function generateStaticParams() {
  return Object.keys(INTERNATIONAL_MARKETS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const market = INTERNATIONAL_MARKETS[params.slug];
  if (!market) return {};
  return buildMetadata(market.seo);
}

export default function InternationalMarketPage({ params }: { params: { slug: string } }) {
  const market = INTERNATIONAL_MARKETS[params.slug];
  if (!market) notFound();
  return <MarketPage market={market} />;
}
