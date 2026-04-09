import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות במגדל העמק | מומחה לאיתור נזילה במגדל העמק | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי במגדל העמק. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/migdal-haemek',
  },
  openGraph: {
    title: 'איתור נזילות במגדל העמק | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות במגדל העמק. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/migdal-haemek',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
