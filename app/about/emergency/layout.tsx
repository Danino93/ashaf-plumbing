import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "קריאת חירום אינסטלטור | הגעה תוך 30 דקות | אשף האינסטלציה",
  description: "פיצוץ צנרת? הצפה? נזילה דחופה? צוות חירום זמין 24/7 עם הגעה תוך 30 דקות לחיפה, הקריות והצפון. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/about/emergency",
  },
  openGraph: {
    title: "קריאת חירום אינסטלטור | הגעה תוך 30 דקות | אשף האינסטלציה",
    description: "פיצוץ צנרת? הצפה? נזילה דחופה? צוות חירום זמין 24/7 עם הגעה תוך 30 דקות לחיפה, הקריות והצפון. חייגו עכשיו.",
    url: "https://ashaf-d.com/about/emergency",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
