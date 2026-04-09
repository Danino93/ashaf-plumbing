import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור ברמת ישי | שירותי אינסטלציה ברמת ישי | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים ברמת ישי. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/ramat-yishai',
  },
  openGraph: {
    title: 'אינסטלטור ברמת ישי | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים ברמת ישי. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/ramat-yishai',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
