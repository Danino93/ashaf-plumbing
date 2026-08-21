import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "צילום קווי ביוב מקצועי מ-1,800 ₪ ✔️ מצלמות HD | אשף האינסטלציה",
  description: "צילום קווי ביוב עם מצלמות HD מתקדמות לאיתור נזילות, סתימות וקריסות בצנרת. מ-1,800 ₪, זמינות 24/7. חייגו עכשיו ☎ 052-4516082.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/sewer-inspection",
  },
  openGraph: {
    title: "צילום קווי ביוב מקצועי מ-1,800 ₪ ✔️ מצלמות HD | אשף האינסטלציה",
    description: "צילום קווי ביוב עם מצלמות HD מתקדמות לאיתור נזילות, סתימות וקריסות בצנרת. מ-1,800 ₪, זמינות 24/7. חייגו עכשיו ☎ 052-4516082.",
    url: "https://ashaf-d.com/leak-detection/sewer-inspection",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
