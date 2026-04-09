import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'דודי שמש בחיפה והקריות | התקנה ותיקון דודי שמש | אשף האינסטלציה',
  description: 'שירות מקצועי להתקנה, תיקון ותחזוקה של דודי שמש בחיפה והקריות. מומחים בהתקנת דודי שמש, החלפת גופי חימום, תיקון נזילות ושירות 24/7.',
  keywords: 'דוד שמש, התקנת דוד שמש, תיקון דוד שמש, החלפת דוד שמש, שירות דודי שמש, דוד שמש חיפה, דוד שמש קריות',
  alternates: {
    canonical: 'https://ashaf-d.com/water-heaters',
  },
  openGraph: {
    title: 'שירות דודי שמש מקצועי בחיפה והקריות | אשף האינסטלציה',
    description: 'שירות מקצועי להתקנה, תיקון ותחזוקה של דודי שמש. צוות מקצועי, אחריות מלאה ושירות 24/7.',
    url: 'https://ashaf-d.com/water-heaters',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: 'https://ashaf-d.com/images/solar-heater-hero.jpg',
        width: 1920,
        height: 1080,
        alt: 'התקנת דוד שמש מקצועית',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'דודי שמש בחיפה והקריות | אשף האינסטלציה',
    description: 'התקנה, תיקון ותחזוקה של דודי שמש. שירות 24/7.',
  },
};

export default function WaterHeatersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
