import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בנהריה | מומחה לאיתור נזילה בנהריה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בנהריה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/nahariya',
  },
  openGraph: {
    title: 'איתור נזילות בנהריה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בנהריה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/nahariya',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
