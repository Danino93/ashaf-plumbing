import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בחיפה | שירותי אינסטלציה בחיפה | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בחיפה. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/haifa',
  },
  openGraph: {
    title: 'אינסטלטור בחיפה | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בחיפה. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/haifa',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
