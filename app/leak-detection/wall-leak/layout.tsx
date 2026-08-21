import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בקירות מ-1,200 ₪ ✔️ ללא הרס | אשף האינסטלציה",
  description: "רטיבות או עובש בקיר? מאתרים את מקור הנזילה במדויק עם מכשור תרמי מתקדם, ללא הרס מיותר. מ-1,200 ₪, מחירים הוגנים, התחייבות לתוצאות. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/wall-leak",
  },
  openGraph: {
    title: "איתור נזילות בקירות מ-1,200 ₪ ✔️ ללא הרס | אשף האינסטלציה",
    description: "רטיבות או עובש בקיר? מאתרים את מקור הנזילה במדויק עם מכשור תרמי מתקדם, ללא הרס מיותר. מ-1,200 ₪, מחירים הוגנים, התחייבות לתוצאות. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/wall-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
