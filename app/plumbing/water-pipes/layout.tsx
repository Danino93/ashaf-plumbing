import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון צנרת מים | שירות מקצועי 24/7 בחיפה והצפון | אשף האינסטלציה",
  description: "שירות תיקון צנרת מים מקצועי ואמין בחיפה, קריות, עכו, כרמיאל, נהריה ובכל הצפון. מומחים בתיקון נזילות, החלפת צנרת ישנה, ואיתור נזילות. זמינים 24/7 לכל קריאה. ☎ 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/water-pipes",
  },
  openGraph: {
    title: "תיקון צנרת מים - שירות מקצועי ואמין 24/7 בחיפה והצפון",
    description: "שירות תיקון והחלפת צנרת מים מקצועי בחיפה והצפון. מומחים בתיקון נזילות ושיפוץ מערכות אינסטלציה. הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
    url: "https://ashaf-d.com/plumbing/water-pipes",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/water-pipes-repair.jpg",
        width: 800,
        height: 600,
        alt: "תיקון צנרת מים מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
