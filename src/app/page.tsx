import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import { WEBSITE_JSON_LD, safeJsonLd } from '@/lib/structuredData';
import CodingHome from './coding/page';
export const metadata: Metadata = { title: { absolute: 'Anshdeep Singh — Software Developer & Video Editor' }, alternates: { canonical: SITE_URL + '/' } };
export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(WEBSITE_JSON_LD) }} /><CodingHome /></>;
}
