import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בחצר | מומחים לאיתור נזילות מים בגינה | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות בחצר ובגינה. מומחים באיתור נזילות תת קרקעיות ונזילות מים בחצר הבית ✓ ציוד מתקדם ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/yard-leak",
  },
  openGraph: {
    title: "איתור נזילות בחצר | מומחים לאיתור נזילות מים בגינה | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות בחצר ובגינה. מומחים באיתור נזילות תת קרקעיות ונזילות מים בחצר הבית ✓ ציוד מתקדם ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים",
    url: "https://ashaf-d.com/leak-detection/yard-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
