import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בחולון | מומחה לאיתור נזילה בחולון | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בחולון. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/holon',
  },
  openGraph: {
    title: 'איתור נזילות בחולון | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בחולון. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/holon',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
