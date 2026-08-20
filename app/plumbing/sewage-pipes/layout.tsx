import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון צנרת ביוב | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לתיקון צנרת ביוב, פתיחת סתימות, החלפת צנרת ביוב ופתרונות מתקדמים. זמינות 24/7, מחירים הוגנים ושירות מהיר באזור חיפה והקריות. התקשרו עכשיו!",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/sewage-pipes",
  },
  openGraph: {
    title: "תיקון צנרת ביוב - שירות מקצועי ואמין 24/7",
    description: "שירות מקצועי לתיקון צנרת ביוב עם אחריות מלאה. צוות מיומן, ציוד מתקדם ומחירים הוגנים. זמינים 24/7 לכל קריאה.",
    url: "https://ashaf-d.com/plumbing/sewage-pipes",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/sewage-repair-hero.jpg",
        width: 800,
        height: 600,
        alt: "תיקון צנרת ביוב",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
