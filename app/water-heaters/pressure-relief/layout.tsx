import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "החלפת פורק לחץ לדוד שמש ודוד חשמל | אשף האינסטלציה",
  description: "שירות מקצועי להחלפת פורק לחץ לדוד שמש ודוד חשמל. מומחים בהתקנה ותיקון של פורקי לחץ לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה על העבודה.",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/pressure-relief",
  },
  openGraph: {
    title: "שירות החלפת פורק לחץ לדוד - מקצועיות ואמינות",
    description: "שירות מקצועי להחלפת פורק לחץ לדוד שמש ודוד חשמל. מומחים בהתקנה ותיקון של פורקי לחץ לכל סוגי הדודים.",
    url: "https://ashaf-d.com/water-heaters/pressure-relief",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/pressure-relief-valve.jpg",
        width: 1200,
        height: 800,
        alt: "החלפת פורק לחץ לדוד",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
