import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "ייבוש תת רצפתי מקצועי | ייבוש רטיבות מתחת לריצוף | אשף האינסטלציה",
  description: "שירות מקצועי לייבוש תת רצפתי ✓ טיפול בנזקי רטיבות מתחת לריצוף ✓ טכנולוגיה מתקדמת ✓ 15 שנות ניסיון ✓ אחריות מלאה ✓ הגעה תוך 30 דקות",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/underfloor-drying",
  },
  openGraph: {
    title: "ייבוש תת רצפתי מקצועי | ייבוש רטיבות מתחת לריצוף | אשף האינסטלציה",
    description: "שירות מקצועי לייבוש תת רצפתי ✓ טיפול בנזקי רטיבות מתחת לריצוף ✓ טכנולוגיה מתקדמת ✓ 15 שנות ניסיון ✓ אחריות מלאה ✓ הגעה תוך 30 דקות",
    url: "https://ashaf-d.com/leak-detection/underfloor-drying",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
