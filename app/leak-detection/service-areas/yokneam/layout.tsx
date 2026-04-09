import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות ביוקנעם | מומחה לאיתור נזילה ביוקנעם | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי ביוקנעם. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/yokneam',
  },
  openGraph: {
    title: 'איתור נזילות ביוקנעם | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות ביוקנעם. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/yokneam',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
