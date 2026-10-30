import { Metadata } from 'next';
import { leakDetectionCitySeo } from '@/lib/metadata/leakDetectionCities';

export const metadata: Metadata = {
  title: leakDetectionCitySeo['kiryat-ata'].title,
  description: leakDetectionCitySeo['kiryat-ata'].description,
  alternates: {
    canonical: leakDetectionCitySeo['kiryat-ata'].url,
  },
  openGraph: {
    title: leakDetectionCitySeo['kiryat-ata'].title,
    description: leakDetectionCitySeo['kiryat-ata'].description,
    url: leakDetectionCitySeo['kiryat-ata'].url,
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function KiryatAtaLeakDetectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
