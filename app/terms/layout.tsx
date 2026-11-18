import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'תנאי שימוש | אשף האינסטלציה',
  description: 'תנאי השימוש באתר אשף האינסטלציה.',
  alternates: { canonical: 'https://ashaf-d.com/terms' },
  openGraph: {
    title: 'תנאי שימוש | אשף האינסטלציה',
    description: 'תנאי השימוש באתר אשף האינסטלציה.',
    url: 'https://ashaf-d.com/terms',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
