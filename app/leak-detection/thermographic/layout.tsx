import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "סקירה טרמוגרפית מקצועית מ-1,200 ₪ ✔️ מצלמת FLIR | אשף האינסטלציה",
  description: "בדיקה תרמית מקצועית לבית עם מצלמת FLIR מתקדמת לאיתור נזילות, בעיות חשמל ובידוד. מ-1,200 ₪, דוח מפורט ותוצאות מדויקות. קבעו בדיקה עוד היום.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/thermographic",
  },
  openGraph: {
    title: "סקירה טרמוגרפית מקצועית מ-1,200 ₪ ✔️ מצלמת FLIR | אשף האינסטלציה",
    description: "בדיקה תרמית מקצועית לבית עם מצלמת FLIR מתקדמת לאיתור נזילות, בעיות חשמל ובידוד. מ-1,200 ₪, דוח מפורט ותוצאות מדויקות. קבעו בדיקה עוד היום.",
    url: "https://ashaf-d.com/leak-detection/thermographic",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
