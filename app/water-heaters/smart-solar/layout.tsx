import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "דוד שמש חכם - התקנה, תיקון וחידוש | אשף האינסטלציה",
  description: "מומחים בהתקנה, תיקון וחידוש דודי שמש חכמים. שירות מקצועי 24/7, אחריות מלאה ומחירים הוגנים. התקשרו עכשיו לייעוץ חינם!",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/smart-solar",
  },
  openGraph: {
    title: "דוד שמש חכם - שירותי התקנה ותיקון מקצועיים",
    description: "מומחים בהתקנה, תיקון וחידוש דודי שמש חכמים. שירות מקצועי 24/7",
    url: "https://ashaf-d.com/water-heaters/smart-solar",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/smart-solar-heater.jpg",
        width: 1200,
        height: 800,
        alt: "דוד שמש חכם - התקנה ותיקון מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
