import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "בדיקת צנרת לפני קנייה ✔️ דוח מפורט ✔️ מומחים | אשף האינסטלציה",
  description: "לפני קניית דירה — בדיקה מקיפה של מערכת האינסטלציה, איתור נזילות סמויות ודוח מפורט. מנעו הפתעות יקרות. חייגו עכשיו לתיאום בדיקה.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/pre-purchase",
  },
  openGraph: {
    title: "בדיקת צנרת לפני קנייה ✔️ דוח מפורט ✔️ מומחים | אשף האינסטלציה",
    description: "לפני קניית דירה — בדיקה מקיפה של מערכת האינסטלציה, איתור נזילות סמויות ודוח מפורט. מנעו הפתעות יקרות. חייגו עכשיו לתיאום בדיקה.",
    url: "https://ashaf-d.com/leak-detection/pre-purchase",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
