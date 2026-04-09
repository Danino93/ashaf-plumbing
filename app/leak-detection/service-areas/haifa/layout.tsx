import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בחיפה | מומחה לאיתור נזילה בחיפה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בחיפה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/haifa',
  },
  openGraph: {
    title: 'איתור נזילות בחיפה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בחיפה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/haifa',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
