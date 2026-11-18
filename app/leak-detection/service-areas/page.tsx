import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteChrome from '@/app/components/SiteChrome';

export const metadata: Metadata = {
  title: 'אזורי שירות איתור נזילות | 35 ערים בכל הארץ | אשף האינסטלציה',
  description: 'איתור נזילות מקצועי עם מצלמה תרמית וציוד מתקדם ב-35 ערים: חיפה, הצפון, השרון וגוש דן. הגעה מהירה, דוח ממצאים ברור ומחירים הוגנים. שירות 24/7.',
  alternates: { canonical: 'https://ashaf-d.com/leak-detection/service-areas' },
  openGraph: {
    title: 'אזורי שירות איתור נזילות | אשף האינסטלציה',
    description: 'איתור נזילות עם מצלמה תרמית וציוד מתקדם ב-35 ערים ברחבי הארץ.',
    url: 'https://ashaf-d.com/leak-detection/service-areas',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/leak-detection-hero.jpg', alt: 'אזורי שירות איתור נזילות' }],
  },
};

type City = { name: string; href: string; note: string };
type CityGroup = { title: string; cities: City[] };

const cityGroups: CityGroup[] = [
  {
    title: 'חיפה, הקריות וחוף הכרמל',
    cities: [
      { name: 'חיפה', href: '/leak-detection/service-areas/haifa', note: 'הדר, כרמל, נווה שאנן ובנייה ותיקה לצד תשתיות עירוניות' },
      { name: 'קריית אתא', href: '/leak-detection/service-areas/kiryat-ata', note: 'עיר הבית של העסק (זבולון 8) — הגעה מהירה במיוחד' },
      { name: 'הקריות', href: '/leak-detection/service-areas/krayot', note: 'קריית ביאליק, מוצקין, ים ואתא — בנייה עירונית מגוונת' },
      { name: 'עתלית', href: '/leak-detection/service-areas/atlit', note: 'בתים פרטיים והרחבות קרובות לים בחוף הכרמל' },
      { name: 'נשר', href: '/leak-detection/service-areas/nesher', note: 'רכס הכרמל — בנייה מדורגת, שכונות ותיקות וחדשות' },
      { name: 'טירת הכרמל', href: '/leak-detection/service-areas/tirat-carmel', note: 'בנייה ותיקה וקרבה לים ולמורדות הכרמל' },
      { name: 'אור עקיבא', href: '/leak-detection/service-areas/or-akiva', note: 'שכונות חדשות וותיקות בחוף הכרמל' },
      { name: 'קיסריה', href: '/leak-detection/service-areas/caesarea', note: 'סטנדרט בנייה גבוה לצד קרבה לים' },
      { name: 'בנימינה', href: '/leak-detection/service-areas/binyamina', note: 'בנייה פרטית ותשתיות עירוניות מתקדמות' },
    ],
  },
  {
    title: 'הצפון והגליל',
    cities: [
      { name: 'עכו', href: '/leak-detection/service-areas/akko', note: 'עיר נמל עתיקה עם עיר עתיקה ושכונות מודרניות' },
      { name: 'נהריה', href: '/leak-detection/service-areas/nahariya', note: 'עיר חוף עם מגורים, תיירות ומסחר' },
      { name: 'כרמיאל', href: '/leak-detection/service-areas/karmiel', note: 'גבעות כרמיאל ומרכז הגליל התחתון' },
      { name: 'כפר ורדים', href: '/leak-detection/service-areas/kfar-vradim', note: 'יישוב קהילתי ירוק בגליל המערבי' },
      { name: 'מעלות תרשיחא', href: '/leak-detection/service-areas/maalot', note: 'בנייה מודרנית בגליל המערבי' },
      { name: 'נוף הגליל', href: '/leak-detection/service-areas/nof-hagalil', note: 'שכונות חדשות וותיקות ומגוון סוגי בנייה' },
      { name: 'שלומי', href: '/leak-detection/service-areas/shlomi', note: 'מועצה מקומית בגליל המערבי' },
      { name: 'טבריה', href: '/leak-detection/service-areas/tiberias', note: 'לחופי הכנרת, אקלים ולחות ייחודיים' },
      { name: 'טבעון', href: '/leak-detection/service-areas/tivon', note: 'קרית טבעון — בנייה פרטית ובתים ותיקים' },
      { name: 'יוקנעם', href: '/leak-detection/service-areas/yokneam', note: 'עיר טכנולוגיה עם שכונות מגורים ותעשייה' },
    ],
  },
  {
    title: 'עמק יזרעאל',
    cities: [
      { name: 'עפולה', href: '/leak-detection/service-areas/afula', note: '"בירת העמק" — מיקום מרכזי בעמק יזרעאל' },
      { name: 'מגדל העמק', href: '/leak-detection/service-areas/migdal-haemek', note: 'אזורי מגורים ותעשייה בעמק יזרעאל' },
      { name: 'רמת ישי', href: '/leak-detection/service-areas/ramat-yishai', note: 'מועצה מקומית עם בנייה פרטית' },
    ],
  },
  {
    title: 'השרון',
    cities: [
      { name: 'נתניה', href: '/leak-detection/service-areas/netanya', note: 'חוף הים התיכון — מבניינים ותיקים ועד מגדלי יוקרה' },
      { name: 'חדרה', href: '/leak-detection/service-areas/hadera', note: 'לחוף הים בין נתניה לחיפה' },
      { name: 'כפר סבא', href: '/leak-detection/service-areas/kfar-saba', note: 'מרכז עירוני באזור השרון' },
      { name: 'רעננה', href: '/leak-detection/service-areas/raanana', note: 'מרכז השרון — שכונות חדשות וותיקות' },
      { name: 'הוד השרון', href: '/leak-detection/service-areas/hod-hasharon', note: 'בין כפר סבא לרמת השרון' },
    ],
  },
  {
    title: 'גוש דן והמרכז',
    cities: [
      { name: 'תל אביב', href: '/leak-detection/service-areas/tel-aviv', note: 'מרכז כלכלי ותרבותי עם מגוון סוגי בנייה' },
      { name: 'רמת גן', href: '/leak-detection/service-areas/ramat-gan', note: 'מתחם הבורסה ומגוון שכונות מגורים' },
      { name: 'גבעתיים', href: '/leak-detection/service-areas/givatayim', note: 'בנייה צפופה ותשתיות עירוניות מפותחות' },
      { name: 'בני ברק', href: '/leak-detection/service-areas/bnei-brak', note: 'בנייה צפופה ותשתיות עירוניות מגוונות' },
      { name: 'חולון', href: '/leak-detection/service-areas/holon', note: 'דרומית לתל אביב, שכונות מגורים ותיקות וחדשות' },
      { name: 'בת ים', href: '/leak-detection/service-areas/bat-yam', note: 'עיר חוף עם בניינים ותיקים לצד חופים' },
      { name: 'הרצליה', href: '/leak-detection/service-areas/herzliya', note: 'חוף הים, אזור תעשייה והרצליה פיתוח' },
      { name: 'פתח תקווה', href: '/leak-detection/service-areas/petah-tikva', note: 'עיר גדולה עם בנייה רוויה, שכונות ותיקות ומגדלים חדשים' },
    ],
  },
];

