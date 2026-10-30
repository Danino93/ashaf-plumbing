import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'שרברב בעכו ✓ 4.87★ | עיר עתיקה + שכונות • דירוג 4.87 מ-780 ביקורות',
  description: 'שרברב בעכו לעיר העתיקה והשכונות החדשות • 4.87 דירוג ממוצע • הגעה בחצי שעה-שעה • תיקון באותו יום • נזילות, סתימות, צנרת • ביקור מ-250 ₪ • 052-4516082',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/akko',
  },
  openGraph: {
    title: 'שרברב בעכו ✓ 4.87★ | דירוג 4.87 מ-780 ביקורות • 24/7',
    description: 'שרברב בעכו לעיר העתיקה והשכונות החדשות • 4.87 דירוג ממוצע • הגעה מהירה',
    url: 'https://ashaf-d.com/plumbing/areas/akko',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
