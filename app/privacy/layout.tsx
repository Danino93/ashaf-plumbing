import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'מדיניות פרטיות | אשף האינסטלציה',
  description: 'איזה מידע נאסף באתר אשף האינסטלציה, למה הוא משמש ואיך שומרים עליו.',
  alternates: { canonical: 'https://ashaf-d.com/privacy' },
  openGraph: {
    title: 'מדיניות פרטיות | אשף האינסטלציה',
    description: 'איזה מידע נאסף באתר אשף האינסטלציה, למה הוא משמש ואיך שומרים עליו.',
    url: 'https://ashaf-d.com/privacy',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
