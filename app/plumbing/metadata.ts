import { PageMetadata } from '@/lib/metadata/types';
import { createServiceSchema } from '@/lib/metadata/schemas';

// Service Info
const serviceInfo = {
  id: "plumbing-services",
  name: "שירותי אינסטלציה",
  description: "שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית. מומחים בתיקון נזילות, החלפת צנרת, פתיחת סתימות ושירותי ביוב. התקשרו עכשיו לייעוץ חינם!",
  shortDescription: "שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית",
  features: ["פתיחת סתימות", "תיקון נזילות", "החלפת צנרת", "שירותי ביוב"],
  benefits: ["זמינות 24/7", "הגעה תוך 30 דקות", "מחירים הוגנים", "אחריות מלאה"],
  images: [
    {
      url: "/images/plumbing-services.jpg",
      width: 800,
      height: 600,
      alt: "שירותי אינסטלציה מקצועיים"
    }
  ]
};

export const metadata: PageMetadata = {
  title: 'שירותי אינסטלציה מקצועיים | אשף האינסטלציה - מומחים בתיקון וחידוש צנרת',
  description: serviceInfo.description,
  keywords: [
    'אינסטלציה',
    'שירותי אינסטלציה',
    'תיקון נזילות',
    'החלפת צנרת',
    'פתיחת סתימות',
    'שירותי ביוב',
    'אינסטלטור מקצועי',
    'תיקון צנרת',
    'שירות 24/7',
    'אינסטלטור בחיפה',
    'אינסטלטור בקריות'
  ],
  openGraph: {
    title: 'שירותי אינסטלציה מקצועיים | אשף האינסטלציה',
    description: serviceInfo.shortDescription,
    url: 'https://ashaf-d.com/plumbing',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: serviceInfo.images
  },
  schema: createServiceSchema(serviceInfo)
}; 