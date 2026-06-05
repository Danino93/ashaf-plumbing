import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "מחירון איתור נזילות ואינסטלציה | מחירים שקופים והוגנים | אשף האינסטלציה",
  description: "מחירון שקוף לאיתור נזילות, פתיחת סתימות, החלפת צנרת ודודי שמש. הצעת מחיר מראש ללא הפתעות, מחירים הוגנים ואחריות מלאה. ☎ 052-4516082",
  alternates: {
    canonical: "https://ashaf-d.com/pricing",
  },
  openGraph: {
    title: "מחירון איתור נזילות ואינסטלציה | מחירים שקופים | אשף האינסטלציה",
    description: "מחירון שקוף לכל שירותי האינסטלציה ואיתור הנזילות. הצעת מחיר מראש ללא הפתעות.",
    url: "https://ashaf-d.com/pricing",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
