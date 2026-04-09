import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בקריות | מומחה לאיתור נזילה בקריות | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בקריות. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/krayot',
  },
  openGraph: {
    title: 'איתור נזילות בקריות | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בקריות. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/krayot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
