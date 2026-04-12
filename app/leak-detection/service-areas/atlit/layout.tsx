import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בעתלית | מאתר נזילות בחוף הכרמל | אשף האינסטלציה',
  description: 'איתור נזילות בעתלית ובחוף הכרמל עם מצלמה תרמית, בדיקות לחות וציוד מתקדם. שירות מקצועי לבתים פרטיים, דירות וגינות.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas/atlit' },
  openGraph: {
    title: 'איתור נזילות בעתלית | אשף האינסטלציה',
    description: 'בדיקת נזילות ורטיבות בעתלית ללא הרס מיותר.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/atlit',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/plumber-atlit-hero.jpg', alt: 'איתור נזילות בעתלית' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
