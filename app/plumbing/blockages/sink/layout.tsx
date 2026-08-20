import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימה בכיור | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לפתיחת סתימות בכיור במטבח ובאמבטיה. זמינות 24/7, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה. צוות מקצועי ומיומן עם ניסיון רב בפתיחת סתימות.",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages/sink",
  },
  openGraph: {
    title: "פתיחת סתימה בכיור | שירות מקצועי ומהיר",
    description: "שירות מקצועי לפתיחת סתימות בכיור. זמינות 24/7, הגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה.",
    url: "https://ashaf-d.com/plumbing/blockages/sink",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/sink-blockage-hero.jpg",
        width: 1200,
        height: 630,
        alt: "פתיחת סתימה בכיור",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
