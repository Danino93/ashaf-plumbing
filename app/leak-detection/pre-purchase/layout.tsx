import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "בדיקת צנרת לפני קנייה | בדיקת אינסטלציה לפני רכישת דירה | אשף האינסטלציה",
  description: "שירות מקצועי לבדיקת צנרת לפני קניית דירה. כולל בדיקה מקיפה של מערכת האינסטלציה, איתור נזילות סמויות ודוח מפורט. מנעו הפתעות לא נעימות ✓ מומחים מוסמכים ✓ ציוד מתקדם",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/pre-purchase",
  },
  openGraph: {
    title: "בדיקת צנרת לפני קנייה | בדיקת אינסטלציה לפני רכישת דירה | אשף האינסטלציה",
    description: "שירות מקצועי לבדיקת צנרת לפני קניית דירה. כולל בדיקה מקיפה של מערכת האינסטלציה, איתור נזילות סמויות ודוח מפורט. מנעו הפתעות לא נעימות ✓ מומחים מוסמכים ✓ ציוד מתקדם",
    url: "https://ashaf-d.com/leak-detection/pre-purchase",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
