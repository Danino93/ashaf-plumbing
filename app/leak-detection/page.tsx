import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { Metadata } from 'next';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import PhoneCallLink from '@/app/components/PhoneCallLink';
import PhoneNumberText from '@/app/components/PhoneNumberText';

export const metadata: Metadata = {
  title: 'איתור נזילות ✓ מצלמה תרמית אקוסטיקה סיב אופטי | 24/7 מ-1,200 ₪',
  description: 'רטיבות בקיר? חשבון מים קפץ? מאתרים בדיוק: מצלמה תרמית, ציוד אקוסטי וסיב אופטי, בלי לשבור. דוח מלא לביטוח, תיקון באתר. חיפה והצפון מהיר, מרכז הארץ גם כן. 1,200-1,800 ₪. 052-4516082',
  keywords: 'איתור נזילות, מצלמה תרמית, איתור נזילות בקירות, איתור נזילות ברצפה, סיב אופטי, דוח לביטוח, נזילה סמויה, רטיבות בתקרה',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection',
  },
  openGraph: {
    title: 'איתור נזילות ✓ מצלמה תרמית אקוסטיקה סיב אופטי | 24/7 מ-1,200 ₪',
    description: 'רטיבות בקיר? חשבון מים קפץ? מאתרים בדיוק: מצלמה תרמית, ציוד אקוסטי וסיב אופטי, בלי לשבור. דוח מלא לביטוח. 1,200-1,800 ₪ (לא כולל מע״מ)',
    url: 'https://ashaf-d.com/leak-detection',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [{ url: '/images/leak-detection-hero.jpg', width: 1920, height: 1080, alt: 'איתור נזילות מים מקצועי' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'איתור נזילות | מצלמה תרמית | 1,200-1,800 ₪',
    description: 'מאתרים נזילות בדיוק עם מצלמה תרמית, אקוסטיקה וסיב אופטי. דוח לביטוח. 24/7',
  },
};

export default function LeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות מים',
    shortDescription: 'שירות מקצועי לאיתור נזילות מים בכל הארץ',
    description: 'שירות איתור נזילות מים מקצועי עם ציוד מתקדם: מצלמה טרמית, סיב אופטי וגלאי נזילות. מומחים באיתור נזילות בקירות, רצפה וצנרת.',
    images: [
      {
        url: '/images/leak-detection-hero.jpg',
        alt: 'איתור נזילות מים מקצועי',
        width: 1920,
        height: 1080
      },
      {
        url: '/images/leak-detection-expert.jpg',
        alt: 'מומחה באיתור נזילות',
        width: 800,
        height: 600
      },
      {
        url: '/images/leak-detection-about.jpg',
        alt: 'ציוד מתקדם לאיתור נזילות',
        width: 800,
        height: 600
      }
    ],
    features: [
      'איתור נזילות בקירות',
      'איתור נזילות ברצפה',
      'איתור נזילות בצנרת',
      'שימוש במצלמה טרמית',
      'בדיקה עם סיב אופטי',
      'גלאי נזילות אקוסטי'
    ],
    benefits: [
      'איתור מדויק ללא הרס',
      'חיסכון בעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מהיר ומקצועי',
      'אחריות מלאה',
      'זמינות 24/7'
    ],
    equipment: [
      'מצלמה טרמית מתקדמת',
      'מערכת סיב אופטי',
      'גלאי נזילות אקוסטי',
      'ציוד מתקדם לבדיקת לחץ'
    ]
  };

  const cityInfo: CityInfo = {
    id: 'israel-nationwide',
    name: 'כל הארץ',
    nameInEnglish: 'Nationwide (Israel)',
    region: 'ארצי',
    description: 'שירות איתור נזילות מים מקצועי בפריסה ארצית, מבסיס הפעילות בחיפה והצפון ועד גוש דן, השרון והמרכז',
    coordinates: {
      latitude: 32.794044,
      longitude: 34.989571
    },
    neighborhoods: [
      'חיפה והקריות',
      'הצפון והגליל',
      'השרון',
      'גוש דן והמרכז'
    ],
    nearbyAreas: [
      'תל אביב',
      'רמת גן',
      'נתניה',
      'כרמיאל'
    ]
  };

  const seoData = {
    title: 'איתור נזילות מים מקצועי מ-1,200 ₪ ✔️ 24/7 | אשף האינסטלציה',
    description: 'מאתרים נזילות מים בקירות, ברצפה ובצנרת עם מצלמה תרמית וסיב אופטי, ללא הרס. מ-1,200 ₪, שירות 24/7 בכל הארץ.',
    keywords: 'איתור נזילות מים, בדיקת נזילות, גילוי נזילות',
    canonicalUrl: 'https://ashaf-d.com/leak-detection',
    ogTitle: 'איתור נזילות מים מ-1,200 ₪ | אשף האינסטלציה',
    ogDescription: 'שירות איתור נזילות מים מקצועי עם ציוד מתקדם. מ-1,200 ₪.',
    ogImage: '/images/leak-detection-hero.jpg'
  };

  const mainTitleData = {
    title: 'איתור נזילות – כל השיטות, במקום אחד',
    subtitle: 'מצלמה תרמית · אקוסטיקה · סיב אופטי · דוח לביטוח',
    description: 'רטיבות בקיר, בתקרה או ברצפה? חשבון מים קפץ פתאום? מאתרים את מקור הנזילה במדויק — מצלמה תרמית, ציוד אקוסטי וסיב אופטי, בלי לשבור. דוח מקצועי לביטוח ולוועד הבית. 1,200–1,800 ₪ (לא כולל מע״מ). חיפה והצפון מהיר, מרכז הארץ גם כן.',
    mainImage: {
      src: '/images/leak-detection-hero.jpg',
      alt: 'איתור נזילות מים מקצועי'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' }
    ]
  };

  const expertData = {
    title: 'מומחים באיתור נזילות מים',
    subtitle: 'טכנולוגיה מתקדמת',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור נזילות מים, כולל מצלמה טרמית, סיב אופטי וציוד מתקדם נוסף.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה באיתור נזילות'
    },
    features: [
      'איתור מדויק של נזילות',
      'שימוש בטכנולוגיה מתקדמת',
      'צוות מקצועי ומנוסה',
      'שירות מהיר ואמין'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזקים עתידיים',
      'פתרון מהיר ויעיל',
      'שירות אמין ומקצועי'
    ]
  };

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'איתור נזילות מים - אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות מים בבתים ובעסקים',
    provider: {
      '@type': 'LocalBusiness',
      name: 'אשף האינסטלציה',
      image: '/images/logo.png',
      telephone: '052-4516082',
      priceRange: '₪₪₪',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'חיפה',
        addressRegion: 'חיפה',
        addressCountry: 'IL',
      },
    },
    areaServed: 'ישראל',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי איתור נזילות',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות בקירות',
            description: 'איתור מדויק של נזילות בקירות באמצעות מצלמה טרמית',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות בצנרת',
            description: 'איתור נזילות בצנרת באמצעות ציוד מתקדם',
          },
        },
      ],
    },
  };

  const navigationData = [
    { id: 'technology', label: 'טכנולוגיה מתקדמת', href: '#technology' },
    { id: 'guide', label: 'מדריך לזיהוי נזילות', href: '#guide' },
    { id: 'comparison', label: 'השוואת טכנולוגיות', href: '#comparison' },
    { id: 'damage', label: 'נזקים ומניעה', href: '#damage' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'expert-guide', label: 'בחירת איש מקצוע', href: '#expert-guide' },
    { id: 'standards', label: 'תקנים ותקנות', href: '#standards' },
    { id: 'warranty', label: 'אחריות ושירות', href: '#warranty' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן עשיר לקידום */}
      <article className="space-y-12">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">איתור נזילות מים מקצועי</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                אנו מתמחים באיתור נזילות מים מקצועי בכל רחבי הארץ. צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר כדי לאתר במדויק את מקור הנזילה, ללא צורך בהרס מיותר.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>איתור נזילות בקירות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>איתור נזילות ברצפה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>איתור נזילות בצנרת</span>
                </li>
              </ul>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src="/images/leak-detection-about.jpg"
                alt="איתור נזילות מקצועי"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* סקשן 2: טכנולוגיה */}
        <section id="technology" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">טכנולוגיה מתקדמת לאיתור נזילות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">מצלמה טרמית</h3>
              <p className="text-gray-600">איתור נזילות מדויק באמצעות טכנולוגיה תרמית מתקדמת</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">📹</div>
              <h3 className="text-xl font-bold mb-2">סיב אופטי</h3>
              <p className="text-gray-600">צילום צנרת מתקדם לאיתור נזילות ובעיות בצנרת</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🔊</div>
              <h3 className="text-xl font-bold mb-2">גלאי נזילות</h3>
              <p className="text-gray-600">מכשור אקוסטי מתקדם לאיתור נזילות מוסתרות</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך מקיף לזיהוי נזילות מים */}
        <section id="guide" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך מקיף לזיהוי נזילות מים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-3 text-blue-700">סימנים מחשידים לנזילות מים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">💧</span>
                    <div>
                      <strong className="block text-gray-800">כתמי רטיבות</strong>
                      <p className="text-gray-600">כתמים כהים או צהובים על קירות ותקרות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">📊</span>
                    <div>
                      <strong className="block text-gray-800">עלייה בחשבון המים</strong>
                      <p className="text-gray-600">צריכת מים גבוהה מהרגיל ללא סיבה נראית לעין</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">🌿</span>
                    <div>
                      <strong className="block text-gray-800">עובש ופטריות</strong>
                      <p className="text-gray-600">הופעת עובש או ריח טחב באזורים שונים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">🔊</span>
                    <div>
                      <strong className="block text-gray-800">רעשי מים</strong>
                      <p className="text-gray-600">טפטוף או רעשי זרימה כשאין שימוש במים</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">טיפ מקצועי</h4>
                <p className="text-gray-700">בדקו את מד המים בשעות הלילה כשאין שימוש במים. אם המד זז, יתכן שיש נזילה נסתרת.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/leak-signs.jpg"
                  alt="סימני נזילות מים"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-blue-800">צעדים ראשונים לזיהוי</h3>
                <ol className="space-y-3 list-decimal list-inside text-gray-700">
                  <li>סריקה ויזואלית של הקירות והתקרות</li>
                  <li>בדיקת אזורים רטובים או לחים</li>
                  <li>מעקב אחר חשבונות המים</li>
                  <li>האזנה לרעשי מים חשודים</li>
                  <li>בדיקת מד המים בשעות ללא שימוש</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת טכנולוגיות איתור נזילות */}
        <section id="comparison" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השוואת טכנולוגיות איתור נזילות</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-right border">טכנולוגיה</th>
                  <th className="p-4 text-right border">יתרונות</th>
                  <th className="p-4 text-right border">חסרונות</th>
                  <th className="p-4 text-right border">מתאים במיוחד ל</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-blue-50">
                  <td className="p-4 border font-bold">מצלמה טרמית</td>
                  <td className="p-4 border">
                    <ul className="list-disc list-inside">
                      <li>איתור מדויק ללא הרס</li>
                      <li>זיהוי מהיר</li>
                      <li>תיעוד ויזואלי</li>
                    </ul>
                  </td>
                  <td className="p-4 border">
                    <ul className="list-disc list-inside">
                      <li>עלות גבוהה</li>
                      <li>דורש מומחיות</li>
                    </ul>
                  </td>
                  <td className="p-4 border">נזילות בקירות ותקרות</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="p-4 border font-bold">גלאי אקוסטי</td>
                  <td className="p-4 border">
                    <ul className="list-disc list-inside">
                      <li>רגישות גבוהה</li>
                      <li>יעיל לצנרת נסתרת</li>
                    </ul>
                  </td>
                  <td className="p-4 border">
                    <ul className="list-disc list-inside">
                      <li>רגיש לרעשי רקע</li>
                      <li>פחות יעיל בצנרת עמוקה</li>
                    </ul>
                  </td>
                  <td className="p-4 border">נזילות בצנרת תת-קרקעית</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="p-4 border font-bold">סיב אופטי</td>
                  <td className="p-4 border">
                    <ul className="list-disc list-inside">
                      <li>בדיקה מעמיקה</li>
                      <li>תיעוד מלא</li>
                    </ul>
                  </td>
                  <td className="p-4 border">
                    <ul className="list-disc list-inside">
                      <li>דורש גישה לצנרת</li>
                      <li>זמן בדיקה ארוך יותר</li>
                    </ul>
                  </td>
                  <td className="p-4 border">סתימות וסדקים בצנרת</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-blue-50 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2">המלצת המומחה</h3>
            <p className="text-gray-700">לאיתור מיטבי, אנו משלבים מספר טכנולוגיות בהתאם לאופי הנזילה ומיקומה. הניסיון שלנו מאפשר לנו לבחור את השיטה המתאימה ביותר לכל מקרה.</p>
          </div>
        </section>

        <MidPageCTA
          title="חשדו בנזילה? אל תחכו — כל יום שעובר מגדיל את הנזק"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />

        {/* סקשן חדש: נזקי נזילות מים - מניעה וטיפול */}
        <section id="damage" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">נזקי נזילות מים - מניעה וטיפול</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-red-700">השלכות של נזילות לא מטופלות</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">🏠</span>
                    <h4 className="font-bold">נזק למבנה</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li>• החלשת יסודות הבניין</li>
                    <li>• סדקים בקירות ובתקרות</li>
                    <li>• פגיעה בשלד המבנה</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">💰</span>
                    <h4 className="font-bold">נזק כלכלי</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li>• חשבונות מים מנופחים</li>
                    <li>• עלויות תיקון גבוהות</li>
                    <li>• ירידת ערך הנכס</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">🦠</span>
                    <h4 className="font-bold">נזק בריאותי</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li>• התפתחות עובש</li>
                    <li>• אלרגיות ובעיות נשימה</li>
                    <li>• סכנה תברואתית</li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-green-700">טיפים למניעה וחיסכון</h3>
              <div className="bg-green-50 p-6 rounded-xl">
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="bg-green-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
                    <div>
                      <strong className="block">בדיקה תקופתית</strong>
                      <p className="text-gray-600">בצעו בדיקה ויזואלית של הצנרת והברזים מדי חודש</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-green-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
                    <div>
                      <strong className="block">מעקב אחר צריכה</strong>
                      <p className="text-gray-600">נהלו מעקב חודשי אחר צריכת המים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-green-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
                    <div>
                      <strong className="block">תחזוקה מונעת</strong>
                      <p className="text-gray-600">החליפו אטמים ובצעו טיפול מונע בצנרת</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-green-200 w-6 h-6 rounded-full flex items-center justify-center shrink-0">4</span>
                    <div>
                      <strong className="block">התקנת מערכות התראה</strong>
                      <p className="text-gray-600">שקלו התקנת גלאי הצפה ומערכות ניטור חכמות</p>
                    </div>
                  </li>
                </ol>
              </div>
              <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">חיסכון כספי</h4>
                <p className="text-gray-700">טיפול מוקדם בנזילות יכול לחסוך אלפי שקלים בתיקונים עתידיים ובחשבונות המים.</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תהליך איתור נזילות מקצועי</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="font-bold mb-2">פנייה ראשונית</h3>
              <p className="text-sm text-gray-600">יצירת קשר וקביעת מועד לבדיקה</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="font-bold mb-2">אבחון ראשוני</h3>
              <p className="text-sm text-gray-600">בדיקה ראשונית של האזור החשוד</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3</span>
              </div>
              <h3 className="font-bold mb-2">איתור מדויק</h3>
              <p className="text-sm text-gray-600">שימוש בטכנולוגיה מתקדמת לאיתור</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4</span>
              </div>
              <h3 className="font-bold mb-2">פתרון וטיפול</h3>
              <p className="text-sm text-gray-600">תיקון הנזילה ומניעת נזקים עתידיים</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך לבחירת איש מקצוע */}
        <section id="expert-guide" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">איך לבחור איש מקצוע לאיתור נזילות?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-blue-800">קריטריונים חשובים לבחירה</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="bg-blue-200 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </span>
                    <div>
                      <strong className="block text-blue-900">הסמכות ורישיונות</strong>
                      <p className="text-gray-600">וודאו שיש לאיש המקצוע את כל ההסמכות הנדרשות ממשרד העבודה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-blue-200 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <div>
                      <strong className="block text-blue-900">ניסיון מוכח</strong>
                      <p className="text-gray-600">בדקו המלצות וחוות דעת של לקוחות קודמים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-blue-200 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </span>
                    <div>
                      <strong className="block text-blue-900">שקיפות במחירים</strong>
                      <p className="text-gray-600">קבלו הצעת מחיר מפורטת מראש</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-yellow-800">שאלות חשובות לשאול</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">❓</span>
                    <span>מהו הציוד בו אתם משתמשים לאיתור נזילות?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">❓</span>
                    <span>האם אתם נותנים אחריות על העבודה?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">❓</span>
                    <span>כמה זמן אתם בתחום?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">❓</span>
                    <span>האם יש לכם ביטוח מקצועי?</span>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-red-800">סימני אזהרה</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">⚠️</span>
                    <span>מחירים נמוכים באופן חשוד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">⚠️</span>
                    <span>חוסר שקיפות לגבי שיטות העבודה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">⚠️</span>
                    <span>אי מתן אחריות בכתב</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תקנים ותקנות באיתור נזילות</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold">תקנים מחייבים</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li>• תקן ישראלי 1205 למערכות שרברבות</li>
                <li>• תקנות המים (כללי תאגידי מים וביוב)</li>
                <li>• תקנות הבטיחות בעבודה</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold">דרישות מקצועיות</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li>• רישיון קבלן רשום</li>
                <li>• הסמכת משרד העבודה</li>
                <li>• אישור עבודה בגובה</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-yellow-100 rounded-lg">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold">אחריות בעלי נכסים</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li>• חובת תחזוקה שוטפת</li>
                <li>• דיווח על נזילות</li>
                <li>• טיפול מיידי בתקלות</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">חשוב לדעת</h3>
            <p className="text-gray-700">על פי חוק המים, בעל נכס אחראי לתקינות מערכת המים הפרטית שלו. אי טיפול בנזילות עלול להוביל לקנסות ולחיוב בגין בזבוז מים.</p>
          </div>
        </section>

        {/* סקשן חדש: אחריות ושירות */}
        <section id="warranty" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אחריות ושירות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-600">🛡️</span>
                  פירוט האחריות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong className="block">אחריות מלאה על האיתור</strong>
                      <p className="text-gray-600">כל עבודת איתור נזילות מגובה באחריות מלאה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong className="block">ביטוח מקצועי</strong>
                      <p className="text-gray-600">כל העבודות מבוטחות בביטוח מקצועי מקיף</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong className="block">תעודת אחריות</strong>
                      <p className="text-gray-600">מתן תעודת אחריות מפורטת בכתב</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-green-800">מדיניות החזרים</h3>
                <p className="text-gray-700 mb-4">אנו מתחייבים לאתר את מקור הנזילה. במקרה נדיר בו לא נצליח לאתר את הנזילה, לא תחויבו בתשלום.</p>
                <div className="flex items-center gap-2 text-green-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-bold">100% שביעות רצון מובטחת</span>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-600">🎯</span>
                  שירות לקוחות
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="bg-blue-100 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <div>
                      <strong className="block">זמינות 24/7</strong>
                      <p className="text-gray-600">צוות השירות שלנו זמין 24 שעות ביממה, 7 ימים בשבוע</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="bg-blue-100 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </span>
                    <div>
                      <strong className="block">מוקד תמיכה מקצועי</strong>
                      <p className="text-gray-600">מענה מהיר ומקצועי לכל שאלה או בעיה</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="bg-blue-100 p-2 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div>
                      <strong className="block">מעקב אחר טיפול</strong>
                      <p className="text-gray-600">ליווי מקצועי לאורך כל תהליך הטיפול</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-blue-800">יצירת קשר מהירה</h3>
                <div className="space-y-3">
                  <PhoneCallLink className="flex items-center gap-2 text-blue-700 hover:text-blue-800">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-bold"><PhoneNumberText /></span>
                  </PhoneCallLink>
                  <a href="mailto:danino93@gmail.com" className="flex items-center gap-2 text-blue-700 hover:text-blue-800">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="font-bold">danino93@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: קישורים לעמודי ערים ושירותים */}
        <section id="services-cities" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שירותי איתור נזילות באזורי שירות</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-blue-800">איתור נזילות בצפון</h3>
              <div className="grid grid-cols-2 gap-2">
                <a href="/leak-detection/service-areas/haifa" className="text-blue-600 hover:text-blue-800 hover:underline">חיפה</a>
                <a href="/leak-detection/service-areas/krayot" className="text-blue-600 hover:text-blue-800 hover:underline">הקריות</a>
                <a href="/leak-detection/service-areas/kiryat-ata" className="text-blue-600 hover:text-blue-800 hover:underline">קריית אתא</a>
                <a href="/leak-detection/service-areas/nahariya" className="text-blue-600 hover:text-blue-800 hover:underline">נהריה</a>
                <a href="/leak-detection/service-areas/akko" className="text-blue-600 hover:text-blue-800 hover:underline">עכו</a>
                <a href="/leak-detection/service-areas/karmiel" className="text-blue-600 hover:text-blue-800 hover:underline">כרמיאל</a>
                <a href="/leak-detection/service-areas/nesher" className="text-blue-600 hover:text-blue-800 hover:underline">נשר</a>
                <a href="/leak-detection/service-areas/hadera" className="text-blue-600 hover:text-blue-800 hover:underline">חדרה</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4 text-blue-800">איתור נזילות במרכז</h3>
              <div className="grid grid-cols-2 gap-2">
                <a href="/leak-detection/service-areas/tel-aviv" className="text-blue-600 hover:text-blue-800 hover:underline">תל אביב</a>
                <a href="/leak-detection/service-areas/ramat-gan" className="text-blue-600 hover:text-blue-800 hover:underline">רמת גן</a>
                <a href="/leak-detection/service-areas/netanya" className="text-blue-600 hover:text-blue-800 hover:underline">נתניה</a>
                <a href="/leak-detection/service-areas/herzliya" className="text-blue-600 hover:text-blue-800 hover:underline">הרצליה</a>
                <a href="/leak-detection/service-areas/holon" className="text-blue-600 hover:text-blue-800 hover:underline">חולון</a>
                <a href="/leak-detection/service-areas/bat-yam" className="text-blue-600 hover:text-blue-800 hover:underline">בת ים</a>
                <a href="/leak-detection/service-areas/givatayim" className="text-blue-600 hover:text-blue-800 hover:underline">גבעתיים</a>
                <a href="/leak-detection/service-areas/bnei-brak" className="text-blue-600 hover:text-blue-800 hover:underline">בני ברק</a>
              </div>
            </div>
          </div>

          <p className="mb-8 text-center text-gray-700">
            הרשימה המלאה, מחולקת לפי אזורים:{' '}
            <a href="/leak-detection/service-areas" className="font-bold text-blue-700 hover:underline">כל אזורי השירות לאיתור נזילות (35 ערים)</a>
          </p>
          <p className="mb-8 text-center text-gray-700">
            יש לכם תמונה של כתם רטיבות? אפשר לקבל אבחון ראשוני ב
            <a href="/dvinchi-ai" className="font-bold text-blue-700 hover:underline">כלי האבחון החכם DvinChi-AI</a>
            {' '}לפני שמזמינים בדיקה.
          </p>

          <div className="bg-white p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4 text-gray-900">שיטות וטכנולוגיות איתור</h3>
            <div className="grid md:grid-cols-3 gap-3">
              <a href="/leak-detection/thermal-camera" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-lg">🔍</span>
                <span className="mr-2 text-blue-700 font-semibold">מצלמה תרמית</span>
              </a>
              <a href="/leak-detection/fiber-optic" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-lg">📹</span>
                <span className="mr-2 text-blue-700 font-semibold">סיב אופטי</span>
              </a>
              <a href="/leak-detection/non-destructive" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-lg">✓</span>
                <span className="mr-2 text-blue-700 font-semibold">ללא הרס</span>
              </a>
              <a href="/leak-detection/hidden-leak" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-lg">🔎</span>
                <span className="mr-2 text-blue-700 font-semibold">נזילה סמויה</span>
              </a>
              <a href="/leak-detection/court-report" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-lg">📄</span>
                <span className="mr-2 text-blue-700 font-semibold">דוח לביטוח</span>
              </a>
              <a href="/leak-detection/pricing" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-lg">💰</span>
                <span className="mr-2 text-blue-700 font-semibold">מחירון</span>
              </a>
            </div>
          </div>
        </section>

        {/* סקשן 7: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שאלות נפוצות על איתור נזילות</h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            {[
              {
                q: 'כמה עולה איתור נזילות?',
                a: 'המחיר תלוי בסוג הנזילה, בגודל הנכס ובשיטות שצריך. איתור נזילה עולה החל מ-1,200 ועד 1,800 ₪ (לא כולל מע״מ). המחיר הסופי נמסר לפני שמתחילים לעבוד, בלי הפתעות. לקריאות לילה, שבת וחג יש תוספת של 50% עד 200%. התיקון עצמו מתומחר בנפרד או בחבילה.'
              },
              {
                q: 'תוך כמה זמן מגיעים?',
                a: 'זמן ההגעה תלוי במיקום. בחיפה והסביבה הקרובה אנחנו מגיעים בדרך כלל בין חצי שעה לשעה. במרכז הארץ זה יכול לקחת קצת יותר. אנחנו זמינים 24/7, כולל שבתות וחגים, לקריאות חירום כמו פיצוץ צנרת או הצפה.'
              },
              {
                q: 'האם צריך לשבור קירות או ריצוף כדי למצוא נזילה?',
                a: 'ברוב המקרים לא. מצלמה תרמית מזהה הפרשי טמפרטורה סביב מים, ציוד אקוסטי שומע את רחש הדליפה בצנרת בלחץ, וסיב אופטי מצלם מבפנים את קווי הביוב. רק אחרי שמאתרים נקודה מדויקת פותחים פתח קטן לתיקון, במקום לשבור קיר שלם או שורת אריחים.'
              },
              {
                q: 'כמה זמן לוקחת בדיקה?',
                a: 'ברוב הדירות האיתור לוקח בין חצי שעה לשעה וחצי, תלוי במספר החשודים ובגיל הצנרת. בבתים פרטיים, בחצרות או בבניין משותף זה יכול לקחת יותר. מקצרים את הבדיקה כשמפעילים את הדוד שעתיים לפני כן, כי ככה המצלמה התרמית רואה טוב יותר את צנרת המים החמים.'
              },
              {
                q: 'האם הדוח מתאים לחברת הביטוח?',
                a: 'כן. בסוף הבדיקה מקבלים דוח שיש בו תמונות תרמיות, מיקום מדויק של מקור הנזילה, הסבר מה הגורם והמלצה איך לתקן. חברות ביטוח, שמאים וועדי בית משתמשים בדוח כזה. מומלץ לבדוק מראש בפוליסה אם יש לכם הרחבה לנזק מים.'
              },
              {
                q: 'איך יודעים אם יש נזילה?',
                a: 'סימנים מרכזיים: כתמי רטיבות בקירות או תקרות, עובש או ריח טחב, חשבון מים שקפץ פתאום, רעשי טפטוף כשאין שימוש במים, או שמד המים ממשיך לזוז גם כשכל הברזים סגורים. אם אתם רואים אחד מהסימנים האלה, כדאי לבדוק מיד.'
              },
              {
                q: 'אתם גם מתקנים, או רק מאתרים?',
                a: 'גם וגם. אחרי שהנזילה אותרה אפשר לתקן אותה באותו ביקור, כולל החלפת קטע צנרת, איטום וסגירה נקודתית, כך שלא צריך להזמין בעל מקצוע נוסף. כשיש צורך, אנחנו מבצעים גם ייבוש תת-רצפתי. אחרי התיקון בודקים שוב שהנזילה באמת נפסקה, ונותנים אחריות לפי סוג העבודה.'
              },
              {
                q: 'מה ההבדל בין מצלמה תרמית לסיב אופטי?',
                a: 'מצלמה תרמית מצלמת מבחוץ ורואה הפרשי טמפרטורה בקירות, תקרות ורצפות - מצוין לנזילות סמויות. סיב אופטי נכנס לתוך הצינור ומצלם אותו מבפנים - מושלם לבדיקת קווי ביוב, סדקים וסתימות. אנחנו בוחרים את השיטה (או שילוב של שיטות) לפי סוג הנזילה והמיקום שלה.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section id="contact" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg text-center">
          <h2 className="text-3xl font-bold mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">זקוקים לעזרה באיתור נזילה?</h2>
          <p className="text-xl text-gray-600 mb-8">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <div className="flex justify-center gap-4">
            <PhoneCallLink className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
              התקשרו עכשיו
            </PhoneCallLink>
            <a href="https://wa.me/972524516082?text=%D7%94%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%9C%D7%92%D7%91%D7%99%20%D7%90%D7%99%D7%AA%D7%95%D7%A8%20%D7%A0%D7%96%D7%99%D7%9C%D7%94" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold border-2 border-blue-600 hover:bg-blue-50 transition-colors">
              השאירו פרטים בוואטסאפ
            </a>
          </div>
        </section>

        {/* FAQPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'כמה עולה איתור נזילות?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'המחיר תלוי בסוג הנזילה, בגודל הנכס ובשיטות שצריך. איתור נזילה עולה החל מ-1,200 ועד 1,800 ₪ (לא כולל מע״מ). המחיר הסופי נמסר לפני שמתחילים לעבוד, בלי הפתעות. לקריאות לילה, שבת וחג יש תוספת של 50% עד 200%.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'תוך כמה זמן מגיעים?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'זמן ההגעה תלוי במיקום. בחיפה והסביבה הקרובה אנחנו מגיעים בדרך כלל בין חצי שעה לשעה. במרכז הארץ זה יכול לקחת קצת יותר. אנחנו זמינים 24/7, כולל שבתות וחגים.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'האם צריך לשבור קירות או ריצוף כדי למצוא נזילה?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'ברוב המקרים לא. מצלמה תרמית מזהה הפרשי טמפרטורה סביב מים, ציוד אקוסטי שומע את רחש הדליפה בצנרת בלחץ, וסיב אופטי מצלם מבפנים את קווי הביוב. רק אחרי שמאתרים נקודה מדויקת פותחים פתח קטן לתיקון.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'כמה זמן לוקחת בדיקה?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'ברוב הדירות האיתור לוקח בין חצי שעה לשעה וחצי, תלוי במספר החשודים ובגיל הצנרת. בבתים פרטיים, בחצרות או בבניין משותף זה יכול לקחת יותר.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'האם הדוח מתאים לחברת הביטוח?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'כן. בסוף הבדיקה מקבלים דוח שיש בו תמונות תרמיות, מיקום מדויק של מקור הנזילה, הסבר מה הגורם והמלצה איך לתקן. חברות ביטוח, שמאים וועדי בית משתמשים בדוח כזה.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'איך יודעים אם יש נזילה?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'סימנים מרכזיים: כתמי רטיבות בקירות או תקרות, עובש או ריח טחב, חשבון מים שקפץ פתאום, רעשי טפטוף כשאין שימוש במים, או שמד המים ממשיך לזוז גם כשכל הברזים סגורים.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'אתם גם מתקנים, או רק מאתרים?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'גם וגם. אחרי שהנזילה אותרה אפשר לתקן אותה באותו ביקור, כולל החלפת קטע צנרת, איטום וסגירה נקודתית, כך שלא צריך להזמין בעל מקצוע נוסף. אחרי התיקון בודקים שוב שהנזילה באמת נפסקה.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'מה ההבדל בין מצלמה תרמית לסיב אופטי?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'מצלמה תרמית מצלמת מבחוץ ורואה הפרשי טמפרטורה בקירות, תקרות ורצפות - מצוין לנזילות סמויות. סיב אופטי נכנס לתוך הצינור ומצלם אותו מבפנים - מושלם לבדיקת קווי ביוב, סדקים וסתימות.'
                  }
                }
              ]
            })
          }}
        />
      </article>
    </LeakDetectionLayout>
  );
}
