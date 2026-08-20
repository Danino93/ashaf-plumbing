import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "בעיות דוד שמש נפוצות - פתרונות מקצועיים | אשף האינסטלציה",
  description: "מדריך מקיף לבעיות נפוצות בדודי שמש וחשמל: נזילות, חימום לקוי, לחץ מים נמוך ועוד. פתרונות מקצועיים מאינסטלטור מוסמך עם 15 שנות ניסיון. זמינות 24/7 בכל הארץ.",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/problems",
  },
  openGraph: {
    title: "מדריך מקיף לבעיות דודי שמש ופתרונות מקצועיים",
    description: "כל מה שצריך לדעת על בעיות נפוצות בדודי שמש: איתור תקלות, פתרונות מקצועיים וטיפים למניעה. שירות מקצועי 24/7 בפריסה ארצית.",
    url: "https://ashaf-d.com/water-heaters/problems",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/water-heater-problems.jpg",
        width: 1200,
        height: 800,
        alt: "תיקון דוד שמש מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
