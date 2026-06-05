import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור חדירת מי גשמים | בדיקת נזילות גשם בגג ובקירות | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור חדירת מי גשמים בגגות, קירות ומרפסות. מומחים באיתור נזילות גשם עם ציוד מתקדם ✓ הגעה מהירה ✓ פתרון מקצועי ✓ מחירים הוגנים",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/rain-leak",
  },
  openGraph: {
    title: "איתור חדירת מי גשמים | בדיקת נזילות גשם בגג ובקירות | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור חדירת מי גשמים בגגות, קירות ומרפסות. מומחים באיתור נזילות גשם עם ציוד מתקדם ✓ הגעה מהירה ✓ פתרון מקצועי ✓ מחירים הוגנים",
    url: "https://ashaf-d.com/leak-detection/rain-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
