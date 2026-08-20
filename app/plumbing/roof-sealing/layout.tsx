import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איטום גגות ומרפסות בחיפה והקריות | מומחי איטום מקצועיים",
  description: "שירותי איטום גגות ומרפסות מקצועי בחיפה והקריות. מומחים בתיקון נזילות, איטום יריעות ביטומניות, זפת קר ורובה. הצעת מחיר חינם ✓ אחריות מלאה ✓ שירות 24/7",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/roof-sealing",
  },
  openGraph: {
    title: "איטום גגות ומרפסות מקצועי | מומחי איטום בחיפה והקריות",
    description: "שירותי איטום גגות ומרפסות איכותי עם אחריות. מומחים בתיקון נזילות ואיטום מקצועי. התקשרו עכשיו לייעוץ חינם!",
    url: "https://ashaf-d.com/plumbing/roof-sealing",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/roof-sealing-hero.jpg",
        width: 800,
        height: 600,
        alt: "איטום גגות מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
