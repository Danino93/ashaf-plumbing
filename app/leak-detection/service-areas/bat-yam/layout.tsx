import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בבת ים | מומחה לאיתור נזילה בבת ים | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בבת ים. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/bat-yam',
  },
  openGraph: {
    title: 'איתור נזילות בבת ים | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בבת ים. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/bat-yam',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
