import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות סיב אופטי | בדיקת צנרת מתקדמת | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות באמצעות מצלמת סיב אופטי מתקדמת. מומחים בבדיקת צנרת ביוב, ניקוזים ומרזבים ✓ ציוד חדשני ✓ שירות 24/7 ✓ מחירים הוגנים",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/fiber-optic",
  },
  openGraph: {
    title: "איתור נזילות סיב אופטי | בדיקת צנרת מתקדמת | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות באמצעות מצלמת סיב אופטי מתקדמת. מומחים בבדיקת צנרת ביוב, ניקוזים ומרזבים ✓ ציוד חדשני ✓ שירות 24/7 ✓ מחירים הוגנים",
    url: "https://ashaf-d.com/leak-detection/fiber-optic",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
