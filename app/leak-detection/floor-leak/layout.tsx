import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות מתחת לריצוף מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה",
  description: "נזילה תת רצפתית? מאתרים במדויק עם מצלמה תרמית מתקדמת, ללא פירוק ריצוף מיותר. מ-1,200 ₪, הגעה בחצי שעה-שעה, 15 שנות ניסיון. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/floor-leak",
  },
  openGraph: {
    title: "איתור נזילות מתחת לריצוף מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה",
    description: "נזילה תת רצפתית? מאתרים במדויק עם מצלמה תרמית מתקדמת, ללא פירוק ריצוף מיותר. מ-1,200 ₪, הגעה בחצי שעה-שעה, 15 שנות ניסיון. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/floor-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
