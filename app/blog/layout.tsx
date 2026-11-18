import type { Metadata } from 'next';

export const metadata: Metadata = {
  // ילדי המסלול מגדירים canonical משלהם, ולכן הערך הזה לא "דולף" אליהם.
  alternates: { canonical: 'https://ashaf-d.com/blog' },
  title: 'בלוג אינסטלציה | טיפים ומדריכים מקצועיים | אשף האינסטלציה',
  description: 'מאמרים, טיפים ומדריכים מקצועיים בתחום האינסטלציה, איתור נזילות ודוד שמש. למדו מהמומחים כיצד לתחזק את מערכות המים בבית.',
  keywords: 'בלוג אינסטלציה, טיפים אינסטלציה, מדריך נזילות, תחזוקת מים, דוד שמש טיפים',
  openGraph: {
    title: 'בלוג אינסטלציה | טיפים ומדריכים מקצועיים',
    description: 'מאמרים וטיפים מקצועיים בתחום האינסטלציה, איתור נזילות ודוד שמש.',
    url: 'https://ashaf-d.com/blog',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'בלוג אינסטלציה | אשף האינסטלציה',
    description: 'טיפים ומדריכים מקצועיים בתחום האינסטלציה.',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
