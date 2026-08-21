import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "ייבוש תת רצפתי מקצועי ✔️ אחריות מלאה ✔️ 15 שנה | אשף האינסטלציה",
  description: "טיפול מקצועי בנזקי רטיבות מתחת לריצוף עם טכנולוגיית ייבוש מתקדמת. 15 שנות ניסיון, אחריות מלאה, הגעה תוך 30 דקות. חייגו עכשיו לייבוש מהיר.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/underfloor-drying",
  },
  openGraph: {
    title: "ייבוש תת רצפתי מקצועי ✔️ אחריות מלאה ✔️ 15 שנה | אשף האינסטלציה",
    description: "טיפול מקצועי בנזקי רטיבות מתחת לריצוף עם טכנולוגיית ייבוש מתקדמת. 15 שנות ניסיון, אחריות מלאה, הגעה תוך 30 דקות. חייגו עכשיו לייבוש מהיר.",
    url: "https://ashaf-d.com/leak-detection/underfloor-drying",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
