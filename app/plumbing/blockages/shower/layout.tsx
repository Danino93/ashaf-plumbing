import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימה במקלחת | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לפתיחת סתימות במקלחת 24/7. מענה מהיר תוך 30 דקות, צוות מקצועי ומיומן, אחריות מלאה על העבודה. התקשרו עכשיו 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages/shower",
  },
  openGraph: {
    title: "פתיחת סתימה במקלחת - שירות מקצועי 24/7",
    description: "שירות מקצועי לפתיחת סתימות במקלחת. זמינות 24/7, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה",
    url: "https://ashaf-d.com/plumbing/blockages/shower",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/shower-blockage-hero.jpg",
        width: 1200,
        height: 630,
        alt: "פתיחת סתימה במקלחת",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
