import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פיצוץ בצינור | שירות תיקון מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות חירום 24/7 לתיקון פיצוץ בצינור. מומחים בטיפול בפיצוצי צנרת, איתור נזילות ותיקון מיידי. הגעה תוך 30 דקות בכל אזור חיפה והקריות. התקשרו עכשיו!",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/pipe-burst",
  },
  openGraph: {
    title: "✅ פיצוץ בצינור - שירות חירום מקצועי 24/7",
    description: "שירות מקצועי לתיקון פיצוץ בצינור עם אחריות מלאה. צוות מומחים מיומן, הגעה מהירה, ומחירים הוגנים. התקשרו עכשיו לפתרון מיידי!",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/pipe-burst",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/pipe-burst-emergency.jpg",
        width: 800,
        height: 600,
        alt: "תיקון פיצוץ בצינור",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
