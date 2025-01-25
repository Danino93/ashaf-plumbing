import { Metadata } from 'next';

// הוספת סכמה של Schema.org
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'אשף האינסטלציה',
  image: '/images/plumber-hero.jpg',
  '@id': 'https://ashaf-d.com',
  url: 'https://ashaf-d.com',
  telephone: '+972-524516082',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'קריות ',
    addressLocality: 'חיפה',
    addressRegion: 'חיפה והצפון',
    addressCountry: 'IL'
  },
  areaServed: ['חיפה', 'קריות', 'צפון'],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
    ],
    opens: '00:00',
    closes: '23:59'
  },
  priceRange: '₪₪-₪₪₪',
  description: 'שירותי אינסטלציה מקצועיים באזור חיפה והצפון. מומחים באיתור נזילות, פתיחת סתימות, תיקוני צנרת והתקנות. זמינות 24/7 לקריאות חירום.',
  sameAs: [
    'https://www.facebook.com/ashaf.danino',
    'https://www.instagram.com/ashaf.danino'
  ]
};

export const metadata: Metadata = {
  title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית',
  description: 'שירותי אינסטלציה מקצועיים בפריסה ארצית. מומחים באיתור נזילות, פתיחת סתימות, תיקוני צנרת והתקנות. ✓ זמינות 24/7 ✓ הגעה תוך שעה ✓ מחירים הוגנים ✓ אחריות מלאה',
  keywords: 'אינסטלטור מקצועי, שירותי אינסטלציה, איתור נזילות, פתיחת סתימות, תיקון צנרת, התקנת דוד שמש, שרברב מומלץ, אינסטלטור בצפון, אינסטלטור במרכז',
  openGraph: {
    title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים 24/7',
    description: 'שירותי אינסטלציה מקצועיים בפריסה ארצית. צוות מומחים זמין 24/7 לכל שירותי האינסטלציה. הגעה מהירה, מחירים הוגנים ואחריות מלאה.',
    url: 'https://ashaf-d.com',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: '/images/plumber-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
      }
    ],
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
    description: 'שירותי אינסטלציה מקצועיים בפריסה ארצית. צוות מומחים זמין 24/7.',
    images: ['/images/plumber-hero.jpg'],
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
    },
  },
  verification: {
    google: 'YOUR-GOOGLE-VERIFICATION-ID',
  },
  alternates: {
    canonical: 'https://ashaf-d.com',
    languages: {
      'en-US': 'https://ashaf-d.com/en',
      'ar': 'https://ashaf-d.com/ar',
      'ru': 'https://ashaf-d.com/ru',
    },
  },
  authors: [{ name: 'אשף האינסטלציה', url: 'https://ashaf-d.com/about' }],
  creator: 'אשף האינסטלציה',
  publisher: 'אשף האינסטלציה',
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
  },
  other: {
    'theme-color': '#1e3a8a',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-title': 'אשף האינסטלציה',
    'format-detection': 'telephone=yes',
    'revisit-after': '7 days',
    'msapplication-TileColor': '#1e3a8a',
    'msapplication-config': '/browserconfig.xml',
    'schema-org': JSON.stringify(businessSchema)
  }
}; 