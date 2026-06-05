import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בצנרת מים | מומחים לאיתור נזילות בצנרת | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות בצנרת מים באמצעות ציוד מתקדם. מומחים באיתור נזילות בצנרת ביתית ומסחרית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ שירות 24/7",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/water-pipe",
  },
  openGraph: {
    title: "איתור נזילות בצנרת מים | מומחים לאיתור נזילות בצנרת | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות בצנרת מים באמצעות ציוד מתקדם. מומחים באיתור נזילות בצנרת ביתית ומסחרית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ שירות 24/7",
    url: "https://ashaf-d.com/leak-detection/water-pipe",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
