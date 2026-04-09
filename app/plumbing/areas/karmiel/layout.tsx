import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'אינסטלטור בכרמיאל | שירותי אינסטלציה בכרמיאל | אשף האינסטלציה',
  description: 'שירותי אינסטלציה מקצועיים בכרמיאל. תיקון נזילות, פתיחת סתימות, החלפת צנרת. הגעה תוך 30 דקות, שירות 24/7.',
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing/areas/karmiel',
  },
  openGraph: {
    title: 'אינסטלטור בכרמיאל | אשף האינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בכרמיאל. שירות מהיר 24/7.',
    url: 'https://ashaf-d.com/plumbing/areas/karmiel',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
