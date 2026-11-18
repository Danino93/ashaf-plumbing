"use client";

import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Link from 'next/link';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import { metadata } from './metadata';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות ברעננה והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
  shortDescription: 'שירות מקצועי לאיתור נזילות ברעננה עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית FLIR מתקדמת',
    'ציוד מתקדם לאיתור נזילות',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה בחצי שעה-שעה'
  ],
  benefits: [
    'איתור נזילות ללא הרס וקידוחים מיותרים',
    'חיסכון בזמן וכסף על ידי איתור מדויק של הנזילה',
    'מניעת נזקי רטיבות ועובש לטווח ארוך',
    'שקט נפשי עם אחריות מלאה על העבודה'
  ],
  images: [
    {
      url: '/images/leak-detection-raanana.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות ברעננה'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'raanana',
  name: 'רעננה',
  nameInEnglish: 'Raanana',
  region: 'השרון',
  description: 'רעננה היא עיר במרכז השרון, המשלבת שכונות חדשות וותיקות. העיר מאופיינת במגוון סוגי בנייה ומערכות אינסטלציה.',
  coordinates: {
    latitude: 32.1836,
    longitude: 34.8715
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { q: 'איך מטפלים בנזילות באזורי הבתים הפרטיים ברעננה?', a: 'באזורי הווילות והבתים הפרטיים ברעננה (נווה זמר, רמת אפעל, רעננה הצעירה) אנו מבצעים איתור מקיף של מערכות המים, הגינה והבריכה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). השירות כולל בדיקת מערכות השקיה ואיתור נזילות בבריכות.' },
              { q: 'נזילה בדירה בשכונת אגמים/שכונת גנים - מה לעשות?', a: 'בשכונות החדשות של רעננה רבות מהנזילות נובעות מכשלי בנייה ואיטום לקוי. אנו מבצעים איתור מדויק עם מצלמה תרמית, מכינים דוח מפורט למקבלן ולחברת הביטוח. זמן הגעה: בין חצי שעה לשעה לכל רחבי רעננה.' },
              { q: 'האם השכן שלי אחראי לנזילה שמגיעה מדירתו?', a: 'כן — על פי חוק, בעל דירה אחראי לנזקים שנגרמים לשכן עקב נזילה מדירתו. אנו מספקים דוח מפורט הכולל תיעוד מצלמה תרמית ומיקום מדויק של הנזילה, שמקובל על בתי המשפט וחברות הביטוח.' },
              { q: 'האם אתם זמינים בשבתות וחגים ברעננה?', a: 'כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מכסים את כל רעננה והסביבה, עם זמן תגובה מהיר.' },
              { q: 'מה לעשות עד שהטכנאי מגיע?', a: 'אם יש זרימה פעילה — סגרו את ברז הראשי. צלמו את הנזק לתיעוד לביטוח. אל תנסו לפתוח קירות לבד. כבו חשמל באזור הרטוב לבטיחות. הטכנאי שלנו יגיע בין חצי שעה לשעה.' },
              { q: 'האם יש אחריות על העבודה ברעננה?', a: 'כן — אנו מעניקים אחריות מלאה על עבודת איתור הנזילות. במקרה שהנזילה לא אותרה או חזרה מאותו מקום, נבצע בדיקה חוזרת ללא עלות נוספת.' },
            ];

export default function RaananaLeakDetection() {
  const seoData = {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    ogTitle: metadata.openGraph.title,
    ogDescription: metadata.openGraph.description,
    ogImage: metadata.openGraph.images[0],
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/raanana',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const heroData = {
    title: 'איתור נזילות ברעננה',
    subtitle: 'שירות מקצועי 24/7',
    description: 'רעננה — עיר איכות חיים עם בתים פרטיים ושכונות יוקרה. גינות גדולות ומערכות השקייה יוצרות נזילות תת-קרקעיות. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/leak-detection-raanana.jpg',
      alt: 'איתור נזילות ברעננה - אשף האינסטלציה',
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'רעננה', href: '/leak-detection/service-areas/raanana' },
    ],
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות ברעננה',
    subtitle: 'טכנולוגיה מתקדמת',
    description: 'אנו משתמשים בציוד המתקדם ביותר לאיתור נזילות, כולל מצלמה טרמית, גלאי רטיבות דיגיטליים וציוד אקוסטי מתקדם.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה לאיתור נזילות ברעננה',
    },
    features: [
      'איתור נזילות בקירות ללא הרס',
      'זיהוי מדויק של מיקום הנזילה',
      'מדידת רמת הרטיבות בקירות',
      'צילום פנים הצנרת לאיתור בעיות'
    ],
    benefits: [
      'חיסכון בזמן ועלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין',
      'אחריות מלאה על העבודה'
    ]
  };

  const navigationData = [
    { id: 'advantages', label: 'יתרונות השירות', href: '#advantages' },
    { id: 'technology', label: 'הטכנולוגיה שלנו', href: '#technology' },
    { id: 'tech-comparison', label: 'השוואת טכנולוגיות', href: '#tech-comparison' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'certificates', label: 'תעודות והסמכות', href: '#certificates' },
    { id: 'community', label: 'אחריות חברתית', href: '#community' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'services', label: 'שירותים נוספים', href: '#services' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
  ];

  const mainTitleData = {
    title: 'איתור נזילות ברעננה',
    subtitle: 'שירות מקצועי לאיתור נזילה בכל שכונות רעננה',
    description: 'רעננה — עיר איכות חיים עם בתים פרטיים ושכונות יוקרה. גינות גדולות ומערכות השקייה יוצרות נזילות תת-קרקעיות. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/leak-detection-raanana.jpg',
      alt: 'איתור נזילות ברעננה - אשף האינסטלציה',
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'רעננה', href: '/leak-detection/service-areas/raanana' },
    ],
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'בועז גרוס', rating: 5, text: 'שירות מצוין ברעננה. אתרו נזילה בצנרת חדשה ללא הרס ומהר מאוד.', location: 'מרכז רעננה' },
        { name: 'ליאת פרנקל', rating: 5, text: 'מגיעים מהר, עובדים בצורה נקייה ומסבירים כל שלב. מומלץ!', location: 'שכונת גנים, רעננה' },
        { name: 'נדב שגיא', rating: 5, text: 'פתרו בעיה שעלות הנזק עמדה לגדול. חסכו לי הרבה כסף וטרחה.', location: 'שכונת מרכז, רעננה' },
      ]}
    >
      {/* סקשן 1: אודות השירות */}
      <section id="about" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center">
            שירות איתור נזילות מקצועי ברעננה
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              אנו מספקים שירות מקצועי ומקיף לאיתור נזילות ברעננה והסביבה. צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר בתחום, כולל מצלמות טרמיות, גלאי רטיבות דיגיטליים וציוד אקוסטי מתקדם.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              אנו מתמחים באיתור נזילות בכל סוגי המבנים - בתים פרטיים, בנייני מגורים, מבני מסחר ותעשייה. השירות שלנו מכסה את כל שכונות רעננה, כולל לב העיר, קריית שרת, נווה זמר, רעננה הצעירה ועוד.
            </p>
          </div>
        </div>
      </section>

      {/* סקשן 2: יתרונות השירות */}
      <section id="advantages" className="mb-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-3">זמינות מיידית</h3>
            <p className="text-gray-700">שירות 24/7 עם הגעה מהירה בחצי שעה-שעה לכל מקום ברעננה</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3">דיוק מרבי</h3>
            <p className="text-gray-700">שימוש בטכנולוגיה מתקדמת המאפשרת איתור מדויק של הנזילה</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 shadow-lg">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-3">מחיר הוגן</h3>
            <p className="text-gray-700">תמחור שקוף וללא הפתעות, כולל אחריות על העבודה</p>
          </div>
        </div>
      </section>

      {/* סקשן 3: הטכנולוגיה שלנו */}
      <section id="technology" className="mb-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">הטכנולוגיה המתקדמת שלנו</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">מצלמה טרמית מתקדמת</h3>
              <p className="mb-6">
                מאפשרת לנו לראות נזילות מים בתוך קירות ומתחת לרצפה ללא צורך בהרס מיותר
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  דיוק של עד 0.05 מעלות צלזיוס
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  זיהוי נזילות בשלב מוקדם
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  חיסכון בעלויות תיקון
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">ציוד אקוסטי חדשני</h3>
              <p className="mb-6">
                מערכת הקשבה מתקדמת המאפשרת לשמוע את זרימת המים ולאתר נזילות בדיוק רב
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  סינון רעשי רקע
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  זיהוי מיקום מדויק
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  מתאים לכל סוגי הצנרת
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: השוואת טכנולוגיות */}
      <section id="tech-comparison" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right border-b-2 border-blue-100">טכנולוגיה</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">יתרונות</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">חסרונות</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">מתי להשתמש</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-bold">מצלמה טרמית</td>
                  <td className="p-4 border-b border-gray-200">
                    <ul className="space-y-1">
                      <li>איתור ללא הרס</li>
                      <li>זיהוי מדויק</li>
                      <li>תוצאות מיידיות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-200">
                    <ul className="space-y-1">
                      <li>מחיר גבוה</li>
                      <li>דורש מומחיות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-200">
                    נזילות בקירות ותקרות
                  </td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-bold">גלאי אקוסטי</td>
                  <td className="p-4 border-b border-gray-200">
                    <ul className="space-y-1">
                      <li>רגישות גבוהה</li>
                      <li>יעיל לצנרת</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-200">
                    <ul className="space-y-1">
                      <li>רגיש לרעשי רקע</li>
                      <li>דורש שקט</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-200">
                    נזילות בצנרת תת-קרקעית
                  </td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-bold">גז חנקן</td>
                  <td className="p-4 border-b border-gray-200">
                    <ul className="space-y-1">
                      <li>מדויק מאוד</li>
                      <li>בטוח לשימוש</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-200">
                    <ul className="space-y-1">
                      <li>תהליך איטי</li>
                      <li>עלות גבוהה</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-200">
                    נזילות קטנות ומוסתרות
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* סקשן: תהליך העבודה */}
      <section id="process" className="mb-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">תהליך איתור הנזילה ברעננה</h2>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { step: '01', title: 'פנייה וייעוץ', desc: 'שיחת טלפון ראשונית — הטכנאי מבין את הבעיה ומקבע עדיפות.' },
              { step: '02', title: 'הגעה מהירה', desc: 'תוך 30–45 דקות לכל שכונה ברעננה עם ציוד מלא.' },
              { step: '03', title: 'איתור מדויק', desc: 'שימוש במצלמה תרמית, גלאי אקוסטי ומד לחץ לאיתור הנקודה המדויקת.' },
              { step: '04', title: 'תיקון ואחריות', desc: 'תיקון מיידי עם הצעת מחיר שקופה ואחריות על העבודה.' },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-5xl font-black text-blue-300 mb-3">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן: בעיות נפוצות ברעננה */}
      <section id="problems" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            בעיות נזילות נפוצות ברעננה
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'נזילות בצנרת ישנה', desc: 'ברעננה יש שכונות ותיקות עם צנרת מגילי ה-60-80. צינורות פלדה ישנים נוטים לחלוד מבפנים ולסדוק — גורם מספר אחת לנזילות נסתרות.' },
              { title: 'נזילות בצנרת חדשה (CPVC)', desc: 'גם בבנייה חדשה קיימות בעיות. צינורות CPVC רגישים למכות ולחיבורים לא תקניים. נזילות בצנרת חדשה עלולות להיות בלתי נראות שנים.' },
              { title: 'נזילות גג ומרפסת', desc: 'גגות שטוחים ומרפסות עם אטימה שהתדרדרה — גורם נפוץ לרטיבות בתקרה. לא נזילת צנרת, אבל גורם לנזק זהה.' },
              { title: 'נזילות בגינה ומערכת השקיה', desc: 'ברעננה, עם הגינות הגדולות בשכונות כמו נווה זמר, נזילות בצנרת ההשקיה שכיחות. גורמות לבזבוז מים ולנזק לשורשי עצים.' },
              { title: 'לחץ מים גבוה', desc: 'לחץ מים גבוה מדי (מעל 4 בר) שוחק את אטמי הברזים ומגביר את הסיכון לנזילה. ניתן להתקין מפחית לחץ להגנה על הצנרת.' },
              { title: 'חיבורים רופפים', desc: 'ברגע שמתקנים ברז או מכשיר, לפעמים החיבורים אינם מהודקים מספיק. נזילה איטית בחיבור יכולה לגרום לנזק רציני לארון אחסון.' },
            ].map((item, i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-5 shadow-sm">
                <h3 className="text-lg font-bold text-blue-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן: ביטוח */}
      <section id="insurance" className="mb-16">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-lg border border-green-100">
          <h2 className="text-3xl font-bold mb-6 text-center text-green-800">
            מדריך ביטוח — כיצד לתבוע נזק מים?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-green-700 mb-3">שלב 1: תיעוד מיידי</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• צלמו את הנזק לפני כל ניקיון</li>
                <li>• שמרו את קריאת מד המים</li>
                <li>• רשמו את תאריך גילוי הנזילה</li>
                <li>• קבלו דוח מהטכנאי שאיתר</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-green-700 mb-3">שלב 2: פנייה לביטוח</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• פנו לחברת הביטוח תוך 72 שעות</li>
                <li>• דרשו שמאי מטעם הביטוח</li>
                <li>• אל תתקנו לפני אישור השמאי</li>
                <li>• בקשו אישור כתוב לכל עלות</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-green-700 mb-3">שלב 3: תביעה מלאה</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• כללו עלות איתור + תיקון + שיפוץ</li>
                <li>• תבעו גם נזק לרכוש (ריהוט, פרקט)</li>
                <li>• אנו מספקים חוות דעת מקצועית</li>
                <li>• ניתן לתבוע גם הוצאות דיור חלופי</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן: שאלות נפוצות */}
      <MidPageCTA
      title="חשדו בנזילה ברעננה?‬"
      subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
      <section
id="faq" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            שאלות נפוצות — איתור נזילות ברעננה
          </h2>
          <div className="space-y-4">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, i) => (
              <details key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <summary className="p-5 font-bold text-blue-800 cursor-pointer hover:bg-blue-50 transition-colors">
                  {item.q}
                </summary>
                <p className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-3">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן: אזורי שירות */}
      <section id="areas" className="mb-16">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            אזורי שירות — רעננה וסביבה
          </h2>
          <p className="text-center text-gray-600 mb-8">
            מספקים שירות לכל שכונות רעננה ולערים הסמוכות באזור השרון
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'מרכז רעננה', 'נווה זמר', 'קריית שרת', 'שכונת גנים',
              'רעננה הצעירה', 'שכונת ורדים', 'שכונת השקמה', 'שכונת אגמים',
              'כפר סבא', 'הוד השרון', 'כפר מל"ל', 'נורדיה',
              'תל מונד', 'אלעד', 'פתח תקווה', 'הרצליה',
            ].map((area, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm text-sm font-medium text-gray-700"
              >
                <span className="text-blue-500">✓</span>
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* תוכן מקומי */}
      <section id="raanana-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות ברעננה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            ברעננה יש שילוב של בתים פרטיים וקוטג׳ים עם גינה, בנייני מגורים ותיקים במרכז העיר, ושכונות חדשות כמו נווה זמר. האיתור מתחיל במקום אחר בכל אחד מהם:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קוטג׳ים ובתים פרטיים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית פרטי יש יותר צנרת שעוברת באדמה ומתחת לרצפה: קו המים מהמונה, קווי השקיה, ולעיתים גם צנרת לחימום או לבריכה. כשהחשבון עולה בלי סיבה, מתחילים בבדיקת המונה כשהכול סגור, וממשיכים ל<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור בחצר</Link> או{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מתחת לריצוף</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים במרכז העיר</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים נפוצה צנרת מתכת ישנה בתוך הקירות. נזילה בה מופיעה ככתם שמתרחב לאט או כרטיבות בתקרה של השכן. כאן מצלמה תרמית מוצאת את{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הנזילה הסמויה</Link> בלי לפתוח קיר שלם.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבנייה החדשה, רוב הבעיות מגיעות מאיטום. מרפסות גדולות ומקלחות עם ריצוף רציף הן המקומות הראשונים לבדוק{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/kfar-saba" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כפר סבא</Link>,{' '}<Link href="/leak-detection/service-areas/herzliya" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הרצליה</Link> ו<Link href="/leak-detection/service-areas/hod-hasharon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הוד השרון</Link>.
          </p>
        </div>
      </section>
      {/* מאמרים מקצועיים */}
      <section className="my-10 rounded-xl bg-blue-50 border border-blue-100 p-6" dir="rtl">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">מדריכים מקצועיים לאיתור נזילות</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="/blog/leak-detection/thermal-camera-leak-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות במצלמה תרמית: המדריך המלא</h3>
            <p className="mt-2 text-sm text-gray-600">המדריך המלא לאיתור נזילות ללא הרס באמצעות מצלמה תרמית — יתרונות, עלויות ומתי זה משתלם.</p>
          </a>
          <a
            href="/blog/leak-detection/water-pipe-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור צנרת מים: טכנולוגיות ושיטות מתקדמות</h3>
            <p className="mt-2 text-sm text-gray-600">טכנולוגיות ושיטות מקצועיות לאיתור נזילות בצנרת המים.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
