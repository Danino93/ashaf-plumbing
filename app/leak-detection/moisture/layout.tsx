import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור רטיבות מקצועי מ-1,200 ₪ ✔️ מצלמה תרמית | אשף האינסטלציה",
  description: "רטיבות בקיר או מתחת לריצוף בצפון והמרכז? מאתרים את המקור במדויק עם מצלמה תרמית. מ-1,200 ₪, הגעה בין חצי שעה לשעה, פעיל מאז 2018. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/moisture",
  },
  openGraph: {
    title: "איתור רטיבות מקצועי מ-1,200 ₪ ✔️ מצלמה תרמית | אשף האינסטלציה",
    description: "רטיבות בקיר או מתחת לריצוף בצפון והמרכז? מאתרים את המקור במדויק עם מצלמה תרמית. מ-1,200 ₪, הגעה בין חצי שעה לשעה, פעיל מאז 2018. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/moisture",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
