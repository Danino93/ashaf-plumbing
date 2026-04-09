import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור ביוקנעם | שירותי אינסטלציה ביוקנעם | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים ביוקנעם. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/yokneam',
  },
  openGraph: {
    title: 'אינסטלטור ביוקנעם | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים ביוקנעם. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/yokneam',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
