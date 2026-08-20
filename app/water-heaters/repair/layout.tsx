import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "תיקון דודים מקצועי 24/7 | שירות מהיר בפריסה ארצית | אשף האינסטלציה",
  description: "שירות תיקון דודים מקצועי ואמין בכל הארץ. מומחים בתיקון דוד שמש, דוד חשמל ודוד סולארי. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה על כל תיקון. ⭐ מחירים הוגנים ⭐ צוות מוסמך",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/repair",
  },
  openGraph: {
    title: "תיקון דודים מקצועי - שירות 24/7 בכל הארץ",
    description: "שירות תיקון דודים מקצועי ואמין. מומחים בתיקון כל סוגי הדודים: שמש, חשמל וסולארי. הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
    url: "https://ashaf-d.com/water-heaters/repair",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/water-heater-repair-hero.jpg",
        width: 1200,
        height: 800,
        alt: "תיקון דודים מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
