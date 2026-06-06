import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות מתחת לריצוף | מצלמה תרמית | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות מתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות תת רצפתיות ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ 15 שנות ניסיון",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/floor-leak",
  },
  openGraph: {
    title: "איתור נזילות מתחת לריצוף | מצלמה תרמית | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות מתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות תת רצפתיות ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ 15 שנות ניסיון",
    url: "https://ashaf-d.com/leak-detection/floor-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
