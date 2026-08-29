import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { LanguageProvider } from '@/lib/language-context';
import { Toaster } from '@/components/ui/sonner';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://amorino.co.ke'),
  title: 'Amorino Cafe & Restaurant — Eat. Drink. Love.',
  description:
    'Discover the menu, dishes, drinks, and hospitality of Amorino Cafe & Restaurant in Mombasa.',
  keywords: ['Amorino', 'Cafe', 'Restaurant', 'Mombasa', 'Kenya', 'Menu', 'Coffee', 'Food', 'KSh'],
  openGraph: {
    title: 'Amorino Cafe & Restaurant — Eat. Drink. Love.',
    description:
      'Discover the menu, dishes, drinks, and hospitality of Amorino Cafe & Restaurant in Mombasa.',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://i.postimg.cc/DyXtfw9v/logo1111.png',
        width: 1200,
        height: 630,
        alt: 'Amorino Cafe & Restaurant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amorino Cafe & Restaurant — Eat. Drink. Love.',
    description:
      'Discover the menu, dishes, drinks, and hospitality of Amorino Cafe & Restaurant in Mombasa.',
    images: ['https://i.postimg.cc/DyXtfw9v/logo1111.png'],
  },
  icons: {
    icon: 'https://i.postimg.cc/DyXtfw9v/logo1111.png',
    apple: 'https://i.postimg.cc/DyXtfw9v/logo1111.png',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Amorino Cafe & Restaurant',
  description:
    'A luxury cafe and restaurant in the heart of Mombasa, serving breakfast, coffee, fresh juices, and authentic Kenyan and international cuisine.',
  slogan: 'Eat. Drink. Love.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mombasa',
    addressCountry: 'KE',
  },
  servesCuisine: ['Kenyan', 'International', 'Coffee', 'Breakfast'],
  priceRange: 'KSh',
  image: 'https://i.postimg.cc/DyXtfw9v/logo1111.png',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
