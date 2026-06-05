import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור רטיבות מקצועי בצפון והמרכז | מצלמה תרמית לאיתור רטיבות | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור רטיבות בקירות ומתחת לריצוף. מומחים באיתור רטיבות באמצעות מצלמה תרמית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ 20 שנות ניסיון",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/moisture",
  },
  openGraph: {
    title: "איתור רטיבות מקצועי בצפון והמרכז | מצלמה תרמית לאיתור רטיבות | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור רטיבות בקירות ומתחת לריצוף. מומחים באיתור רטיבות באמצעות מצלמה תרמית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ 20 שנות ניסיון",
    url: "https://ashaf-d.com/leak-detection/moisture",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
