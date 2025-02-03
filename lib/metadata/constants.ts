import { BusinessInfo, ServiceInfo } from './types';

export const BASE_URL = 'https://ashaf-d.com';
export const DEFAULT_LOCALE = 'he_IL';
export const DEFAULT_THEME_COLOR = '#1E40AF';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'אשף האינסטלציה',
  legalName: 'אשף האינסטלציה בע"מ',
  logo: '/images/logo.png',
  telephone: '052-4516082',
  email: 'contact@ashaf-d.com',
  address: {
    streetAddress: 'קריות',
    addressLocality: 'חיפה',
    addressRegion: 'חיפה והצפון',
    addressCountry: 'IL'
  },
  socialMedia: {
    facebook: 'https://www.facebook.com/ashaf.danino',
    instagram: 'https://www.instagram.com/ashaf.danino'
  },
  openingHours: {
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '00:00',
    closes: '23:59'
  },
  priceRange: '₪₪-₪₪₪',
  description: 'שירותי אינסטלציה מקצועיים באזור חיפה והצפון. מומחים באיתור נזילות, פתיחת סתימות, תיקוני צנרת והתקנות. זמינות 24/7 לקריאות חירום.',
  images: [
    {
      url: '/images/plumber-hero.jpg',
      width: 1200,
      height: 630,
      alt: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים'
    }
  ],
  areaServed: ['חיפה', 'קריות', 'צפון']
};

export const SERVICES: Record<string, ServiceInfo> = {
  'leak-detection': {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות מים עם ציוד מתקדם: מצלמה טרמית, סיב אופטי וגלאי נזילות. מומחים באיתור נזילות בקירות, רצפה וצנרת.',
    shortDescription: 'איתור מדויק של נזילות מים בכל מקום',
    features: [
      'איתור נזילות בקירות',
      'איתור נזילות מתחת לריצוף',
      'איתור נזילות בצנרת',
      'בדיקת נזילות ללא הרס'
    ],
    benefits: [
      'איתור מדויק ללא הרס',
      'חיסכון בזמן וכסף',
      'מניעת נזקים עתידיים',
      'שימוש בטכנולוגיה מתקדמת'
    ],
    equipment: [
      'מצלמה תרמית FLIR',
      'גלאי נזילות אולטרסוני',
      'מצלמת צנרת',
      'ציוד לבדיקת לחץ'
    ],
    images: [
      {
        url: '/images/leak-detection-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות מקצועי - אשף האינסטלציה'
      }
    ],
    relatedServices: ['plumbing', 'sewage-inspection'],
    priceRange: '₪₪₪'
  },
  'plumbing': {
    id: 'plumbing',
    name: 'שירותי אינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית. מומחים בתיקון נזילות, החלפת צנרת, פתיחת סתימות ושירותי ביוב.',
    shortDescription: 'פתרונות אינסטלציה מקצועיים',
    features: [
      'תיקון נזילות',
      'החלפת צנרת',
      'פתיחת סתימות',
      'שירותי ביוב'
    ],
    benefits: [
      'שירות מקצועי ואמין',
      'זמינות 24/7',
      'מחירים הוגנים',
      'אחריות מלאה'
    ],
    images: [
      {
        url: '/images/plumbing-services.jpg',
        width: 1200,
        height: 630,
        alt: 'שירותי אינסטלציה מקצועיים - אשף האינסטלציה'
      }
    ],
    relatedServices: ['leak-detection', 'sewage-inspection']
  }
};

export const DEFAULT_META_TAGS = {
  viewport: 'width=device-width, initial-scale=1',
  'format-detection': 'telephone=yes, date=yes, address=yes, email=yes',
  'theme-color': DEFAULT_THEME_COLOR,
  'apple-mobile-web-app-capable': 'yes',
  'apple-mobile-web-app-title': BUSINESS_INFO.name,
  'revisit-after': '7 days',
  'msapplication-TileColor': DEFAULT_THEME_COLOR,
  'msapplication-config': '/browserconfig.xml'
}; 