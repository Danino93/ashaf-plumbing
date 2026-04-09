import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בשלומי | שירותי אינסטלציה בשלומי | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בשלומי. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/shlomi',
  },
  openGraph: {
    title: 'אינסטלטור בשלומי | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בשלומי. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/shlomi',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
