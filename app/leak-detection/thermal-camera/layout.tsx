import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות במצלמה תרמית מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה",
  description: "נזילה בקיר, ברצפה או בצנרת? מאתרים במדויק עם מצלמה תרמית מתקדמת וללא הרס. מ-1,200 ₪, הגעה בחצי שעה-שעה, שירות 24/7. התקשרו עכשיו 052-4516082.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/thermal-camera",
  },
  openGraph: {
    title: "איתור נזילות במצלמה תרמית מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה",
    description: "נזילה בקיר, ברצפה או בצנרת? מאתרים במדויק עם מצלמה תרמית מתקדמת וללא הרס. מ-1,200 ₪, הגעה בחצי שעה-שעה, שירות 24/7. התקשרו עכשיו 052-4516082.",
    url: "https://ashaf-d.com/leak-detection/thermal-camera",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
