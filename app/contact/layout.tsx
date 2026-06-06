import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'צור קשר | אשף האינסטלציה - אינסטלטור ואיתור נזילות בחיפה והצפון',
  description: 'צרו קשר עם אשף האינסטלציה לשירותי אינסטלציה ואיתור נזילות בחיפה והצפון. זמינות 24/7, הגעה תוך שעה, הצעת מחיר ללא התחייבות.',
  alternates: {
    canonical: 'https://ashaf-d.com/contact',
  },
  openGraph: {
    title: 'צור קשר | אשף האינסטלציה',
    description: 'שירותי אינסטלציה ואיתור נזילות בחיפה והצפון. זמינות 24/7, הגעה מהירה.',
    url: 'https://ashaf-d.com/contact',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
