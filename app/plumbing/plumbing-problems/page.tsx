import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteChrome from '@/app/components/SiteChrome';

export const metadata: Metadata = {
  title: 'בעיות אינסטלציה נפוצות | מדריכים ופתרונות | אשף האינסטלציה',
  description: 'מרכז מידע לבעיות אינסטלציה נפוצות: לחץ מים נמוך, ברז מטפטף, ריח ביוב, נזילות, פיצוץ צינור וחשבון מים גבוה. הסברים, סימנים ופתרונות.',
  alternates: { canonical: 'https://ashaf-d.com/plumbing/plumbing-problems' },
  openGraph: {
    title: 'בעיות אינסטלציה נפוצות | אשף האינסטלציה',
    description: 'מדריכים מקצועיים לזיהוי ופתרון בעיות אינסטלציה בבית.',
    url: 'https://ashaf-d.com/plumbing/plumbing-problems',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/plumbing-services.jpg', alt: 'בעיות אינסטלציה נפוצות' }],
  },
};

const problems = [
  { title: 'לחץ מים נמוך', href: '/plumbing/plumbing-problems/low-water-pressure', image: '/images/low-water-pressure.jpg', text: 'בדיקת מסננים, צנרת, וסת לחץ ומשאבות.' },
  { title: 'ברז מטפטף', href: '/plumbing/plumbing-problems/dripping-faucet', image: '/images/dripping-faucet-repair.jpg', text: 'החלפת גומיות, מנגנון, ראש ברז או תיקון נזילה.' },
  { title: 'ריח רע בשירותים', href: '/plumbing/plumbing-problems/toilet-smell', image: '/images/toilet-smell-hero.jpg', text: 'איתור מקור ריח ביוב, סיפון, אוורור ונזילות.' },
  { title: 'ריח רע בכיור', href: '/plumbing/plumbing-problems/sink-smell', image: '/images/sink-smell-hero.jpg', text: 'ניקוי סיפון, בדיקת ניקוז וטיפול בריחות חוזרים.' },
  { title: 'חשבון מים גבוה', href: '/plumbing/plumbing-problems/high-water-bill', image: '/images/high-water-bill-hero.jpg', text: 'בדיקת נזילות סמויות, שעון מים וצנרת.' },
  { title: 'ריח ביוב במקלחת', href: '/plumbing/plumbing-problems/shower-sewage-smell', image: '/images/shower-sewage-smell-hero.jpg', text: 'בדיקת ניקוז, שיפועים, סיפון ואיטום.' },
  { title: 'נזילה בברז', href: '/plumbing/plumbing-problems/faucet-leak', image: '/images/faucet-leak-repair.jpg', text: 'תיקון נזילות סביב ברזים, חיבורים ונקודות מים.' },
  { title: 'נזילה בסיפון', href: '/plumbing/plumbing-problems/siphon-leak', image: '/images/siphon-leak-main.jpg', text: 'החלפת סיפון, אטמים וחיבורי ניקוז.' },
  { title: 'פיצוץ צינור', href: '/plumbing/plumbing-problems/pipe-burst', image: '/images/pipe-burst-hero.jpg', text: 'סגירת מים, אבחון מהיר ותיקון חירום.' },
];

export default function PlumbingProblemsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'בעיות אינסטלציה נפוצות',
    url: 'https://ashaf-d.com/plumbing/plumbing-problems',
    inLanguage: 'he-IL',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: problems.map((problem, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: problem.title,
        url: `https://ashaf-d.com${problem.href}`,
      })),
    },
  };

  return (
    <SiteChrome>
    <main className="bg-white text-gray-900" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-blue-950 text-white">
        <Image src="/images/plumbing-services.jpg" alt="פתרון בעיות אינסטלציה" fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <p className="mb-4 text-sm font-semibold text-blue-200">זיהוי מהיר לפני נזק גדול</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">בעיות אינסטלציה נפוצות</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-50">
            מדריכים קצרים וברורים שיעזרו להבין מה מקור התקלה, מתי אפשר לבצע בדיקה פשוטה, ומתי כדאי להזמין אינסטלטור כדי למנוע נזק מים יקר.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">בחרו את הבעיה</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <Link key={problem.href} href={problem.href} className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md">
              <div className="relative h-44">
                <Image src={problem.image} alt={problem.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-blue-900">{problem.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-700">{problem.text}</p>
                <span className="mt-4 inline-block text-sm font-bold text-blue-700">למדריך המלא</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">מתי לא מחכים?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-white p-5 border border-gray-100">
              <h3 className="font-bold text-gray-900">מים זורמים ללא שליטה</h3>
              <p className="mt-2 text-gray-600">סוגרים את הברז הראשי ומזמינים שירות חירום.</p>
            </div>
            <div className="rounded-lg bg-white p-5 border border-gray-100">
              <h3 className="font-bold text-gray-900">רטיבות שמתפשטת</h3>
              <p className="mt-2 text-gray-600">כדאי לבדוק לפני שהקיר, הריצוף או הארון נפגעים.</p>
            </div>
            <div className="rounded-lg bg-white p-5 border border-gray-100">
              <h3 className="font-bold text-gray-900">ריח ביוב חוזר</h3>
              <p className="mt-2 text-gray-600">יכול להעיד על בעיית ניקוז, סיפון, אוורור או סתימה עמוקה.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    </SiteChrome>
  );
}
