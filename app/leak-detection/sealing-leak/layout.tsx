import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות מבעיות איטום | איתור רטיבות בקירות וגגות | אשף האינסטלציה",
  description: "מומחים באיתור נזילות ורטיבות מבעיות איטום בקירות, גגות ומרתפים. שימוש במצלמה תרמית לאיתור מוקדי רטיבות ✓ פתרונות איטום מקצועיים ✓ 15 שנות ניסיון",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/sealing-leak",
  },
  openGraph: {
    title: "איתור נזילות מבעיות איטום | איתור רטיבות בקירות וגגות | אשף האינסטלציה",
    description: "מומחים באיתור נזילות ורטיבות מבעיות איטום בקירות, גגות ומרתפים. שימוש במצלמה תרמית לאיתור מוקדי רטיבות ✓ פתרונות איטום מקצועיים ✓ 15 שנות ניסיון",
    url: "https://ashaf-d.com/leak-detection/sealing-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
