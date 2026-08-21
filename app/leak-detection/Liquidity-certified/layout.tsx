import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "מאתר נזילות מוסמך ✔️ 15 שנות ניסיון ✔️ 24/7 | אשף האינסטלציה",
  description: "מאתר נזילות מוסמך עם 15 שנות ניסיון וציוד מתקדם. איתור מקצועי ומדויק, הגעה תוך 30 דקות, זמינות 24/7. חייגו עכשיו לאבחון מהיר.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/Liquidity-certified",
  },
  openGraph: {
    title: "מאתר נזילות מוסמך ✔️ 15 שנות ניסיון ✔️ 24/7 | אשף האינסטלציה",
    description: "מאתר נזילות מוסמך עם 15 שנות ניסיון וציוד מתקדם. איתור מקצועי ומדויק, הגעה תוך 30 דקות, זמינות 24/7. חייגו עכשיו לאבחון מהיר.",
    url: "https://ashaf-d.com/leak-detection/Liquidity-certified",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
