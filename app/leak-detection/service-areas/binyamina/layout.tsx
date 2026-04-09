import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בבנימינה | מומחה לאיתור נזילה בבנימינה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בבנימינה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/binyamina',
  },
  openGraph: {
    title: 'איתור נזילות בבנימינה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בבנימינה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/binyamina',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
