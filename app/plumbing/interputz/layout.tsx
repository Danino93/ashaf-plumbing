import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת אינטרפוץ מקצועית | החלפת אינטרפוץ | אשף האינסטלציה",
  description: "התקנת אינטרפוץ מקצועית ע״י אינסטלטור מוסמך ✓ החלפת אינטרפוץ בכל הדגמים ✓ שירות 24/7 ✓ אחריות מלאה ✓ מחירים הוגנים ✓ התקנה מהירה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/interputz",
  },
  openGraph: {
    title: "התקנת אינטרפוץ מקצועית | מומחים להחלפת אינטרפוץ",
    description: "שירות מקצועי להתקנת והחלפת אינטרפוץ. עבודה מהירה, אחריות מלאה ומחירים הוגנים. צוות מוסמך עם ניסיון רב.",
    url: "https://ashaf-d.com/plumbing/interputz",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/interputz-installation.jpg",
        width: 800,
        height: 600,
        alt: "התקנת אינטרפוץ מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
