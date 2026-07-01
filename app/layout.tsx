import type { Metadata, Viewport } from 'next';
import { Phudu, Urbanist, Caveat } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/lib/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

// Same family pairing as the reference studio aesthetic (both open Google Fonts).
const phudu = Phudu({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-phudu',
  weight: ['400', '500', '600', '700'],
});

const urbanist = Urbanist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-urbanist',
  weight: ['400', '500', '600', '700'],
});

// Handwritten accent — used only for the founder's signature.
const caveat = Caveat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-caveat',
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://evergreen.estate'),
  title: {
    default: 'EverGreen Studio · Architecture & Real Estate',
    template: '%s · EverGreen',
  },
  description:
    'EverGreen is an architecture and real-estate studio designing, sourcing, and placing homes built for light, land, and longevity.',
  openGraph: {
    title: 'EverGreen Studio · Architecture & Real Estate',
    description: 'From concept to keys: a studio for homes built to last.',
    type: 'website',
    images: ['/images/villa-coast.jpg'],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#F2EFE7',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${phudu.variable} ${urbanist.variable} ${caveat.variable}`}>
      <body className="bg-paper font-sans text-ink">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
