import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון ניאגרה סמויה | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לתיקון והתקנת ניאגרה סמויה. מומחים בכל סוגי הניאגרות הסמויות: גרואה, גבריט ועוד. זמינות 24/7, הגעה תוך 30 דקות ואחריות מלאה על העבודה.",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/concealed-tank",
  },
  openGraph: {
    title: "תיקון ניאגרה סמויה - שירות מקצועי עם אחריות",
    description: "שירות מקצועי לתיקון והתקנת ניאגרה סמויה. מומחים בכל סוגי הניאגרות הסמויות. זמינות 24/7 והגעה מהירה.",
    url: "https://ashaf-d.com/plumbing/concealed-tank",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/concealed-tank-repair.jpg",
        width: 1200,
        height: 800,
        alt: "תיקון ניאגרה סמויה מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
