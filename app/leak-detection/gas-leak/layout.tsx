import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בגז | איתור דליפות גז | בדיקת נזילות מים | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות ודליפות מים באמצעות גז. מומחים באיתור פיצוצי מים, איתור דליפות גז ובדיקת נזילות מים בצנרת ✓ זמינות 24/7 ✓ צוות מקצועי ✓ הגעה מהירה ✓ המחירים הטובים ביותר",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/gas-leak",
  },
  openGraph: {
    title: "איתור נזילות בגז | איתור דליפות גז | בדיקת נזילות מים | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות ודליפות מים באמצעות גז. מומחים באיתור פיצוצי מים, איתור דליפות גז ובדיקת נזילות מים בצנרת ✓ זמינות 24/7 ✓ צוות מקצועי ✓ הגעה מהירה ✓ המחירים הטובים ביותר",
    url: "https://ashaf-d.com/leak-detection/gas-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
