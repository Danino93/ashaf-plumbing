"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function NonDestructiveLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'non-destructive-leak-detection',
    name: 'איתור נזילות ללא הרס',
    description: 'שירות מקצועי לאיתור נזילות בשיטות מתקדמות ללא צורך בהרס. אנו משתמשים בטכנולוגיות חדישות כמו מצלמה תרמית, גז חנקן ומכשור אולטרסאונד לאיתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת.',
    shortDescription: 'שירות מקצועי לאיתור נזילות ללא הרס בשיטות מתקדמות',
    features: [
      'שימוש בטכנולוגיה מתקדמת',
      'איתור מדויק ללא הרס',
      'שירות מקצועי ואמין'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזק מיותר',
      'פתרון מהיר ויעיל'
    ],
    equipment: [
      'מצלמה תרמית',
      'גז חנקן',
      'מכשור אולטרסאונד'
    ],
    images: [
      {
        url: 'https://ashaf-d.com/images/non-destructive-leak-detection.jpg',
        alt: 'איתור נזילות ללא הרס עם ציוד מתקדם',
        width: 1200,
        height: 800
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'IL',
    description: 'שירות איתור נזילות ללא הרס בחיפה והסביבה, כולל הקריות, עכו, נהריה, כרמיאל וזכרון יעקב',
    coordinates: {
      latitude: 32.8184,
      longitude: 34.9885
    },
    neighborhoods: ['קריית אליעזר', 'הדר', 'כרמל', 'נווה שאנן'],
    nearbyAreas: ['קריות', 'עכו', 'נהריה', 'כרמיאל', 'זכרון יעקב']
  };

  const pageData = {
    seoData: {
      title: 'איתור נזילות ללא הרס | שיטות מתקדמות לאיתור נזילות | אשף האינסטלציה',
      description: 'שירות מקצועי לאיתור נזילות ללא הרס. שימוש בטכנולוגיות מתקדמות כמו מצלמה תרמית, גז חנקן ומכשור אולטרסאונד ✓ איתור מדויק ✓ ללא נזק לרכוש ✓ אחריות מלאה ✓ שירות 24/7',
      keywords: 'איתור נזילות ללא הרס, בדיקת נזילות ללא הרס, איתור נזילות מים ללא הרס, איתור נזילות בקירות ללא הרס, איתור נזילות מתחת לריצוף ללא הרס, מכשיר לאיתור נזילות ללא הרס, שיטות לאיתור נזילות ללא הרס',
      openGraph: {
        title: 'איתור נזילות ללא הרס | טכנולוגיה מתקדמת | אשף האינסטלציה',
        url: 'https://ashaf-d.com/leak-detection/non-destructive',
        description: 'שירות מקצועי לאיתור נזילות ללא הרס בשיטות מתקדמות. איתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת. הגעה מהירה 24/7 לכל אזור בצפון והמרכז.',
        image: 'https://ashaf-insta.co.il/images/non-destructive-leak-detection.jpg'
      },
      canonicalUrl: 'https://ashaf-d.com/leak-detection/non-destructive'
    },
    heroData: {
      title: 'איתור נזילות ללא הרס',
      subtitle: 'טכנולוגיה מתקדמת לאיתור נזילות',
      description: 'שירות מקצועי לאיתור נזילות בשיטות מתקדמות ללא צורך בהרס. אנו משתמשים בטכנולוגיות חדישות כמו מצלמה תרמית, גז חנקן ומכשור אולטרסאונד לאיתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת.',
      mainImage: {
        src: '/images/non-destructive-leak-detection.jpg',
        alt: 'איתור נזילות ללא הרס עם ציוד מתקדם'
      },
      breadcrumbs: [
        { label: 'דף הבית', href: '/' },
        { label: 'איתור נזילות', href: '/leak-detection' },
        { label: 'איתור נזילות ללא הרס', href: '/leak-detection/non-destructive' }
      ]
    },
    expertData: {
      title: 'למה לבחור בשיטת איתור נזילות ללא הרס?',
      subtitle: 'היתרונות של איתור נזילות ללא הרס',
      description: 'שיטת איתור הנזילות ללא הרס מאפשרת לנו לאתר במדויק את מקור הנזילה מבלי לגרום נזק לרכוש שלכם. אנו משתמשים בטכנולוגיות מתקדמות שמספקות תוצאות מדויקות ומהירות.',
      image: {
        src: '/images/leak-detection-expert.jpg',
        alt: 'מומחה איתור נזילות עם ציוד מתקדם'
      },
      features: [
        'חיסכון בעלויות תיקון',
        'איתור מדויק ומהיר',
        'שמירה על שלמות המבנה'
      ],
      benefits: [
        'מניעת נזק מיותר',
        'חיסכון בזמן ובכסף',
        'פתרון מקצועי ואמין'
      ]
    },
    navigationData: [
      { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
      { id: 'benefits', label: 'יתרונות', href: '#benefits' },
      { id: 'process', label: 'תהליך העבודה', href: '#process' },
      { id: 'pricing', label: 'מחירים', href: '#pricing' },
      { id: 'service-areas', label: 'אזורי שירות', href: '#service-areas' },
      { id: 'methods-comparison', label: 'השוואת שיטות', href: '#methods-comparison' },
      { id: 'laws', label: 'חוקים ותקנות', href: '#laws' },
      { id: 'prevention', label: 'מניעה ותחזוקה', href: '#prevention' },
      { id: 'tips', label: 'טיפים לזיהוי', href: '#tips' },
      { id: 'research', label: 'מחקרים ונתונים', href: '#research' },
      { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
    ],
    mainTitleData: {
      title: 'איתור נזילות ללא הרס',
      subtitle: 'פתרון מקצועי ומתקדם לאיתור נזילות',
      description: 'שירות מקצועי לאיתור נזילות בשיטות מתקדמות ללא צורך בהרס. אנו משתמשים בטכנולוגיות חדישות כמו מצלמה תרמית, גז חנקן ומכשור אולטרסאונד לאיתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת.'
    },
    serviceInfo,
    cityInfo
  };

  return (
    <LeakDetectionLayout {...pageData}>
      {/* Technology Section */}
      <article id="technology" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              הטכנולוגיות המתקדמות שלנו לאיתור נזילות ללא הרס
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              אנו משקיעים בטכנולוגיות החדישות ביותר כדי להבטיח איתור מדויק של נזילות ללא צורך בהרס או פגיעה במבנה
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center gap-3">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                סטטיסטיקות מדאיגות
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">85%</span>
                </div>
                  <div>
                    <p className="text-gray-600 text-lg">מנזקי המים בבתים נגרמים מנזילות שלא אותרו בזמן</p>
                    <p className="text-sm text-blue-600 mt-1">מקור: מחקר של מכון התקנים הישראלי, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">40%</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-lg">מהדירות בישראל סובלות מנזילות כלשהן</p>
                    <p className="text-sm text-blue-600 mt-1">מקור: סקר הלשכה המרכזית לסטטיסטיקה, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">₪15K</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-lg">עלות ממוצעת לתיקון נזקי נזילה שלא אותרה בזמן</p>
                    <p className="text-sm text-blue-600 mt-1">מקור: סקר חברות הביטוח בישראל, 2023</p>
                </div>
              </div>
            </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center gap-3">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                השפעות ארוכות טווח
              </h3>
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">ירידת ערך הנכס</h4>
                  <p className="text-gray-600">נזילות לא מטופלות מובילות לירידה של עד 25% בערך הנכס</p>
                      <p className="text-sm text-blue-600 mt-1">מקור: איגוד השמאים בישראל</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">בעיות בריאותיות</h4>
                      <p className="text-gray-600">90% מבעיות העובש והרטיבות בבתים נגרמות מנזילות סמויות</p>
                      <p className="text-sm text-blue-600 mt-1">מקור: משרד הבריאות, 2023</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">חיסכון בעלויות</h4>
                      <p className="text-gray-600">איתור מוקדם מוריד את עלויות התיקון ב-70% בממוצע</p>
                      <p className="text-sm text-blue-600 mt-1">מקור: התאחדות הקבלנים והבונים בישראל</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">מחקר השוואתי: שיטות איתור נזילות</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-lg">שיטות הרסניות</h4>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    עלות גבוהה לתיקונים
                </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                    זמן תיקון ארוך
                </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    נזק למבנה
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md transform translate-y-4">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  </div>
                  <h4 className="font-bold text-lg">שיטות לא הרסניות</h4>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    חיסכון של 70% בעלויות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    איתור מהיר ומדויק
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    שמירה על שלמות המבנה
                </li>
              </ul>
            </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-lg">המתנה ללא טיפול</h4>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    נזק מצטבר לרכוש
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    בזבוז מים וכסף
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    סיכון בריאותי
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Methods Comparison Section */}
      <article id="methods-comparison" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">השוואת שיטות איתור נזילות</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-xl shadow-lg">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right border-b">שיטת איתור</th>
                  <th className="p-4 text-right border-b">יתרונות</th>
                  <th className="p-4 text-right border-b">חסרונות</th>
                  <th className="p-4 text-right border-b">מתאים במיוחד ל</th>
                  <th className="p-4 text-right border-b">דיוק</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b font-bold">מצלמה תרמית</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside">
                      <li>איתור מדויק</li>
                      <li>ללא הרס</li>
                      <li>תוצאות מיידיות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside">
                      <li>מחיר גבוה יחסית</li>
                      <li>דורש מומחיות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">נזילות בקירות ומתחת לריצוף</td>
                  <td className="p-4 border-b text-green-600 font-bold">98%</td>
                </tr>
                <tr>
                  <td className="p-4 border-b font-bold">גז חנקן</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside">
                      <li>יעיל לצנרת</li>
                      <li>מדויק מאוד</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside">
                      <li>זמן ביצוע ארוך</li>
                      <li>מוגבל לסוגי צנרת</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">נזילות בצנרת מים</td>
                  <td className="p-4 border-b text-green-600 font-bold">95%</td>
                </tr>
                <tr>
                  <td className="p-4 border-b font-bold">אולטרסאונד</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside">
                      <li>לא פולשני</li>
                      <li>מהיר לביצוע</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside">
                      <li>רגיש לרעשי רקע</li>
                      <li>דיוק תלוי בנגישות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">נזילות בצנרת לחץ</td>
                  <td className="p-4 border-b text-green-600 font-bold">90%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </article>

      {/* Laws and Regulations Section */}
      <article id="laws" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">חוקים ותקנות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-blue-800">תקנים ישראליים</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">תקן 1205</h4>
                    <p className="text-gray-600">תקן ישראלי למערכות שרברבות ובדיקתן</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">תקן 4476</h4>
                    <p className="text-gray-600">תקן לבדיקות אטימות בצנרת מים</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-blue-800">זכויות דיירים</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600">זכות לקבלת דוח מפורט על ממצאי הבדיקה</p>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600">אחריות על עבודות איתור למשך 12 חודשים</p>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600">זכות לקבלת הצעת מחיר מפורטת מראש</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Prevention and Maintenance Section */}
      <article id="prevention" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">מניעה וטיפים לתחזוקה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-lg">
              <div className="mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">בדיקות תקופתיות</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  בדיקת לחץ מים כל 6 חודשים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  סריקה תרמית שנתית
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  בדיקת אטימות ברזים
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-lg">
              <div className="mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">תחזוקה שוטפת</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  ניקוי קבוע של מסננים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  בדיקת תקינות אטמים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  טיפול מונע באבנית
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-lg">
              <div className="mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">סימנים מקדימים</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  שינויים בלחץ המים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  רעשים חריגים בצנרת
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  חשבון מים גבוה
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-blue-100 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">רשימת מעקב חודשית מומלצת</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2">שבוע ראשון:</h4>
                <ul className="list-disc list-inside text-gray-600">
                  <li>בדיקת מונה מים ורישום קריאה</li>
                  <li>בדיקה ויזואלית של ברזים וצינורות גלויים</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2">שבוע שני:</h4>
                <ul className="list-disc list-inside text-gray-600">
                  <li>בדיקת לחץ מים בברזים מרכזיים</li>
                  <li>ניקוי מסננים בברזים</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Environmental Impact Section */}
      <article id="environmental-impact" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">השפעות סביבתיות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-6 text-green-800">חיסכון במשאבים</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">חיסכון במים</h4>
                    <p className="text-gray-600">איתור מוקדם של נזילות יכול לחסוך אלפי ליטרים של מים בשנה</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">חיסכון באנרגיה</h4>
                    <p className="text-gray-600">הפחתת הצורך בשאיבת מים ותיקונים מיותרים</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-6 text-green-800">מניעת נזקים סביבתיים</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">מניעת זיהום קרקע</h4>
                    <p className="text-gray-600">איתור מוקדם מונע חלחול מים מזוהמים לקרקע</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">הפחתת פסולת בניין</h4>
                    <p className="text-gray-600">שיטות ללא הרס מונעות צורך בשיפוצים מיותרים</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-green-100 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 text-green-800">השפעה על הסביבה במספרים</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">1,000</div>
                <p className="text-gray-600">ליטרים של מים נחסכים בממוצע בחודש</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">50%</div>
                <p className="text-gray-600">פחות פסולת בניין בהשוואה לשיטות מסורתיות</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">30%</div>
                <p className="text-gray-600">חיסכון באנרגיה בתיקון נזילות</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Professional Information Section */}
      <article id="professional-info" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">מידע לבעלי מקצוע</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-6 text-blue-800">מפרט טכני</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <h4 className="font-bold">מצלמה תרמית FLIR E75</h4>
                    <p className="text-gray-600">רזולוציה: 320x240, רגישות תרמית: &lt;0.03°C</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <h4 className="font-bold">מכשיר אולטרסאונד</h4>
                    <p className="text-gray-600">תדר: 40kHz, רגישות: -80dB</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-6 text-blue-800">הכשרות והסמכות</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="font-bold">הסמכת ITC רמה 1</h4>
                    <p className="text-gray-600">הסמכה בינלאומית לצילום תרמי</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="font-bold">תעודת מקצוע ממשרד העבודה</h4>
                    <p className="text-gray-600">הסמכה רשמית באיתור נזילות</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">שיתופי פעולה מקצועיים</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <p className="text-gray-600">קבלני משנה מוסמכים</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
                <p className="text-gray-600">חברות ביטוח בשיתוף פעולה</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
                <p className="text-gray-600">פרויקטים מוצלחים</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Benefits Section */}
      <article id="benefits" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              היתרונות של איתור נזילות ללא הרס
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              שיטות האיתור המתקדמות שלנו מציעות יתרונות משמעותיים בהשוואה לשיטות המסורתיות
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">חיסכון משמעותי</h3>
                  <p className="text-gray-600">חיסכון של עד 70% בעלויות התיקון</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">מניעת הרס מיותר</p>
                    <p className="text-gray-600 text-sm">אין צורך בפירוק קירות או ריצוף</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">חיסכון בעלויות שיפוץ</p>
                    <p className="text-gray-600 text-sm">ללא צורך בתיקונים קוסמטיים</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">חיסכון בזמן</p>
                    <p className="text-gray-600 text-sm">איתור מהיר ומדויק של הנזילה</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">דיוק מרבי</h3>
                  <p className="text-gray-600">דיוק של 98% באיתור נזילות</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">טכנולוגיה מתקדמת</p>
                    <p className="text-gray-600 text-sm">שימוש בציוד המתקדם ביותר בשוק</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">צוות מקצועי ומיומן</p>
                    <p className="text-gray-600 text-sm">טכנאים מוסמכים עם ניסיון רב</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">תוצאות מוכחות</p>
                    <p className="text-gray-600 text-sm">אלפי לקוחות מרוצים</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">שקט נפשי מלא</h3>
                  <p className="text-gray-600">שירות מקצועי עם אחריות מלאה</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">אחריות מלאה</p>
                    <p className="text-gray-600 text-sm">12 חודשי אחריות על האיתור</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">שירות 24/7</p>
                    <p className="text-gray-600 text-sm">זמינות מלאה לקריאות חירום</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-bold">שקיפות מלאה</p>
                    <p className="text-gray-600 text-sm">דוח מפורט והסבר על כל ממצא</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">70%</div>
                <p className="text-gray-600">חיסכון בעלויות</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                <p className="text-gray-600">דיוק באיתור</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                <p className="text-gray-600">זמינות לקריאות</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
                <p className="text-gray-600">חודשי אחריות</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Process Section */}
      <article id="process" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">תהליך העבודה שלנו</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">1</div>
              <div>
                <h3 className="text-xl font-bold">אבחון ראשוני</h3>
                <p className="text-gray-600">ביצוע סקירה ראשונית של האזור החשוד לנזילה והבנת הבעיה</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">2</div>
              <div>
                <h3 className="text-xl font-bold">בחירת הטכנולוגיה המתאימה</h3>
                <p className="text-gray-600">התאמת הטכנולוגיה המתאימה ביותר לסוג הנזילה ומיקומה</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">3</div>
              <div>
                <h3 className="text-xl font-bold">איתור מדויק</h3>
                <p className="text-gray-600">שימוש בטכנולוגיה הנבחרת לאיתור מדויק של מיקום הנזילה</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">4</div>
              <div>
                <h3 className="text-xl font-bold">דוח מפורט והמלצות</h3>
                <p className="text-gray-600">הכנת דוח מפורט עם ממצאים והמלצות לתיקון</p>
              </div>
            </div>
          </div>
        </div>
      </article>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


      {/* FAQ Section */}
      <article id="faq" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">שאלות נפוצות על איתור נזילות ללא הרס</h2>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-3">כמה זמן לוקח לאתר נזילה?</h3>
              <p className="text-gray-600">זמן האיתור תלוי בגודל השטח ומורכבות הנזילה. ברוב המקרים, תהליך האיתור נמשך בין שעה לשעתיים. במקרים מורכבים יותר, ייתכן שיידרש זמן נוסף לסריקה מקיפה ומדויקת.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-3">האם השיטה באמת לא הורסת את הקירות?</h3>
              <p className="text-gray-600">כן! השיטות שלנו מבוססות על טכנולוגיות מתקדמות שמאפשרות לנו לאתר נזילות מבלי לפגוע במבנה. אנו משתמשים במצלמות תרמיות, גז חנקן ומכשור אולטרסאונד שמזהים את הנזילה ללא צורך בהרס.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-3">מה העלות של איתור נזילות ללא הרס?</h3>
              <p className="text-gray-600">העלות משתנה בהתאם לסוג הנזילה, מיקומה ומורכבות האיתור. אנו מציעים הצעת מחיר מדויקת לאחר הערכה ראשונית של המצב. חשוב לזכור שאיתור ללא הרס חוסך עלויות משמעותיות של תיקוני נזקי הרס וחציבות.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-3">האם אתם נותנים אחריות על האיתור?</h3>
              <p className="text-gray-600">בהחלט! אנו מספקים אחריות מלאה על דיוק האיתור. במקרה הנדיר שהנזילה לא אותרה במדויק, נחזור לבצע איתור חוזר ללא עלות נוספת.</p>
            </div>
          </div>
        </div>
      </article>

      {/* Common Problems Section */}
      <article id="common-problems" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">בעיות נפוצות שאנחנו פותרים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">נזילות מתחת לריצוף</h3>
              </div>
              <p className="text-gray-600">נזילות תת-רצפתיות יכולות לגרום לנזק משמעותי ליסודות הבית. אנו מאתרים אותן במדויק ללא צורך בפירוק הריצוף.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">נזילות בקירות</h3>
              </div>
              <p className="text-gray-600">נזילות בקירות יכולות לגרום לעובש, רטיבות ונזקים מבניים. אנו מאתרים את מקור הנזילה במדויק ללא צורך בהרס הקיר.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">נזילות בצנרת הבניין</h3>
              </div>
              <p className="text-gray-600">נזילות בצנרת ראשית יכולות להשפיע על כל הדיירים. אנו מאתרים נזילות בצנרת משותפת במהירות וביעילות.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">נזילות סמויות</h3>
              </div>
              <p className="text-gray-600">נזילות שלא נראות לעין יכולות להתפתח לנזקים חמורים. אנו מזהים נזילות סמויות בשלב מוקדם ומונעים נזק נרחב.</p>
            </div>
          </div>
        </div>
      </article>

      {/* Tips Section */}
      <article id="tips" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-6">טיפים לזיהוי מוקדם של נזילות</h2>
          <div className="bg-blue-50 rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4">סימנים לנזילות בקירות:</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    כתמי רטיבות או עובש
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    התקלפות צבע או טפט
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    ריח של עובש או רטיבות
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">סימנים לנזילות ברצפה:</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    רצפה חמה או קרה באופן חריג
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    סדקים או התרוממות של הריצוף
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    רעשי מים זורמים כשאין שימוש במים
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-8 p-4 bg-blue-100 rounded-lg">
              <p className="text-blue-800 font-medium">
                טיפ חשוב: אם זיהיתם אחד או יותר מהסימנים הללו, מומלץ להזמין בדיקה מקצועית בהקדם למניעת נזקים נרחבים יותר.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Emergency Section */}
      <article id="emergency" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <div className="bg-red-50 rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-red-800">שירות חירום 24/7</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-red-700">מתי צריך שירות חירום?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    הצפה פעילה בבית
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    חשד לנזילה בצנרת ראשית
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    נזילה שמסכנת את המבנה
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4 text-red-700">התקשרו עכשיו לשירות חירום</h3>
                <p className="text-gray-600 mb-4">צוות המומחים שלנו זמין 24/7 לכל מקרה חירום</p>
                <a href="tel:+972524516082" className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  052-4516082
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Research and Data Section */}
      <article id="research" className="mb-16">
        <div className="prose prose-lg max-w-none">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              מחקרים ונתונים על נזקי נזילות
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              מחקרים מראים שאיתור מוקדם של נזילות יכול למנוע נזקים משמעותיים לרכוש ולחסוך עשרות אלפי שקלים בתיקונים
            </p>
                  </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center gap-3">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                סטטיסטיקות מדאיגות
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">85%</span>
                </div>
                  <div>
                    <p className="text-gray-600 text-lg">מנזקי המים בבתים נגרמים מנזילות שלא אותרו בזמן</p>
                    <p className="text-sm text-blue-600 mt-1">מקור: מחקר של מכון התקנים הישראלי, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">40%</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-lg">מהדירות בישראל סובלות מנזילות כלשהן</p>
                    <p className="text-sm text-blue-600 mt-1">מקור: סקר הלשכה המרכזית לסטטיסטיקה, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">₪15K</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-lg">עלות ממוצעת לתיקון נזקי נזילה שלא אותרה בזמן</p>
                    <p className="text-sm text-blue-600 mt-1">מקור: סקר חברות הביטוח בישראל, 2023</p>
                </div>
              </div>
            </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center gap-3">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                השפעות ארוכות טווח
              </h3>
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">ירידת ערך הנכס</h4>
                  <p className="text-gray-600">נזילות לא מטופלות מובילות לירידה של עד 25% בערך הנכס</p>
                      <p className="text-sm text-blue-600 mt-1">מקור: איגוד השמאים בישראל</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">בעיות בריאותיות</h4>
                      <p className="text-gray-600">90% מבעיות העובש והרטיבות בבתים נגרמות מנזילות סמויות</p>
                      <p className="text-sm text-blue-600 mt-1">מקור: משרד הבריאות, 2023</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">חיסכון בעלויות</h4>
                      <p className="text-gray-600">איתור מוקדם מוריד את עלויות התיקון ב-70% בממוצע</p>
                      <p className="text-sm text-blue-600 mt-1">מקור: התאחדות הקבלנים והבונים בישראל</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">מחקר השוואתי: שיטות איתור נזילות</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-lg">שיטות הרסניות</h4>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    עלות גבוהה לתיקונים
                </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                    זמן תיקון ארוך
                </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    נזק למבנה
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md transform translate-y-4">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  </div>
                  <h4 className="font-bold text-lg">שיטות לא הרסניות</h4>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    חיסכון של 70% בעלויות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    איתור מהיר ומדויק
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    שמירה על שלמות המבנה
                </li>
              </ul>
            </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-lg">המתנה ללא טיפול</h4>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    נזק מצטבר לרכוש
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    בזבוז מים וכסף
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    סיכון בריאותי
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>
    </LeakDetectionLayout>
  );
}
