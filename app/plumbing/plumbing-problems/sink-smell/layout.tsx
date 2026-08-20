import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "טיפול בריח רע מהכיור | אשף האינסטלציה - מומחים לפתרון ריחות",
  description: "מומחים לטיפול בריח רע מהכיור ✓ שירות מקצועי 24/7 ✓ פתרון מהיר לריחות רעים ✓ צוות מיומן ✓ אחריות מלאה ✓ מחירים הוגנים",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/sink-smell",
  },
  openGraph: {
    title: "פתרון מקצועי לריח רע מהכיור | אשף האינסטלציה",
    description: "סובלים מריח רע בכיור? המומחים שלנו יטפלו בבעיה באופן מקצועי עם אחריות מלאה. זמינים 24/7 לכל סוגי הריחות הרעים במטבח ובאמבטיה",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/sink-smell",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/sink-smell.jpg",
        width: 800,
        height: 600,
        alt: "טיפול בריח רע מהכיור",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
