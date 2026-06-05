import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות בקירות | מומחים לאיתור רטיבות בקירות | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות בקירות ✓ מכשור מתקדם לגילוי רטיבות ✓ איתור מקור הנזילה ללא הרס ✓ פתרון מהיר לבעיות עובש ורטיבות ✓ מחירים הוגנים ✓ התחייבות לתוצאות",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/wall-leak",
  },
  openGraph: {
    title: "איתור נזילות בקירות | מומחים לאיתור רטיבות בקירות | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות בקירות ✓ מכשור מתקדם לגילוי רטיבות ✓ איתור מקור הנזילה ללא הרס ✓ פתרון מהיר לבעיות עובש ורטיבות ✓ מחירים הוגנים ✓ התחייבות לתוצאות",
    url: "https://ashaf-d.com/leak-detection/wall-leak",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
