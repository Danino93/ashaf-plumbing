import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בהוד השרון | מומחה לאיתור נזילה בהוד השרון | אשף האינסטלציה',
  description: 'שירות איתור נזילות מקצועי בהוד השרון. מצלמה תרמית, סיב אופטי וגלאי אקוסטי. הגעה תוך 30 דקות, שירות 24/7, ללא הרס מיותר.',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/service-areas/hod-hasharon',
  },
  openGraph: {
    title: 'איתור נזילות בהוד השרון | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות בהוד השרון. שירות מהיר ומקצועי 24/7.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/hod-hasharon',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
