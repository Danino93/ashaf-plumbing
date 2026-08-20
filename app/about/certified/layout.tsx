import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "אינסטלטור מוסמך ומורשה | הסמכות ורישיונות | אשף האינסטלציה",
  description: "צוות מוסמך ומורשה ע״י משרד העבודה, עומד בתקן הישראלי. עבודה מקצועית ובטוחה באינסטלציה ואיתור נזילות בחיפה והצפון.",
  alternates: {
    canonical: "https://ashaf-d.com/about/certified",
  },
  openGraph: {
    title: "אינסטלטור מוסמך ומורשה | הסמכות ורישיונות | אשף האינסטלציה",
    description: "צוות מוסמך ומורשה ע״י משרד העבודה, עומד בתקן הישראלי. עבודה מקצועית ובטוחה באינסטלציה ואיתור נזילות בחיפה והצפון.",
    url: "https://ashaf-d.com/about/certified",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
