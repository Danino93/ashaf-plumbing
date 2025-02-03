import { Metadata } from 'next';
import { generateMetadata } from '@/lib/metadata/generators';
import { BUSINESS_INFO } from '@/lib/metadata/constants';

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

export const metadata: Metadata = generateMetadata({
  title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית',
  description: 'שירותי אינסטלציה מקצועיים בפריסה ארצית. מומחים באיתור נזילות, פתיחת סתימות, תיקוני צנרת והתקנות. ✓ זמינות 24/7 ✓ הגעה תוך שעה ✓ מחירים הוגנים ✓ אחריות מלאה',
  keywords: [
    'אינסטלטור מקצועי',
    'שירותי אינסטלציה',
    'איתור נזילות',
    'פתיחת סתימות',
    'תיקון צנרת',
    'התקנת דוד שמש',
    'שרברב מומלץ',
    'אינסטלטור בצפון',
    'אינסטלטור במרכז'
  ],
  images: BUSINESS_INFO.images,
  canonical: 'https://ashaf-d.com',
  alternates: {
    canonical: 'https://ashaf-d.com',
    
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  other: {
    'google-site-verification': 'YOUR-GOOGLE-VERIFICATION-ID'
  }
}); 