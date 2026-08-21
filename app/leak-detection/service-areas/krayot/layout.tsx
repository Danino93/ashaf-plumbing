import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בקריות מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה',
  description: 'נזילה בקריות? מגיעים תוך 30 דקות עם מצלמה תרמית וסיב אופטי, איתור מדויק ללא הרס. מ-1,200 ₪, שירות 24/7 ואחריות מלאה על התוצאה. חייגו עכשיו לאבחון מהיר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/krayot',
  },
  openGraph: {
    title: 'איתור נזילות בקריות מ-1,200 ₪ | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בקריות. הגעה מהירה, ציוד מתקדם, מחיר הוגן מ-1,200 ₪. שירות 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/krayot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