const allCities = cityGroups.flatMap((g) => g.cities);

const relatedServices = [
  { name: 'איתור נזילות סמויות', href: '/leak-detection/hidden-leak' },
  { name: 'איתור נזילות בקירות', href: '/leak-detection/wall-leak' },
  { name: 'איתור נזילות ברצפה', href: '/leak-detection/floor-leak' },
  { name: 'איתור נזילות ללא הרס', href: '/leak-detection/non-destructive' },
  { name: 'איתור נזילות במצלמה תרמית', href: '/leak-detection/thermal-camera' },
  { name: 'מחיר איתור נזילות', href: '/leak-detection/pricing' },
];

export default function LeakDetectionServiceAreasPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'אזורי שירות איתור נזילות',
    url: 'https://ashaf-d.com/leak-detection/service-areas',
    inLanguage: 'he-IL',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: allCities.map((city, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `איתור נזילות ב${city.name}`,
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
          src="/images/leak-detection-hero.jpg"
          alt="איתור נזילות באזורי השירות של אשף האינסטלציה"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <p className="mb-4 text-sm font-semibold text-blue-200">שירות 24/7 · מצלמה תרמית · לא מאתרים לא משלמים</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">אזורי שירות איתור נזילות</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-50">
            איתור נזילות מקצועי ללא הרס מיותר, עם מצלמה תרמית וציוד אקוסטי מתקדם, ב-35 ערים ברחבי הארץ — חיפה והצפון, השרון וגוש דן.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+972524516082" className="rounded-lg bg-blue-500 px-6 py-3 font-bold text-white hover:bg-blue-600">התקשרו עכשיו</a>
            <Link href="/leak-detection" className="rounded-lg border border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10">על שירות איתור הנזילות</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">בחרו עיר לקבלת שירות מקומי</h2>
        <p className="mt-3 max-w-3xl text-gray-600">
          לכל עיר יש עמוד ייעודי עם מידע מקומי, שכונות ואזורי משנה, בעיות נפוצות ומחירון. זה עוזר גם לגולש וגם לגוגל להבין את אזור הפעילות המדויק.
        </p>

        <div className="mt-10 space-y-12">
          {cityGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xl font-bold text-blue-900 border-b border-blue-100 pb-2 mb-5">{group.title}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.cities.map((city) => (
                  <Link
                    key={city.href}
                    href={city.href}
                    className="rounded-lg border border-blue-100 bg-blue-50 p-5 transition hover:border-blue-300 hover:bg-white"
                  >
                    <h4 className="text-xl font-bold text-blue-900">איתור נזילות ב{city.name}</h4>
                    <p className="mt-2 text-sm leading-6 text-gray-700">{city.note}</p>
                    <span className="mt-4 inline-block text-sm font-bold text-blue-700">לעמוד העיר</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">שירותי איתור נזילות בכל האזורים</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-white p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900">מצלמה תרמית</h3>
              <p className="mt-2 text-sm text-gray-600">איתור הפרשי טמפרטורה בקירות וברצפות לזיהוי נזילות סמויות ללא שבירה מיותרת.</p>
            </div>
            <div className="rounded-lg bg-white p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900">איתור אקוסטי וגז עוקב</h3>
              <p className="mt-2 text-sm text-gray-600">ציוד האזנה וגז חנקן לאיתור נזילות בצנרת תת-קרקעית ומתחת לריצוף.</p>
            </div>
            <div className="rounded-lg bg-white p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900">דוח ממצאים לביטוח</h3>
              <p className="mt-2 text-sm text-gray-600">דוח בדיקה ברור ומפורט, שמתאים גם להגשה לחברת הביטוח ולתיאום עבודות תיקון.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">שירותי איתור נזילות לפי סוג הבעיה</h2>
        <p className="mt-3 max-w-3xl text-gray-600">
          בכל אחת מהערים אפשר להזמין את כל סוגי הבדיקות. אם אתם יודעים איפה הבעיה — כאן תמצאו הסבר מפורט על כל שירות:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((service) => (
            <li key={service.href}>
              <Link href={service.href} className="block rounded-lg border border-gray-100 bg-white p-4 font-bold text-blue-800 shadow-sm hover:border-blue-300">
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-gray-700">
          לא מוצאים את העיר שלכם? התקשרו ל-<a href="tel:+972524516082" className="font-bold text-blue-700">052-4516082</a> ונבדוק הגעה לאזור.
        </p>
      </section>
    </main>
    </SiteChrome>
  );
}
