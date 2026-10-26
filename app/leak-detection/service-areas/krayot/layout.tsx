import type { Metadata } from 'next';
import { leakDetectionCitySeo } from '@/lib/metadata/leakDetectionCities';

const seo = leakDetectionCitySeo.krayot;

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: seo.url },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.url,
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: ['https://ashaf-d.com/images/eliran-danino.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
