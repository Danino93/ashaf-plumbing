import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'מבצעים | אשף האינסטלציה',
  description: 'המבצעים הנוכחיים על שירותי אינסטלציה, איתור נזילות ודודי שמש של אשף האינסטלציה.',
  alternates: { canonical: 'https://ashaf-d.com/hotdeals' },
  openGraph: {
    title: 'מבצעים | אשף האינסטלציה',
    description: 'המבצעים הנוכחיים על שירותי אינסטלציה, איתור נזילות ודודי שמש של אשף האינסטלציה.',
    url: 'https://ashaf-d.com/hotdeals',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
