import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import '@/styles/base.css';
import '@/styles/home.css';
import '@/styles/pages.css';

import { INTRO_NOSCRIPT_CSS, INTRO_SEEN_SCRIPT } from '@/lib/intro';
import { SiteShell } from '@/components/SiteShell';
import { SITE_URL } from '@/lib/site';
import { JSON_LD, safeJsonLd } from '@/lib/structuredData';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Anshdeep Singh',
  other: { 'application-name': 'Anshdeep Singh' },
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }, { url: '/favicon.png', sizes: '48x48', type: 'image/png' }], apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] },
  verification: { google: 'zUIv4rZus97oBoL6cnrCNeKngCIuHRzdncwD9e0eDRw' },
  title: { default: 'Anshdeep Singh — Software Developer & Video Editor', template: '%s · Anshdeep Singh' },
  description: 'Anshdeep Singh is a software developer and video editor studying Data Science at Chandigarh University. Explore his apps, websites and creative work.',
  authors: [{ name: 'Anshdeep Singh', url: SITE_URL + '/about' }],
  creator: 'Anshdeep Singh',
  publisher: 'Anshdeep Singh',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', siteName: 'Anshdeep Singh', locale: 'en_IN', title: 'Anshdeep Singh — Software Developer & Video Editor', description: 'Explore Anshdeep Singh’s software projects, video editing portfolio and professional background at Chandigarh University.' },
  twitter: { card: 'summary_large_image' },
};

// who this site is about, for search engines and AI answers; keep it to what the pages themselves say


export const viewport: Viewport = { themeColor: '#05070e', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SEEN_SCRIPT }} />
        <noscript><style dangerouslySetInnerHTML={{ __html: INTRO_NOSCRIPT_CSS }} /></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(JSON_LD) }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

