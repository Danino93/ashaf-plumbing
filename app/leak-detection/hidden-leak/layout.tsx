import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילה סמויה מ-1,200 ₪ ✔️ הגעה בחצי שעה-שעה | אשף האינסטלציה",
  description: "נזילה סמויה בקיר או מתחת לריצוף? מאתרים במדויק עם מצלמה תרמית וציוד מתקדם, ללא הרס. מ-1,200 ₪, הגעה בחצי שעה-שעה, מחירים הוגנים. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/hidden-leak",
  },
  openGraph: {
    title: "איתור נזילה סמויה מ-1,200 ₪ ✔️ הגעה בחצי שעה-שעה | אשף האינסטלציה",
    description: "נזילה סמויה בקיר או מתחת לריצוף? מאתרים במדויק עם מצלמה תרמית וציוד מתקדם, ללא הרס. מ-1,200 ₪, הגעה בחצי שעה-שעה, מחירים הוגנים. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/hidden-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
