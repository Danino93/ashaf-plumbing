import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בנוף הגליל | מומחה לאיתור נזילה בנוף הגליל | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בנוף הגליל. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/nof-hagalil',
  },
  openGraph: {
    title: 'איתור נזילות בנוף הגליל | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בנוף הגליל. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/nof-hagalil',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
