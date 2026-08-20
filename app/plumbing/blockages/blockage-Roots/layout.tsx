import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימת שורשים | מומחים לטיפול בשורשים בביוב 24/7",
  description: "שירות מקצועי לפתיחת סתימות שורשים בביוב. מומחים בטיפול בחדירת שורשים לצנרת, ניקוי וטיפול מונע. זמינים 24/7 בכל הארץ עם ציוד מתקדם ⭐ מחירים הוגנים ⭐ שירות מהיר",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages/blockage-Roots",
  },
  openGraph: {
    title: "מומחים לפתיחת סתימת שורשים בביוב | שירות 24/7",
    description: "שירות מקצועי לטיפול בחדירת שורשים לצנרת ביוב. צוות מומחים, ציוד מתקדם ופתרונות מקיפים לכל בעיית שורשים בביוב.",
    url: "https://ashaf-d.com/plumbing/blockages/blockage-Roots",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/root-blockage-og.jpg",
        width: 1200,
        height: 630,
        alt: "שירות פתיחת סתימות שורשים מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
