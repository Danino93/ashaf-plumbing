import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "החלפת טרמוסטט לדוד חשמל | תיקון טרמוסטט לדוד שמש - אשף האינסטלציה",
  description: "שירות החלפת טרמוסטט לדוד חשמל ודוד שמש מקצועי ומהיר. מומחים בתיקון והחלפת טרמוסטטים לכל סוגי הדודים. זמינים 24/7 בפריסה ארצית.",
  alternates: {
    canonical: "https://ashaf-d.com/water-heaters/thermostat",
  },
  openGraph: {
    title: "החלפת טרמוסטט לדוד - שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות החלפת ותיקון טרמוסטט לדוד חשמל ודוד שמש. צוות מקצועי, שירות מהיר, אחריות מלאה ומחירים הוגנים.",
    url: "https://ashaf-d.com/water-heaters/thermostat",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/thermostat-repair.jpg",
        width: 1200,
        height: 800,
        alt: "החלפת טרמוסטט לדוד חשמל ודוד שמש",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
