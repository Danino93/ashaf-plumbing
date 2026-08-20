import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "אינסטלטור מומלץ בחיפה | ביקורות ולקוחות מרוצים | אשף האינסטלציה",
  description: "אלפי לקוחות ממליצים על אשף האינסטלציה בחיפה והצפון. דירוג גבוה בגוגל, שירות אמין ומקצועי לאורך שנים.",
  alternates: {
    canonical: "https://ashaf-d.com/about/recommended",
  },
  openGraph: {
    title: "אינסטלטור מומלץ בחיפה | ביקורות ולקוחות מרוצים | אשף האינסטלציה",
    description: "אלפי לקוחות ממליצים על אשף האינסטלציה בחיפה והצפון. דירוג גבוה בגוגל, שירות אמין ומקצועי לאורך שנים.",
    url: "https://ashaf-d.com/about/recommended",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
