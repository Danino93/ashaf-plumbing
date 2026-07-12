"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import FAQSchema from '@/app/components/FAQSchema';
import MidPageCTA from '@/app/components/MidPageCTA';
import type { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';

export default function WaterHeatersPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "water-heaters",
    name: "דודי שמש בחיפה והקריות",
    description: "שירות מקצועי להתקנה, תיקון ותחזוקה של דודי שמש בחיפה והקריות. מומחים בהתקנת דודי שמש, החלפת גופי חימום, תיקון נזילות ושירות 24/7.",
    shortDescription: "התקנה, תיקון ותחזוקה של דודי שמש. צוות מקצועי, אחריות מלאה ושירות 24/7",
    priceRange: "₪₪₪",
    features: [
      "מקצועיות ללא פשרות",
      "שירות אמין ומהיר",
      "אחריות מלאה",
      "זמינות 24/7"
    ],
    benefits: [
      "חיסכון של עד 80% בהוצאות החשמל",
      "שימוש באנרגיה מתחדשת",
      "אחריות יצרן מלאה",
      "התקנה מקצועית ובטוחה"
    ],
    images: [
      {
        url: "/images/solar-heater-hero.jpg",
        alt: "התקנת דוד שמש מקצועית",
        width: 1920,
        height: 1080
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "דודי שמש בחיפה והקריות | התקנה ותיקון דודי שמש | אשף האינסטלציה",
    description: serviceInfo.description,
    keywords: ["דוד שמש", "התקנת דוד שמש", "תיקון דוד שמש", "החלפת דוד שמש", "שירות דודי שמש", "דוד שמש חיפה", "דוד שמש קריות", "התקנת קולטי שמש", "תיקון נזילות בדוד שמש", "החלפת גוף חימום לדוד"],
    openGraph: {
      title: "שירות דודי שמש מקצועי בחיפה והקריות | אשף האינסטלציה",
      description: serviceInfo.shortDescription || serviceInfo.description,
      url: "https://ashaf-d.com/water-heaters",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: serviceInfo.images
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Hero Section Data
  const heroData: HeroData = {
    title: "שירות דודי שמש מקצועי",
    subtitle: "התקנה ותיקון דודי שמש",
    description: "צוות מומחים מקצועי עם ניסיון של שנים בהתקנה, תיקון ותחזוקה של דודי שמש. שירות 24/7, אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: serviceInfo.images[0].url,
      alt: serviceInfo.images[0].alt
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דודי שמש", href: "/water-heaters" }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים לדודי שמש",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בכל סוגי דודי השמש, עם ידע נרחב וניסיון רב בתחום",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "צוות מומחה דודי שמש"
    },
    features: serviceInfo.features,
    benefits: serviceInfo.benefits
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    { id: "about", label: "אודות השירות", href: "#about" },
    { id: "buying-guide", label: "מדריך בחירה", href: "#buying-guide" },
    { id: "energy-savings", label: "חיסכון באנרגיה", href: "#energy-savings" },
    { id: "collector-types", label: "סוגי קולטים", href: "#collector-types" },
    { id: "services", label: "השירותים שלנו", href: "#services" },
    { id: "advantages", label: "יתרונות", href: "#advantages" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "brands-comparison", label: "השוואת מותגים", href: "#brands-comparison" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "ecology", label: "אקולוגיה וקיימות", href: "#ecology" },
    { id: "myths", label: "מיתוסים ועובדות", href: "#myths" },
    { id: "replacement-guide", label: "מדריך החלפה", href: "#replacement-guide" },
    { id: "smart-heaters", label: "דודי שמש חכמים", href: "#smart-heaters" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "שירות דודי שמש מקצועי בחיפה והקריות",
    subtitle: "התקנה, תיקון ותחזוקה",
    description: "אנחנו מספקים שירות מקיף לדודי שמש, כולל התקנה, תיקון, תחזוקה והחלפה. הצוות המקצועי שלנו מביא איתו ניסיון של שנים בתחום, עם דגש על איכות השירות ושביעות רצון הלקוח."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן הדף */}
      <div className="space-y-12 md:space-y-16">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">למה לבחור בדוד שמש?</h2>
            <div className="prose prose-lg max-w-none">
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  דוד שמש הוא לא רק מוצר - זו השקעה חכמה בעתיד שלכם ובעתיד כדור הארץ. עם עלייה מתמדת במחירי החשמל וההתחממות הגלובלית, דוד שמש הוא פתרון מושלם שמשלב חיסכון כלכלי עם אחריות סביבתית.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl">
                  <h3 className="font-bold text-xl text-blue-800 mb-4">יתרונות כלכליים מוכחים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 text-xl">💰</span>
                      <div>
                        <span className="font-bold">חיסכון של 3,500 ₪ בשנה</span>
                        <p className="text-gray-600">בממוצע למשפחה של 4 נפשות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 text-xl">📈</span>
                      <div>
                        <span className="font-bold">החזר השקעה מהיר</span>
                        <p className="text-gray-600">תוך 2-3 שנים בממוצע</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 text-xl">⚡</span>
                      <div>
                        <span className="font-bold">הפחתה של 80% בצריכת החשמל</span>
                        <p className="text-gray-600">לחימום מים ביתי</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl">
                  <h3 className="font-bold text-xl text-green-800 mb-4">יתרונות סביבתיים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 text-xl">🌍</span>
                      <div>
                        <span className="font-bold">הפחתת פליטת CO2</span>
                        <p className="text-gray-600">2.5 טון פחות פליטת CO2 בשנה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 text-xl">☀️</span>
                      <div>
                        <span className="font-bold">ניצול אנרגיה מתחדשת</span>
                        <p className="text-gray-600">שימוש באנרגיית השמש הזמינה 300 ימים בשנה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 text-xl">♻️</span>
                      <div>
                        <span className="font-bold">מיחזור וקיימות</span>
                        <p className="text-gray-600">90% מחומרי המוצר ניתנים למיחזור</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl mb-8">
                <h3 className="font-bold text-xl text-gray-900 mb-4">השוואה מול פתרונות חימום אחרים</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-right py-2 px-4">פרמטר</th>
                        <th className="text-center py-2 px-4">דוד שמש</th>
                        <th className="text-center py-2 px-4">דוד חשמל</th>
                        <th className="text-center py-2 px-4">חימום מיידי (גז)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 px-4 font-medium">עלות הפעלה חודשית</td>
                        <td className="text-center py-2 px-4 text-green-600">30-50 ₪</td>
                        <td className="text-center py-2 px-4 text-red-600">250-350 ₪</td>
                        <td className="text-center py-2 px-4 text-yellow-600">150-200 ₪</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 px-4 font-medium">אורך חיים ממוצע</td>
                        <td className="text-center py-2 px-4 text-green-600">15-20 שנים</td>
                        <td className="text-center py-2 px-4">8-12 שנים</td>
                        <td className="text-center py-2 px-4">10-15 שנים</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 px-4 font-medium">השפעה סביבתית</td>
                        <td className="text-center py-2 px-4 text-green-600">מינימלית</td>
                        <td className="text-center py-2 px-4 text-red-600">גבוהה</td>
                        <td className="text-center py-2 px-4 text-yellow-600">בינונית</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-4 font-medium">תחזוקה שנתית</td>
                        <td className="text-center py-2 px-4 text-green-600">נמוכה</td>
                        <td className="text-center py-2 px-4">בינונית</td>
                        <td className="text-center py-2 px-4">גבוהה</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-blue-900 text-white p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4">נתונים מהשטח - 2024</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">97%</div>
                    <p className="text-blue-200">מהלקוחות ממליצים</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">15+</div>
                    <p className="text-blue-200">שנות ניסיון בתחום</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">5,000+</div>
                    <p className="text-blue-200">התקנות מוצלחות</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">24/7</div>
                    <p className="text-blue-200">זמינות לקריאות שירות</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירת דוד שמש */}
        <section id="buying-guide" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">המדריך המקיף לבחירת דוד שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">גודל הדוד</h3>
                <div className="space-y-3">
                  <p className="text-gray-600">בחירת הגודל המתאים לפי מספר הנפשות:</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>120 ליטר: מתאים ל-2-3 נפשות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>150 ליטר: מתאים ל-3-4 נפשות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>200 ליטר: מתאים ל-4-5 נפשות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>300 ליטר: מתאים ל-6+ נפשות</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">שיקולים בבחירה</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🏠</span>
                    <div>
                      <span className="font-bold">מיקום ההתקנה</span>
                      <p className="text-gray-600">בדיקת מיקום אופטימלי על הגג וכיוון הקולטים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">💰</span>
                    <div>
                      <span className="font-bold">תקציב</span>
                      <p className="text-gray-600">איזון בין איכות למחיר והתחשבות בעלויות התקנה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <span className="font-bold">גיבוי חשמלי</span>
                      <p className="text-gray-600">בחירת מערכת גיבוי מתאימה לימים מעוננים</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">טיפים חשובים לבחירה</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">1</div>
                    <p className="text-gray-600">בדקו את איכות הציפוי הפנימי של הדוד - זה קריטי לאורך חייו</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">2</div>
                    <p className="text-gray-600">ודאו שהדוד עומד בתקן הישראלי ומגיע עם תעודת אחריות</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">3</div>
                    <p className="text-gray-600">בחרו בקולטים באיכות גבוהה - הם המפתח ליעילות המערכת</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">4</div>
                    <p className="text-gray-600">התייעצו עם מומחה לגבי הצורך בבידוד נוסף באזור שלכם</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-xl text-white">
                <h3 className="text-xl font-bold mb-4">צריכים עזרה בבחירת דוד שמש?</h3>
                <p className="mb-4">הצוות המקצועי שלנו ישמח לייעץ ולכוון אתכם לבחירה המתאימה ביותר עבורכם.</p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                  צרו קשר לייעוץ
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חיסכון באנרגיה */}
        <section id="energy-savings" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">חיסכון באנרגיה עם דוד שמש</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-green-800 mb-4">חיסכון כספי</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💰</span>
                    <p className="text-gray-700">חיסכון של עד 80% בהוצאות החשמל על חימום מים</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📊</span>
                    <p className="text-gray-700">החזר השקעה תוך 3-4 שנים בממוצע</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌞</span>
                    <p className="text-gray-700">ניצול אנרגיה חינמית מהשמש</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-blue-800 mb-4">יתרונות סביבתיים</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌱</span>
                    <p className="text-gray-700">הפחתת פליטת גזי חממה</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">♻️</span>
                    <p className="text-gray-700">שימוש באנרגיה מתחדשת</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌍</span>
                    <p className="text-gray-700">תרומה לאיכות הסביבה</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מחשבון חיסכון שנתי</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-blue-800 mb-2">משפחה קטנה</h4>
                  <div className="text-2xl font-bold text-green-600 mb-2">₪1,800</div>
                  <p className="text-gray-600 text-sm">חיסכון שנתי ממוצע</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-blue-800 mb-2">משפחה בינונית</h4>
                  <div className="text-2xl font-bold text-green-600 mb-2">₪2,400</div>
                  <p className="text-gray-600 text-sm">חיסכון שנתי ממוצע</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-blue-800 mb-2">משפחה גדולה</h4>
                  <div className="text-2xl font-bold text-green-600 mb-2">₪3,000</div>
                  <p className="text-gray-600 text-sm">חיסכון שנתי ממוצע</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-xl text-white">
              <h3 className="text-xl font-bold mb-4">טיפים לחיסכון מקסימלי</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">☀️</span>
                    <p>כוונו את הקולטים בזווית אופטימלית לשמש</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🛁</span>
                    <p>תזמנו את השימוש במים חמים לשעות השיא</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🔧</span>
                    <p>בצעו תחזוקה שוטפת למערכת</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🌡️</span>
                    <p>בדקו את בידוד הצנרת והדוד</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: סוגי קולטי שמש */}
        <section id="collector-types" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">סוגי קולטי שמש - מדריך מקיף</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">📡</div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">קולטים שטוחים</h3>
              <div className="space-y-4">
                <p className="text-gray-600">הפתרון הנפוץ והכלכלי ביותר לשימוש ביתי</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">מחיר משתלם</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">תחזוקה פשוטה</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">אמינות גבוהה</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">קולטי ואקום</h3>
              <div className="space-y-4">
                <p className="text-gray-600">יעילות גבוהה במיוחד, מתאים לאזורים קרים</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">יעילות מקסימלית</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">עמידות בתנאי מזג אוויר קשים</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">בידוד מעולה</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🔋</div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">קולטים היברידיים</h3>
              <div className="space-y-4">
                <p className="text-gray-600">משלבים ייצור חשמל עם חימום מים</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">ניצול מקסימלי של שטח הגג</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">חיסכון כפול</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">טכנולוגיה מתקדמת</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-blue-900 text-white p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">טבלת השוואה</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-blue-800">
                    <th className="text-right py-2 px-4">סוג קולט</th>
                    <th className="text-right py-2 px-4">יעילות</th>
                    <th className="text-right py-2 px-4">עלות</th>
                    <th className="text-right py-2 px-4">אורך חיים</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-blue-800">
                    <td className="py-2 px-4">קולט שטוח</td>
                    <td className="py-2 px-4">70-80%</td>
                    <td className="py-2 px-4">נמוכה-בינונית</td>
                    <td className="py-2 px-4">10-15 שנים</td>
                  </tr>
                  <tr className="border-b border-blue-800">
                    <td className="py-2 px-4">קולט ואקום</td>
                    <td className="py-2 px-4">85-95%</td>
                    <td className="py-2 px-4">גבוהה</td>
                    <td className="py-2 px-4">15-20 שנים</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4">קולט היברידי</td>
                    <td className="py-2 px-4">75-85%</td>
                    <td className="py-2 px-4">גבוהה מאוד</td>
                    <td className="py-2 px-4">20-25 שנים</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים */}
        <section id="services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">השירותים שלנו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "התקנת דוד שמש",
                description: "התקנה מקצועית של דודי שמש חדשים כולל אחריות",
                icon: "🌞"
              },
              {
                title: "תיקון דוד שמש",
                description: "תיקון מהיר ומקצועי של כל סוגי התקלות",
                icon: "🔧"
              },
              {
                title: "תחזוקת דוד שמש",
                description: "שירותי תחזוקה שוטפת ומניעת תקלות",
                icon: "⚡"
              },
              {
                title: "החלפת דוד שמש",
                description: "החלפת דודי שמש ישנים בחדשים",
                icon: "🔄"
              },
              {
                title: "שדרוג דוד שמש",
                description: "שדרוג והתאמת המערכת לצרכים המשתנים",
                icon: "⬆️"
              },
              {
                title: "ייעוץ מקצועי",
                description: "ייעוץ והכוונה בבחירת דוד השמש המתאים",
                icon: "💡"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 3: יתרונות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-8">למה לבחור באשף האינסטלציה?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך עם ניסיון רב",
                icon: "👨‍🔧"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "🕒"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "✅"
              },
              {
                title: "מחיר הוגן",
                description: "מחירים תחרותיים ושקיפות מלאה",
                icon: "💰"
              }
            ].map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                <p className="text-blue-100">{advantage.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 4: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">תהליך העבודה שלנו</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "יצירת קשר",
                description: "התקשרו אלינו או השאירו פרטים ונחזור אליכם בהקדם",
                icon: "📞"
              },
              {
                step: "2",
                title: "אבחון ראשוני",
                description: "נבצע אבחון מקצועי של המצב ונציע פתרונות מתאימים",
                icon: "🔍"
              },
              {
                step: "3",
                title: "הצעת מחיר",
                description: "נציע הצעת מחיר הוגנת ושקופה לטיפול",
                icon: "💲"
              },
              {
                step: "4",
                title: "ביצוע העבודה",
                description: "נבצע את העבודה במקצועיות ובמהירות",
                icon: "🛠️"
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <div className="absolute top-4 right-4 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {step.step}
                  </div>
                  <div className="text-4xl mb-4 mt-8">{step.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-4xl text-blue-300">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA before FAQ */}
        <MidPageCTA
          title="צריכים התקנה או תיקון דוד? אנחנו כאן!"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה"
          variant="dark"
        />

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <FAQSchema items={[
            { question: 'כמה זמן לוקח להתקין דוד שמש?', answer: 'התקנה סטנדרטית אורכת בין 4-6 שעות. במקרים מורכבים יותר או בהחלפת תשתיות, העבודה עשויה להימשך יום שלם.' },
            { question: 'איזו תחזוקה נדרשת לדוד שמש?', answer: 'מומלץ לבצע בדיקה שנתית הכוללת ניקוי קולטים, בדיקת אטימות, וטיפול במשקעים. בנוסף, יש לבדוק את תקינות גוף החימום ושסתום הביטחון.' },
            { question: 'מה כוללת האחריות על דוד שמש?', answer: 'האחריות כוללת 5-10 שנים על הדוד עצמו, 3-5 שנים על הקולטים, ושנה על עבודת ההתקנה. האחריות מכסה תקלות מכניות, נזילות, ובעיות בגוף החימום.' },
            { question: 'מהי העלות הממוצעת של החלפת דוד שמש?', answer: 'העלות נעה בין 4,000-8,000 ₪, תלוי בגודל ובאיכות המערכת. המחיר כולל את הדוד, הקולטים, ההתקנה והאחריות.' },
            { question: 'מה עושים במקרה של נזילה מדוד המים?', answer: 'יש לסגור מיד את ברז המים הראשי, לנתק את החשמל לגוף החימום, ולהזמין טכנאי מוסמך. אין לנסות לתקן נזילות באופן עצמאי.' },
            { question: 'האם דוד שמש יעיל בחורף?', answer: 'כן, דודי שמש מודרניים מתוכננים לעבוד גם בחורף. הם מצוידים בגיבוי חשמלי אוטומטי לימים מעוננים וקרים.' },
          ]} />
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">שאלות נפוצות</h2>
          
          <div className="space-y-8">
            {/* התקנה ותחזוקה */}
            <div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">התקנה ותחזוקה</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">כמה זמן לוקח להתקין דוד שמש?</h4>
                  <p className="text-gray-600">התקנה סטנדרטית אורכת בין 4-6 שעות. במקרים מורכבים יותר או בהחלפת תשתיות, העבודה עשויה להימשך יום שלם.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">איזו תחזוקה נדרשת לדוד שמש?</h4>
                  <p className="text-gray-600">מומלץ לבצע בדיקה שנתית הכוללת ניקוי קולטים, בדיקת אטימות, וטיפול במשקעים. בנוסף, יש לבדוק את תקינות גוף החימום ושסתום הביטחון.</p>
                </div>
              </div>
            </div>

            {/* עלויות ואחריות */}
            <div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">עלויות ואחריות</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">מה כוללת האחריות על דוד שמש?</h4>
                  <p className="text-gray-600">האחריות כוללת 5-10 שנים על הדוד עצמו, 3-5 שנים על הקולטים, ושנה על עבודת ההתקנה. האחריות מכסה תקלות מכניות, נזילות, ובעיות בגוף החימום.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">מהי העלות הממוצעת של החלפת דוד?</h4>
                  <p className="text-gray-600">העלות נעה בין 4,000-8,000 ₪, תלוי בגודל ובאיכות המערכת. המחיר כולל את הדוד, הקולטים, ההתקנה והאחריות.</p>
                </div>
              </div>
            </div>

            {/* בטיחות ותקלות */}
            <div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">בטיחות ותקלות</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">מה עושים במקרה של נזילה?</h4>
                  <p className="text-gray-600">יש לסגור מיד את ברז המים הראשי, לנתק את החשמל לגוף החימום, ולהזמין טכנאי מוסמך. אין לנסות לתקן נזילות באופן עצמאי.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">האם דוד שמש בטיחותי בסופות ורעמים?</h4>
                  <p className="text-gray-600">כן, כל דוד שמש מותקן עם הארקה תקנית ומערכות הגנה מפני ברקים. בנוסף, המערכת כוללת שסתומי בטיחות למניעת לחץ יתר.</p>
                </div>
              </div>
            </div>

            {/* ביצועים ויעילות */}
            <div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">ביצועים ויעילות</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">כמה זמן לוקח למים להתחמם?</h4>
                  <p className="text-gray-600">בימים שמשיים, המים מתחממים תוך 2-3 שעות. בימים מעוננים או בלילה, גוף החימום החשמלי מחמם את המים תוך כשעה.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">האם דוד שמש יעיל בחורף?</h4>
                  <p className="text-gray-600">כן, דודי שמש מודרניים מתוכננים לעבוד גם בחורף. הם מצוידים בגיבוי חשמלי אוטומטי לימים מעוננים וקרים.</p>
                </div>
              </div>
            </div>

            {/* כפתור לשאלות נוספות */}
            <div className="text-center mt-8">
              <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 p-1 rounded-xl">
                <button className="bg-white px-8 py-3 rounded-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700 hover:bg-gray-50 transition-colors">
                  יש לכם שאלה נוספת? צרו קשר
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: סטטיסטיקות */}
        <section className="bg-blue-900 text-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                number: "1000+",
                label: "לקוחות מרוצים",
                icon: "😊"
              },
              {
                number: "15+",
                label: "שנות ניסיון",
                icon: "⭐"
              },
              {
                number: "24/7",
                label: "זמינות",
                icon: "🕒"
              },
              {
                number: "100%",
                label: "שביעות רצון",
                icon: "👍"
              }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 7: קריאה לפעולה */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 shadow-lg text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-4">צריכים עזרה עם דוד השמש?</h2>
          <p className="text-xl text-blue-100 mb-8">אנחנו כאן בשבילכם 24/7. צרו קשר עכשיו לקבלת שירות מקצועי ומהיר.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="tel:+972524516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors">
              התקשרו עכשיו
            </a>
            <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors" target="_blank" rel="noopener noreferrer">
              השאירו פרטים
            </a>
          </div>
        </section>

        {/* סקשן 8: אזורי שירות */}
        <section id="service-areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">אזורי שירות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                area: "חיפה",
                neighborhoods: ["הדר", "כרמל", "נווה שאנן", "קריית חיים"],
                icon: "🏢"
              },
              {
                area: "קריות",
                neighborhoods: ["קריית ביאליק", "קריית מוצקין", "קריית ים", "קריית אתא"],
                icon: "🏘️"
              },
              {
                area: "סביבה",
                neighborhoods: ["טירת כרמל", "נשר", "רכסים", "זכרון יעקב"],
                icon: "🌳"
              }
            ].map((area, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <div className="text-4xl mb-4">{area.icon}</div>
                <h3 className="text-xl font-bold mb-2">{area.area}</h3>
                <ul className="space-y-2">
                  {area.neighborhoods.map((neighborhood, nIndex) => (
                    <li key={nIndex} className="text-gray-600">✓ {neighborhood}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: השוואת מותגים */}
        <section id="brands-comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">השוואת מותגי דודי שמש מובילים</h2>
          <div className="space-y-8">
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  brand: "כרומגן",
                  logo: "🏆",
                  rating: "4.9",
                  features: ["איכות גבוהה", "אחריות ארוכה", "מחיר גבוה"],
                  price: "₪₪₪₪"
                },
                {
                  brand: "שמש אנרגיה",
                  logo: "⭐",
                  rating: "4.7",
                  features: ["תמורה טובה לכסף", "שירות מצוין", "זמינות חלקים"],
                  price: "₪₪₪"
                },
                {
                  brand: "המילטון",
                  logo: "🌟",
                  rating: "4.6",
                  features: ["מחיר משתלם", "אמינות גבוהה", "התקנה קלה"],
                  price: "₪₪"
                },
                {
                  brand: "סולארפאוור",
                  logo: "💫",
                  rating: "4.8",
                  features: ["טכנולוגיה מתקדמת", "חיסכון באנרגיה", "עיצוב חדשני"],
                  price: "₪₪₪"
                }
              ].map((brand, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">{brand.logo}</div>
                  <h3 className="text-xl font-bold text-blue-800 mb-2">{brand.brand}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-yellow-500">★</span>
                    <span className="font-bold">{brand.rating}</span>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {brand.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-gray-600">
                        <span className="text-green-500">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-blue-600 font-bold">{brand.price}</div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-4">טיפים לבחירת מותג</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🔍</span>
                    <div>
                      <span className="font-bold">בדקו את היסטוריית המותג</span>
                      <p className="text-gray-600">ותק בשוק ומוניטין הם מדד חשוב לאיכות</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📊</span>
                    <div>
                      <span className="font-bold">השוו מפרטים טכניים</span>
                      <p className="text-gray-600">בדקו את איכות החומרים והמפרט הטכני</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <span className="font-bold">בדקו יעילות אנרגטית</span>
                      <p className="text-gray-600">דירוג אנרגטי גבוה משמעותו חיסכון לטווח ארוך</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🛡️</span>
                    <div>
                      <span className="font-bold">בחנו את האחריות</span>
                      <p className="text-gray-600">תנאי האחריות ומשך האחריות חשובים מאוד</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">תקנים ותקנות בהתקנת דודי שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-blue-800 mb-4">תקנים ישראליים חשובים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">1</div>
                    <div>
                      <span className="font-bold">תקן 579</span>
                      <p className="text-gray-600">תקן רשמי למערכות סולאריות לחימום מים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">2</div>
                    <div>
                      <span className="font-bold">תקן 69</span>
                      <p className="text-gray-600">תקן לבטיחות מכשירי חשמל ביתיים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold">3</div>
                    <div>
                      <span className="font-bold">תקן 5452</span>
                      <p className="text-gray-600">תקן לבדיקת מערכות שתייה</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-yellow-800 mb-4">חשוב לדעת!</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">⚠️</span>
                    <p className="text-gray-700">התקנת דוד שמש חייבת להתבצע על ידי מתקין מוסמך בלבד</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📝</span>
                    <p className="text-gray-700">יש לוודא קבלת תעודת אחריות ואישור התקנה תקני</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-blue-800 mb-4">דרישות בטיחות</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🛡️</span>
                    <div>
                      <span className="font-bold">מערכת הגנה כפולה</span>
                      <p className="text-gray-600">חובה להתקין שסתום בטחון ומערכת הגנה מפני לחץ יתר</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🌡️</span>
                    <div>
                      <span className="font-bold">בקרת טמפרטורה</span>
                      <p className="text-gray-600">מערכת ויסות טמפרטורה למניעת חימום יתר</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <span className="font-bold">הארקה תקנית</span>
                      <p className="text-gray-600">חיבור הארקה תקני למניעת התחשמלות</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-xl text-white">
                <h3 className="text-xl font-bold mb-4">שירות מקצועי ותקני</h3>
                <p className="mb-4">אנחנו מקפידים על כל התקנים והתקנות ומספקים אישורי התקנה מסודרים</p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                  צרו קשר לייעוץ
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אקולוגיה וקיימות */}
        <section id="ecology" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">אקולוגיה וקיימות - דודי שמש ואיכות הסביבה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">השפעה סביבתית</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">הפחתת פליטת גזי חממה ב-2.5 טון CO2 בשנה למשפחה ממוצעת</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">חיסכון של כ-70% בצריכת החשמל לחימום מים</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">שימוש באנרגיה מתחדשת ונקייה</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">מיחזור וקיימות</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">שימוש בחומרים ממוחזרים בייצור</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">אפשרות למיחזור מלא בסוף חיי המוצר</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">תהליך ייצור ידידותי לסביבה</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">תרומה לעתיד ירוק</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">תמיכה במעבר לאנרגיה מתחדשת</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">הפחתת התלות בדלקים מזהמים</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <p className="text-gray-600">קידום מודעות סביבתית</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-green-900 text-white p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">השפעה סביבתית במספרים</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">70%</div>
                <p className="text-green-100">חיסכון באנרגיה</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">2.5</div>
                <p className="text-green-100">טון CO2 בשנה</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">15+</div>
                <p className="text-green-100">שנות שימוש</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">90%</div>
                <p className="text-green-100">חומרים ממוחזרים</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מיתוסים ועובדות */}
        <section id="myths" className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מיתוסים ועובדות על דודי שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                myth: "דוד שמש לא יעיל בחורף",
                fact: "דוד שמש מודרני יעיל גם בחורף, במיוחד עם גיבוי חשמלי מתאים",
                icon: "❄️"
              },
              {
                myth: "התקנת דוד שמש יקרה מדי",
                fact: "ההשקעה מחזירה את עצמה תוך 3-4 שנים בממוצע בחיסכון בחשמל",
                icon: "💰"
              },
              {
                myth: "תחזוקת דוד שמש מסובכת",
                fact: "דוד שמש מודרני דורש תחזוקה מינימלית של בדיקה שנתית בלבד",
                icon: "🔧"
              },
              {
                myth: "דוד שמש תופס יותר מדי מקום",
                fact: "קיימים פתרונות קומפקטיים המתאימים לכל גודל גג",
                icon: "🏠"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div>
                    <div className="bg-red-100 text-red-800 px-4 py-2 rounded-lg mb-3">
                      <h3 className="font-bold">המיתוס:</h3>
                      <p>{item.myth}</p>
                    </div>
                    <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                      <h3 className="font-bold">העובדה:</h3>
                      <p>{item.fact}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: מדריך החלפה */}
        <section id="replacement-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מתי וכיצד להחליף דוד שמש</h2>
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-red-800 mb-4">סימנים שהגיע הזמן להחליף</h3>
                <ul className="space-y-4">
                  {[
                    "גיל הדוד מעל 10 שנים",
                    "נזילות חוזרות ונשנות",
                    "ירידה ביעילות חימום המים",
                    "חשבונות חשמל גבוהים מהרגיל",
                    "חלודה או קורוזיה נראית לעין"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="text-red-500">⚠️</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-blue-800 mb-4">יתרונות ההחלפה</h3>
                <ul className="space-y-4">
                  {[
                    "חיסכון משמעותי בהוצאות החשמל",
                    "מערכת חדשה ואמינה",
                    "טכנולוגיה מתקדמת ויעילה יותר",
                    "אחריות יצרן מלאה",
                    "שיפור באיכות המים החמים"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תהליך ההחלפה</h3>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  {
                    step: "1",
                    title: "בדיקה והערכה",
                    description: "בדיקה מקצועית של המצב הקיים",
                    icon: "🔍"
                  },
                  {
                    step: "2",
                    title: "בחירת דוד חדש",
                    description: "התאמת דוד לצרכי המשפחה",
                    icon: "📋"
                  },
                  {
                    step: "3",
                    title: "פירוק והתקנה",
                    description: "החלפה מקצועית ובטוחה",
                    icon: "🔧"
                  },
                  {
                    step: "4",
                    title: "בדיקה סופית",
                    description: "וידוא תקינות המערכת",
                    icon: "✅"
                  }
                ].map((step, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="text-3xl mb-2">{step.icon}</div>
                    <div className="font-bold text-blue-800 mb-1">שלב {step.step}</div>
                    <div className="font-bold mb-1">{step.title}</div>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: דודי שמש חכמים */}
        <section id="smart-heaters" className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">דודי שמש חכמים - הדור הבא</h2>
          <div className="space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-bold text-indigo-800 mb-4">שליטה מרחוק</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">הפעלה וכיבוי מהסמארטפון</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">תזמון חימום אוטומטי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">התראות בזמן אמת</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-bold text-indigo-800 mb-4">מערכות חכמות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">למידת הרגלי צריכה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">אופטימיזציה אוטומטית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">חיסכון מקסימלי</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold text-indigo-800 mb-4">ניטור ובקרה</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">מעקב צריכת אנרגיה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">דוחות וסטטיסטיקות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-500">✓</span>
                    <span className="text-gray-700">התראות תחזוקה</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-indigo-900 text-white p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">יתרונות דוד שמש חכם</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">30%</div>
                  <p className="text-indigo-200">חיסכון נוסף בחשמל</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <p className="text-indigo-200">שליטה ובקרה</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <p className="text-indigo-200">נוחות שימוש</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">AI</div>
                  <p className="text-indigo-200">למידה חכמה</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6 rounded-xl text-white text-center">
              <h3 className="text-xl font-bold mb-4">מעוניינים לשדרג לדוד שמש חכם?</h3>
              <p className="mb-6">צוות המומחים שלנו ישמח לייעץ לכם בבחירת המערכת המתאימה ביותר עבורכם</p>
              <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                לפרטים נוספים
              </button>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}