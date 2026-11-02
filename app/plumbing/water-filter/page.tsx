"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function WaterFilterPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "water-filter-installation",
    name: "התקנת מסנני מים",
    description: "שירות מקצועי להתקנת מסנני מים לבית ולעסק. מומחים בהתקנה, תחזוקה והחלפת פילטרים. התקנת מערכות סינון מים מתקדמות עם אחריות מלאה.",
    shortDescription: "התקנה מקצועית של מסנני מים לבית ולעסק",
    features: [
      "התקנת מסנן מים תחת כיור",
      "התקנת מסנן מים על הברז",
      "התקנת מערכת סינון מרכזית",
      "החלפת פילטרים",
      "תחזוקה שוטפת"
    ],
    benefits: [
      "מים נקיים ובריאים",
      "חיסכון כלכלי",
      "שירות מקצועי",
      "אחריות מלאה"
    ],
    priceRange: "₪₪",
    images: [
      {
        url: "/images/water-filter-installation.jpg",
        alt: "התקנת מסנן מים מקצועית",
        width: 800,
        height: 600
      }
    ]
  };

  // נתוני SEO
  const seoData = {
    title: "התקנת מסנני מים | מומחה מסנני מים בפריסה ארצית | אשף האינסטלציה",
    description: "שירות מקצועי להתקנת מסנני מים לבית ולעסק. מומחים בהתקנה, תחזוקה והחלפת פילטרים. התקנת מערכות סינון מים מתקדמות עם אחריות מלאה ✓ מחירים הוגנים ✓ שירות 24/7 ✓",
    keywords: ["התקנת מסנני מים", "מסנן מים לבית", "פילטר מים", "מערכת סינון מים", "החלפת פילטרים", "מסנן מים תחת כיור", "מסנן מים על הברז", "התקנת פילטר מים"],
    openGraph: {
      title: "התקנת מסנני מים מקצועית | שירות מהיר ואמין",
      description: "התקנת מסנני מים מקצועית עם אחריות. מומחים בהתקנה ותחזוקת מערכות סינון מים. שירות 24/7 בכל הארץ.",
      url: "https://ashaf-d.com/plumbing/water-filter",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/water-filter-installation.jpg",
          width: 800,
          height: 600,
          alt: "התקנת מסנן מים מקצועית"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // נתוני Hero
  const heroData: HeroData = {
    title: "התקנת מסנני מים מקצועית",
    subtitle: "מים נקיים ובריאים בכל בית",
    description: "שירות מקצועי להתקנת מסנני מים עם אחריות מלאה. צוות מומחים מנוסה, זמינות 24/7 ומחירים הוגנים.",
    mainImage: {
      src: "/images/water-filter-installation.jpg",
      alt: "התקנת מסנן מים מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "התקנת מסנני מים", href: "/plumbing/water-filter" }
    ]
  };

  // נתוני מומחיות
  const expertData: ExpertData = {
    title: "המומחים להתקנת מסנני מים",
    subtitle: "איכות ומקצועיות ללא פשרות",
    description: "צוות המומחים שלנו מתמחה בהתקנת מערכות סינון מים מתקדמות לבתים ועסקים",
    image: {
      src: "/images/water-filter-expert.jpg",
      alt: "מומחה התקנת מסנני מים"
    },
    features: [
      "התקנה מקצועית",
      "שירות מהיר",
      "אחריות מלאה",
      "מחירים הוגנים"
    ],
    benefits: [
      "מים נקיים ובריאים",
      "חיסכון כלכלי משמעותי",
      "שירות 24/7",
      "מומחיות וניסיון"
    ]
  };

  // נתוני ניווט
  const navigationData: NavigationItem[] = [
    { id: "filter-types", label: "סוגי מסננים", href: "#filter-types" },
    { id: "water-quality", label: "איכות המים", href: "#water-quality" },
    { id: "savings-calculator", label: "מחשבון חיסכון", href: "#savings-calculator" },
    { id: "process", label: "תהליך התקנה", href: "#process" },
    { id: "filter-guide", label: "מדריך בחירה", href: "#filter-guide" },
    { id: "maintenance-guide", label: "מדריך תחזוקה", href: "#maintenance-guide" },
    { id: "emergency-guide", label: "מדריך חירום", href: "#emergency-guide" },
    { id: "price-comparison", label: "השוואת מחירים", href: "#price-comparison" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "business-solutions", label: "פתרונות לעסקים", href: "#business-solutions" }
  ];

  // נתוני כותרת ראשית
  const mainTitleData: MainTitleData = {
    title: "התקנת מסנני מים מקצועית",
    subtitle: "מים נקיים לכל המשפחה",
    description: "אנחנו מספקים שירות מקצועי להתקנת מסנני מים, כולל ייעוץ מקצועי, התקנה מהירה ואחריות מלאה על העבודה."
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
      <div className="space-y-12 md:space-y-24">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">למה חשוב להתקין מסנן מים?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">מים נקיים ובריאים</h3>
                    <p className="text-gray-600">סינון יעיל של חלקיקים, כלור ומזהמים שונים מהמים</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">חיסכון כלכלי</h3>
                    <p className="text-gray-600">הפחתה משמעותית בהוצאות על מים מבוקבקים</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">טעם משופר</h3>
                    <p className="text-gray-600">מים בטעם נקי וטבעי, ללא טעמי לוואי</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">שמירה על הסביבה</h3>
                    <p className="text-gray-600">הפחתת השימוש בבקבוקי פלסטיק חד פעמיים</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: סוגי מסננים */}
        <section id="filter-types" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">סוגי מסנני מים שאנחנו מתקינים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🚰</div>
              <h3 className="text-xl font-bold mb-3">מסנן ברז</h3>
              <p className="text-gray-600 mb-4">התקנה ישירה על הברז, פתרון פשוט ויעיל</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  התקנה מהירה
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  מחיר משתלם
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  תחזוקה פשוטה
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-3">מסנן תחת כיור</h3>
              <p className="text-gray-600 mb-4">מערכת סינון מתקדמת המותקנת מתחת לכיור</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  סינון מתקדם
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  אורך חיים ארוך
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  חסכוני לטווח ארוך
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold mb-3">מסנן לכל הבית</h3>
              <p className="text-gray-600 mb-4">מערכת סינון מרכזית לכל נקודות המים בבית</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  הגנה מקסימלית
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  מים מסוננים בכל הברזים
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  השקעה חכמה לטווח ארוך
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך איכות מים */}
        <section id="water-quality" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך איכות המים בישראל</h2>
          <div className="max-w-4xl mx-auto">
            {/* טבלת איכות מים */}
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border p-3 text-right">פרמטר</th>
                    <th className="border p-3 text-right">תקן ישראלי</th>
                    <th className="border p-3 text-right">ממוצע ארצי</th>
                    <th className="border p-3 text-right">השפעה בריאותית</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3">כלור</td>
                    <td className="border p-3">עד 0.5 מ"ג/ליטר</td>
                    <td className="border p-3">0.3 מ"ג/ליטר</td>
                    <td className="border p-3">טעם וריח לוואי, גירוי בעיניים</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3">עכירות</td>
                    <td className="border p-3">עד 1 NTU</td>
                    <td className="border p-3">0.3 NTU</td>
                    <td className="border p-3">מראה לא אסתטי, סימן למזהמים</td>
                  </tr>
                  <tr>
                    <td className="border p-3">אבנית</td>
                    <td className="border p-3">עד 150 מ"ג/ליטר</td>
                    <td className="border p-3">120 מ"ג/ליטר</td>
                    <td className="border p-3">הצטברות אבנית במכשירי חשמל</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* מפת איכות מים */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">איכות המים לפי אזורים</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-bold mb-2">צפון הארץ</h4>
                    <p className="text-gray-600">איכות מים גבוהה, רמת מינרלים מאוזנת, מומלץ סינון בסיסי</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-bold mb-2">מרכז הארץ</h4>
                    <p className="text-gray-600">רמת אבנית גבוהה, מומלץ סינון עם מרכך מים</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-bold mb-2">דרום הארץ</h4>
                    <p className="text-gray-600">מליחות גבוהה, מומלץ סינון מתקדם</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">המלצות לשיפור איכות המים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>התקנת מסנן מים ביתי מותאם לאיכות המים באזורך</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>החלפת פילטרים בתדירות מומלצת</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>בדיקת איכות מים תקופתית</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מחשבון חיסכון */}
        <section id="savings-calculator" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מחשבון חיסכון בהתקנת מסנן מים</h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-6">חישוב הוצאות נוכחיות</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2">כמות בקבוקי מים בשבוע</label>
                      <input type="number" className="w-full p-2 border rounded-lg" placeholder="למשל: 6" />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">מחיר ממוצע לבקבוק</label>
                      <input type="number" className="w-full p-2 border rounded-lg" placeholder="למשל: 5" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-6">חיסכון צפוי</h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-center">
                      <p className="text-gray-600 mb-2">חיסכון שנתי משוער:</p>
                      <div className="text-3xl font-bold text-blue-600">₪2,400</div>
                      <p className="text-sm text-gray-500 mt-2">*מבוסס על צריכה ממוצעת</p>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-bold mb-3">יתרונות נוספים:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>הפחתת פסולת פלסטיק</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>נוחות בשימוש יומיומי</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>איכות מים משופרת</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">תהליך התקנת מסנן המים</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">1</span>
                </div>
                <h3 className="font-bold mb-2">יצירת קשר</h3>
                <p className="text-gray-600 text-sm">פנייה ראשונית וקביעת פגישת ייעוץ</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">2</span>
                </div>
                <h3 className="font-bold mb-2">בדיקה והמלצה</h3>
                <p className="text-gray-600 text-sm">בדיקת איכות המים והמלצה על המסנן המתאים</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">3</span>
                </div>
                <h3 className="font-bold mb-2">התקנה מקצועית</h3>
                <p className="text-gray-600 text-sm">התקנת המסנן על ידי צוות מקצועי ומנוסה</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">4</span>
                </div>
                <h3 className="font-bold mb-2">בדיקה ואחריות</h3>
                <p className="text-gray-600 text-sm">בדיקת תקינות המערכת ומתן אחריות</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="benefits" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">היתרונות בהתקנת מסנן מים</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-xl font-bold mb-3">מים נקיים ובריאים</h3>
              <p className="text-gray-600">הסרת מזהמים, חיידקים וכלור מהמים השוטפים</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3">חיסכון כלכלי</h3>
              <p className="text-gray-600">הפחתה משמעותית בהוצאות על מים מבוקבקים</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-bold mb-3">ידידותי לסביבה</h3>
              <p className="text-gray-600">צמצום השימוש בבקבוקי פלסטיק חד פעמיים</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">התקנה מהירה</h3>
              <p className="text-gray-600">התקנה מקצועית ומהירה ללא הפרעה לשגרה</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-3">אחריות מלאה</h3>
              <p className="text-gray-600">אחריות על המוצר וההתקנה לשקט נפשי מלא</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-3">תחזוקה פשוטה</h3>
              <p className="text-gray-600">תחזוקה קלה ופשוטה לשמירה על איכות המים</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירת מסנן */}
        <section id="filter-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך המלא לבחירת מסנן מים</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* שאלון התאמה */}
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-6">שאלון התאמה מהיר</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">מספר נפשות בבית</label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>1-2</option>
                      <option>3-4</option>
                      <option>5+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">תקציב משוער</label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>עד 1,000 ₪</option>
                      <option>1,000-2,000 ₪</option>
                      <option>2,000+ ₪</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">מיקום ההתקנה המועדף</label>
                    <select className="w-full p-2 border rounded-lg">
                      <option>על הברז</option>
                      <option>מתחת לכיור</option>
                      <option>מערכת לכל הבית</option>
                    </select>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors">
                    קבל המלצה מותאמת
                  </button>
                </div>
              </div>

              {/* טבלת השוואה */}
              <div>
                <h3 className="text-xl font-bold mb-6">השוואת סוגי מסננים</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border p-3 text-right">סוג מסנן</th>
                        <th className="border p-3 text-right">יתרונות</th>
                        <th className="border p-3 text-right">מחיר משוער</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border p-3 font-bold">מסנן ברז</td>
                        <td className="border p-3">התקנה קלה, מחיר נמוך</td>
                        <td className="border p-3">200-500 ₪</td>
                      </tr>
                      <tr>
                        <td className="border p-3 font-bold">מסנן תחת כיור</td>
                        <td className="border p-3">סינון מתקדם, אסתטי</td>
                        <td className="border p-3">800-1,500 ₪</td>
                      </tr>
                      <tr>
                        <td className="border p-3 font-bold">מערכת לכל הבית</td>
                        <td className="border p-3">הגנה מקסימלית, נוחות</td>
                        <td className="border p-3">2,000-5,000 ₪</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה */}
        <section id="maintenance-guide" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך תחזוקת מסנני מים</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* לוח זמנים לתחזוקה */}
              <div>
                <h3 className="text-xl font-bold mb-6">לוח זמנים מומלץ לתחזוקה</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">🔄</div>
                      <h4 className="font-bold">החלפת פילטר ראשוני</h4>
                    </div>
                    <p className="text-gray-600">כל 6 חודשים או לפי הוראות היצרן</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">🔍</div>
                      <h4 className="font-bold">בדיקת לחץ מים</h4>
                    </div>
                    <p className="text-gray-600">כל 3 חודשים</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">🧹</div>
                      <h4 className="font-bold">ניקוי כללי</h4>
                    </div>
                    <p className="text-gray-600">כל חודש</p>
                  </div>
                </div>
              </div>

              {/* טיפים לתחזוקה */}
              <div>
                <h3 className="text-xl font-bold mb-6">טיפים חשובים לתחזוקה נכונה</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">שטיפת המערכת</h4>
                      <p className="text-gray-600">הזרימו מים במשך 2-3 דקות בבוקר או אחרי תקופה ארוכה של אי שימוש</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">מעקב אחר איכות המים</h4>
                      <p className="text-gray-600">בדקו שינויים בטעם, ריח או צבע המים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">תיעוד החלפות</h4>
                      <p className="text-gray-600">נהלו יומן מעקב אחר החלפות פילטרים ותחזוקה</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך חירום לתקלות נפוצות</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* תקלות נפוצות */}
              <div>
                <h3 className="text-xl font-bold mb-6">פתרון תקלות נפוצות</h3>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-xl">
                    <h4 className="font-bold text-red-700 mb-2">לחץ מים חלש</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו אם הפילטר סתום וזקוק להחלפה</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>ודאו שכל הברזים פתוחים במלואם</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-xl">
                    <h4 className="font-bold text-yellow-700 mb-2">טעם או ריח חריג</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>הזרימו מים במשך מספר דקות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו את תאריך החלפת הפילטר האחרונה</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* מספרי חירום ומידע חשוב */}
              <div>
                <h3 className="text-xl font-bold mb-6">מספרי חירום ומידע חשוב</h3>
                <div className="bg-blue-50 p-6 rounded-xl">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-bold">שירות חירום 24/7</div>
                        <div className="text-blue-600 font-bold">052-4516082</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-bold">שעות פעילות</div>
                        <div>א'-ה': 8:00-20:00</div>
                        <div>ו': 8:00-13:00</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                    <div className="font-bold text-yellow-700 mb-2">חשוב לדעת!</div>
                    <p className="text-gray-600">במקרה של נזילה משמעותית, סגרו מיד את ברז המים הראשי והתקשרו לשירות החירום שלנו</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
        <section id="price-comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השוואת מחירים ועלויות</h2>
          <div className="max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border p-4 text-right">סוג מערכת</th>
                    <th className="border p-4 text-right">עלות התקנה</th>
                    <th className="border p-4 text-right">עלות תחזוקה שנתית</th>
                    <th className="border p-4 text-right">חיסכון שנתי צפוי</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-4">מסנן ברז בסיסי</td>
                    <td className="border p-4">200-400 ₪</td>
                    <td className="border p-4">150-200 ₪</td>
                    <td className="border p-4">800-1,200 ₪</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-4">מערכת תחת כיור</td>
                    <td className="border p-4">800-1,500 ₪</td>
                    <td className="border p-4">300-400 ₪</td>
                    <td className="border p-4">1,500-2,000 ₪</td>
                  </tr>
                  <tr>
                    <td className="border p-4">מערכת לכל הבית</td>
                    <td className="border p-4">2,000-5,000 ₪</td>
                    <td className="border p-4">500-800 ₪</td>
                    <td className="border p-4">2,500-3,500 ₪</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">מה כלול במחיר?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>התקנה מקצועית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>אחריות יצרן</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שירות ותמיכה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">אפשרויות תשלום</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>תשלום במזומן</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>כרטיס אשראי עד 12 תשלומים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>אפשרות למימון</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">תקנים ותקנות בתחום מסנני המים</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-6">תקנים ישראליים</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <h4 className="font-bold text-lg mb-2">תקן 1505</h4>
                    <p className="text-gray-600">תקן ישראלי למסנני מים ביתיים - דרישות בטיחות ואיכות</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <h4 className="font-bold text-lg mb-2">תקן 5452</h4>
                    <p className="text-gray-600">בדיקת מוצרים הבאים במגע עם מי שתייה</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <h4 className="font-bold text-lg mb-2">היתר משרד הבריאות</h4>
                    <p className="text-gray-600">אישור מערכות טיפול במי שתייה</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-6">הסמכות והיתרים</h3>
                <div className="bg-blue-50 p-6 rounded-xl">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <div>
                        <h4 className="font-bold mb-1">רישיון קבלן רשום</h4>
                        <p className="text-gray-600">מורשה לביצוע עבודות אינסטלציה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <div>
                        <h4 className="font-bold mb-1">הסמכת מתקין מורשה</h4>
                        <p className="text-gray-600">מוסמך להתקנת מערכות סינון מים</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אקולוגיה וקיימות */}
        <section id="eco-friendly" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">אקולוגיה וקיימות</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-bold mb-3">הפחתת פלסטיק</h3>
                <p className="text-gray-600">חיסכון של מאות בקבוקי פלסטיק בשנה למשפחה ממוצעת</p>
                <div className="mt-4 p-3 bg-white rounded-lg">
                  <div className="text-sm text-gray-500">חיסכון שנתי ממוצע:</div>
                  <div className="font-bold text-green-600">כ-500 בקבוקים</div>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-3">חיסכון באנרגיה</h3>
                <p className="text-gray-600">הפחתת צריכת האנרגיה הכרוכה בייצור ושינוע בקבוקים</p>
                <div className="mt-4 p-3 bg-white rounded-lg">
                  <div className="text-sm text-gray-500">הפחתת פחמן שנתית:</div>
                  <div className="font-bold text-green-600">כ-50 ק"ג CO2</div>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="text-4xl mb-4">♻️</div>
                <h3 className="text-xl font-bold mb-3">מיחזור</h3>
                <p className="text-gray-600">שימוש בחומרים ממוחזרים וניתנים למיחזור במסננים</p>
                <div className="mt-4 p-3 bg-white rounded-lg">
                  <div className="text-sm text-gray-500">אחוז חומרים ממוחזרים:</div>
                  <div className="font-bold text-green-600">עד 80%</div>
                </div>
              </div>
            </div>
            <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">התחייבות סביבתית</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שימוש בחומרים ידידותיים לסביבה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מיחזור פילטרים משומשים</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>אריזות מינימליסטיות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>תהליכי עבודה חסכוניים באנרגיה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: פתרונות לעסקים */}
        <section id="business-solutions" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">פתרונות מים לעסקים</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-6">פתרונות מותאמים לפי סוג העסק</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">🍽️</div>
                      <h4 className="font-bold">מסעדות ובתי קפה</h4>
                    </div>
                    <ul className="space-y-2 text-gray-600">
                      <li>מערכות סינון מים למכונות קפה</li>
                      <li>מערכות טיהור מים למטבח</li>
                      <li>פתרונות למי שתייה ללקוחות</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">🏢</div>
                      <h4 className="font-bold">משרדים וחללי עבודה</h4>
                    </div>
                    <ul className="space-y-2 text-gray-600">
                      <li>ברי מים מסוננים</li>
                      <li>מערכות סינון מרכזיות</li>
                      <li>פתרונות חסכוניים לארגונים</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">🏥</div>
                      <h4 className="font-bold">מוסדות רפואיים</h4>
                    </div>
                    <ul className="space-y-2 text-gray-600">
                      <li>מערכות סינון ברמה רפואית</li>
                      <li>פתרונות למעבדות ומרפאות</li>
                      <li>מערכות בקרת איכות מים</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-6">יתרונות לעסקים</h3>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">חיסכון כלכלי משמעותי</h4>
                        <p className="text-gray-600">הפחתת עלויות רכישת מים מבוקבקים והובלה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">שיפור חוויית לקוח</h4>
                        <p className="text-gray-600">מים איכותיים וטעימים ללקוחות ועובדים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">תדמית ירוקה</h4>
                        <p className="text-gray-600">שיפור התדמית הסביבתית של העסק</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="צריכים אינסטלטור מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
          variant="dark"
        />

        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">כמה זמן לוקחת התקנת מסנן מים?</h3>
              <p className="text-gray-600">התקנת מסנן מים אורכת בין 30 דקות לשעתיים, תלוי בסוג המסנן והמיקום. אנחנו מתחייבים לסיים את העבודה במהירות וביעילות.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">איזה סוג מסנן מים מומלץ?</h3>
              <p className="text-gray-600">ההמלצה תלויה בצרכים שלכם, איכות המים באזור ותקציב. אנחנו נבצע בדיקה מקיפה ונמליץ על הפתרון המתאים ביותר עבורכם.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">כמה עולה התקנת מסנן מים?</h3>
              <p className="text-gray-600">המחיר משתנה בהתאם לסוג המסנן והמערכת. אנחנו מציעים מגוון אפשרויות במחירים תחרותיים, כולל אחריות מלאה.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">האם נדרשת תחזוקה שוטפת?</h3>
              <p className="text-gray-600">כן, נדרשת החלפת פילטרים תקופתית בהתאם להוראות היצרן. אנחנו נספק לכם את כל המידע הנדרש ונזכיר לכם מתי צריך לבצע תחזוקה.</p>
            </div>
          </div>
        </section>

        {/* סקשן 6: קריאה לפעולה */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">מעוניינים במים נקיים ובריאים?</h2>
          <p className="text-xl mb-8">צרו קשר עכשיו לקבלת ייעוץ חינם והצעת מחיר</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+972524516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              התקשרו עכשיו
            </a>
            <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors" target="_blank" rel="noopener noreferrer">
              השאירו פרטים
            </a>
          </div>
        </section>

        {/* סקשן 7: מפת אזורי שירות */}
        <section id="service-areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">אזורי שירות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-bold text-lg mb-3">חיפה והקריות</h3>
              <ul className="space-y-2 text-gray-600">
                <li>חיפה</li>
                <li>קריית ביאליק</li>
                <li>קריית מוצקין</li>
                <li>קריית ים</li>
                <li>קריית אתא</li>
              </ul>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-bold text-lg mb-3">הגליל המערבי</h3>
              <ul className="space-y-2 text-gray-600">
                <li>עכו</li>
                <li>נהריה</li>
                <li>כרמיאל</li>
                <li>מעלות-תרשיחא</li>
                <li>שלומי</li>
              </ul>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-bold text-lg mb-3">עמק יזרעאל</h3>
              <ul className="space-y-2 text-gray-600">
                <li>עפולה</li>
                <li>מגדל העמק</li>
                <li>יקנעם</li>
                <li>טבעון</li>
                <li>רמת ישי</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 8: המלצות לקוחות */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מה הלקוחות שלנו אומרים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 flex">
                  {"★".repeat(5).split("").map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">"שירות מעולה ומקצועי. התקינו לנו מסנן מים תוך שעה, עם המלצות מצוינות והסבר מפורט."</p>
              <div className="font-bold">רונית מחיפה</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 flex">
                  {"★".repeat(5).split("").map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">"המים הרבה יותר טעימים מאז שהתקינו לנו את המסנן. חסכנו המון כסף על בקבוקים."</p>
              <div className="font-bold">יוסי מקריית ביאליק</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 flex">
                  {"★".repeat(5).split("").map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">"שירות אדיב ומקצועי, הגיעו בזמן והתקינו את המסנן במהירות. ממליץ בחום!"</p>
              <div className="font-bold">דני מעכו</div>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}