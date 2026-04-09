import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בחדרה | מומחה לאיתור נזילה בחדרה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בחדרה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/hadera',
  },
  openGraph: {
    title: 'איתור נזילות בחדרה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בחדרה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/hadera',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
