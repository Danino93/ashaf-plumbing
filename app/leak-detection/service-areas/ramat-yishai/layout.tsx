import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות ברמת ישי | מומחה לאיתור נזילה ברמת ישי | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי ברמת ישי. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/ramat-yishai',
  },
  openGraph: {
    title: 'איתור נזילות ברמת ישי | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות ברמת ישי. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/ramat-yishai',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
