import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בכרמיאל | מומחה לאיתור נזילה בכרמיאל | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בכרמיאל. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/karmiel',
  },
  openGraph: {
    title: 'איתור נזילות בכרמיאל | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בכרמיאל. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/karmiel',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
