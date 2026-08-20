import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימות ביוב | שירות מקצועי 24/7",
  description: "שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים עם ציוד מתקדם, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה. התקשרו עכשיו 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages/sewage",
  },
  openGraph: {
    title: "פתיחת סתימות ביוב | שירות מקצועי 24/7",
    description: "שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים, ציוד מתקדם והגעה מהירה",
    url: "https://ashaf-d.com/plumbing/blockages/sewage",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
