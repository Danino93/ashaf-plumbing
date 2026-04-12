import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בנשר | מאתר נזילות מקצועי 24/7 | אשף האינסטלציה',
  description: 'איתור נזילות בנשר והסביבה עם מצלמה תרמית, ציוד אקוסטי ובדיקה ללא הרס. שירות מקצועי ברמות יצחק, גבעת נשר, תל חנן וכל אזור נשר.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas/nesher' },
  openGraph: {
    title: 'איתור נזילות בנשר | אשף האינסטלציה',
    description: 'מומחים לאיתור נזילות בנשר עם ציוד מתקדם ושירות מהיר.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/nesher',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/plumber-nesher-hero.jpg', alt: 'איתור נזילות בנשר' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
