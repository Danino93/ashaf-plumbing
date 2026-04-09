import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בגבעתיים | מומחה לאיתור נזילה בגבעתיים | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בגבעתיים. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/givatayim',
  },
  openGraph: {
    title: 'איתור נזילות בגבעתיים | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בגבעתיים. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/givatayim',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
