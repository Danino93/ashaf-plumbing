import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "חשבון מים גבוה? פתרונות מקצועיים לחיסכון במים | אשף האינסטלציה",
  description: "מתמודדים עם חשבון מים גבוה? צוות המומחים שלנו מספק פתרונות מקצועיים לאיתור נזילות, תיקון צנרת ומניעת בזבוז מים. שירות 24/7 בכל הארץ",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/high-water-bill",
  },
  openGraph: {
    title: "פתרונות לחשבון מים גבוה | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור וטיפול בבעיות צריכת מים גבוהה. מומחים באיתור נזילות ותיקון צנרת.",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/high-water-bill",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/high-water-bill-solution.jpg",
        width: 800,
        height: 600,
        alt: "פתרונות לחשבון מים גבוה",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
