import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בנהריה | שירותי אינסטלציה בנהריה | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בנהריה. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/nahariya',
  },
  openGraph: {
    title: 'אינסטלטור בנהריה | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בנהריה. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/nahariya',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
