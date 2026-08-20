import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "החלפת פלאנץ' דוד שמש | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות החלפת פלאנץ' מקצועי לכל סוגי דודי השמש. מומחים בהחלפת פלאנץ' עם אחריות מלאה ✓ זמינות 24/7 ✓ שירות מהיר ✓ מחירים הוגנים ✓ התקשרו עכשיו!",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/flange-replacement",
  },
  openGraph: {
    title: "החלפת פלאנץ' דוד שמש | שירות מקצועי 24/7",
    description: "שירות החלפת פלאנץ' מקצועי לכל סוגי דודי השמש. צוות מומחים, אחריות מלאה ומחירים הוגנים. התקשרו עכשיו!",
    url: "https://ashaf-d.com/water-heaters/flange-replacement",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/flange-replacement-hero.jpg",
        width: 1200,
        height: 800,
        alt: "החלפת פלאנץ' מקצועית לדוד שמש",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
