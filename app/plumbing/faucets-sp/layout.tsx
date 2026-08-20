import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "החלפת צנרת SP | שיטת SP המתקדמת לחידוש צנרת | אשף האינסטלציה",
  description: "מומחים בהחלפת צנרת בשיטת SP המתקדמת. שירות מקצועי, אחריות מלאה ומחירים הוגנים. התקשרו עכשיו לייעוץ חינם ✓ זמינות 24/7 ✓ שירות מהיר ✓ צוות מוסמך",
  alternates: {
    canonical: "https://ashaf-d.com/plumbing/faucets-sp",
  },
  openGraph: {
    title: "החלפת צנרת SP | המומחים לחידוש צנרת בשיטת SP",
    description: "שירות מקצועי להחלפת וחידוש צנרת בשיטת SP המתקדמת. מחירים הוגנים, אחריות מלאה וצוות מוסמך. התקשרו עכשיו!",
    url: "https://ashaf-d.com/plumbing/faucets-sp",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: "https://ashaf-d.com/images/sp-pipe-replacement.jpg",
        width: 800,
        height: 600,
        alt: "החלפת צנרת SP מקצועית",
      }
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
