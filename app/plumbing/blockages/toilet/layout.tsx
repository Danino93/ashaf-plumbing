import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימה באסלה | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לפתיחת סתימות באסלה ✓ זמינות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ צוות מקצועי ומנוסה ✓ ציוד מתקדם ✓ אחריות מלאה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages/toilet",
  },
  openGraph: {
    title: "פתיחת סתימה באסלה - שירות מקצועי 24/7",
    description: "שירות מקצועי לפתיחת סתימות באסלה. הגעה מהירה, מחיר הוגן ואחריות מלאה על העבודה. התקשרו עכשיו!",
    url: "https://ashaf-d.com/plumbing/blockages/toilet",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/toilet-blockage-service.jpg",
        width: 1200,
        height: 630,
        alt: "שירות פתיחת סתימות באסלה",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
