import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'גלריית עבודות | אשף האינסטלציה',
  description: 'תמונות מעבודות אינסטלציה ואיתור נזילות שביצענו בחיפה, בקריות ובצפון.',
  alternates: { canonical: 'https://ashaf-d.com/gallery' },
  openGraph: {
    title: 'גלריית עבודות | אשף האינסטלציה',
    description: 'תמונות מעבודות אינסטלציה ואיתור נזילות שביצענו בחיפה, בקריות ובצפון.',
    url: 'https://ashaf-d.com/gallery',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
