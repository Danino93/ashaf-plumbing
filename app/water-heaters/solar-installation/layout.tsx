import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת דודי שמש מקצועית | שירות 24/7 | אשף האינסטלציה",
  description: "שירות התקנת דודי שמש מקצועי על ידי מומחים מוסמכים. אחריות מלאה, שירות 24/7, מחירים הוגנים והתקנה מהירה ומקצועית.",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/solar-installation",
  },
  openGraph: {
    title: "התקנת דודי שמש מקצועית - שירות מהיר ואמין",
    description: "התקנת דודי שמש מקצועית עם אחריות מלאה. צוות מומחים מוסמך, זמינות 24/7, והתחייבות למחיר הוגן.",
    url: "https://ashaf-d.com/water-heaters/solar-installation",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/solar-heater-installation.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת דוד שמש מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
