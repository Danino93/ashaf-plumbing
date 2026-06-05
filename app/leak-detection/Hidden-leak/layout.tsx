import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילה סמויה | מצלמה תרמית מתקדמת | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילה סמויה באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות מים נסתרות בקירות ומתחת לריצוף ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/Hidden-leak",
  },
  openGraph: {
    title: "איתור נזילה סמויה | מצלמה תרמית מתקדמת | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילה סמויה באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות מים נסתרות בקירות ומתחת לריצוף ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים",
    url: "https://ashaf-d.com/leak-detection/Hidden-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
