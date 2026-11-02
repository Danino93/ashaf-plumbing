import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת מסנני מים | מומחה מסנני מים בפריסה ארצית | אשף האינסטלציה",
  description: "שירות מקצועי להתקנת מסנני מים לבית ולעסק. מומחים בהתקנה, תחזוקה והחלפת פילטרים. התקנת מערכות סינון מים מתקדמות עם אחריות מלאה ✓ מחירים הוגנים ✓ שירות 24/7 ✓",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/water-filter",
  },
  openGraph: {
    title: "התקנת מסנני מים מקצועית | שירות מהיר ואמין",
    description: "התקנת מסנני מים מקצועית עם אחריות. מומחים בהתקנה ותחזוקת מערכות סינון מים. שירות 24/7 בכל הארץ.",
    url: "https://ashaf-d.com/plumbing/water-filter",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/water-filter-installation.jpg",
        width: 800,
        height: 600,
        alt: "התקנת מסנן מים מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
