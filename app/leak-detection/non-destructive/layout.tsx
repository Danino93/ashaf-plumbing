import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "איתור נזילות ללא הרס | שיטות מתקדמות לאיתור נזילות | אשף האינסטלציה",
  description: "שירות מקצועי לאיתור נזילות ללא הרס. שימוש בטכנולוגיות מתקדמות כמו מצלמה תרמית, גז חנקן ומכשור אולטרסאונד ✓ איתור מדויק ✓ ללא נזק לרכוש ✓ אחריות מלאה ✓ שירות 24/7",
  alternates: {
    canonical: "https://ashaf-d.com/leak-detection/non-destructive",
  },
  openGraph: {
    title: "איתור נזילות ללא הרס | שיטות מתקדמות לאיתור נזילות | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות ללא הרס. שימוש בטכנולוגיות מתקדמות כמו מצלמה תרמית, גז חנקן ומכשור אולטרסאונד ✓ איתור מדויק ✓ ללא נזק לרכוש ✓ אחריות מלאה ✓ שירות 24/7",
    url: "https://ashaf-d.com/leak-detection/non-destructive",
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
