import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'שרברב בנהריה ✓ 4.87★ | דירוג 4.87 מ-782 ביקורות • 24/7 הגעה מהירה',
  description: 'שרברב מקומי בנהריה • 4.87 דירוג ממוצע • הגעה בחצי שעה-שעה • תיקון באותו יום • נזילות, סתימות, צנרת, איטום • ביקור מ-250 ₪ • 052-4516082',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/nahariya',
  },
  openGraph: {
    title: 'שרברב בנהריה ✓ 4.87★ | דירוג 4.87 מ-782 ביקורות • 24/7',
    description: 'שרברב מקומי בנהריה • 4.87 דירוג ממוצע • הגעה בחצי שעה-שעה • תיקון באותו יום',
    url: 'https://ashaf-d.com/plumbing/areas/nahariya',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
