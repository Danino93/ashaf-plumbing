import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בעתלית | שירותי אינסטלציה בעתלית | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בעתלית. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/atlit',
  },
  openGraph: {
    title: 'אינסטלטור בעתלית | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בעתלית. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/atlit',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
