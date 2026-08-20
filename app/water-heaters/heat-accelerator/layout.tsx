import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "מאיץ חום לדוד חשמל | התקנה ותיקון מאיץ חימום מקצועי - אשף האינסטלציה",
  description: "שירות החלפת מאיץ חום לדוד חשמל מקצועי ואמין. מומחים בהתקנת מאיצי חימום לכל סוגי הדודים, אחריות מלאה, זמינות 24/7 ומחירים הוגנים. ⭐ התקשרו עכשיו!",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/heat-accelerator",
  },
  openGraph: {
    title: "מאיץ חום לדוד חשמל | התקנה מקצועית - אשף האינסטלציה",
    description: "שירות החלפת והתקנת מאיץ חום לדוד חשמל. מומחים בכל סוגי הדודים, שירות מקצועי 24/7, אחריות מלאה ומחירים הוגנים.",
    url: "https://ashaf-d.com/water-heaters/heat-accelerator",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/heat-accelerator-main.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת מאיץ חום לדוד חשמל",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
