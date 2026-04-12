"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function FloorLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'floor-leak-detection',
    name: 'איתור נזילות מתחת לריצוף',
    description: 'שירות מקצועי לאיתור נזילות מתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם',
    priceRange: '₪₪₪',
    images: [
      {
        url: '/images/floor-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות מתחת לריצוף - אשף האינסטלציה'
      }
    ],
    features: [
      'איתור מדויק של נזילות ללא צורך בשבירת הריצוף',
      'שימוש במצלמה תרמית FLIR E96 לאיתור מדויק',
      'צוות מקצועי עם 20+ שנות ניסיון',
      'הגעה מהירה תוך 30 דקות'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזק נוסף לרכוש',
      'איתור מדויק ללא הרס',
      'שירות מקצועי ואמין'
    ]
  };

  const cityInfo: CityInfo = {
    id: 'all',
    name: 'כל הארץ',
    nameInEnglish: 'All Israel',
    region: 'צפון והמרכז',
    description: 'שירות איתור נזילות מתחת לריצוף בפריסה ארצית - מהצפון ועד המרכז',
    coordinates: {
      latitude: 32.0853,
      longitude: 34.7818
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות מתחת לריצוף | מצלמה תרמית | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות מתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות תת רצפתיות ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ 20 שנות ניסיון',
    keywords: ['איתור נזילות מתחת לריצוף', 'איתור נזילות תת רצפתי', 'נזילה מתחת לריצוף', 'בדיקת נזילות מתחת לריצוף', 'איתור נזילות ברצפה', 'נזילה ברצפה', 'איתור נזילות במצלמה תרמית'],
    openGraph: {
      title: 'איתור נזילות מתחת לריצוף - שירות מקצועי עם מצלמה תרמית',
      description: 'שירות מקצועי לאיתור נזילות מתחת לריצוף. צוות מומחים עם ציוד מתקדם לאיתור מדויק של נזילות תת רצפתיות. הגעה מהירה לכל אזור בצפון והמרכז.',
      url: 'https://ashaf-d.com/leak-detection/floor-leak',
      type: 'website',
      locale: 'he_IL',
      siteName: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/floor-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות מתחת לריצוף - אשף האינסטלציה'
        }
      ]
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/floor-leak',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות מתחת לריצוף',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'שירות מקצועי לאיתור נזילות מתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם. צוות מומחים עם 20+ שנות ניסיון, הגעה מהירה תוך 30 דקות ומחירים הוגנים.',
    mainImage: {
      src: '/images/floor-leak-detection.jpg',
      alt: 'איתור נזילות מתחת לריצוף עם מצלמה תרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות מתחת לריצוף', href: '/leak-detection/floor-leak' }
    ]
  };

  const mainTitleData = {
    title: 'איתור נזילות מתחת לריצוף',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'שירות מקצועי לאיתור נזילות מתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם. צוות מומחים עם 20+ שנות ניסיון, הגעה מהירה תוך 30 דקות ומחירים הוגנים.'
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות מתחת לריצוף',
    subtitle: 'טכנולוגיה מתקדמת ללא הרס',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור מדויק של נזילות מתחת לריצוף, כולל מצלמה תרמית FLIR E96 וציוד מתקדם נוסף.',
    image: {
      src: '/images/floor-leak-expert.jpg',
      alt: 'מומחה לאיתור נזילות מתחת לריצוף'
    },
    features: [
      'איתור מדויק של נזילות ללא צורך בשבירת הריצוף',
      'שימוש במצלמה תרמית FLIR E96 לאיתור מדויק',
      'צוות מקצועי עם 20+ שנות ניסיון',
      'הגעה מהירה תוך 30 דקות'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזק נוסף לרכוש',
      'איתור מדויק ללא הרס',
      'שירות מקצועי ואמין'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'signs', label: 'סימני נזילה', href: '#signs' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'tech', label: 'טכנולוגיה', href: '#tech' },
    { id: 'advantages', label: 'למה לבחור בנו', href: '#advantages' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'cost-calculator', label: 'חישוב עלויות', href: '#cost-calculator' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'tech-comparison', label: 'השוואת טכנולוגיות', href: '#tech-comparison' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'knowledge', label: 'מרכז ידע', href: '#knowledge' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      mainTitleData={mainTitleData}
      navigationData={navigationData}
    >
      {/* Main Content Sections */}
      <div className="space-y-12">
        {/* סימני נזילה */}
        <section id="signs" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איך מזהים נזילה מתחת לריצוף?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים ויזואליים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רטיבות בשולי הריצוף</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התרוממות של אריחים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סדקים ברובה</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים נוספים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חשבון מים גבוה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ריח של עובש</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רעשי מים חשודים</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תהליך איתור נזילות מתחת לריצוף
          </h2>
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "בדיקה ראשונית",
                description: "סקירה מקיפה של האזור החשוד וביצוע בדיקות ראשוניות"
              },
              {
                step: "2",
                title: "סריקה תרמית",
                description: "שימוש במצלמה תרמית FLIR לאיתור מוקדי רטיבות"
              },
              {
                step: "3",
                title: "בדיקת גז",
                description: "שימוש בגז חנקן לאיתור מדויק של נקודת הנזילה"
              },
              {
                step: "4",
                title: "מיפוי ותיעוד",
                description: "סימון מדויק של מיקום הנזילה והכנת דוח מפורט"
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {phase.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                  <p className="text-gray-600">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* טכנולוגיה */}
        <section id="tech" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית FLIR E96</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רזולוציה תרמית גבוהה</span>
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
              <h3 className="text-xl font-bold text-gray-900 mb-4">מערכת גז חנקן</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור מדויק של נזילות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>עבודה ללא הרס</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* יתרונות */}
        <section id="advantages" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה לבחור בנו?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "20+ שנות ניסיון באיתור נזילות",
                icon: "🏆"
              },
              {
                title: "טכנולוגיה",
                description: "ציוד מתקדם לאיתור מדויק",
                icon: "🔧"
              },
              {
                title: "שירות",
                description: "זמינות 24/7 והגעה מהירה",
                icon: "⚡"
              }
            ].map((advantage, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="text-3xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* מחירון */}
        <section id="prices" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מחירון שירותי איתור נזילות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקה בסיסית</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה ראשונית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סריקה תרמית</span>
                </li>
              </ul>
              <div className="mt-4 text-2xl font-bold text-blue-600">החל מ-500 ₪</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקה מקיפה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה מקיפה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סריקה תרמית + גז</span>
                </li>
              </ul>
              <div className="mt-4 text-2xl font-bold text-blue-600">החל מ-800 ₪</div>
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
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "כמה זמן לוקח לאתר נזילה מתחת לריצוף?",
                a: "בדרך כלל בין שעה לשעתיים, תלוי בגודל השטח ומורכבות הנזילה"
              },
              {
                q: "האם חייבים לשבור את הריצוף?",
                a: "לא! אנחנו משתמשים בטכנולוגיה מתקדמת שמאפשרת איתור ללא הרס"
              },
              {
                q: "האם הביטוח מכסה את הבדיקה?",
                a: "ברוב המקרים כן, אנחנו מספקים את כל המסמכים הנדרשים לביטוח"
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* חישוב עלויות נזק */}
        <section id="cost-calculator" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            חישוב עלויות נזק מנזילות מים
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מחשבון עלויות</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">גודל הנזילה</label>
                  <select className="w-full rounded-lg border-gray-300">
                    <option>קטנה (טפטוף)</option>
                    <option>בינונית</option>
                    <option>גדולה</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">משך הנזילה (בימים)</label>
                  <input type="number" className="w-full rounded-lg border-gray-300" />
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                  חשב עלות משוערת
                </button>
              </div>
            </div>
            <div className="bg-red-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">עלויות נזק ממוצעות</h3>
              <ul className="space-y-3">
                <li className="flex items-center justify-between">
                  <span>נזילה קטנה ללא טיפול</span>
                  <span className="font-bold">₪3,000-5,000</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>נזילה בינונית ללא טיפול</span>
                  <span className="font-bold">₪8,000-12,000</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>נזילה גדולה ללא טיפול</span>
                  <span className="font-bold">₪15,000+</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* מדריך חירום */}
        <section id="emergency" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום לנזילה מתחת לריצוף
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">צעדים מיידיים</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">1</span>
                    <div>
                      <h4 className="font-bold">סגרו את המים הראשיים</h4>
                      <p className="text-sm text-gray-600">מיקום ברז המים הראשי בדרך כלל בכניסה לבית</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">2</span>
                    <div>
                      <h4 className="font-bold">נתקו חשמל מהאזור</h4>
                      <p className="text-sm text-gray-600">למניעת סכנת התחשמלות</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">3</span>
                    <div>
                      <h4 className="font-bold">תעדו את הנזק</h4>
                      <p className="text-sm text-gray-600">צלמו תמונות לביטוח</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
            <div>
              <div className="bg-yellow-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מספרי חירום</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold">052-4516082</div>
                      <div className="text-sm text-gray-600">שירות 24/7</div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים להפחתת נזק</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>הרחיקו חפצים יקרי ערך מהאזור</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>אווררו את האזור</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>נגבו מים עומדים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* השוואת טכנולוגיות */}
        <section id="tech-comparison" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right">שיטה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">התאמה</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4">
                    <div className="font-bold">מצלמה תרמית</div>
                    <div className="text-sm text-gray-600">FLIR E96</div>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>איתור מדויק</li>
                      <li>ללא הרס</li>
                      <li>תיעוד ויזואלי</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>מחיר גבוה</li>
                      <li>דורש מומחיות</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <div className="text-green-600 font-bold">מעולה</div>
                  </td>
                </tr>
                <tr>
                  <td className="p-4">
                    <div className="font-bold">גז חנקן</div>
                    <div className="text-sm text-gray-600">מערכת לחץ</div>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>דיוק גבוה</li>
                      <li>יעיל לצנרת</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>תהליך ארוך</li>
                      <li>עלות גבוהה</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <div className="text-green-600 font-bold">טוב מאוד</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* מדריך ביטוח */}
        <section id="insurance" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך ביטוח לנזקי נזילות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תהליך הגשת תביעה</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</span>
                    <div>
                      <h4 className="font-bold">תיעוד הנזק</h4>
                      <p className="text-sm text-gray-600">צילום והערכת נזק מקצועית</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">2</span>
                    <div>
                      <h4 className="font-bold">דיווח לחברת הביטוח</h4>
                      <p className="text-sm text-gray-600">פתיחת תביעה והעברת מסמכים</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">3</span>
                    <div>
                      <h4 className="font-bold">ביקור שמאי</h4>
                      <p className="text-sm text-gray-600">תיאום והערכת נזק</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
            <div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מסמכים נדרשים</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>דוח איתור נזילה מקצועי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>תמונות של הנזק</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>חשבוניות תיקון</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>פוליסת ביטוח בתוקף</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* מרכז ידע */}
        <section id="knowledge" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מרכז ידע מקצועי
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מילון מונחים</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="font-bold">נזילה נסתרת</dt>
                  <dd className="text-sm text-gray-600">נזילה שאינה נראית לעין ומתרחשת מתחת לריצוף או בתוך קירות</dd>
                </div>
                <div>
                  <dt className="font-bold">תרמוגרפיה</dt>
                  <dd className="text-sm text-gray-600">שיטה לאיתור נזילות באמצעות מדידת הבדלי טמפרטורה</dd>
                </div>
                <div>
                  <dt className="font-bold">גז טרייסר</dt>
                  <dd className="text-sm text-gray-600">גז מיוחד המשמש לאיתור נזילות בצנרת</dd>
                </div>
              </dl>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מדריכים להורדה</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>מדריך לתחזוקת צנרת</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>רשימת בדיקות תקופתית</span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">קישורים שימושיים</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="flex items-center gap-2 text-green-600 hover:text-green-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span>רשות המים</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 text-green-600 hover:text-green-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span>המשרד להגנת הסביבה</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
