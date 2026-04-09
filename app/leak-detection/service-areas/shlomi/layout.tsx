import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בשלומי | מומחה לאיתור נזילה בשלומי | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בשלומי. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/shlomi',
  },
  openGraph: {
    title: 'איתור נזילות בשלומי | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בשלומי. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/shlomi',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
