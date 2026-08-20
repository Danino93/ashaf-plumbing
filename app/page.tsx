import type { Metadata } from 'next';
import HomeContent from './components/HomeContent';

export const metadata: Metadata = {
  title: "אינסטלטור בחיפה והצפון | איתור נזילות 24/7 | אשף האינסטלציה",
  description: "אינסטלטור מקצועי ואיתור נזילות בחיפה, הקריות והצפון. 15+ שנות ניסיון, מצלמה תרמית, הגעה תוך 30 דקות, זמינות 24/7. מחיר הוגן ואחריות מלאה.",
  alternates: {
    canonical: "https://ashaf-d.com",
  },
  openGraph: {
    title: "אינסטלטור בחיפה והצפון | איתור נזילות 24/7 | אשף האינסטלציה",
    description: "אינסטלטור מקצועי ואיתור נזילות בחיפה, הקריות והצפון. 15+ שנות ניסיון, מצלמה תרמית, הגעה תוך 30 דקות, זמינות 24/7. מחיר הוגן ואחריות מלאה.",
    url: "https://ashaf-d.com",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function HomePage() {
  return <HomeContent />;
}
