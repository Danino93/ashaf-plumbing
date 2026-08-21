import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות מבעיות איטום ✔️ קירות וגגות | אשף האינסטלציה",
  description: "רטיבות מבעיית איטום בקיר, בגג או במרתף? מאתרים את מקור הנזילה עם מצלמה תרמית ומציעים פתרון איטום מקצועי. 15 שנות ניסיון. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/sealing-leak",
  },
  openGraph: {
    title: "איתור נזילות מבעיות איטום ✔️ קירות וגגות | אשף האינסטלציה",
    description: "רטיבות מבעיית איטום בקיר, בגג או במרתף? מאתרים את מקור הנזילה עם מצלמה תרמית ומציעים פתרון איטום מקצועי. 15 שנות ניסיון. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/sealing-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
