import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בקריות | שירותי אינסטלציה בקריות | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בקריות. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/krayot',
  },
  openGraph: {
    title: 'אינסטלטור בקריות | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בקריות. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/krayot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
