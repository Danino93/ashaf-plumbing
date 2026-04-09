import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות ברעננה | מומחה לאיתור נזילה ברעננה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי ברעננה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/raanana',
  },
  openGraph: {
    title: 'איתור נזילות ברעננה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות ברעננה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/raanana',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
