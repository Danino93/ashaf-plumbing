import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'שרברב בקריות ✓ 4.87★ | ביאליק מוצקין ים אתא • 782 ביקורות',
  description: 'שרברב מקומי מקריית אתא לכל הקריות • 4.87 דירוג ממוצע • הגעה בחצי שעה-שעה • תיקון באותו יום • נזילות, סתימות, צנרת • ביקור מ-250 ₪ • 052-4516082',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/krayot',
  },
  openGraph: {
    title: 'שרברב בקריות ✓ 4.87★ | דירוג 4.87 מ-782 ביקורות • 24/7',
    description: 'שרברב מקומי מקריית אתא לכל הקריות • 4.87 דירוג ממוצע • הגעה בחצי שעה-שעה',
    url: 'https://ashaf-d.com/plumbing/areas/krayot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
