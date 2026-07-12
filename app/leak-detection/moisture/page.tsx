"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function MoisturePage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'moisture-detection',
    name: 'איתור רטיבות מקצועי',
    description: 'שירות מקצועי לאיתור רטיבות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם',
    priceRange: '₪₪₪',
    images: [
      {
        url: '/images/moisture-detection.jpg',
        width: 1200,
        height: 800,
        alt: 'איתור רטיבות באמצעות מצלמה תרמית'
      }
    ],
    features: [
      'איתור רטיבות בקירות',
      'איתור רטיבות מתחת לריצוף',
      'שימוש במצלמה תרמית מתקדמת'
    ],
    benefits: [
      'איתור מדויק ללא הרס',
      'חיסכון בעלויות תיקון',
      'מניעת נזקים עתידיים'
    ]
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'israel',
    name: 'ישראל',
    nameInEnglish: 'Israel',
    region: 'צפון והמרכז',
    description: 'שירות איתור רטיבות מקצועי בפריסה ארצית. צוות מומחים זמין 24/7 בכל רחבי הארץ.',
    coordinates: {
      latitude: 31.0461,
      longitude: 34.8516
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור רטיבות מקצועי בצפון והמרכז | מצלמה תרמית לאיתור רטיבות | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור רטיבות בקירות ומתחת לריצוף. מומחים באיתור רטיבות באמצעות מצלמה תרמית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ 15 שנות ניסיון',
    keywords: [
      'איתור רטיבות',
      'איתור רטיבות בקירות',
      'מכשיר לאיתור רטיבות',
      'איתור רטיבות במצלמה תרמית',
      'בדיקת רטיבות',
      'איתור רטיבות מתחת לריצוף',
      'בדיקת רטיבות בקירות',
      'איתור רטיבות בצפון'
    ],
    openGraph: {
      title: 'איתור רטיבות מקצועי בצפון והמרכז | מצלמה תרמית | אשף האינסטלציה',
      description: 'שירות מקצועי לאיתור רטיבות באמצעות מצלמה תרמית. מומחים באיתור רטיבות בקירות ומתחת לריצוף. הגעה מהירה לכל אזור הצפון והמרכז.',
      url: 'https://ashaf-d.com/leak-detection/moisture',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      image: {
        url: '/images/moisture-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור רטיבות באמצעות מצלמה תרמית'
      }
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/moisture',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Main Title Data
  const mainTitleData = {
    title: 'איתור רטיבות מקצועי',
    subtitle: 'מומחים באיתור רטיבות בקירות ומתחת לריצוף',
    description: 'שירות מקצועי לאיתור רטיבות באמצעות מצלמה תרמית וציוד מתקדם'
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור רטיבות',
    subtitle: 'טכנולוגיה מתקדמת לאיתור רטיבות',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור רטיבות, כולל מצלמה תרמית FLIR E96 המאפשרת איתור מדויק של מקורות רטיבות ללא צורך בהרס.',
    image: {
      src: '/images/moisture-expert.jpg',
      alt: 'מומחה לאיתור רטיבות עם מצלמה תרמית'
    },
    features: [
      'איתור רטיבות בקירות ללא הרס',
      'זיהוי רטיבות מתחת לריצוף',
      'שימוש במצלמה תרמית מתקדמת'
    ],
    benefits: [
      'איתור מדויק ללא הרס',
      'חיסכון בעלויות תיקון',
      'מניעת נזקים עתידיים'
    ]
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור רטיבות מקצועי',
    subtitle: 'מומחים באיתור רטיבות בקירות ומתחת לריצוף',
    description: 'שירות מקצועי לאיתור רטיבות באמצעות מצלמה תרמית וציוד מתקדם. צוות מומחים עם 15+ שנות ניסיון, הגעה מהירה תוך 30 דקות ומחירים הוגנים.',
    mainImage: {
      src: '/images/moisture-detection.jpg',
      alt: 'איתור רטיבות באמצעות מצלמה תרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור רטיבות', href: '/leak-detection/moisture' }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'signs', label: 'סימני רטיבות', href: '#signs' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'tech', label: 'טכנולוגיה', href: '#tech' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'moisture-types', label: 'סוגי רטיבות', href: '#moisture-types' },
    { id: 'health', label: 'השפעות בריאותיות', href: '#health' },
    { id: 'insurance', label: 'ביטוח ותביעות', href: '#insurance' },
    { id: 'prevention', label: 'מדריך מניעה', href: '#prevention' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* Main Content */}
      <div className="space-y-12">
        {/* סימני רטיבות */}
        <section id="signs" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            איך מזהים רטיבות בקירות?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">סימנים ויזואליים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כתמי רטיבות על הקירות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התנפחות או התקלפות צבע</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>עובש או פטריות</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">נזקים אפשריים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>פגיעה במבנה הקיר</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>בעיות בריאותיות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>ירידת ערך הנכס</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            תהליך איתור רטיבות מקצועי
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">שלבי העבודה</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">אבחון ראשוני</h4>
                    <p className="text-gray-600">בדיקה ויזואלית ואיתור סימני רטיבות</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">סריקה תרמית</h4>
                    <p className="text-gray-600">שימוש במצלמה תרמית לאיתור מוקדי רטיבות</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">מיפוי ותיעוד</h4>
                    <p className="text-gray-600">סימון מדויק של מוקדי הרטיבות והכנת דוח</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">היתרונות שלנו</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור מדויק ללא הרס</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ציוד מתקדם ומקצועי</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>15 שנות ניסיון בתחום</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* מידע מקצועי */}
        <section className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מידע מקצועי על רטיבות
          </h2>
          <div className="prose max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              רטיבות בקירות היא בעיה נפוצה שעלולה לגרום לנזקים משמעותיים למבנה ולבריאות הדיירים. איתור מוקדם של רטיבות יכול למנוע נזקים חמורים ועלויות תיקון גבוהות.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              באמצעות הטכנולוגיה המתקדמת שלנו, אנחנו מסוגלים לאתר רטיבות בדיוק מרבי וללא צורך בהרס. המצלמה התרמית שלנו מזהה הבדלי טמפרטורה מזעריים שמעידים על נוכחות רטיבות.
            </p>
          </div>
        </section>

        {/* טכנולוגיה */}
        <section id="tech" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            טכנולוגיה מתקדמת לאיתור רטיבות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית FLIR E96</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>רזולוציה תרמית של 640x480</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>רגישות תרמית של 0.05°C</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זיהוי מדויק של נקודות רטיבות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מכשור מתקדם נוסף</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מד לחות דיגיטלי מקצועי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מערכת גילוי רטיבות תת רצפתית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מצלמת אינפרא-אדום HD</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות הטכנולוגיה</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">איתור מדויק</h4>
                      <p className="text-gray-600 text-sm">זיהוי מדויק של מוקדי רטיבות ללא צורך בהרס</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">חיסכון בזמן</h4>
                      <p className="text-gray-600 text-sm">איתור מהיר ויעיל של בעיות רטיבות</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">דיוק מרבי</h4>
                      <p className="text-gray-600 text-sm">זיהוי מדויק של מקור הרטיבות</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


        {/* שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            שאלות נפוצות על איתור רטיבות
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "כמה זמן לוקח לאתר רטיבות?",
                a: "בדיקה סטנדרטית אורכת בין שעה לשעתיים, תלוי בגודל השטח והמורכבות. במקרים מורכבים יותר הבדיקה עשויה להימשך עד 3 שעות."
              },
              {
                q: "האם חייבים לשבור את הקיר כדי לאתר רטיבות?",
                a: "לא! באמצעות המצלמה התרמית המתקדמת שלנו, אנחנו יכולים לאתר רטיבות ללא צורך בהרס. רק במקרים נדירים ומורכבים במיוחד יש צורך בפתיחת הקיר."
              },
              {
                q: "האם חברת הביטוח מכסה את העלות?",
                a: "ברוב המקרים, חברות הביטוח מכסות את עלות איתור הרטיבות במסגרת ביטוח הדירה. אנחנו מספקים דוח מפורט שמתאים לדרישות חברות הביטוח."
              },
              {
                q: "מה קורה אם לא מצליחים לאתר את מקור הרטיבות?",
                a: "במקרה הנדיר שלא נצליח לאתר את מקור הרטיבות, תשלמו רק על קריאת שירות בסיסית. אנחנו מתחייבים לאתר את מקור הרטיבות או שתשלמו מחיר מופחת משמעותית."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סטטיסטיקות */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
          <h2 className="text-3xl font-bold mb-8 relative z-10">נתונים על רטיבות בישראל</h2>
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            {[
              {
                value: "35%",
                label: "מהבתים בישראל סובלים מרטיבות"
              },
              {
                value: "12,000₪",
                label: "עלות ממוצעת לתיקון נזקי רטיבות"
              },
              {
                value: "90%",
                label: "מהנזקים ניתנים למניעה באיתור מוקדם"
              }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* קריאה לפעולה */}
        <section className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">זיהיתם סימני רטיבות?</h2>
          <p className="text-xl mb-8">אל תחכו שהנזק יחמיר. צרו קשר עכשיו לבדיקה מקצועית.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+972524516082"
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-green-50 transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו - 052-4516082
            </a>
            <a
              href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors"
            >
              השאירו פרטים
            </a>
          </div>
        </section>

        {/* מדריך מניעה */}
        <section id="prevention" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריך למניעת רטיבות</h2>
            <p className="text-xl text-gray-600">המדריך המקיף למניעת נזקי רטיבות בבית שלכם</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* בדיקות תקופתיות */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">בדיקות תקופתיות</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת אטימות חלונות ודלתות</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ניקוי תעלות ומרזבים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת תקינות צנרת</span>
                </li>
              </ul>
            </div>

            {/* תחזוקה שוטפת */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">תחזוקה שוטפת</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איטום חלונות ודלתות</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>טיפול בסדקים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת איטום גג</span>
                </li>
              </ul>
            </div>

            {/* טיפים מקצועיים */}
            <div className="bg-purple-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">טיפים מקצועיים</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אוורור תקין של הבית</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש בחומרי איטום איכותיים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>טיפול מיידי בנזילות</span>
                </li>
              </ul>
            </div>
          </div>

          {/* מידע נוסף */}
          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">חשוב לדעת!</h3>
            <p className="text-gray-600">
              טיפול מונע ותחזוקה שוטפת יכולים לחסוך אלפי שקלים בתיקונים עתידיים. מומלץ לבצע בדיקה מקצועית אחת לשנה לפחות.
            </p>
          </div>
        </section>

        {/* סוגי רטיבות */}
        <section id="moisture-types" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">סוגי רטיבות נפוצים</h2>
            <p className="text-xl text-gray-600">מדריך מקיף לזיהוי וטיפול בסוגי רטיבות שונים</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: "רטיבות בקירות חיצוניים",
                description: "חדירת מים דרך סדקים או ליקויי איטום בקירות החיצוניים",
                symptoms: ["כתמי רטיבות", "התקלפות צבע", "עובש"],
                risk: "high",
                icon: "🏠"
              },
              {
                title: "רטיבות בחדרי רחצה",
                description: "נזילות מצנרת או איטום לקוי במקלחות ואמבטיות",
                symptoms: ["עובש בסיליקון", "התנפחות קירות", "ריח רע"],
                risk: "high",
                icon: "🚿"
              },
              {
                title: "רטיבות מהגג",
                description: "חדירת מי גשמים דרך סדקים או ליקויי איטום בגג",
                symptoms: ["כתמים בתקרה", "טפטוף", "סדקים"],
                risk: "high",
                icon: "🏡"
              },
              {
                title: "רטיבות במטבח",
                description: "נזילות מצנרת או מכשירי חשמל במטבח",
                symptoms: ["נזילות מהכיור", "רטיבות מתחת לשיש", "עובש בארונות"],
                risk: "medium",
                icon: "🍳"
              },
              {
                title: "רטיבות תת-רצפתית",
                description: "חדירת מים מתחת לריצוף או מצנרת תת-קרקעית",
                symptoms: ["התרוממות ריצוף", "סדקים ברצפה", "מים עומדים"],
                risk: "high",
                icon: "🔧"
              },
              {
                title: "רטיבות סביב חלונות",
                description: "חדירת מי גשמים דרך חלונות או משקופים",
                symptoms: ["כתמים סביב החלון", "עובש במשקוף", "נזילות בגשם"],
                risk: "medium",
                icon: "🪟"
              }
            ].map((type, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 ${
                  type.risk === 'high' ? 'border-red-200' : 'border-yellow-200'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{type.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">סימנים מזהים:</h4>
                  <ul className="space-y-2">
                    {type.symptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <svg className={`w-5 h-5 ${type.risk === 'high' ? 'text-red-500' : 'text-yellow-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span className="text-gray-600">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    type.risk === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {type.risk === 'high' ? 'סיכון גבוה' : 'סיכון בינוני'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">השוואת שיטות איתור רטיבות</h3>
            <p className="text-gray-600">סקירה מקיפה של שיטות איתור רטיבות מקצועיות</p>
          </div>
        </section>

        {/* השוואת שיטות איתור רטיבות */}
        <section className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">השוואת שיטות איתור רטיבות</h2>
            <p className="text-xl text-gray-600">סקירה מקיפה של שיטות איתור רטיבות מקצועיות</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "מצלמה תרמית",
                pros: ["איתור מדויק", "ללא הרס", "זיהוי מהיר"],
                cons: ["עלות גבוהה", "דורש מומחיות"],
                rating: 5,
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )
              },
              {
                title: "מד לחות דיגיטלי",
                pros: ["קל לשימוש", "מחיר נוח", "תוצאות מיידיות"],
                cons: ["דיוק מוגבל", "מדידה נקודתית"],
                rating: 4,
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                )
              },
              {
                title: "בדיקה ויזואלית",
                pros: ["ללא עלות", "זמינות מיידית", "קלה לביצוע"],
                cons: ["דיוק נמוך", "איתור מאוחר", "לא מקצועי"],
                rating: 2,
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )
              }
            ].map((method, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-500 rounded-lg text-white">
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-bold">{method.title}</h3>
                </div>
                <div className="mb-4">
                  <div className="flex gap-1">
                    {[...Array(method.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-green-600 mb-2">יתרונות</h4>
                    <ul className="space-y-2">
                      {method.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-600">{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">חסרונות</h4>
                    <ul className="space-y-2">
                      {method.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          <span className="text-gray-600">{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* מדריך בריאות - השפעות רטיבות */}
        <section id="health" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">השפעות בריאותיות של רטיבות</h2>
            <p className="text-xl text-gray-600">מדריך מקיף להשפעות הבריאותיות של רטיבות וכיצד להתמודד איתן</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-red-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">סיכונים בריאותיים</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "בעיות נשימה",
                    description: "אסטמה, אלרגיות ובעיות נשימה אחרות",
                    severity: "high"
                  },
                  {
                    title: "התפתחות עובש",
                    description: "חשיפה לנבגי עובש ורעלנים",
                    severity: "high"
                  },
                  {
                    title: "גירויים בעור",
                    description: "פריחות ותגובות אלרגיות",
                    severity: "medium"
                  },
                  {
                    title: "כאבי ראש",
                    description: "תסמינים הקשורים לאיכות אוויר ירודה",
                    severity: "medium"
                  }
                ].map((risk, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className={`p-2 ${risk.severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'} rounded-lg text-white mt-1`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{risk.title}</h4>
                      <p className="text-gray-600 text-sm">{risk.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">צעדי מניעה והגנה</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "אוורור תקין",
                    description: "פתיחת חלונות וסירקולציה של אוויר נקי",
                    icon: "🌬️"
                  },
                  {
                    title: "ניטור לחות",
                    description: "שמירה על רמת לחות מאוזנת (30-50%)",
                    icon: "📊"
                  },
                  {
                    title: "טיפול מיידי",
                    description: "טיפול מהיר בכל סימן לרטיבות",
                    icon: "⚡"
                  },
                  {
                    title: "ניקיון שוטף",
                    description: "תחזוקה וניקיון קבוע של אזורים רגישים",
                    icon: "🧹"
                  }
                ].map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-2 bg-green-500 rounded-lg text-white mt-1">
                      <span className="text-lg">{step.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{step.title}</h4>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות למקרה של חשיפה</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "פנייה לרופא",
                  description: "במקרה של תסמינים מתמשכים",
                  urgent: true
                },
                {
                  title: "טיפול במקור",
                  description: "איתור וטיפול בגורם הרטיבות",
                  urgent: true
                },
                {
                  title: "שיפור אוורור",
                  description: "הגברת זרימת האוויר בבית",
                  urgent: false
                }
              ].map((recommendation, index) => (
                <div key={index} className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {recommendation.urgent ? (
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    <h4 className="font-bold text-gray-900">{recommendation.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm">{recommendation.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* מדריך ביטוח - זכויות וטיפול בתביעות */}
        <section id="insurance" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריך ביטוח ותביעות רטיבות</h2>
            <p className="text-xl text-gray-600">כל מה שצריך לדעת על זכויותיכם וטיפול בתביעות ביטוח</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">זכויות בסיסיות</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "כיסוי נזקי רטיבות",
                    description: "רוב פוליסות הדירה מכסות נזקי רטיבות פתאומיים",
                    icon: "📋"
                  },
                  {
                    title: "בחירת קבלן",
                    description: "זכותכם לבחור את הקבלן המתקן",
                    icon: "👷"
                  },
                  {
                    title: "פיצוי כספי",
                    description: "אפשרות לקבלת פיצוי כספי במקום תיקון",
                    icon: "💰"
                  },
                  {
                    title: "חוות דעת נוספת",
                    description: "זכות לקבל חוות דעת מקצועית נוספת",
                    icon: "🔍"
                  }
                ].map((right, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg text-white mt-1">
                      <span className="text-lg">{right.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{right.title}</h4>
                      <p className="text-gray-600 text-sm">{right.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תהליך הגשת תביעה</h3>
              <div className="space-y-4">
                {[
                  {
                    step: 1,
                    title: "תיעוד הנזק",
                    description: "צילום והערכת נזקים ראשונית",
                    important: true
                  },
                  {
                    step: 2,
                    title: "דיווח לחברת הביטוח",
                    description: "הודעה מיידית על הנזק",
                    important: true
                  },
                  {
                    step: 3,
                    title: "הערכת שמאי",
                    description: "ביקור שמאי והערכת נזקים מקצועית",
                    important: false
                  },
                  {
                    step: 4,
                    title: "הגשת מסמכים",
                    description: "העברת כל המסמכים הנדרשים",
                    important: true
                  },
                  {
                    step: 5,
                    title: "מעקב",
                    description: "מעקב אחר סטטוס התביעה",
                    important: false
                  }
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                      {step.step}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-gray-900">{step.title}</h4>
                        {step.important && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">חשוב!</span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "תיעוד מקיף",
                  description: "שמרו את כל המסמכים, הצילומים והקבלות",
                  icon: "📸"
                },
                {
                  title: "ייעוץ מקצועי",
                  description: "התייעצו עם מומחה ביטוח במקרה הצורך",
                  icon: "💡"
                },
                {
                  title: "זמני טיפול",
                  description: "הקפידו על לוחות הזמנים בהגשת התביעה",
                  icon: "⏰"
                }
              ].map((tip, index) => (
                <div key={index} className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{tip.icon}</span>
                    <h4 className="font-bold text-gray-900">{tip.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
