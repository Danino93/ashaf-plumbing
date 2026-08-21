import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור ברמת ישי מ-250 ₪ ✔️ מהיר 24/7 | אשף האינסטלציה',
  description: 'אינסטלטור מקצועי ברמת ישי ✔️ ביקור טכנאי מ-250 ₪ ✔️ הגעה מהירה ✔️ זמינות 24/7 ✔️ תיקון נזילות, פתיחת סתימות והחלפת צנרת. אמינות ומקצועיות - התקשרו עכשיו!',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/ramat-yishai',
  },
  openGraph: {
    title: 'אינסטלטור ברמת ישי מ-250 ₪ ✔️ אשף האינסטלציה',
    description: 'אינסטלטור מקצועי ברמת ישי ✔️ ביקור טכנאי מ-250 ₪ ✔️ זמינות 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/ramat-yishai',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
