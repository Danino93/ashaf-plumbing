import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות באור עקיבא | מומחה לאיתור נזילה באור עקיבא | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי באור עקיבא. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/or-akiva',
  },
  openGraph: {
    title: 'איתור נזילות באור עקיבא | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות באור עקיבא. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/or-akiva',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
