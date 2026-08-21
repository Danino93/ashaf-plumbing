import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בפתח תקווה מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה',
  description: 'נזילה בפתח תקווה? מגיעים תוך 30 דקות עם מצלמה תרמית וסיב אופטי, איתור מדויק ללא הרס. מ-1,200 ₪, שירות 24/7 ואחריות מלאה על התוצאה. חייגו עכשיו לאבחון מהיר.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva' },
  openGraph: {
    title: 'איתור נזילות בפתח תקווה מ-1,200 ₪ | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בפתח תקווה. הגעה מהירה, ציוד מתקדם, מחיר הוגן מ-1,200 ₪. שירות 24/7.',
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
