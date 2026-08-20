import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "ריח ביוב במקלחת? פתרון מקצועי מיידי | אשף האינסטלציה",
  description: "מתמודדים עם ריח ביוב במקלחת? שירות מקצועי 24/7 לטיפול בריחות ביוב, איתור מקור הריח ופתרון מהיר. מחירים הוגנים ✓ שירות מיידי ✓ אחריות מלאה ✓",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/shower-sewage-smell",
  },
  openGraph: {
    title: "פתרון מקצועי לריח ביוב במקלחת | שירות 24/7",
    description: "סובלים מריח ביוב במקלחת? צוות המומחים שלנו יאתר את מקור הריח ויטפל בבעיה באופן מיידי. שירות מקצועי 24/7 עם אחריות מלאה.",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/shower-sewage-smell",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/shower-sewage-smell.jpg",
        width: 800,
        height: 600,
        alt: "טיפול בריח ביוב במקלחת",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
