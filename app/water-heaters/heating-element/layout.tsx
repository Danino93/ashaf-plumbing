import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "החלפת גוף חימום לדוד חשמל | תיקון גוף חימום לדוד - אשף האינסטלציה",
  description: "שירות מקצועי להחלפת גוף חימום לדוד חשמל. מומחים בתיקון והחלפת גופי חימום לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה על העבודה. ☎ 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/heating-element",
  },
  openGraph: {
    title: "החלפת גוף חימום לדוד חשמל | מומחים בתיקון גופי חימום",
    description: "שירות מקצועי להחלפת גוף חימום לדוד חשמל. מומחים בתיקון והחלפת גופי חימום לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות ואחריות מלאה.",
    url: "https://ashaf-d.com/water-heaters/heating-element",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/heating-element-repair.jpg",
        width: 1200,
        height: 800,
        alt: "החלפת גוף חימום לדוד חשמל",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
