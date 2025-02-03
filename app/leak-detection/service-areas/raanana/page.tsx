"use client";

import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import { metadata } from './metadata';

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
    'הגעה מהירה תוך 30 דקות'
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
    description: 'צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.',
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
    description: 'צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.',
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
            <p className="text-gray-700">שירות 24/7 עם הגעה מהירה תוך 30 דקות לכל מקום ברעננה</p>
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
    </LeakDetectionLayout>
  );
}
