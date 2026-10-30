import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בקיסריה מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה',
  description: 'איתור נזילות בקיסריה מ-1,200 ₪ ✔️ מגיעים בחצי שעה-שעה עם מצלמה תרמית וסיב אופטי, ללא הרס. שירות 24/7 ואחריות מלאה. חייגו עכשיו.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/caesarea',
  },
  openGraph: {
    title: 'איתור נזילות בקיסריה מ-1,200 ₪ | אשף האינסטלציה',
    description: 'איתור נזילות בקיסריה מ-1,200 ₪ - הגעה מהירה, ציוד מתקדם, מחיר הוגן. שירות 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/caesarea',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
