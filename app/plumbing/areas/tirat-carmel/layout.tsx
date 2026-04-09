import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בטירת כרמל | שירותי אינסטלציה בטירת כרמל | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בטירת כרמל. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/tirat-carmel',
  },
  openGraph: {
    title: 'אינסטלטור בטירת כרמל | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בטירת כרמל. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/tirat-carmel',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
