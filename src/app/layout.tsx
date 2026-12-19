import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Thai, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-plex-thai',
  display: 'swap',
});

const SITE_TITLE = 'AERO-9 — Sound, Refined.';
const SITE_DESCRIPTION =
  'Active Noise Cancelling / Hi-Res Audio. Experience the AERO-9 brushed titanium wireless over-ear headphones in real-time interactive 3D.';

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    siteName: 'AERO-9',
    locale: 'en_US',
    alternateLocale: ['th_TH'],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: '#151618',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${ibmPlexSansThai.variable}`}
    >
      <body className="min-h-screen bg-[#151618] text-[#F1F5F9] antialiased">
        {children}
      </body>
    </html>
  );
}
