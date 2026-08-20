import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "ייעוץ אינסטלציה מקצועי | יועץ שרברבות בחיפה | אשף האינסטלציה",
  description: "ייעוץ מקצועי לפני שיפוץ, בנייה או רכישת דירה. 15+ שנות ניסיון בתכנון מערכות אינסטלציה בחיפה והצפון. פגישת ייעוץ עם מומחה.",
  alternates: {
    canonical: "https://ashaf-d.com/about/Plumbing-consultant",
  },
  openGraph: {
    title: "ייעוץ אינסטלציה מקצועי | יועץ שרברבות בחיפה | אשף האינסטלציה",
    description: "ייעוץ מקצועי לפני שיפוץ, בנייה או רכישת דירה. 15+ שנות ניסיון בתכנון מערכות אינסטלציה בחיפה והצפון. פגישת ייעוץ עם מומחה.",
    url: "https://ashaf-d.com/about/Plumbing-consultant",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
