import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "טיפול בלחץ מים נמוך | מומחים לפתרון בעיות לחץ מים | אשף האינסטלציה",
  description: "מומחים לטיפול בלחץ מים נמוך בבית ובעסק. שירות מקצועי 24/7, הגעה תוך 30 דקות, אחריות מלאה. התקשרו עכשיו 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/plumbing-problems/low-water-pressure",
  },
  openGraph: {
    title: "פתרון מקצועי לבעיות לחץ מים נמוך | אשף האינסטלציה",
    description: "סובלים מלחץ מים נמוך? המומחים שלנו יפתרו את הבעיה במהירות ובמקצועיות. שירות 24/7, הגעה מהירה ואחריות מלאה.",
    url: "https://ashaf-d.com/plumbing/plumbing-problems/low-water-pressure",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/low-water-pressure.jpg",
        width: 800,
        height: 600,
        alt: "טיפול בלחץ מים נמוך",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
