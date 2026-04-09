import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בקיסריה | מומחה לאיתור נזילה בקיסריה | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בקיסריה. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/caesarea',
  },
  openGraph: {
    title: 'איתור נזילות בקיסריה | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בקיסריה. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/caesarea',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
