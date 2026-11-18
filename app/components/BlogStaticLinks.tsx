import Link from 'next/link';

// קישורים סטטיים למאמרים: הקרוסלה של הבלוג נטענת רק בדפדפן (ssr:false),
// ולכן בלי הרשימה הזו הקישורים למאמרים לא מופיעים ב-HTML שגוגל מקבל מהשרת.
const ARTICLES = {
  'leak-detection': [
    { href: '/blog/leak-detection/gas-leak-detection', title: 'איתור דליפות מים בגז' },
    { href: '/blog/leak-detection/hidden-leaks', title: 'איתור נזילות נסתרות' },
    { href: '/blog/leak-detection/thermal-camera-leak-detection', title: 'איתור נזילות במצלמה תרמית' },
    { href: '/blog/leak-detection/under-floor-moisture', title: 'רטיבות מתחת לריצוף' },
    { href: '/blog/leak-detection/wall-leaks', title: 'איתור נזילות בקירות' },
    { href: '/blog/leak-detection/water-bill-jump', title: 'קפיצה בחשבון המים והקשר לנזילות' },
    { href: '/blog/leak-detection/water-pipe-detection', title: 'איתור צנרת מים' }
  ],
  plumbing: [
    { href: '/blog/housekeeping/home-systems-maintenance', title: 'תחזוקת מערכות הבית' },
    { href: '/blog/housekeeping/wall-mounted-toilet-maintenance', title: 'תחזוקת אסלה תלויה' },
    { href: '/blog/housekeeping/water-systems-maintenance', title: 'תחזוקת מערכות מים' },
    { href: '/blog/plumbing/fix-leaking-faucet', title: 'תיקון ברז דולף' },
    { href: '/blog/plumbing/hidden-toilet-leaks', title: 'נזילות סמויות בניאגרה' },
    { href: '/blog/plumbing/low-water-pressure', title: 'זרם חלש בברז או במקלחת' },
    { href: '/blog/plumbing/no-water-at-home', title: 'אין מים בבית' },
    { href: '/blog/plumbing/old-pipes-replacement', title: 'החלפת צנרת ישנה' },
    { href: '/blog/tips/caustic-soda-dangers', title: 'סודה קאוסטית בצנרת' }
  ],
} as const;

export default function BlogStaticLinks({ category }: { category: keyof typeof ARTICLES }) {
  return (
    <nav aria-label="מאמרים מהבלוג" className="container mx-auto px-4 pb-12" dir="rtl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">מאמרים מהבלוג</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
        {ARTICLES[category].map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="text-blue-700 hover:underline">
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/blog" className="inline-block mt-4 font-semibold text-blue-700 hover:underline">
        לכל המאמרים בבלוג
      </Link>
    </nav>
  );
}
