import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "מאתר נזילות מוסמך | מומחה לאיתור נזילות מים | אשף האינסטלציה",
  description: "מאתר נזילות מוסמך עם 20 שנות ניסיון ✓ איתור נזילות מקצועי עם ציוד מתקדם ✓ מומחה מוסמך לאיתור נזילות מים ✓ הגעה תוך 30 דקות ✓ שירות 24/7",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/Liquidity-certified",
  },
  openGraph: {
    title: "מאתר נזילות מוסמך | מומחה לאיתור נזילות מים | אשף האינסטלציה",
    description: "מאתר נזילות מוסמך עם 20 שנות ניסיון ✓ איתור נזילות מקצועי עם ציוד מתקדם ✓ מומחה מוסמך לאיתור נזילות מים ✓ הגעה תוך 30 דקות ✓ שירות 24/7",
    url: "https://ashaf-d.com/leak-detection/Liquidity-certified",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
