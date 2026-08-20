import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "מומחיות טכנית באינסטלציה | הצוות המקצועי שלנו | אשף האינסטלציה",
  description: "15+ שנות ניסיון, טכנולוגיה מתקדמת (מצלמה תרמית, סיב אופטי) ופתרונות מדויקים לכל בעיית אינסטלציה בחיפה והצפון.",
  alternates: {
    canonical: "https://ashaf-d.com/about/expert",
  },
  openGraph: {
    title: "מומחיות טכנית באינסטלציה | הצוות המקצועי שלנו | אשף האינסטלציה",
    description: "15+ שנות ניסיון, טכנולוגיה מתקדמת (מצלמה תרמית, סיב אופטי) ופתרונות מדויקים לכל בעיית אינסטלציה בחיפה והצפון.",
    url: "https://ashaf-d.com/about/expert",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
