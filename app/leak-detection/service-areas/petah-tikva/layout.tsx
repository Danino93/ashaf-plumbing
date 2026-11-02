import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בפתח תקווה מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה',
  description: 'איתור נזילות בפתח תקווה מ-1,200 ₪ ✔️ מגיעים בחצי שעה-שעה עם מצלמה תרמית וסיב אופטי, ללא הרס. שירות 24/7 ואחריות מלאה. חייגו עכשיו.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva' },
  openGraph: {
    title: 'איתור נזילות בפתח תקווה מ-1,200 ₪ | אשף האינסטלציה',
    description: 'איתור נזילות בפתח תקווה מ-1,200 ₪ - הגעה מהירה, ציוד מתקדם, מחיר הוגן. שירות 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/leak-detection.jpg', alt: 'איתור נזילות בפתח תקווה' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
