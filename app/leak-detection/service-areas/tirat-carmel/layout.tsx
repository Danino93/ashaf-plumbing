import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בטירת הכרמל | מצלמה תרמית ושירות 24/7 | אשף האינסטלציה',
  description: 'איתור נזילות בטירת הכרמל ללא הרס מיותר. בדיקת רטיבות בקירות, רצפה וצנרת עם מצלמה תרמית וציוד מתקדם.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas/tirat-carmel' },
  openGraph: {
    title: 'איתור נזילות בטירת הכרמל | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות בטירת הכרמל והסביבה.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/tirat-carmel',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/plumber-tirat-carmel-hero.jpg', alt: 'איתור נזילות בטירת הכרמל' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
