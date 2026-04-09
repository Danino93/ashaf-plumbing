import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בכפר סבא | מומחה לאיתור נזילה בכפר סבא | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בכפר סבא. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/kfar-saba',
  },
  openGraph: {
    title: 'איתור נזילות בכפר סבא | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בכפר סבא. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/kfar-saba',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
