import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות ללא הרס ✔️ מצלמה תרמית ✔️ 24/7 | אשף האינסטלציה",
  description: "מאתרים נזילות ללא פירוק קירות או ריצוף, עם מצלמה תרמית, גז חנקן ומכשור אולטרסאונד. איתור מדויק, אחריות מלאה, שירות 24/7. חייגו עכשיו.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/non-destructive",
  },
  openGraph: {
    title: "איתור נזילות ללא הרס ✔️ מצלמה תרמית ✔️ 24/7 | אשף האינסטלציה",
    description: "מאתרים נזילות ללא פירוק קירות או ריצוף, עם מצלמה תרמית, גז חנקן ומכשור אולטרסאונד. איתור מדויק, אחריות מלאה, שירות 24/7. חייגו עכשיו.",
    url: "https://ashaf-d.com/leak-detection/non-destructive",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
