import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "מאתר נזילות מוסמך ✔️ פעיל מ-2018 ✔️ 24/7 | אשף האינסטלציה",
  description: "מאתר נזילות מוסמך עם ניסיון עשיר מאז 2018 וציוד מתקדם. איתור מקצועי ומדויק, הגעה בין חצי שעה לשעה, זמינות 24/7. חייגו עכשיו לאבחון מהיר.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/liquidity-certified",
  },
  openGraph: {
    title: "מאתר נזילות מוסמך ✔️ פעיל מ-2018 ✔️ 24/7 | אשף האינסטלציה",
    description: "מאתר נזילות מוסמך עם ניסיון עשיר מאז 2018 וציוד מתקדם. איתור מקצועי ומדויק, הגעה בין חצי שעה לשעה, זמינות 24/7. חייגו עכשיו לאבחון מהיר.",
    url: "https://ashaf-d.com/leak-detection/liquidity-certified",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
