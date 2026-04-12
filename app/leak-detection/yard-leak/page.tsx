"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function YardLeakDetectionPage() {
  // SEO Data
  const seoData = {
    title: 'איתור נזילות בחצר | מומחים לאיתור נזילות מים בגינה | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות בחצר ובגינה. מומחים באיתור נזילות תת קרקעיות ונזילות מים בחצר הבית ✓ ציוד מתקדם ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים',
    keywords: 'איתור נזילות בחצר, איתור נזילות מים בגינה, בדיקת נזילות בחצר, נזילות מים בחצר הבית, איתור נזילות תת קרקעיות, איתור נזילות בגינה, מכשיר לאיתור נזילה בחצר',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/yard-leak',
    openGraph: {
      title: 'איתור נזילות בחצר - שירות מקצועי עם ציוד מתקדם | אשף האינסטלציה',
      description: 'מומחים באיתור נזילות בחצר ובגינה. שימוש בטכנולוגיה מתקדמת לאיתור מדויק של נזילות תת קרקעיות. שירות מהיר, מקצועי ואמין.',
      image: '/images/yard-leak-detection.jpg',
      url: 'https://ashaf-d.com/leak-detection/yard-leak'
    }
  };

  const serviceInfo: ServiceInfo = {
    id: 'yard-leak',
    name: 'איתור נזילות בחצר',
    shortDescription: 'שירות מקצועי לאיתור נזילות מים בחצר ובגינה באמצעות ציוד מתקדם וטכנולוגיה חדישה',
    description: 'שירות מקצועי ומקיף לאיתור נזילות בחצר ובגינה, המשלב טכנולוגיה מתקדמת וצוות מומחים מנוסה. אנו מספקים פתרונות מדויקים ומהירים לכל סוגי הנזילות בחצר, תוך שימוש במצלמות תרמיות וציוד מתקדם לאיתור נזילות תת קרקעיות. השירות שלנו מבטיח איתור מדויק של הנזילה ללא צורך בהרס מיותר.',
    images: [
      {
        url: '/images/yard-leak-detection.jpg',
        alt: 'איתור נזילות בחצר',
        width: 1200,
        height: 800
      },
      {
        url: '/images/yard-inspection.jpg',
        alt: 'בדיקת נזילות בגינה',
        width: 1200,
        height: 800
      },
      {
        url: '/images/yard-leak-equipment.jpg',
        alt: 'ציוד מתקדם לאיתור נזילות בחצר',
        width: 1200,
        height: 800
      }
    ],
    features: [
      'איתור נזילות תת קרקעיות',
      'בדיקת מערכות השקיה',
      'צילום תרמי לאיתור נזילות',
      'מתן דוח מפורט ופתרונות'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזקי רטיבות',
      'שמירה על הגינה',
      'פתרון מהיר ויעיל'
    ],
    equipment: [
      'מצלמה תרמית FLIR',
      'מכשירי בדיקת לחץ',
      'ציוד אקוסטי לאיתור נזילות',
      'מערכת צילום תת קרקעית'
    ]
  };

  const cityInfo: CityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'צפון',
    description: 'שירות איתור נזילות בחצר בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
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
    title: 'איתור נזילות בחצר',
    subtitle: 'מומחים לאיתור נזילות מים בגינה',
    description: 'שירות מקצועי לאיתור נזילות בחצר עם ציוד מתקדם וצוות מנוסה. איתור מדויק של נזילות תת קרקעיות ללא הרס מיותר.',
    mainImage: {
      src: '/images/yard-leak-detection.jpg',
      alt: 'איתור נזילות בחצר עם ציוד מתקדם'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות בחצר', href: '/leak-detection/yard-leak' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בחצר',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור נזילות בחצר, כולל מצלמה תרמית, מכשור אקוסטי וציוד מתקדם לאיתור נזילות תת קרקעיות.',
    image: {
      src: '/images/yard-leak-expert.jpg',
      alt: 'מומחה לאיתור נזילות בחצר בפעולה'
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

  // Navigation Data
  const navigationData = [
    { id: 'signs', label: 'סימני נזילה', href: '#signs' },
    { id: 'advanced-tech', label: 'טכנולוגיה', href: '#advanced-tech' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'tech', label: 'הציוד שלנו', href: '#tech' },
    { id: 'savings', label: 'חיסכון כלכלי', href: '#savings' },
    { id: 'prevention', label: 'מדריך מניעה', href: '#prevention' },
    { id: 'methods', label: 'השוואת שיטות', href: '#methods' },
    { id: 'insurance', label: 'אחריות וביטוח', href: '#insurance' },
    { id: 'seasonal', label: 'נזילות לפי עונות', href: '#seasonal' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <div className="space-y-12">
        {/* Signs Section */}
        <section id="signs" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איך מזהים נזילות מים בחצר?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים לנזילה בחצר:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שקיעות באדמה או בריצוף</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אזורים רטובים בלתי מוסברים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צמחייה ירוקה במיוחד באזור מסוים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ירידה בלחץ המים</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">נזקים אפשריים:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בזבוז מים וכסף</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>נזק ליסודות הבית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>פגיעה בצמחייה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התפתחות עובש ופטריות</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Advanced Technology Section */}
        <section id="advanced-tech" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            טכנולוגיה מתקדמת לאיתור נזילות בחצר
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="mb-6">
                <span className="inline-block p-3 bg-white rounded-lg shadow-sm mb-4">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-gray-900">מצלמה תרמית מתקדמת</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span className="text-gray-600">דיוק של 0.05°C</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span className="text-gray-600">זיהוי נזילות ללא חפירה</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span className="text-gray-600">מיפוי תרמי מדויק</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="mb-6">
                <span className="inline-block p-3 bg-white rounded-lg shadow-sm mb-4">
                  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M12 9.5l3-3 3 3M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-gray-900">מערכת אקוסטית חכמה</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  <span className="text-gray-600">זיהוי קולי של נזילות</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  <span className="text-gray-600">סינון רעשי רקע</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  <span className="text-gray-600">איתור מדויק בעומק</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="mb-6">
                <span className="inline-block p-3 bg-white rounded-lg shadow-sm mb-4">
                  <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-gray-900">מיפוי דיגיטלי</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                  <span className="text-gray-600">מיפוי תלת מימדי</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                  <span className="text-gray-600">תיעוד דיגיטלי מלא</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                  <span className="text-gray-600">ניתוח נתונים מתקדם</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">יתרונות השימוש בטכנולוגיה מתקדמת</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <span className="text-gray-700">חיסכון משמעותי בזמן ועלויות</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </span>
                  <span className="text-gray-700">מניעת נזק מיותר לתשתיות</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-700">מיפוי תלת מימדי</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </span>
                  <span className="text-gray-700">פתרון מהיר ויעיל</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תהליך איתור נזילות בחצר
          </h2>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "בדיקה ראשונית",
                content: "סקירה מקיפה של החצר וזיהוי סימנים לנזילה",
                icon: "🔍"
              },
              {
                step: "2",
                title: "שימוש בציוד מתקדם",
                content: "איתור מדויק באמצעות מצלמה תרמית וציוד אקוסטי",
                icon: "📱"
              },
              {
                step: "3",
                title: "מיפוי הנזילה",
                content: "סימון מדויק של מיקום הנזילה וקביעת דרכי טיפול",
                icon: "📍"
              },
              {
                step: "4",
                title: "הצעת פתרונות",
                content: "המלצות מקצועיות לתיקון הנזילה ומניעת הישנותה",
                icon: "💡"
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {phase.step}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{phase.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900">{phase.title}</h3>
                  </div>
                  <p className="text-gray-600">{phase.content}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section id="tech" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הטכנולוגיה שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית מתקדמת</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות ללא חפירה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דיוק של 0.05°C</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">ציוד אקוסטי מתקדם</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>זיהוי רעשי נזילות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור מדויק של מיקום הנזילה</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


        {/* FAQ Section */}
        <section id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "כמה זמן לוקח לאתר נזילה בחצר?",
                a: "בדרך כלל, איתור נזילה בחצר אורך בין שעה לשעתיים, תלוי בגודל השטח ומורכבות הנזילה."
              },
              {
                q: "האם חייבים לחפור בחצר?",
                a: "לא בהכרח. באמצעות הציוד המתקדם שלנו, ברוב המקרים נוכל לאתר את הנזילה ללא חפירה מיותרת."
              },
              {
                q: "מה העלות של איתור נזילה בחצר?",
                a: "העלות משתנה בהתאם לגודל השטח ומורכבות הבעיה. אנו מציעים הערכת מחיר ללא התחייבות."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Economic Savings Section */}
        <section id="savings" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            חיסכון כלכלי באיתור נזילות בחצר
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מחשבון חיסכון במים</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">נזילה קטנה</h4>
                  <p className="text-gray-600">כ-20 ליטר ביום</p>
                  <p className="text-blue-600 font-bold">חיסכון שנתי: ₪1,200</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">נזילה בינונית</h4>
                  <p className="text-gray-600">כ-100 ליטר ביום</p>
                  <p className="text-blue-600 font-bold">חיסכון שנתי: ₪6,000</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">נזילה גדולה</h4>
                  <p className="text-gray-600">כ-500 ליטר ביום</p>
                  <p className="text-blue-600 font-bold">חיסכון שנתי: ₪30,000</p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">השוואת עלויות</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl">
                    ₪
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">איתור מוקדם</h4>
                    <p className="text-gray-600">₪500-1,500</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl">
                    ₪₪
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">נזק מתמשך</h4>
                    <p className="text-gray-600">₪5,000-50,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prevention Guide Section */}
        <section id="prevention" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך למניעת נזילות בחצר
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקות תקופתיות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת לחץ מים חודשית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סיור בחצר אחת לשבוע</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת מד מים תקופתית</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תחזוקה מונעת</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ניקוז תקין</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת אטמים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיזוק חיבורים</span>
                </li>
              </ul>
            </div>
            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים מקצועיים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התקנת ווסת לחץ</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש בחומרים איכותיים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תיעוד מיקום צנרת</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Methods Comparison Section */}
        <section id="methods" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות איתור נזילות
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4 text-right font-bold text-gray-900">שיטה</th>
                  <th className="p-4 text-right font-bold text-gray-900">יתרונות</th>
                  <th className="p-4 text-right font-bold text-gray-900">חסרונות</th>
                  <th className="p-4 text-right font-bold text-gray-900">מתי מומלץ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4">
                    <div className="font-bold text-gray-900">מצלמה תרמית</div>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside text-gray-600">
                      <li>איתור מדויק</li>
                      <li>ללא הרס</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside text-gray-600">
                      <li>מחיר גבוה</li>
                      <li>מוגבל בעומק</li>
                    </ul>
                  </td>
                  <td className="p-4 text-gray-600">
                    נזילות קרובות לפני השטח
                  </td>
                </tr>
                <tr>
                  <td className="p-4">
                    <div className="font-bold text-gray-900">בדיקת גז</div>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside text-gray-600">
                      <li>יעיל לעומק</li>
                      <li>מדויק מאוד</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside text-gray-600">
                      <li>זמן ארוך</li>
                      <li>עלות גבוהה</li>
                    </ul>
                  </td>
                  <td className="p-4 text-gray-600">
                    נזילות עמוקות
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Professional Info Section */}
        <section id="pro-info" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מידע לגננים ואנשי מקצוע
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מידע טכני</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">מפרט טכני מלא</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• רגישות תרמית: 0.05°C</li>
                    <li>• טווח מדידה: עד 3 מטר עומק</li>
                    <li>• דיוק מיקום: ±5 ס"מ</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">פרוטוקול בדיקה</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>1. סריקה ראשונית</li>
                    <li>2. מיפוי נקודות חשודות</li>
                    <li>3. בדיקה מעמיקה</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">שיתופי פעולה מקצועיים</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">יתרונות לאנשי מקצוע</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• מחירים מיוחדים</li>
                    <li>• תמיכה טכנית</li>
                    <li>• הדרכות מקצועיות</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">שירותים נלווים</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• ייעוץ מקצועי</li>
                    <li>• תכנון מערכות</li>
                    <li>• פתרונות מותאמים</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Insurance Section */}
        <section id="insurance" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אחריות וביטוח
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">כיסוי ביטוחי</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ביטוח צד ג'</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ביטוח אחריות מקצועית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כיסוי נזקי רכוש</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תנאי אחריות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אחריות מלאה על האיתור</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התחייבות לדיוק</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ערבות לעבודה</span>
                </li>
              </ul>
            </div>
            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תהליך תביעה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ליווי מלא בתהליך</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תיעוד מקצועי</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סיוע בהגשת מסמכים</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Seasonal Issues Section */}
        <section id="seasonal" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            נזילות לפי עונות
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">חורף</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">בעיות נפוצות</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• סדקים מקור</li>
                    <li>• נזקי גשם</li>
                    <li>• קפיאת צנרת</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">טיפים</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• בידוד צנרת</li>
                    <li>• ניקוז תקין</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">אביב</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">בעיות נפוצות</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• נזקי שורשים</li>
                    <li>• לחץ מים משתנה</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">טיפים</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• בדיקת מערכת השקיה</li>
                    <li>• ניקוי מסננים</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">קיץ</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">בעיות נפוצות</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• התייבשות אטמים</li>
                    <li>• עומס על המערכת</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">טיפים</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• בדיקת לחץ</li>
                    <li>• תחזוקת ברזים</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-orange-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">סתיו</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">בעיות נפוצות</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• סתימות מעלים</li>
                    <li>• שינויי טמפרטורה</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">טיפים</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• ניקוי מרזבים</li>
                    <li>• הכנה לחורף</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
