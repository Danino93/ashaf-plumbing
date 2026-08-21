import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בגז מ-1,700 ₪ ✔️ זמינות 24/7 | אשף האינסטלציה",
  description: "איתור דליפות גז ונזילות מים בצנרת עם ציוד מתקדם ואבחון מדויק. מ-1,700 ₪, זמינות 24/7, צוות מקצועי והגעה מהירה. חייגו עכשיו לבדיקה בטוחה.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/gas-leak",
  },
  openGraph: {
    title: "איתור נזילות בגז מ-1,700 ₪ ✔️ זמינות 24/7 | אשף האינסטלציה",
    description: "איתור דליפות גז ונזילות מים בצנרת עם ציוד מתקדם ואבחון מדויק. מ-1,700 ₪, זמינות 24/7, צוות מקצועי והגעה מהירה. חייגו עכשיו לבדיקה בטוחה.",
    url: "https://ashaf-d.com/leak-detection/gas-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
