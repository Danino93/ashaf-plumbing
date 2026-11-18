import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'הצהרת נגישות | אשף האינסטלציה',
  description: 'הצהרת הנגישות של אתר אשף האינסטלציה והדרכים לפנות אלינו בנושא נגישות.',
  alternates: { canonical: 'https://ashaf-d.com/accessibility' },
  openGraph: {
    title: 'הצהרת נגישות | אשף האינסטלציה',
    description: 'הצהרת הנגישות של אתר אשף האינסטלציה והדרכים לפנות אלינו בנושא נגישות.',
    url: 'https://ashaf-d.com/accessibility',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
