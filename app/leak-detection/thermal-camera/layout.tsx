import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות במצלמה טרמית | מומחים באיתור נזילות מים | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות מים באמצעות מצלמה טרמית מתקדמת. מומחים בבדיקת נזילות בקירות, רצפות וצנרת. שירות 24/7, הגעה תוך 30 דקות. התקשרו עכשיו 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/thermal-camera",
  },
  openGraph: {
    title: "איתור נזילות במצלמה טרמית | מומחים באיתור נזילות מים | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות מים באמצעות מצלמה טרמית מתקדמת. מומחים בבדיקת נזילות בקירות, רצפות וצנרת. שירות 24/7, הגעה תוך 30 דקות. התקשרו עכשיו 052-4516082",
    url: "https://ashaf-d.com/leak-detection/thermal-camera",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
