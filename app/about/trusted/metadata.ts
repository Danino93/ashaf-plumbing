import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'אינסטלטור יצאת צדיק - שירותי אינסטלציה מקצועיים ואמינים 24/7',
  description: 'אינסטלטור מקצועי ואמין בפריסה ארצית. שירות 24/7, מחירים הוגנים, אחריות מלאה על כל עבודה. התקשרו עכשיו לייעוץ חינם!',
  keywords: 'אינסטלטור מומלץ, שירותי אינסטלציה, תיקון נזילות, פתיחת סתימות, אינסטלטור מקצועי, שירות 24/7, אינסטלטור אמין, שרברב מומלץ, שרברב מקצועי, אינסטלטור בירושלים, אינסטלטור בתל אביב, אינסטלטור בחיפה, תיקון צנרת, החלפת צנרת',
  openGraph: {
    title: 'אינסטלטור יצאת צדיק - השירות המקצועי והאמין ביותר',
    description: 'שירותי אינסטלציה מקצועיים 24/7 בכל רחבי הארץ. מחירים הוגנים ושירות מעולה.',
    images: [
      {
        url: '/images/plumber-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'אינסטלטור מקצועי בעבודה - שירותי אינסטלציה 24/7',
      },
      {
        url: '/images/plumbing-services.jpg',
        width: 1200,
        height: 630,
        alt: 'שירותי אינסטלציה מקצועיים - תיקון והחלפת צנרת',
      }
    ],
    locale: 'he_IL',
    type: 'website',
    siteName: 'אינסטלטור יצאת צדיק',
    url: 'https://your-domain.com/about/trusted',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'אינסטלטור יצאת צדיק - שירותי אינסטלציה מקצועיים',
    description: 'שירותי אינסטלציה 24/7 בכל רחבי הארץ. צוות מקצועי, מחירים הוגנים ושירות מעולה.',
    images: ['/images/plumber-hero.jpg'],
    creator: '@YourTwitterHandle',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'notranslate': true,
    },
    nocache: true,
  },
  verification: {
    google: 'YOUR-GOOGLE-VERIFICATION-ID',
    yandex: 'YOUR-YANDEX-VERIFICATION-ID',
  },
  alternates: {
    canonical: 'https://your-domain.com/about/trusted',
    languages: {
      'en-US': 'https://your-domain.com/en/about/trusted',
      'ar': 'https://your-domain.com/ar/about/trusted',
      'ru': 'https://your-domain.com/ru/about/trusted',
    },
  },
  authors: [{ name: 'אינסטלטור יצאת צדיק', url: 'https://your-domain.com/about/us' }],
  category: 'שירותי אינסטלציה',
  creator: 'אינסטלטור יצאת צדיק',
  publisher: 'אינסטלטור יצאת צדיק בע"מ',
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
  },
  other: {
    'theme-color': '#1e3a8a',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-title': 'אינסטלטור יצאת צדיק',
    'format-detection': 'telephone=yes',
    'revisit-after': '7 days',
    'msapplication-TileColor': '#1e3a8a',
    'msapplication-config': '/browserconfig.xml',
    'google-site-verification': 'YOUR-GOOGLE-VERIFICATION-ID',
  },
  applicationName: 'אינסטלטור יצאת צדיק',
  referrer: 'origin-when-cross-origin',
  generator: 'Next.js',
  themeColor: '#1e3a8a',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  manifest: '/manifest.json',
}; 