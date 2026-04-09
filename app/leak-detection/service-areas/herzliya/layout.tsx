import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בהרצליה | מומחה לאיתור נזילה בהרצליה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בהרצליה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/herzliya',
  },
  openGraph: {
    title: 'איתור נזילות בהרצליה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בהרצליה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/herzliya',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
