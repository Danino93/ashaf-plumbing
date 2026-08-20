import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "הצוות המקצועי שלנו | אינסטלטורים מוסמכים | אשף האינסטלציה",
  description: "צוות אינסטלטורים מנוסה ומוסמך, מלווה כל עבודה מתחילתה ועד סופה. הכירו את הצוות שמאחורי אשף האינסטלציה בחיפה והצפון.",
  alternates: {
    canonical: "https://ashaf-d.com/about/professionals",
  },
  openGraph: {
    title: "הצוות המקצועי שלנו | אינסטלטורים מוסמכים | אשף האינסטלציה",
    description: "צוות אינסטלטורים מנוסה ומוסמך, מלווה כל עבודה מתחילתה ועד סופה. הכירו את הצוות שמאחורי אשף האינסטלציה בחיפה והצפון.",
    url: "https://ashaf-d.com/about/professionals",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
