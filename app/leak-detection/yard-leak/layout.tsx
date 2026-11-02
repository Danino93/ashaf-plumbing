import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בחצר ✔️ תת קרקעי ✔️ 24/7 | אשף האינסטלציה",
  description: "נזילת מים בחצר או בגינה? מאתרים נזילות תת קרקעיות במדויק עם ציוד מתקדם, ללא חפירות מיותרות. הגעה בחצי שעה-שעה, מחירים הוגנים. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/yard-leak",
  },
  openGraph: {
    title: "איתור נזילות בחצר ✔️ תת קרקעי ✔️ 24/7 | אשף האינסטלציה",
    description: "נזילת מים בחצר או בגינה? מאתרים נזילות תת קרקעיות במדויק עם ציוד מתקדם, ללא חפירות מיותרות. הגעה בחצי שעה-שעה, מחירים הוגנים. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/yard-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
