import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בצנרת מים ✔️ ללא הרס ✔️ 24/7 | אשף האינסטלציה",
  description: "נזילה בצנרת מים ביתית או מסחרית? מאתרים במדויק עם ציוד מתקדם וללא הרס מיותר. הגעה בחצי שעה-שעה, מחירים הוגנים, שירות 24/7. חייגו עכשיו לבדיקה.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/water-pipe",
  },
  openGraph: {
    title: "איתור נזילות בצנרת מים ✔️ ללא הרס ✔️ 24/7 | אשף האינסטלציה",
    description: "נזילה בצנרת מים ביתית או מסחרית? מאתרים במדויק עם ציוד מתקדם וללא הרס מיותר. הגעה בחצי שעה-שעה, מחירים הוגנים, שירות 24/7. חייגו עכשיו לבדיקה.",
    url: "https://ashaf-d.com/leak-detection/water-pipe",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
