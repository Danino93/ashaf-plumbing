import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "דוחות בתי משפט | דוח לבית משפט | דוח לביטוח | חוות דעת מומחה | אשף האינסטלציה",
  description: "שירות מקצועי להכנת דוחות בתי משפט, דוח לבית משפט, דוחות לביטוח ודוחות לחברות ביטוח. מומחים בהכנת חוות דעת מקצועית ✓ מוכר בבתי משפט ✓ מקובל בחברות ביטוח ✓ מחירים הוגנים",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/court-report",
  },
  openGraph: {
    title: "דוחות בתי משפט | דוח לבית משפט | דוח לביטוח | חוות דעת מומחה | אשף האינסטלציה",
    description: "שירות מקצועי להכנת דוחות בתי משפט, דוח לבית משפט, דוחות לביטוח ודוחות לחברות ביטוח. מומחים בהכנת חוות דעת מקצועית ✓ מוכר בבתי משפט ✓ מקובל בחברות ביטוח ✓ מחירים הוגנים",
    url: "https://ashaf-d.com/leak-detection/court-report",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
