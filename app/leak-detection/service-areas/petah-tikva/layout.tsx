import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איתור נזילות בפתח תקווה | מאתר נזילות מקצועי | אשף האינסטלציה',
  description: 'איתור נזילות בפתח תקווה עם מצלמה תרמית, ציוד אקוסטי ובדיקת רטיבות ללא הרס. שירות לדירות, בתים פרטיים ובניינים.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva' },
  openGraph: {
    title: 'איתור נזילות בפתח תקווה | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות בפתח תקווה והסביבה.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/leak-detection.jpg', alt: 'איתור נזילות בפתח תקווה' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
