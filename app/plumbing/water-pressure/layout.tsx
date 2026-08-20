import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "הגברת לחץ מים | פתרונות מקצועיים להגברת לחץ מים | אשף האינסטלציה",
  description: "שירות מקצועי להגברת לחץ מים בבית ובעסק. פתרונות מתקדמים, התקנת משאבות, טיפול בצנרת ומערכות הגברת לחץ. מומחים בתחום עם ניסיון של שנים ✓ שירות 24/7 ✓ אחריות מלאה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/water-pressure",
  },
  openGraph: {
    title: "שירות מקצועי להגברת לחץ מים | פתרונות מתקדמים",
    description: "פתרונות מקצועיים להגברת לחץ מים בבית ובעסק. התקנת משאבות, טיפול בצנרת ומערכות הגברת לחץ מתקדמות",
    url: "https://ashaf-d.com/plumbing/water-pressure",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/water-pressure-main.jpg",
        width: 1200,
        height: 630,
        alt: "התקנת מערכת הגברת לחץ מים מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
