import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות במעלות | מומחה לאיתור נזילה במעלות | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי במעלות. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/maalot',
  },
  openGraph: {
    title: 'איתור נזילות במעלות | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות במעלות. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/maalot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
