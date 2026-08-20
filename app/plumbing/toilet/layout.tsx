import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "התקנת אסלה מקצועית | שירות 24/7 | אשף האינסטלציה",
  description: "שירות התקנת אסלות מקצועי בפריסה ארצית. מומחים בהתקנת כל סוגי האסלות: תלויות, מונובלוק ומיכל סמוי. זמינות 24/7, אחריות מלאה ומחירים הוגנים. ⭐ צור קשר עכשיו!",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/toilet",
  },
  openGraph: {
    title: "התקנת אסלה מקצועית | מומחים בכל סוגי האסלות",
    description: "שירות התקנת אסלות מקצועי עם אחריות מלאה. מגיעים תוך 30 דקות לכל מקום בארץ. התקנה מקצועית של אסלות תלויות, מונובלוק ומיכל סמוי.",
    url: "https://ashaf-d.com/plumbing/toilet",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/toilet-installation-hero.jpg",
        width: 800,
        height: 600,
        alt: "התקנת אסלה מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
