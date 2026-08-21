import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור תוואי צנרת מים ✔️ מיפוי מדויק ✔️ מהיר | אשף האינסטלציה",
  description: "מיפוי מדויק של תוואי צנרת מים וביוב בבית ובחצר, לפני עבודות שיפוץ או חפירה. ציוד מתקדם, מחירים הוגנים, הגעה מהירה. חייגו עכשיו למיפוי.",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/pipe-route",
  },
  openGraph: {
    title: "איתור תוואי צנרת מים ✔️ מיפוי מדויק ✔️ מהיר | אשף האינסטלציה",
    description: "מיפוי מדויק של תוואי צנרת מים וביוב בבית ובחצר, לפני עבודות שיפוץ או חפירה. ציוד מתקדם, מחירים הוגנים, הגעה מהירה. חייגו עכשיו למיפוי.",
    url: "https://ashaf-d.com/leak-detection/pipe-route",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
