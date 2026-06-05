import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "צילום קווי ביוב מקצועי | בדיקת ביוב | איתור נזילות - אשף האינסטלציה",
  description: "שירות צילום קווי ביוב מתקדם עם מצלמות HD. מומחים באיתור נזילות, סתימות וקריסות בצנרת הביוב. זמינות 24/7, מחירים הוגנים ושירות מקצועי. ☎ 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/sewer-inspection",
  },
  openGraph: {
    title: "צילום קווי ביוב מקצועי | בדיקת ביוב | איתור נזילות - אשף האינסטלציה",
    description: "שירות צילום קווי ביוב מתקדם עם מצלמות HD. מומחים באיתור נזילות, סתימות וקריסות בצנרת הביוב.",
    url: "https://ashaf-d.com/leak-detection/sewer-inspection",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
