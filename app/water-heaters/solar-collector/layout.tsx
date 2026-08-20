import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון והחלפת קולט שמש | מומחים בהתקנת קולטי שמש | אשף האינסטלציה",
  description: "שירות מקצועי לתיקון והחלפת קולטי שמש בכל הארץ. מומחים בהתקנה, תחזוקה ותיקון של כל סוגי קולטי השמש. זמינות 24/7, אחריות מלאה ומחירים הוגנים.",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/solar-collector",
  },
  openGraph: {
    title: "תיקון והחלפת קולט שמש | שירות מקצועי 24/7",
    description: "מומחים בתיקון והחלפת קולטי שמש. שירות מקצועי 24/7 בפריסה ארצית.",
    url: "https://ashaf-d.com/water-heaters/solar-collector",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/solar-collector-main.jpg",
        width: 1200,
        height: 800,
        alt: "תיקון קולט שמש מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
