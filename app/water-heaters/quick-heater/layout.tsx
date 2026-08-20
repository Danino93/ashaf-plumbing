import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "חמם מהיר לדוד | התקנה ותיקון מקצועי - אשף האינסטלציה",
  description: "שירות מקצועי להתקנה והחלפת חמם מהיר לדוד חשמל. מומחים בהתקנת חממים מהירים לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה ומחירים הוגנים.",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/quick-heater",
  },
  openGraph: {
    title: "חמם מהיר לדוד - התקנה מקצועית עם אחריות",
    description: "שירות מקצועי להתקנה והחלפת חמם מהיר לדוד. צוות מומחים, זמינות 24/7, הגעה מהירה ואחריות מלאה על העבודה.",
    url: "https://ashaf-d.com/water-heaters/quick-heater",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/quick-heater-service.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת חמם מהיר לדוד חשמל",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
