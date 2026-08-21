import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בחיפה מ-250 ₪ ✔️ הגעה מהירה [24/7] אשף האינסטלציה',
  description: 'אינסטלטור בחיפה ✔️ ביקור טכנאי מ-250 ₪ ✔️ הגעה מהירה ✔️ זמינות 24/7 ✔️ תיקון נזילות, סתימות, צנרת ודודי שמש. שירות אמין ומקצועי - התקשרו עכשיו!',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/haifa',
  },
  openGraph: {
    title: 'אינסטלטור בחיפה מ-250 ₪ ✔️ 24/7 | אשף האינסטלציה',
    description: 'אינסטלטור בחיפה ✔️ ביקור טכנאי מ-250 ₪ ✔️ הגעה מהירה ✔️ זמינות 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/haifa',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
