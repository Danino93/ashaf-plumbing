import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בטבריה | מומחה לאיתור נזילה בטבריה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בטבריה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/tiberias',
  },
  openGraph: {
    title: 'איתור נזילות בטבריה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בטבריה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/tiberias',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
