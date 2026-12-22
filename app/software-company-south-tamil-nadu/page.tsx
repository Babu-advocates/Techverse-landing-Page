import type { Metadata } from 'next';
import { buildMetadata } from '@/content';
import { REGIONAL_MARKETS } from '@/content/markets';
import MarketPage from '@/components/MarketPage';

const market = REGIONAL_MARKETS['south-tamil-nadu'];

export const metadata: Metadata = buildMetadata(market.seo);

export default function SouthTamilNaduPage() {
  return <MarketPage market={market} />;
}
