import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בבני ברק | מומחה לאיתור נזילה בבני ברק | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בבני ברק. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/bnei-brak',
  },
  openGraph: {
    title: 'איתור נזילות בבני ברק | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בבני ברק. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/bnei-brak',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
