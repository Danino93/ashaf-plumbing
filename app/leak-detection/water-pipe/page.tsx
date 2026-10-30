"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function WaterPipeLeakDetectionPage() {
  // SEO Data
  const seoData = {
    title: 'איתור נזילות בצנרת מים ✔️ ללא הרס ✔️ 24/7 | אשף האינסטלציה',
    description: 'נזילה בצנרת מים ביתית או מסחרית? מאתרים במדויק עם ציוד מתקדם וללא הרס מיותר. הגעה בחצי שעה-שעה, מחירים הוגנים, שירות 24/7. חייגו עכשיו לבדיקה.',
    keywords: 'איתור נזילות בצנרת מים, איתור נזילות בצנרת, נזילות בצנרת, תיקון נזילות בצנרת, בדיקת נזילות בצנרת, איתור נזילות מים, שירות איתור נזילות',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/water-pipe',
    openGraph: {
      title: 'איתור נזילות בצנרת מים ✔️ ללא הרס ✔️ 24/7 | אשף האינסטלציה',
      description: 'נזילה בצנרת מים ביתית או מסחרית? מאתרים במדויק עם ציוד מתקדם וללא הרס מיותר. הגעה בחצי שעה-שעה, שירות 24/7.',
      image: '/images/water-pipe-leak.jpg',
      url: 'https://ashaf-d.com/leak-detection/water-pipe'
    }
  };

  const serviceInfo: ServiceInfo = {
    id: 'water-pipe-leak',
    name: 'איתור נזילות בצנרת מים',
    shortDescription: 'שירות מקצועי לאיתור נזילות בצנרת מים באמצעות ציוד מתקדם וטכנולוגיה חדישה',
    description: 'שירות מקצועי ומקיף לאיתור נזילות בצנרת מים, המשלב טכנולוגיה מתקדמת וצוות מומחים מנוסה. אנו מספקים פתרונות מדויקים ומהירים לכל סוגי הנזילות בצנרת, תוך שימוש במצלמות תרמיות וציוד מתקדם לאיתור נזילות. השירות שלנו מבטיח איתור מדויק של הנזילה ללא צורך בהרס מיותר.',
    images: [
      {
        url: '/images/water-pipe-leak.jpg',
        alt: 'איתור נזילות בצנרת מים',
        width: 1200,
        height: 800
      },
      {
        url: '/images/pipe-inspection.jpg',
        alt: 'בדיקת צנרת מקצועית',
        width: 1200,
        height: 800
      },
      {
        url: '/images/leak-detection-equipment.jpg',
        alt: 'ציוד מתקדם לאיתור נזילות',
        width: 1200,
        height: 800
      }
    ],
    features: [
      'איתור נזילות בצנרת מים חמים וקרים',
      'בדיקת לחץ מים מקצועית',
      'צילום תרמי לאיתור נזילות סמויות',
      'מתן דוח מפורט ופתרונות מומלצים'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזקים עתידיים',
      'פתרון מהיר ויעיל',
      'שירות אמין ומקצועי'
    ],
    equipment: [
      'מצלמה תרמית FLIR',
      'מכשירי בדיקת לחץ מתקדמים',
      'ציוד אקוסטי לאיתור נזילות',
      'מערכת צילום צנרת HD'
    ]
  };

  const cityInfo: CityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'צפון',
    description: 'שירות איתור נזילות בצנרת מים בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
    coordinates: {
      latitude: 32.794044,
      longitude: 34.989571
    },
    neighborhoods: [
      'הדר',
      'כרמל',
      'נווה שאנן',
      'קריית חיים',
      'קריית ים'
    ],
    nearbyAreas: [
      'קריית ביאליק',
      'קריית מוצקין',
      'טירת הכרמל',
      'נשר'
    ]
  };

  const mainTitleData = {
    title: 'איתור נזילות בצנרת מים',
    subtitle: 'מומחים באיתור נזילות בצנרת',
    description: 'שירות מקצועי לאיתור נזילות בצנרת מים באמצעות ציוד מתקדם וטכנולוגיה חדישה. צוות המומחים שלנו מספק פתרונות מדויקים ומהירים לכל סוגי הנזילות בצנרת.',
    mainImage: {
      src: '/images/water-pipe-leak.jpg',
      alt: 'איתור נזילות בצנרת מים'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות בצנרת מים', href: '/leak-detection/water-pipe' }
    ]
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בצנרת מים',
    subtitle: 'טכנולוגיה מתקדמת ומקצועיות ללא פשרות',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור מדויק של נזילות בצנרת מים. אנו מספקים פתרונות מהירים ויעילים תוך שימוש במצלמות תרמיות וציוד מתקדם.',
    image: {
      src: '/images/pipe-inspection.jpg',
      alt: 'בדיקת צנרת מקצועית'
    },
    features: [
      'איתור מדויק של נזילות',
      'שימוש במכשור מתקדם',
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

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'problems', label: 'בעיות נפוצות', href: '#problems' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'benefits', label: 'היתרונות שלנו', href: '#benefits' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'calculator', label: 'מחשבון חיסכון', href: '#calculator' },
    { id: 'comparison', label: 'השוואת טכנולוגיות', href: '#comparison' },
    { id: 'standards', label: 'תקנים ותקנות', href: '#standards' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* Main Content Sections */}
      <div className="space-y-16">
        {/* Section 1: About Service */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              איתור נזילות בצנרת מים - המומחים המובילים בתחום
            </h2>
            <div className="prose max-w-none space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                אנו מתמחים באיתור נזילות בצנרת מים באמצעות טכנולוגיה מתקדמת וצוות מקצועי עם ניסיון של למעלה מ-15 שנה. השירות שלנו מציע פתרון מהיר ומדויק לכל סוגי הנזילות בצנרת, תוך שימוש בציוד המתקדם ביותר בשוק.
              </p>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">למה חשוב לטפל בנזילות מים?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">💧</span>
                    <div>
                      <span className="font-semibold">בזבוז מים וכסף:</span>
                      <p className="text-gray-600">נזילה קטנה יכולה לבזבז מאות ליטרים של מים בחודש, מה שמוביל לחשבונות מים מנופחים ובזבוז משאבים יקרים.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">🏠</span>
                    <div>
                      <span className="font-semibold">נזק למבנה:</span>
                      <p className="text-gray-600">נזילות מים עלולות לגרום לנזקים משמעותיים למבנה, כולל רטיבות, עובש, התקלפות צבע ואפילו נזק ליסודות הבית.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">🦠</span>
                    <div>
                      <span className="font-semibold">בעיות בריאותיות:</span>
                      <p className="text-gray-600">רטיבות ועובש הנגרמים מנזילות מים עלולים לגרום לבעיות בריאותיות, במיוחד לאנשים הסובלים מאלרגיות או בעיות נשימה.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">הסימנים לנזילת מים</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>חשבונות מים גבוהים באופן חריג</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>כתמי רטיבות על קירות או תקרות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>ירידה בלחץ המים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>רעשים חריגים בצנרת</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">השירותים שלנו כוללים</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור נזילות בצנרת מים חמים וקרים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת לחץ מים מקצועית</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>צילום תרמי לאיתור נזילות סמויות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>דוח מפורט ופתרונות מומלצים</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl mb-2">⚡</div>
                    <h4 className="font-bold mb-2">זמינות מיידית</h4>
                    <p className="text-sm text-gray-600">הגעה בחצי שעה-שעה לכל מקום בארץ</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">💪</div>
                    <h4 className="font-bold mb-2">מקצועיות</h4>
                    <p className="text-sm text-gray-600">צוות מוסמך עם ניסיון רב</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">🛠️</div>
                    <h4 className="font-bold mb-2">ציוד מתקדם</h4>
                    <p className="text-sm text-gray-600">שימוש בטכנולוגיה החדישה ביותר</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Common Problems */}
        <section id="problems" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                בעיות נפוצות בצנרת מים
              </h2>
              <p className="text-lg text-gray-600">
                זיהוי מוקדם של בעיות בצנרת יכול לחסוך לכם זמן, כסף ונזקים מיותרים
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-8">
                {/* נזילות סמויות */}
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-full p-3">
                      <span className="text-2xl">💧</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">נזילות סמויות</h3>
                      <p className="text-gray-600 mb-4">נזילות שאינן נראות לעין וגורמות לנזק מתמשך. הסימנים כוללים:</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>עלייה בחשבונות המים</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>רטיבות בקירות ובתקרות</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* צנרת ישנה */}
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-full p-3">
                      <span className="text-2xl">🔧</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">צנרת ישנה</h3>
                      <p className="text-gray-600 mb-4">בעיות בצנרת ישנה שדורשת החלפה או תיקון:</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>חלודה וקורוזיה</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>סדקים והתבלות</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                {/* לחץ מים נמוך */}
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-full p-3">
                      <span className="text-2xl">📉</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">לחץ מים נמוך</h3>
                      <p className="text-gray-600 mb-4">ירידה בלחץ המים כתוצאה מבעיות בצנרת:</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>זרימת מים חלשה</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>שינויים פתאומיים בלחץ</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* רעשים חריגים */}
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-full p-3">
                      <span className="text-2xl">🔊</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">רעשים חריגים</h3>
                      <p className="text-gray-600 mb-4">רעשים מהצנרת שמעידים על בעיות אפשריות:</p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>נקישות ודפיקות בצנרת</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>רעשי זרימה חזקים</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* טיפים למניעה */}
            <div className="mt-12 bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">טיפים למניעת בעיות בצנרת</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <h4 className="font-bold mb-2">בדיקה תקופתית</h4>
                  <p className="text-sm text-gray-600">בצעו בדיקת צנרת מקצועית אחת לשנה</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h4 className="font-bold mb-2">מעקב צריכה</h4>
                  <p className="text-sm text-gray-600">עקבו אחר צריכת המים החודשית</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-bold mb-2">טיפול מיידי</h4>
                  <p className="text-sm text-gray-600">טפלו בבעיות קטנות לפני שיהפכו לגדולות</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Our Technology */}
        <section id="technology" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  מצלמה תרמית FLIR
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור מדויק של נזילות סמויות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זיהוי נזילות ללא הרס</span>
                  </li>
                </ul>
              </div>1
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  מערכת גילוי אלקטרונית
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת לחץ מים מתקדמת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מיפוי מדויק של מערכת הצנרת</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Benefits */}
        <section id="benefits" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">
            היתרונות שלנו
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'מקצועיות', icon: '🏆', description: 'ניסיון עשיר מאז 2018' },
              { title: 'זמינות', icon: '⚡', description: 'שירות 24/7' },
              { title: 'טכנולוגיה', icon: '🔬', description: 'ציוד מתקדם' },
              { title: 'אחריות', icon: '✅', description: 'אחריות מלאה' }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
                <div className="text-3xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Process */}
        <section id="process" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
            תהליך העבודה שלנו
          </h2>
              <p className="text-lg text-gray-600">
                אנו מתחייבים לתהליך עבודה מקצועי, שקוף ויעיל לאיתור וטיפול בנזילות
              </p>
                </div>

            <div className="relative">
              {/* קו מחבר בין השלבים */}
              <div className="absolute top-0 bottom-0 right-[2.25rem] md:right-1/2 w-1 bg-blue-200 hidden md:block"></div>

              <div className="space-y-12">
                {/* שלב 1: פנייה ראשונית */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between gap-8">
                  <div className="md:w-5/12 order-2 md:order-1">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">פנייה ראשונית ואבחון טלפוני</h3>
                      <p className="text-gray-600 mb-4">
                        בשיחה הראשונית נאסוף מידע מפורט על הבעיה, נבצע אבחון ראשוני ונתאם הגעה מהירה לביתכם
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>זיהוי ראשוני של הבעיה</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>הערכת דחיפות הטיפול</span>
                        </li>
                      </ul>
                </div>
              </div>
                  <div className="md:w-16 relative order-1 md:order-2">
                    <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                      1
                    </div>
                  </div>
                  <div className="md:w-5/12 order-3">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800">
                        זמן ממוצע לשלב זה: 5-10 דקות
                      </p>
                    </div>
                  </div>
                </div>

                {/* שלב 2: הגעה לשטח */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between gap-8">
                  <div className="md:w-5/12 order-2">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800">
                        זמן הגעה: בחצי שעה-שעה במקרים דחופים
                      </p>
                    </div>
                  </div>
                  <div className="md:w-16 relative order-1">
                    <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                      2
                    </div>
                  </div>
                  <div className="md:w-5/12 order-3">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">הגעה לשטח ובדיקה ראשונית</h3>
                      <p className="text-gray-600 mb-4">
                        צוות המומחים שלנו מגיע לביתכם עם כל הציוד הנדרש לאיתור הנזילה
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>סקירה מקיפה של האזור</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>בדיקת לחץ ראשונית</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* שלב 3: איתור מתקדם */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between gap-8">
                  <div className="md:w-5/12 order-2 md:order-1">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">איתור מתקדם ואבחון מקיף</h3>
                      <p className="text-gray-600 mb-4">
                        שימוש בטכנולוגיות מתקדמות לאיתור מדויק של הנזילה
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>צילום תרמי מתקדם</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>בדיקת לחץ מתקדמת</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="md:w-16 relative order-1 md:order-2">
                    <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                      3
                    </div>
                  </div>
                  <div className="md:w-5/12 order-3">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800">
                        משך הבדיקה: 30-60 דקות
                      </p>
                    </div>
                  </div>
                </div>

                {/* שלב 4: דוח ופתרונות */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between gap-8">
                  <div className="md:w-5/12 order-2">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800">
                        כולל אחריות מלאה על האבחון
                      </p>
                    </div>
                  </div>
                  <div className="md:w-16 relative order-1">
                    <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                      4
                    </div>
                  </div>
                  <div className="md:w-5/12 order-3">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">דוח מפורט והמלצות לטיפול</h3>
                      <p className="text-gray-600 mb-4">
                        מתן דוח מקיף עם כל הממצאים והמלצות לטיפול בבעיה
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>פירוט הממצאים</span>
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>הצעת פתרונות אפשריים</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* יתרונות התהליך */}
              <div className="mt-16 bg-white rounded-xl p-8 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">היתרונות בתהליך העבודה שלנו</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <h4 className="font-bold mb-2">מהירות</h4>
                    <p className="text-sm text-gray-600">תגובה מהירה ופתרון יעיל</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h4 className="font-bold mb-2">דיוק</h4>
                    <p className="text-sm text-gray-600">איתור מדויק של הבעיה</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">💰</span>
                    </div>
                    <h4 className="font-bold mb-2">חיסכון</h4>
                    <p className="text-sm text-gray-600">מניעת נזקים מיותרים</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">✅</span>
                    </div>
                    <h4 className="font-bold mb-2">אחריות</h4>
                    <p className="text-sm text-gray-600">אחריות מלאה על העבודה</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: מחשבון חיסכון */}
        <section id="calculator" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מחשבון חיסכון - כמה אתם מפסידים מנזילות?
          </h2>
          <div className="max-w-3xl mx-auto bg-white rounded-xl p-6 shadow-md">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-4">
                  <label className="block text-gray-700 font-medium">
                    סוג הנזילה:
                    <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                      <option value="small">נזילה קטנה (טפטוף)</option>
                      <option value="medium">נזילה בינונית</option>
                      <option value="large">נזילה גדולה</option>
                    </select>
                  </label>
                  <label className="block text-gray-700 font-medium">
                    משך הנזילה (בימים):
                    <input
                      type="number"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      placeholder="30"
                      min="1"
                    />
                  </label>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                  חשב חיסכון
                </button>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תוצאות החישוב:</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">בזבוז מים משוער:</span>
                    <span className="font-bold text-blue-600">0 קוב</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">עלות כספית:</span>
                    <span className="font-bold text-blue-600">₪0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">השפעה סביבתית:</span>
                    <span className="font-bold text-green-600">0 kg CO2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: השוואת טכנולוגיות */}
        <section id="comparison" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    טכנולוגיה
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    יתרונות
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    חסרונות
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    דיוק
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">מצלמה תרמית</div>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>איתור מדויק</li>
                      <li>ללא הרס</li>
                      <li>תוצאות מיידיות</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>עלות גבוהה</li>
                      <li>דורש מומחיות</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      98%
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">גז חנקן</div>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>יעיל לצנרת נסתרת</li>
                      <li>מתאים לכל סוגי הצנרת</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>זמן ביצוע ארוך</li>
                      <li>עלות בינונית</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      90%
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">מערכת אקוסטית</div>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>זול יחסית</li>
                      <li>קל לשימוש</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>דיוק נמוך יותר</li>
                      <li>מושפע מרעשי רקע</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      75%
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: תקנים ותקנות */}
        <section id="standards" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            תקנים ותקנות באיתור נזילות מים
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* תקנות רשות המים */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  <span className="text-blue-600 ml-2">📋</span>
                  תקנות רשות המים
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: 'תקנה 8א - איתור נזילות',
                      content: 'חובת ביצוע בדיקת נזילות תקופתית במערכות מים משותפות בבניינים'
                    },
                    {
                      title: 'כללי תאגידי מים וביוב',
                      content: 'הנחיות לטיפול בנזילות וזיכויים בחשבון המים במקרה של נזילה סמויה'
                    },
                    {
                      title: 'תקן ישראלי 1205',
                      content: 'הוראות התקנה ותחזוקה של מערכות אינסטלציה ואיתור נזילות'
                    }
                  ].map((item, index) => (
                    <li key={index} className="border-b pb-4 last:border-0">
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.content}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* המלצות מקצועיות */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  <span className="text-green-600 ml-2">✓</span>
                  המלצות מקצועיות
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      title: 'תדירות בדיקות',
                      items: [
                        'בדיקה שנתית למבנים פרטיים',
                        'בדיקה חצי שנתית למבנים מסחריים',
                        'בדיקה רבעונית למבנים רבי קומות'
                      ]
                    },
                    {
                      title: 'ציוד נדרש לפי תקן',
                      items: [
                        'מכשור תרמי מאושר תקן ISO 6781',
                        'ציוד אקוסטי בתקן IEC 60651',
                        'מדי לחץ מכוילים לפי תקן ISO 17025'
                      ]
                    }
                  ].map((category, index) => (
                    <div key={index} className="border-b pb-4 last:border-0">
                      <h4 className="font-bold text-gray-900 mb-2">{category.title}</h4>
                      <ul className="space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-gray-600">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* תעודות ואישורים */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  <span className="text-blue-600 ml-2">🏆</span>
                  התעודות והאישורים שלנו
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: 'תקן ISO 9001', description: 'ניהול איכות' },
                    { title: 'הסמכת מכון התקנים', description: 'איתור נזילות' },
                    { title: 'רישיון משרד העבודה', description: 'עבודות אינסטלציה' },
                    { title: 'אישור בטיחות', description: 'עבודה בגובה' }
                  ].map((cert, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 text-center">
                      <h4 className="font-bold text-gray-900 mb-1">{cert.title}</h4>
                      <p className="text-sm text-gray-600">{cert.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: FAQ */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />

        <section id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                שאלות נפוצות
              </h2>
              <p className="text-lg text-gray-600">
                כל מה שרציתם לדעת על איתור נזילות בצנרת מים
              </p>
            </div>

            <div className="space-y-8">
              {/* קטגוריה: שאלות כלליות */}
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <span className="bg-blue-100 p-2 rounded-full">❓</span>
                  שאלות כלליות
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">כמה זמן לוקח לאתר נזילה בצנרת?</h4>
                    <p className="text-gray-600">
                      בממוצע, איתור נזילה אורך בין שעה לשעתיים, תלוי במורכבות המקרה ובגודל השטח. במקרים פשוטים יותר, האיתור יכול להסתיים בחצי שעה-שעה, ובמקרים מורכבים יותר עשוי להימשך עד 3 שעות.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">האם חייבים לשבור את הקיר כדי לאתר נזילה?</h4>
                    <p className="text-gray-600">
                      לא! אנו משתמשים בטכנולוגיה מתקדמת כמו מצלמות תרמיות וציוד אקוסטי שמאפשרים לנו לאתר נזילות ללא הרס. רק במקרים נדירים ומורכבים במיוחד, ולאחר שמוצו כל האפשרויות, נשקול פתיחה מינימלית של הקיר.
                    </p>
                  </div>
                </div>
              </div>

              {/* קטגוריה: עלויות וביטוח */}
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <span className="bg-blue-100 p-2 rounded-full">💰</span>
                  עלויות וביטוח
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">האם השירות מכוסה על ידי חברות ביטוח?</h4>
                    <p className="text-gray-600">
                      כן, ברוב המקרים חברות הביטוח מכסות את עלות איתור הנזילה במסגרת ביטוח הדירה. אנו עובדים עם כל חברות הביטוח המובילות ונסייע לכם בתהליך הגשת התביעה.
                    </p>
                    <ul className="mt-3 space-y-2">
                      <li className="flex items-center gap-2 text-gray-600">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>סיוע בהגשת תביעה לביטוח</span>
                      </li>
                      <li className="flex items-center gap-2 text-gray-600">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>עבודה מול כל חברות הביטוח</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">כמה עולה איתור נזילה?</h4>
                    <p className="text-gray-600">
                      העלות משתנה בהתאם למורכבות האיתור והיקף העבודה. אנו מציעים הערכת מחיר מדויקת לאחר בירור ראשוני של הבעיה. במקרים של ביטוח, ההשתתפות העצמית היא בדרך כלל בין 400-800 ש"ח.
                    </p>
                  </div>
                </div>
              </div>

              {/* קטגוריה: תהליך העבודה */}
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <span className="bg-blue-100 p-2 rounded-full">🔧</span>
                  תהליך העבודה
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">מה כולל תהליך איתור הנזילה?</h4>
                    <p className="text-gray-600 mb-4">
                      תהליך האיתור כולל מספר שלבים מקצועיים:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-gray-600">
                        <span className="text-blue-500 font-bold">1.</span>
                        <span>בדיקה ויזואלית ראשונית של האזור החשוד</span>
                      </li>
                      <li className="flex items-center gap-2 text-gray-600">
                        <span className="text-blue-500 font-bold">2.</span>
                        <span>שימוש במצלמה תרמית לאיתור הבעיה</span>
                      </li>
                      <li className="flex items-center gap-2 text-gray-600">
                        <span className="text-blue-500 font-bold">3.</span>
                        <span>בדיקת לחץ מים מקצועית</span>
                      </li>
                      <li className="flex items-center gap-2 text-gray-600">
                        <span className="text-blue-500 font-bold">4.</span>
                        <span>הכנת דוח מפורט עם המלצות לטיפול</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">כמה זמן לוקח להגיע לאחר הקריאה?</h4>
                    <p className="text-gray-600">
                      במקרים דחופים אנו מגיעים בחצי שעה-שעה. בכל מקרה אחר, נתאם את המועד המתאים ביום או למחרת.
                    </p>
                  </div>
                </div>
              </div>

              {/* קטגוריה: אחריות ושירות */}
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <span className="bg-blue-100 p-2 rounded-full">✅</span>
                  אחריות ושירות
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">האם אתם נותנים אחריות על העבודה?</h4>
                    <p className="text-gray-600">
                      כן, אנו מעניקים אחריות מלאה על עבודת האיתור. במקרה שהנזילה לא אותרה או שהתגלתה טעות באבחון, נחזור לבצע את העבודה ללא עלות נוספת.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">האם אתם עובדים בכל הארץ?</h4>
                    <p className="text-gray-600">
                      כן, אנו מספקים שירות בפריסה ארצית. יש לנו צוותים הפרוסים בכל רחבי הארץ, מה שמאפשר לנו להגיע במהירות לכל מקום.
                    </p>
                  </div>
                </div>
              </div>

              {/* כפתור יצירת קשר */}
              <div className="mt-12 text-center">
                <p className="text-gray-600 mb-4">לא מצאתם תשובה לשאלה שלכם?</p>
                <a href="#contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                  צרו קשר לקבלת מידע נוסף
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
