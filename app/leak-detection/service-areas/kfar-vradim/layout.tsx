import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בכפר ורדים | מומחה לאיתור נזילה בכפר ורדים | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בכפר ורדים. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/kfar-vradim',
  },
  openGraph: {
    title: 'איתור נזילות בכפר ורדים | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בכפר ורדים. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/kfar-vradim',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
