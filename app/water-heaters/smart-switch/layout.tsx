import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת מפסק חכם לדוד שמש | שליטה מרחוק בדוד - אשף האינסטלציה",
  description: "התקנת מפסק חכם לדוד שמש מקצועית ✓ שליטה מהנייד בדוד ✓ חיסכון בחשמל ✓ התקנה תוך שעה ✓ אחריות מלאה ✓ שירות 24/7 ✓ צור קשר עכשיו!",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/smart-switch",
  },
  openGraph: {
    title: "התקנת מפסק חכם לדוד שמש | המומחים להתקנת מפסקים חכמים",
    description: "התקנת מפסק חכם לדוד שמש מקצועית עם אחריות. שליטה מלאה דרך הנייד, חיסכון בחשמל והתראות בזמן אמת.",
    url: "https://ashaf-d.com/water-heaters/smart-switch",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/smart-switch-hero.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת מפסק חכם לדוד שמש",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
