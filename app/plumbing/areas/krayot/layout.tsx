import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בקריות מ-250 ₪ ✔️ שירות מהיר 24/7 | אשף האינסטלציה',
  description: 'אינסטלטור מקצועי בקריות ✔️ ביקור טכנאי מ-250 ₪ ✔️ הגעה מהירה ✔️ זמינות 24/7 ✔️ תיקון נזילות, פתיחת סתימות והחלפת צנרת. אמינות ומקצועיות - התקשרו עכשיו!',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/krayot',
  },
  openGraph: {
    title: 'אינסטלטור בקריות מ-250 ₪ ✔️ אשף האינסטלציה',
    description: 'אינסטלטור מקצועי בקריות ✔️ ביקור טכנאי מ-250 ₪ ✔️ זמינות 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/krayot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
