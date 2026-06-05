import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "סקירה טרמוגרפית מקצועית | בדיקה תרמית לבית | אשף האינסטלציה",
  description: "שירות סקירה טרמוגרפית מקצועי עם מצלמה תרמית FLIR מתקדמת. מומחים בבדיקות תרמיות לאיתור נזילות, בעיות חשמל ובידוד ✓ דוח מפורט ✓ תוצאות מדויקות",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/thermographic",
  },
  openGraph: {
    title: "סקירה טרמוגרפית מקצועית | בדיקה תרמית לבית | אשף האינסטלציה",
    description: "שירות סקירה טרמוגרפית מקצועי עם מצלמה תרמית FLIR מתקדמת. מומחים בבדיקות תרמיות לאיתור נזילות, בעיות חשמל ובידוד ✓ דוח מפורט ✓ תוצאות מדויקות",
    url: "https://ashaf-d.com/leak-detection/thermographic",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
