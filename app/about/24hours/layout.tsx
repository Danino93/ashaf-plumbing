import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "זמינות 24/7 | אינסטלטור בחירום בחיפה והצפון | אשף האינסטלציה",
  description: "שירות אינסטלציה זמין 24 שעות ביממה, כל השנה. תקלת חירום? צוות אשף האינסטלציה מגיע תוך 30 דקות לחיפה, הקריות והצפון. התקשרו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/about/24hours",
  },
  openGraph: {
    title: "זמינות 24/7 | אינסטלטור בחירום בחיפה והצפון | אשף האינסטלציה",
    description: "שירות אינסטלציה זמין 24 שעות ביממה, כל השנה. תקלת חירום? צוות אשף האינסטלציה מגיע תוך 30 דקות לחיפה, הקריות והצפון. התקשרו עכשיו.",
    url: "https://ashaf-d.com/about/24hours",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
