import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון ברז מטפטף | אשף האינסטלציה - מומחים בתיקון נזילות",
  description: "שירות מקצועי לתיקון ברז מטפטף ✓ זמינות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ אחריות מלאה על כל תיקון ✓ צוות מקצועי ומנוסה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/dripping-faucet",
  },
  openGraph: {
    title: "תיקון ברז מטפטף - שירות מקצועי עם אחריות | אשף האינסטלציה",
    description: "מתמודדים עם ברז מטפטף? צוות המומחים שלנו יגיע תוך 30 דקות לתיקון מקצועי. שירות 24/7, מחירים הוגנים ואחריות מלאה.",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/dripping-faucet",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/dripping-faucet-repair.jpg",
        width: 800,
        height: 600,
        alt: "תיקון ברז מטפטף על ידי אינסטלטור מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
