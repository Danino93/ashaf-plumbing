import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteChrome from '@/app/components/SiteChrome';

export const metadata: Metadata = {
  title: 'אזורי שירות אינסטלציה | אינסטלטור בחיפה והצפון | אשף האינסטלציה',
  description: 'אזורי שירות של אשף האינסטלציה בצפון: חיפה, קריות, עכו, נהריה, נשר, טירת הכרמל, עתלית, כרמיאל, מעלות, יוקנעם ועוד. שירות אינסטלציה 24/7.',
  alternates: { canonical: 'https://ashaf-d.com/plumbing/areas' },
  openGraph: {
    title: 'אזורי שירות אינסטלציה | אשף האינסטלציה',
    description: 'אינסטלטור מקצועי בחיפה, הקריות, הגליל וחוף הכרמל.',
    url: 'https://ashaf-d.com/plumbing/areas',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/plumber-hero.jpg', alt: 'אזורי שירות אינסטלציה' }],
  },
};

const cities = [
  { name: 'חיפה', href: '/plumbing/areas/haifa', note: 'בניינים ותיקים, דירות, עסקים ותשתיות עירוניות' },
  { name: 'קריות', href: '/plumbing/areas/krayot', note: 'קריית אתא, מוצקין, ביאליק, ים והסביבה' },
  { name: 'עכו', href: '/plumbing/areas/akko', note: 'שירות מהיר לעיר העתיקה, שכונות חדשות ועסקים' },
  { name: 'נהריה', href: '/plumbing/areas/nahariya', note: 'טיפול בצנרת, סתימות ובעיות מים באזור החוף' },
  { name: 'נשר', href: '/plumbing/areas/nesher', note: 'רמות יצחק, תל חנן, גבעת נשר והסביבה' },
  { name: 'טירת הכרמל', href: '/plumbing/areas/tirat-carmel', note: 'שירות לדירות, בתים פרטיים ובנייה חדשה' },
  { name: 'עתלית', href: '/plumbing/areas/atlit', note: 'אינסטלציה לבתים פרטיים, הרחבות וגינות' },
  { name: 'יוקנעם', href: '/plumbing/areas/yokneam', note: 'מענה מהיר לשכונות העיר ואזור התעשייה' },
  { name: 'טבעון', href: '/plumbing/areas/tivon', note: 'פתרונות מותאמים לבתים ותיקים ופרטיים' },
  { name: 'רמת ישי', href: '/plumbing/areas/ramat-yishai', note: 'תיקונים, פתיחת סתימות ושירותי צנרת' },
  { name: 'כרמיאל', href: '/plumbing/areas/karmiel', note: 'שירות לצפון הגליל וליישובים סמוכים' },
  { name: 'מעלות', href: '/plumbing/areas/maalot', note: 'פתיחת סתימות, נזילות, צנרת ושירותי ביוב' },
  { name: 'שלומי', href: '/plumbing/areas/shlomi', note: 'שירות לגליל המערבי וליישובי הסביבה' },
  { name: 'נוף הגליל', href: '/plumbing/areas/nof-hagalil', note: 'אינסטלטור לבתים, דירות ועסקים' },
];

const services = [
  { name: 'פתיחת סתימות', href: '/plumbing/blockages' },
  { name: 'תיקון נזילות', href: '/plumbing/plumbing-problems/faucet-leak' },
  { name: 'החלפת צנרת', href: '/plumbing/water-pipes' },
  { name: 'שירותי ביוב', href: '/plumbing/sewage-pipes' },
  { name: 'הגברת לחץ מים', href: '/plumbing/water-pressure' },
  { name: 'תיקון ניאגרה סמויה', href: '/plumbing/concealed-tank' },
];

export default function PlumbingAreasPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'אזורי שירות אינסטלציה',
    url: 'https://ashaf-d.com/plumbing/areas',
    inLanguage: 'he-IL',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: cities.map((city, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `אינסטלטור ב${city.name}`,
        url: `https://ashaf-d.com${city.href}`,
      })),
    },
  };

  return (
    <SiteChrome>
    <main className="bg-white text-gray-900" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-gray-950 text-white">
        <Image
          src="/images/plumber-hero.jpg"
          alt="אינסטלטור באזורי השירות של אשף האינסטלציה"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <p className="mb-4 text-sm font-semibold text-blue-200">שירות 24/7 בחיפה, הקריות והצפון</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">אזורי שירות אינסטלציה</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-50">
            אינסטלטור מקצועי לקריאות דחופות ולעבודות מתוכננות: פתיחת סתימות, תיקון נזילות, החלפת צנרת, שירותי ביוב, ברזים, ניאגרות ולחץ מים.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+972524516082" className="rounded-lg bg-blue-500 px-6 py-3 font-bold text-white hover:bg-blue-600">התקשרו עכשיו</a>
            <Link href="/pricing" className="rounded-lg border border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10">למחירון</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">בחרו עיר לקבלת שירות מקומי</h2>
        <p className="mt-3 max-w-3xl text-gray-600">
          לכל עיר יש עמוד ייעודי עם מידע מקומי, שירותים נפוצים, אזורי משנה וקישורים לשירותים רלוונטיים. זה עוזר גם לגולש וגם לגוגל להבין את אזור הפעילות המדויק.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <Link key={city.href} href={city.href} className="rounded-lg border border-blue-100 bg-blue-50 p-5 transition hover:border-blue-300 hover:bg-white">
              <h3 className="text-xl font-bold text-blue-900">אינסטלטור ב{city.name}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-700">{city.note}</p>
              <span className="mt-4 inline-block text-sm font-bold text-blue-700">לעמוד העיר</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">שירותי אינסטלציה מרכזיים בכל האזורים</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.href} href={service.href} className="rounded-lg bg-white p-5 shadow-sm border border-gray-100 hover:border-blue-200">
                <h3 className="font-bold text-gray-900">{service.name}</h3>
                <p className="mt-2 text-sm text-gray-600">שירות מקצועי עם אבחון ברור, הצעת מחיר לפני עבודה ואחריות על הביצוע.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
    </SiteChrome>
  );
}
