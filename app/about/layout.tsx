import type { Metadata } from 'next';

export const metadata: Metadata = {
  // ילדי המסלול מגדירים canonical משלהם, ולכן הערך הזה לא "דולף" אליהם.
  alternates: { canonical: 'https://ashaf-d.com/about' },
  title: "אודות אשף האינסטלציה | מומחי אינסטלציה ואיתור נזילות 15+ שנה בחיפה והצפון",
  description: "אשף האינסטלציה — צוות מומחים עם 15+ שנות ניסיון באינסטלציה ואיתור נזילות בחיפה, הקריות והצפון. מוסמכים, מורשים, זמינות 24/7 ואחריות מלאה. ☎ 052-4516082",
  openGraph: {
    title: "אודות אשף האינסטלציה | מומחי אינסטלציה ואיתור נזילות",
    description: "צוות מומחים עם 15+ שנות ניסיון באינסטלציה ואיתור נזילות בחיפה והצפון. זמינות 24/7.",
    url: "https://ashaf-d.com/about",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
