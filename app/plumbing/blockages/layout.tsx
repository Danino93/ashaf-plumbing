import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימות 24/7 | שירות מקצועי ומהיר | אשף האינסטלציה",
  description: "שירות מקצועי לפתיחת סתימות בכל הארץ ⭐ זמינות 24/7 ⭐ מחירים הוגנים ⭐ צוות מקצועי ומנוסה ⭐ פתרון מהיר לכל סוגי הסתימות ⭐ התחייבות לתוצאות",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages",
  },
  openGraph: {
    title: "שירות מקצועי לפתיחת סתימות 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי ומהיר לפתיחת סתימות בכל מקום בבית. צוות מומחים זמין 24/7 לטיפול בכל סוגי הסתימות. התקשרו עכשיו!",
    url: "https://ashaf-d.com/plumbing/blockages",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/blockages-hero.jpg",
        width: 1200,
        height: 630,
        alt: "שירות פתיחת סתימות מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
