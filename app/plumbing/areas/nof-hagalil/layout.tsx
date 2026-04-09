import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בנוף הגליל | שירותי אינסטלציה בנוף הגליל | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בנוף הגליל. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/nof-hagalil',
  },
  openGraph: {
    title: 'אינסטלטור בנוף הגליל | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בנוף הגליל. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/nof-hagalil',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
