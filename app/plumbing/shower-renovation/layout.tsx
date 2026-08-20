import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "שיפוץ חדר מקלחת | מומחים לשיפוץ חדרי אמבטיה בצפון",
  description: "שירותי שיפוץ חדרי מקלחת ואמבטיה מקצועיים בחיפה, קריות והצפון. מומחים בהתקנת מקלחונים, אמבטיות, ריצוף וחיפוי. ☎ התקשרו עכשיו לייעוץ חינם",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/shower-renovation",
  },
  openGraph: {
    title: "שיפוץ חדר מקלחת | מומחים לשיפוץ חדרי אמבטיה בצפון",
    description: "שירותי שיפוץ חדרי מקלחת ואמבטיה מקצועיים בחיפה, קריות והצפון. התקשרו עכשיו לייעוץ חינם",
    url: "https://ashaf-d.com/plumbing/shower-renovation",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
