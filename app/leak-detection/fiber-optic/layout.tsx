import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות סיב אופטי מ-1,800 ₪ ✔️ ציוד HD | אשף האינסטלציה",
  description: "צילום צנרת, ביוב ומרזבים במצלמת סיב אופטי מתקדמת לאיתור מדויק של נזילות וסתימות. מ-1,800 ₪, שירות 24/7, מחירים הוגנים. חייגו עכשיו לבדיקה.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/fiber-optic",
  },
  openGraph: {
    title: "איתור נזילות סיב אופטי מ-1,800 ₪ ✔️ ציוד HD | אשף האינסטלציה",
    description: "צילום צנרת, ביוב ומרזבים במצלמת סיב אופטי מתקדמת לאיתור מדויק של נזילות וסתימות. מ-1,800 ₪, שירות 24/7, מחירים הוגנים. חייגו עכשיו לבדיקה.",
    url: "https://ashaf-d.com/leak-detection/fiber-optic",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
