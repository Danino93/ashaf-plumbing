import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בעכו | מומחה לאיתור נזילה בעכו | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בעכו. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/akko',
  },
  openGraph: {
    title: 'איתור נזילות בעכו | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בעכו. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/akko',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
