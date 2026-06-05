import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "אודות אשף האינסטלציה | מומחי אינסטלציה ואיתור נזילות 20+ שנה בחיפה והצפון",
  description: "אשף האינסטלציה — צוות מומחים עם 20+ שנות ניסיון באינסטלציה ואיתור נזילות בחיפה, הקריות והצפון. מוסמכים, מורשים, זמינות 24/7 ואחריות מלאה. ☎ 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/about",
  },
  openGraph: {
    title: "אודות אשף האינסטלציה | מומחי אינסטלציה ואיתור נזילות",
    description: "צוות מומחים עם 20+ שנות ניסיון באינסטלציה ואיתור נזילות בחיפה והצפון. זמינות 24/7.",
    url: "https://ashaf-d.com/about",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
