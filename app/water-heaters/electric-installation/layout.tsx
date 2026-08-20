import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת דוד חשמל מקצועית | שירות 24/7 | אשף האינסטלציה",
  description: "התקנת דודי חשמל מקצועית על ידי אינסטלטור מוסמך ✓ התקנה מהירה תוך שעה ✓ אחריות מלאה ✓ מחירים הוגנים ✓ שירות 24/7 ✓ התקשרו עכשיו 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/electric-installation",
  },
  openGraph: {
    title: "התקנת דוד חשמל מקצועית | מחיר משתלם | אשף האינסטלציה",
    description: "התקנת דודי חשמל מקצועית על ידי אינסטלטור מוסמך. התקנה מהירה, אחריות מלאה ומחירים הוגנים. זמינים 24/7 בכל הארץ.",
    url: "https://ashaf-d.com/water-heaters/electric-installation",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/electric-heater-installation.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת דוד חשמל מקצועית",
      },
      {
        url: "https://ashaf-d.com/images/expert-plumber.jpg",
        width: 800,
        height: 600,
        alt: "אינסטלטור מומחה בהתקנת דודי חשמל",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
