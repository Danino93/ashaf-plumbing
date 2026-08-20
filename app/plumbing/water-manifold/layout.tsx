import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "חנוכיית מים | התקנה ותיקון מקצועי | אשף האינסטלציה",
  description: "שירות מקצועי להתקנה, תיקון והחלפת חנוכיות מים בדירות ובבניינים. מומחים בהתקנת חנוכיות מים, פתרון נזילות וטיפול בלחץ מים. זמינים 24/7 בפריסה ארצית ✓ מחירים הוגנים ✓ שירות מהיר ✓",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/water-manifold",
  },
  openGraph: {
    title: "התקנה ותיקון חנוכיות מים - שירות מקצועי ואמין",
    description: "שירות מקצועי להתקנה ותיקון חנוכיות מים. מומחים עם ניסיון רב, זמינים 24/7, מחירים הוגנים ושירות מהיר.",
    url: "https://ashaf-d.com/plumbing/water-manifold",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/water-manifold-main.jpg",
        width: 800,
        height: 600,
        alt: "התקנת חנוכיית מים מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
