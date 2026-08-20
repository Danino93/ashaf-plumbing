import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "שעון לדוד חשמל | התקנה ותיקון מקצועי - אשף האינסטלציה",
  description: "התקנה והחלפת שעון לדוד חשמל ⭐ שירות מקצועי 24/7 ⭐ טכנאים מוסמכים ⭐ אחריות מלאה ⭐ מחירים הוגנים ⭐ זמין בכל הארץ ⭐ התקשרו עכשיו 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/electric-timer",
  },
  openGraph: {
    title: "התקנה מקצועית של שעון לדוד חשמל - שירות 24/7",
    description: "שירות מקצועי להתקנה והחלפת שעון לדוד חשמל. מגיעים תוך 30 דקות, עם אחריות מלאה ומחירים הוגנים.",
    url: "https://ashaf-d.com/water-heaters/electric-timer",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/electric-timer-og.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת שעון לדוד חשמל",
      },
      {
        url: "https://ashaf-d.com/images/expert-timer.jpg",
        width: 800,
        height: 600,
        alt: "טכנאי מומחה בהתקנת שעון דוד",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
