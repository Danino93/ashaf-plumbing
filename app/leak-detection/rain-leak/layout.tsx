import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור חדירת מי גשמים ✔️ גג וקירות ✔️ הגעה מהירה | אשף האינסטלציה",
  description: "חדירת מי גשמים בגג, בקיר או במרפסת? מאתרים את מקור החדירה במדויק עם ציוד מתקדם. הגעה מהירה, פתרון מקצועי, מחירים הוגנים. חייגו עכשיו לבדיקה.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/rain-leak",
  },
  openGraph: {
    title: "איתור חדירת מי גשמים ✔️ גג וקירות ✔️ הגעה מהירה | אשף האינסטלציה",
    description: "חדירת מי גשמים בגג, בקיר או במרפסת? מאתרים את מקור החדירה במדויק עם ציוד מתקדם. הגעה מהירה, פתרון מקצועי, מחירים הוגנים. חייגו עכשיו לבדיקה.",
    url: "https://ashaf-d.com/leak-detection/rain-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
