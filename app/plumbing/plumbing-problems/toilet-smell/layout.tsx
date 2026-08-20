import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "טיפול בריח רע בשירותים | אשף האינסטלציה - מומחים לפתרון ריחות",
  description: "מתמודדים עם ריח רע בשירותים? המומחים של אשף האינסטלציה יטפלו בבעיה במהירות ובמקצועיות. שירות 24/7, הגעה תוך 30 דקות, אחריות מלאה על כל עבודה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/toilet-smell",
  },
  openGraph: {
    title: "פתרון מקצועי לריח רע בשירותים | שירות מהיר 24/7",
    description: "סובלים מריח רע בשירותים? צוות המומחים שלנו יאבחן את מקור הריח ויטפל בבעיה באופן מקצועי. הגעה מהירה, מחירים הוגנים ואחריות מלאה",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/toilet-smell",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/toilet-smell-service.jpg",
        width: 800,
        height: 600,
        alt: "טיפול בריח רע בשירותים",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
