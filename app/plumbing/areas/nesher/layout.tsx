import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בנשר | שירותי אינסטלציה בנשר | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בנשר. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/nesher',
  },
  openGraph: {
    title: 'אינסטלטור בנשר | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בנשר. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/nesher',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
