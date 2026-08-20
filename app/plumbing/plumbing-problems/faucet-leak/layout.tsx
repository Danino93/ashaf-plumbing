import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון נזילה בברז | מומחה אינסטלציה מוסמך 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לתיקון נזילות בברז - זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה. מומחים בתיקון כל סוגי הברזים: ברז כיור, ברז אמבטיה, ברז מטבח ועוד ✓ מחירים הוגנים ✓ שירות מקצועי",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/faucet-leak",
  },
  openGraph: {
    title: "תיקון נזילה בברז - שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "מומחים בתיקון נזילות בברז - שירות מקצועי 24/7, הגעה מהירה, אחריות מלאה. התקשרו עכשיו!",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/faucet-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/faucet-leak-repair.jpg",
        width: 800,
        height: 600,
        alt: "תיקון נזילה בברז על ידי אינסטלטור מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
