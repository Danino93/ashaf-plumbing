import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "אינסטלטור אמין בחיפה | שקיפות ואחריות מלאה | אשף האינסטלציה",
  description: "אחריות מלאה על כל עבודה, מחירים שקופים וללא הפתעות. אשף האינסטלציה — השם שסומכים עליו בחיפה והצפון כבר 15+ שנה.",
  alternates: {
    canonical: "https://ashaf-d.com/about/trusted",
  },
  openGraph: {
    title: "אינסטלטור אמין בחיפה | שקיפות ואחריות מלאה | אשף האינסטלציה",
    description: "אחריות מלאה על כל עבודה, מחירים שקופים וללא הפתעות. אשף האינסטלציה — השם שסומכים עליו בחיפה והצפון כבר 15+ שנה.",
    url: "https://ashaf-d.com/about/trusted",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
