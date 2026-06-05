import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור תוואי צנרת מים | מיפוי צנרת מים | שירות מקצועי",
  description: "שירות מקצועי לאיתור תוואי צנרת מים בבית ובחצר. מיפוי מדויק של צנרת מים וביוב באמצעות ציוד מתקדם ✓ מחירים הוגנים ✓ הגעה מהירה ✓ מומחים בתחום",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/pipe-route",
  },
  openGraph: {
    title: "איתור תוואי צנרת מים | מיפוי צנרת מים | שירות מקצועי",
    description: "שירות מקצועי לאיתור תוואי צנרת מים בבית ובחצר. מיפוי מדויק של צנרת מים וביוב באמצעות ציוד מתקדם ✓ מחירים הוגנים ✓ הגעה מהירה ✓ מומחים בתחום",
    url: "https://ashaf-d.com/leak-detection/pipe-route",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
