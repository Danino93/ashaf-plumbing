import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור במעלות | שירותי אינסטלציה במעלות | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים במעלות. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/maalot',
  },
  openGraph: {
    title: 'אינסטלטור במעלות | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים במעלות. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/maalot',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
