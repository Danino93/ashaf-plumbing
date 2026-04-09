import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בעכו | שירותי אינסטלציה בעכו | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בעכו. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/akko',
  },
  openGraph: {
    title: 'אינסטלטור בעכו | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בעכו. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/akko',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
