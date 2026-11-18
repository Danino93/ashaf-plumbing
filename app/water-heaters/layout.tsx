import type { Metadata } from 'next';

export const metadata: Metadata = {
  // ילדי המסלול מגדירים canonical משלהם, ולכן הערך הזה לא "דולף" אליהם.
  alternates: { canonical: 'https://ashaf-d.com/water-heaters' },
  title: 'דודי שמש בחיפה והקריות מ-250 ₪ ✔️ 24/7 - אשף האינסטלציה',
  description: 'דודי שמש בחיפה והקריות ✔️ ביקור טכנאי מ-250 ₪ ✔️ התקנה, תיקון והחלפה ✔️ אחריות מלאה ✔️ זמינות 24/7. מומחים בדודי שמש וחשמל - התקשרו עכשיו!',
  keywords: 'דוד שמש, התקנת דוד שמש, תיקון דוד שמש, החלפת דוד שמש, שירות דודי שמש, דוד שמש חיפה, דוד שמש קריות',
  openGraph: {
    title: 'דודי שמש בחיפה והקריות מ-250 ₪ ✔️ אשף האינסטלציה',
    description: 'דודי שמש בחיפה והקריות ✔️ ביקור טכנאי מ-250 ₪ ✔️ אחריות מלאה ושירות 24/7.',
    url: 'https://ashaf-d.com/water-heaters',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: 'https://ashaf-d.com/images/solar-heater-hero.jpg',
        width: 1920,
        height: 1080,
        alt: 'התקנת דוד שמש מקצועית',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'דודי שמש בחיפה והקריות מ-250 ₪ ✔️ אשף האינסטלציה',
    description: 'דודי שמש בחיפה והקריות ✔️ ביקור טכנאי מ-250 ₪ ✔️ אחריות מלאה ושירות 24/7.',
  },
};

export default function WaterHeatersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
