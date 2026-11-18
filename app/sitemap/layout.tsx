import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'מפת האתר | אשף האינסטלציה',
  description: 'כל העמודים באתר אשף האינסטלציה: איתור נזילות, אינסטלציה, דודי שמש ואזורי שירות.',
  alternates: { canonical: 'https://ashaf-d.com/sitemap' },
  openGraph: {
    title: 'מפת האתר | אשף האינסטלציה',
    description: 'כל העמודים באתר אשף האינסטלציה: איתור נזילות, אינסטלציה, דודי שמש ואזורי שירות.',
    url: 'https://ashaf-d.com/sitemap',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
