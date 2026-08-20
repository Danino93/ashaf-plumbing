import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "פתיחת סתימה באמבטיה | שירות מקצועי 24/7 | אשף האינסטלציה",
  description: "שירות מקצועי לפתיחת סתימות באמבטיה ✓ זמינות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ צוות מקצועי ומנוסה ✓ אחריות מלאה על כל עבודה",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/blockages/bath",
  },
  openGraph: {
    title: "פתיחת סתימה באמבטיה - שירות מקצועי 24/7",
    description: "צריכים לפתוח סתימה באמבטיה? אשף האינסטלציה מספק שירות מקצועי 24/7 עם הגעה מהירה והתחייבות למחיר הוגן. התקשרו עכשיו!",
    url: "https://ashaf-d.com/plumbing/blockages/bath",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/bath-blockage-hero.jpg",
        width: 1920,
        height: 1080,
        alt: "פתיחת סתימה באמבטיה - שירות מקצועי",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
