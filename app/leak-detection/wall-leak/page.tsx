"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function WallLeakDetectionPage() {
  // SEO Data
  const seoData = {
    title: 'איתור נזילות בקירות | מומחים לאיתור רטיבות בקירות | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות בקירות ✓ מכשור מתקדם לגילוי רטיבות ✓ איתור מקור הנזילה ללא הרס ✓ פתרון מהיר לבעיות עובש ורטיבות ✓ מחירים הוגנים ✓ התחייבות לתוצאות',
    keywords: 'איתור נזילות בקירות, בדיקת רטיבות בקירות, איתור נזילות מים בקירות, גילוי נזילות בקירות, בדיקת עובש בקירות, מכשיר לאיתור נזילות בקירות, חברה לאיתור נזילות בקירות',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/wall-leak',
    openGraph: {
      title: 'איתור נזילות בקירות - שירות מקצועי עם מכשור מתקדם',
      description: 'שירות מקצועי לאיתור נזילות בקירות. צוות מומחים עם מכשור מתקדם לגילוי רטיבות ועובש. איתור מדויק של מקור הנזילה ללא הרס. התקשרו עכשיו!',
      url: 'https://ashaf-d.com/leak-detection/wall-leak',
      image: '/images/wall-leak-detection.jpg'

    }
  };

  const serviceInfo: ServiceInfo = {
    id: 'wall-leak-detection',
    name: 'איתור נזילות בקירות',
    shortDescription: 'שירות מקצועי לאיתור נזילות בקירות באמצעות מכשור מתקדם וצוות מומחים',
    description: 'שירות מקצועי ומקיף לאיתור נזילות בקירות. הצוות שלנו משתמש במכשור מתקדם כמו מצלמה תרמית FLIR ומכשירי גילוי רטיבות לאיתור מדויק של מקור הנזילה, ללא צורך בהרס מיותר. אנו מספקים פתרון מהיר ומקצועי לבעיות רטיבות ועובש, תוך שמירה על המבנה ובריאות הדיירים.',
    features: [
      'איתור מדויק של נזילות מים בקירות',
      'שימוש במצלמה תרמית FLIR',
      'בדיקה ללא הרס',
      'איתור מקור הרטיבות',
      'טיפול בבעיות עובש'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזק מבני',
      'פתרון מהיר ומקצועי',
      'שמירה על בריאות הדיירים'
    ],
    equipment: [
      'מצלמה תרמית FLIR',
      'מד לחות דיגיטלי',
      'ציוד לאיתור נזילות מתקדם'
    ],
    images: [
      {
        url: '/images/wall-leak-detection-hero.jpg',
        width: 1200,
        height: 800,
        alt: 'איתור נזילות בקירות עם מכשור מתקדם'
      },
      {
        url: '/images/wall-leak-expert.jpg',
        width: 1200,
        height: 800,
        alt: 'מומחה לאיתור נזילות בקירות'
      }
    ]
  };

  const cityInfo: CityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'צפון',
    description: 'שירות איתור נזילות בקירות בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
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
    title: 'איתור נזילות בקירות',
    subtitle: 'מומחים לאיתור רטיבות בקירות',
    description: 'שירות מקצועי לאיתור נזילות בקירות באמצעות מכשור מתקדם. מאתרים את מקור הרטיבות במדויק, ללא הרס מיותר ובמחיר הוגן.',
    mainImage: {
      src: '/images/wall-leak-detection-hero.jpg',
      alt: 'איתור נזילות בקירות עם מכשור מתקדם'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות בקירות', href: '/leak-detection/wall-leak' }
    ]
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בקירות',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'צוות המומחים שלנו משתמש במכשור המתקדם ביותר לאיתור נזילות בקירות, כולל מצלמה תרמית FLIR ומכשירי גילוי רטיבות מתקדמים.',
    image: {
      src: '/images/wall-leak-expert.jpg',
      alt: 'מומחה לאיתור נזילות בקירות'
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
    { id: 'symptoms', label: 'סימני רטיבות', href: '#symptoms' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'prevention', label: 'מניעה וטיפול', href: '#prevention' },
    { id: 'damage-calculator', label: 'מחשבון נזקים', href: '#damage-calculator' },
    { id: 'technology-comparison', label: 'השוואת טכנולוגיות', href: '#technology-comparison' },
    { id: 'emergency-guide', label: 'מדריך חירום', href: '#emergency-guide' },
    { id: 'costs-insurance', label: 'עלויות וביטוח', href: '#costs-insurance' },
    { id: 'myths-facts', label: 'מיתוסים ועובדות', href: '#myths-facts' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* סימני רטיבות בקירות */}
      <article id="symptoms" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איך מזהים סימני רטיבות בקירות?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">סימנים ויזואליים</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>כתמי רטיבות כהים על הקיר</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>התקלפות צבע או טפט</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>הופעת עובש שחור</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">סימנים נוספים</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>ריח עובש או טחב</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>תחושת לחות בקיר</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>בועות בצבע הקיר</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* תהליך העבודה */}
      <article id="process" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תהליך איתור נזילות בקירות
          </h2>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "בדיקה ראשונית",
                content: "סקירה ויזואלית של האזור הנפגע וזיהוי סימני הרטיבות"
              },
              {
                step: "2",
                title: "סריקה תרמית",
                content: "שימוש במצלמה תרמית לאיתור מוקדי הרטיבות בתוך הקיר"
              },
              {
                step: "3",
                title: "מיפוי הנזילה",
                content: "סימון מדויק של מיקום הנזילה וקביעת היקף הנזק"
              },
              {
                step: "4",
                title: "הצעת פתרון",
                content: "מתן המלצות מפורטות לתיקון והצעת מחיר"
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {phase.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                  <p className="text-gray-600">{phase.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* טכנולוגיה */}
      <article id="technology" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית FLIR</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>איתור מדויק של נזילות סמויות</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>זיהוי הבדלי טמפרטורה מזעריים</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מד לחות דיגיטלי</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>מדידת רמת הרטיבות בקיר</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>מיפוי מדויק של אזורי הרטיבות</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* מניעה וטיפול */}
      <article id="prevention" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מניעת נזילות וטיפול בבעיות רטיבות
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">פעולות מניעה</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה תקופתית של צנרת</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איטום נכון של קירות חיצוניים</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">טיפול בבעיות קיימות</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור וטיפול מיידי בנזילות</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>טיפול מקצועי בעובש</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* מחשבון נזקים */}
      <article id="damage-calculator" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מחשבון נזקי נזילות בקירות
          </h2>
          <div className="bg-blue-50 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">חשב את עלות הנזק הפוטנציאלי</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">גודל כתם הרטיבות (במטרים)</label>
                  <select className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                    <option>0-0.5 מטר</option>
                    <option>0.5-1 מטר</option>
                    <option>1-2 מטר</option>
                    <option>מעל 2 מטר</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">משך זמן הנזילה</label>
                  <select className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                    <option>פחות משבוע</option>
                    <option>1-4 שבועות</option>
                    <option>1-3 חודשים</option>
                    <option>מעל 3 חודשים</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">סוג הקיר</label>
                  <select className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                    <option>קיר גבס</option>
                    <option>קיר בלוקים</option>
                    <option>קיר בטון</option>
                    <option>קיר חיצוני</option>
                  </select>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-4">הערכת נזק משוערת:</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">עלות בחשבון המים:</span>
                    <span className="font-bold text-blue-600">₪300-500 לחודש</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">נזק למבנה:</span>
                    <span className="font-bold text-red-600">₪5,000-8,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">דחיפות הטיפול:</span>
                    <span className="font-bold text-orange-600">גבוהה</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    * ההערכה היא כללית בלבד ומבוססת על ממוצעים. לקבלת הערכה מדויקת, צור קשר עם המומחים שלנו.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* השוואת טכנולוגיות */}
      <article id="technology-comparison" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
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
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full" src="/images/thermal-camera.jpg" alt="מצלמה תרמית" />
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          מצלמה תרמית
                        </div>
                      </div>
                    </div>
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
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full" src="/images/moisture-meter.jpg" alt="מד לחות" />
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          מד לחות דיגיטלי
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>קל לשימוש</li>
                      <li>עלות נמוכה</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="text-sm text-gray-600 list-disc mr-4">
                      <li>פחות מדויק</li>
                      <li>מוגבל לפני השטח</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      85%
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </article>

      {/* מדריך חירום */}
      <article id="emergency-guide" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום לטיפול בנזילות בקירות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-red-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-red-900 mb-4">פעולות מיידיות</h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-red-900">סגירת המים הראשית</h4>
                      <p className="text-sm text-red-700">מיקום ברז המים הראשי בדרך כלל בכניסה לבית או במרתף</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-red-900">ניתוק חשמל</h4>
                      <p className="text-sm text-red-700">אם יש חשש שהמים הגיעו למערכת החשמל</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-red-900">תיעוד הנזק</h4>
                      <p className="text-sm text-red-700">צילום ותיעוד היקף הנזק לצורך ביטוח</p>
                    </div>
                  </li>
                </ol>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">ציוד חירום מומלץ</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מגבות וסמרטוטים סופגים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>דליים ומיכלי איסוף</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מאוורר נייד</span>
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים למניעת נזק נוסף</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">אוורור מתמיד</h4>
                      <p className="text-sm text-gray-600">פתיחת חלונות ושימוש במאווררים למניעת עובש</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">הרחקת חפצים</h4>
                      <p className="text-sm text-gray-600">הרחקת רהיטים וחפצים מהקיר הרטוב</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* עלויות וביטוח */}
      <article id="costs-insurance" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            עלויות וכיסוי ביטוחי
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טווחי מחירים</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center">
                    <span className="text-gray-600">איתור נזילה בסיסי</span>
                    <span className="font-bold text-green-600">₪500-800</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-600">איתור מורכב</span>
                    <span className="font-bold text-green-600">₪800-1,500</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-600">תיקון והחלפת צנרת</span>
                    <span className="font-bold text-green-600">₪1,500-3,000</span>
                  </li>
                </ul>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לחיסכון</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>טיפול מוקדם מונע נזק נרחב</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת כיסוי ביטוחי מראש</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>תיעוד מפורט של הנזק</span>
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <div className="bg-purple-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">כיסוי ביטוחי</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">מה מכוסה?</h4>
                      <ul className="text-sm text-gray-600 space-y-2 mt-2">
                        <li>• נזקי מים לרכוש</li>
                        <li>• איתור ותיקון נזילות</li>
                        <li>• שיקום נזקי רטיבות</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תהליך הגשת תביעה</h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">תיעוד הנזק</h4>
                      <p className="text-sm text-gray-600">צילום ותיעוד מפורט של הנזק</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">דיווח לביטוח</h4>
                      <p className="text-sm text-gray-600">פתיחת תביעה מול חברת הביטוח</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">הערכת שמאי</h4>
                      <p className="text-sm text-gray-600">ביקור שמאי והערכת נזקים</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* מיתוסים ועובדות */}
      <article id="myths-facts" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מיתוסים ועובדות על נזילות בקירות
          </h2>
          <div className="grid gap-6">
            {[
              {
                myth: "נזילה קטנה לא יכולה לגרום לנזק משמעותי",
                fact: "נזילה של טיפה בשנייה יכולה לבזבז 10,000 ליטר מים בשנה ולגרום לנזק מבני חמור",
                icon: "💧"
              },
              {
                myth: "אפשר לטפל בנזילה בקיר באופן עצמאי",
                fact: "טיפול לא מקצועי עלול להחמיר את הבעיה ולגרום לנזק גדול יותר",
                icon: "🔧"
              },
              {
                myth: "עובש על הקיר הוא רק בעיה אסתטית",
                fact: "עובש יכול לגרום לבעיות בריאותיות חמורות ומעיד על בעיית רטיבות עמוקה",
                icon: "🦠"
              },
              {
                myth: "איתור נזילות תמיד דורש הרס של הקיר",
                fact: "טכנולוגיה מודרנית מאפשרת איתור מדויק ללא צורך בהרס",
                icon: "🔍"
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 transform transition-all hover:scale-[1.02]">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className="font-bold text-red-900">מיתוס</h3>
                    </div>
                    <p className="text-red-700">{item.myth}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">✅</span>
                      <h3 className="font-bold text-green-900">עובדה</h3>
                    </div>
                    <p className="text-green-700">{item.fact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* MidPage CTA */}
      <MidPageCTA
        title="זקוקים לאיתור נזילה מקצועי?"
        subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
    </LeakDetectionLayout>
  );
}
