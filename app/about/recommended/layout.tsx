import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "אינסטלטור מומלץ בחיפה | ביקורות ולקוחות מרוצים | אשף האינסטלציה",
  description: "לקוחות ממליצים על אשף האינסטלציה בחיפה והצפון: דירוג 4.87 מ-782 ביקורות מאומתות באתר המקצוענים.",
  alternates: {
    canonical: "https://ashaf-d.com/about/recommended",
  },
  openGraph: {
    title: "אינסטלטור מומלץ בחיפה | ביקורות ולקוחות מרוצים | אשף האינסטלציה",
    description: "לקוחות ממליצים על אשף האינסטלציה בחיפה והצפון: דירוג 4.87 מ-782 ביקורות מאומתות באתר המקצוענים.",
    url: "https://ashaf-d.com/about/recommended",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
