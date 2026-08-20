import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "נזילה בסיפון | תיקון מקצועי ומהיר 24/7 | אשף האינסטלציה",
  description: "מומחים בתיקון נזילות בסיפון ✓ שירות מקצועי 24/7 ✓ הגעה תוך 30 דקות ✓ אחריות מלאה על העבודה ✓ צוות מוסמך ומנוסה ✓ פתרון מהיר לכל סוגי הנזילות בסיפון",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/siphon-leak",
  },
  openGraph: {
    title: "תיקון נזילה בסיפון - שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לתיקון נזילות בסיפון. צוות מומחים מוסמך, הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/siphon-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/siphon-leak-repair.jpg",
        width: 800,
        height: 600,
        alt: "תיקון נזילה בסיפון",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
