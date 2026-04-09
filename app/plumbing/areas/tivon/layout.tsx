import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בטבעון | שירותי אינסטלציה בטבעון | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בטבעון. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/tivon',
  },
  openGraph: {
    title: 'אינסטלטור בטבעון | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בטבעון. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/tivon',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
