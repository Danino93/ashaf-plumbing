import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת ברזים בחיפה והקריות | מומחה להתקנה ותיקון ברזים 24/7",
  description: "שירות מקצועי להתקנת ברזים, החלפת ברזים ותיקון נזילות. מומחים בהתקנת ברזי מטבח, אמבטיה וחצר. זמינות 24/7, הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ אחריות מלאה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/faucets",
  },
  openGraph: {
    title: "התקנת ברזים מקצועית - שירות 24/7 בכל הארץ",
    description: "שירות מקצועי להתקנת ברזים בכל הארץ. מומחים בהתקנה, החלפה ותיקון של כל סוגי הברזים. הגעה מהירה ✓ מחיר הוגן ✓ אחריות",
    url: "https://ashaf-d.com/plumbing/faucets",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/faucet-installation.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת ברז מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
