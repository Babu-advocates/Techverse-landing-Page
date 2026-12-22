import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { buildMetadata, homeSeo } from '@/content';
import HomeHero from '@/components/home/HomeHero';
import WhatWeDo from '@/components/home/WhatWeDo';

const Services = dynamic(() => import('@/components/Services'));
const Products = dynamic(() => import('@/components/home/Products'));
const WhyChoose = dynamic(() => import('@/components/home/WhyChoose'));
const IndustriesHome = dynamic(() => import('@/components/home/IndustriesHome'));
const ProcessHome = dynamic(() => import('@/components/home/ProcessHome'));
const AboutTeaser = dynamic(() => import('@/components/home/AboutTeaser'));
const FaqHome = dynamic(() => import('@/components/home/FaqHome'));
const ContactTeaser = dynamic(() => import('@/components/home/ContactTeaser'));

export const metadata: Metadata = buildMetadata(homeSeo);

export default function Home() {
  return (
    <>
      <HomeHero />
      <WhatWeDo />
      <Services />
      <Products />
      <WhyChoose />
      <IndustriesHome />
      <ProcessHome />
      <AboutTeaser />
      <FaqHome />
      <ContactTeaser />
    </>
  );
}
