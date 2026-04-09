import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בתל אביב | מומחה לאיתור נזילה בתל אביב | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בתל אביב. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/tel-aviv',
  },
  openGraph: {
    title: 'איתור נזילות בתל אביב | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בתל אביב. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/tel-aviv',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
