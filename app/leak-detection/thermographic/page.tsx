"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function ThermographicPage() {
  // SEO Data
  const seoData = {
    title: 'סקירה טרמוגרפית מקצועית | בדיקה תרמית לבית | אשף האינסטלציה',
    description: 'שירות סקירה טרמוגרפית מקצועי עם מצלמה תרמית FLIR מתקדמת. מומחים בבדיקות תרמיות לאיתור נזילות, בעיות חשמל ובידוד ✓ דוח מפורט ✓ תוצאות מדויקות',
    keywords: 'סקירה טרמוגרפית, בדיקה תרמית, צילום תרמי, מצלמה תרמית, בדיקת נזילות תרמית, איתור נזילות תרמי, בדיקת בידוד תרמי, צילום תרמוגרפי',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/thermographic',
    openGraph: {

      title: 'סקירה טרמוגרפית מקצועית | בדיקה תרמית לבית | אשף האינסטלציה',
      url: 'https://ashaf-d.com/leak-detection/thermographic',
      description: 'שירות סקירה טרמוגרפית מקצועי באמצעות מצלמה תרמית FLIR. מומחים בבדיקות תרמיות לאיתור נזילות, בעיות חשמל ובידוד. קבלו דוח מפורט ותוצאות מדויקות.',

      image: 'https://ashaf-d.com/images/thermal-inspection.jpg'
    }
  };


  // Service Info
  const serviceInfo = {
    id: 'thermographic-inspection',
    name: 'סקירה טרמוגרפית מקצועית',
    description: 'שירות סקירה טרמוגרפית מקצועי באמצעות מצלמה תרמית FLIR מתקדמת. מומחים בבדיקות תרמיות לאיתור נזילות, בעיות חשמל ובידוד.',
    shortDescription: 'בדיקה תרמית מקצועית לאיתור נזילות ובעיות בידוד',
    features: [
      'סקירה טרמית מקיפה',
      'איתור נזילות מדויק',
      'בדיקת בידוד תרמי',
      'דוח מפורט והמלצות'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'איתור בעיות מוקדם',
      'מניעת נזקים עתידיים',
      'תיעוד מקצועי מלא'
    ],
    equipment: [
      'מצלמה תרמית FLIR E96',
      'תוכנת ניתוח מתקדמת',
      'ציוד מדידה מכויל'
    ],
    images: [
      {
        url: 'https://ashaf-insta.co.il/images/thermal-inspection.jpg',
        alt: 'סקירה טרמוגרפית מקצועית',
        width: 1200,
        height: 800
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'צפון',
    description: 'שירות סקירה טרמוגרפית מקצועי בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
    coordinates: {
      lat: 32.794044,
      lng: 34.989571
    },
    neighborhoods: [
      'הדר',
      'כרמל',
      'נווה שאנן',
      'קריית חיים',
      'קריית ים'
    ],
    nearbyAreas: [
      'קריות',
      'עכו',
      'טירת הכרמל',
      'נשר'
    ]
  };

  // Main Title Data
  const mainTitleData = {
    title: 'סקירה טרמוגרפית מקצועית',
    subtitle: 'טכנולוגיה מתקדמת לאבחון מדויק',
    description: 'שירות סקירה טרמוגרפית מקצועי באמצעות מצלמה תרמית FLIR מתקדמת. מומחים בבדיקות תרמיות לאיתור נזילות, בעיות חשמל ובידוד.',
    mainImage: {
      src: '/images/thermal-inspection.jpg',
      alt: 'סקירה טרמוגרפית מקצועית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'סקירה טרמוגרפית', href: '/leak-detection/thermographic' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לסקירה טרמוגרפית',
    subtitle: 'טכנולוגיה מתקדמת ודיוק מרבי',
    description: 'צוות המומחים שלנו משתמש במיטב הטכנולוגיה והציוד המתקדם ביותר לביצוע סקירות טרמוגרפיות מדויקות ומקיפות.',
    image: {
      src: '/images/thermal-expert.jpg',
      alt: 'מומחה סקירה טרמוגרפית'
    },
    features: [
      'בדיקה מקיפה של כל המבנה',
      'שימוש בציוד מתקדם',
      'צוות מקצועי ומיומן'
    ],
    benefits: [
      'דיוק מרבי באיתור',
      'חיסכון בזמן ועלויות',
      'פתרונות מקצועיים'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'טכנולוגיה ', href: '#about' },
    { id: 'benefits', label: 'יתרונות', href: '#benefits' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'applications', label: 'תחומי יישום', href: '#applications' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'comprehensive-guide', label: 'המדריך המקיף', href: '#comprehensive-guide' },
    { id: 'technology-comparison', label: 'השוואת טכנולוגיות', href: '#technology-comparison' },
    { id: 'case-studies', label: 'בוחן והצלחות', href: '#case-studies' },
    { id: 'preventive-maintenance', label: 'תחזוקה מונעת', href: '#preventive-maintenance' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* Main Content */}
      <div className="space-y-16">
        {/* About Section */}
        <section id="about" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              סקירה טרמוגרפית - הטכנולוגיה המתקדמת לאבחון מבנים
            </h2>
            <p className="text-lg text-gray-600">
              סקירה טרמוגרפית היא שיטה מתקדמת לאבחון בעיות במבנים באמצעות מצלמה תרמית.
              השיטה מאפשרת לזהות בעיות נסתרות כמו נזילות, בעיות בידוד, ובעיות חשמל - ללא צורך בהרס.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "דיוק מרבי",
                description: "מצלמה תרמית ברזולוציה גבוהה עם דיוק של 0.05°C"
              },
              {
                icon: "⚡",
                title: "זיהוי מהיר",
                description: "איתור מהיר של בעיות נסתרות ללא צורך בהרס"
              },
              {
                icon: "📊",
                title: "דוח מפורט",
                description: "דוח מקצועי הכולל תמונות תרמיות והמלצות לטיפול"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-blue-50 rounded-xl p-6 text-center">
                <span className="text-4xl mb-4 block">{feature.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 text-white">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              היתרונות של סקירה טרמוגרפית
            </h2>
            <p className="text-xl opacity-90">
              גלו את היתרונות המשמעותיים של שימוש בטכנולוגיה תרמית מתקדמת
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🔍",
                title: "איתור מדויק",
                description: "זיהוי מדויק של מיקום הבעיה"
              },
              {
                icon: "💰",
                title: "חיסכון בעלויות",
                description: "מניעת נזקים עתידיים וחיסכון בהוצאות"
              },
              {
                icon: "⚡",
                title: "פעולה מהירה",
                description: "תוצאות מיידיות ללא המתנה"
              },
              {
                icon: "🏗️",
                title: "ללא הרס",
                description: "בדיקה לא פולשנית של המבנה"
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6">
                <span className="text-4xl mb-4 block">{benefit.icon}</span>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="opacity-90">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              תהליך הסקירה הטרמוגרפית
            </h2>
            <p className="text-lg text-gray-600">
              תהליך עבודה מובנה ומקצועי לקבלת התוצאות המדויקות ביותר
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "הערכה ראשונית",
                description: "סקירה מקדימה של האזור והבנת הצרכים"
              },
              {
                step: "2",
                title: "סקירה טרמית",
                description: "ביצוע סקירה מקיפה עם מצלמה תרמית מתקדמת"
              },
              {
                step: "3",
                title: "ניתוח ממצאים",
                description: "ניתוח מעמיק של התוצאות וזיהוי בעיות"
              },
              {
                step: "4",
                title: "דוח והמלצות",
                description: "הכנת דוח מפורט עם המלצות לטיפול"
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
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

        {/* Applications Section */}
        <section id="applications" className="bg-gray-50 rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              תחומי יישום
            </h2>
            <p className="text-lg text-gray-600">
              הסקירה הטרמוגרפית מתאימה למגוון רחב של יישומים
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💧",
                title: "איתור נזילות",
                applications: [
                  "נזילות בצנרת",
                  "נזילות בגג",
                  "נזילות בקירות",
                  "רטיבות בתקרה"
                ]
              },
              {
                icon: "🏠",
                title: "בדיקת בידוד",
                applications: [
                  "בידוד קירות",
                  "בידוד חלונות",
                  "בידוד גג",
                  "גשרי קור"
                ]
              },
              {
                icon: "⚡",
                title: "מערכות חשמל",
                applications: [
                  "לוחות חשמל",
                  "חיבורים רופפים",
                  "עומס יתר",
                  "קצרים חשמליים"
                ]
              }
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <span className="text-4xl mb-4 block">{area.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{area.title}</h3>
                <ul className="space-y-2">
                  {area.applications.map((app, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              הטכנולוגיה שלנו
            </h2>
            <p className="text-lg text-gray-600">
              שימוש בציוד המתקדם ביותר בתעשייה לקבלת התוצאות הטובות ביותר
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">מצלמה תרמית FLIR E96</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  רזולוציה תרמית של 640x480 פיקסלים
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  רגישות תרמית של 0.05°C
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  טכנולוגיית MSX לשיפור תמונה
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">תוכנת ניתוח מתקדמת</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ניתוח בזמן אמת של הממצאים
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  יצירת דוחות מפורטים אוטומטית
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  שמירת היסטוריית בדיקות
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
        <section id="faq" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              שאלות נפוצות
            </h2>
            <p className="text-lg text-gray-600">
              תשובות לשאלות הנפוצות ביותר בנושא סקירה טרמוגרפית
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "מה זה בדיוק סקירה טרמוגרפית?",
                a: "סקירה טרמוגרפית היא שיטה לא פולשנית לזיהוי בעיות במבנים באמצעות מצלמה תרמית מיוחדת. המצלמה מזהה הבדלי טמפרטורה ומאפשרת לאתר נזילות, בעיות בידוד ובעיות חשמל."
              },
              {
                q: "כמה זמן אורכת סקירה טרמוגרפית?",
                a: "סקירה טרמוגרפית ממוצעת אורכת בין שעה לשעתיים, תלוי בגודל השטח הנבדק. לאחר הסקירה, אנו מכינים דוח מפורט תוך 24-48 שעות."
              },
              {
                q: "האם הבדיקה פוגעת במבנה?",
                a: "לא! הסקירה הטרמוגרפית היא שיטה לא פולשנית לחלוטין. אנחנו מצלמים את המבנה מבחוץ ומבפנים ללא כל צורך בהרס או פגיעה במבנה."
              },
              {
                q: "האם חברת הביטוח מכירה בבדיקה?",
                a: "כן, רוב חברות הביטוח מכירות בבדיקה טרמוגרפית כאמצעי מהימן לאיתור נזקים. אנו מספקים דוח מפורט שמתאים לדרישות חברות הביטוח."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* מדריך מקיף לסקירה טרמוגרפית */}
        <section id="comprehensive-guide" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              המדריך המקיף לסקירה טרמוגרפית
            </h2>
            <p className="text-lg text-gray-600">
              כל מה שצריך לדעת על סקירה טרמוגרפית מקצועית
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מהי סקירה טרמוגרפית?</h3>
                <p className="text-gray-600">
                  סקירה טרמוגרפית היא תהליך מתקדם המשתמש במצלמה תרמית לזיהוי הבדלי טמפרטורה במבנים ומערכות. 
                  הטכנולוגיה מאפשרת לזהות בעיות נסתרות כמו נזילות, בעיות בידוד, ובעיות חשמל ללא צורך בהרס.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מתי צריך סקירה טרמוגרפית?</h3>
                <ul className="space-y-2">
                  {[
                    "חשד לנזילות מים נסתרות",
                    "בדיקת איכות בידוד",
                    "בדיקת מערכות חשמל",
                    "לפני רכישת דירה",
                    "בבדיקות תחזוקה שוטפת"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">איך להתכונן לסקירה?</h3>
                <ul className="space-y-2">
                  {[
                    "פינוי שטח נגיש לבדיקה",
                    "הפעלת מערכות חימום/קירור",
                    "תיעוד נקודות בעייתיות",
                    "הכנת מסמכים רלוונטיים"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">סוגי סקירות</h3>
                <div className="space-y-3">
                  {[
                    {
                      title: "סקירה כללית",
                      description: "בדיקה מקיפה של כל המבנה"
                    },
                    {
                      title: "סקירה ממוקדת",
                      description: "בדיקת אזור ספציפי עם חשד לבעיה"
                    },
                    {
                      title: "סקירה תקופתית",
                      description: "בדיקות שוטפות למניעת בעיות"
                    }
                  ].map((type, idx) => (
                    <div key={idx} className="border-r-4 border-yellow-500 pr-4">
                      <h4 className="font-bold text-gray-900">{type.title}</h4>
                      <p className="text-gray-600 text-sm">{type.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* השוואת טכנולוגיות */}
        <section id="technology-comparison" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 text-white">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              השוואת טכנולוגיות איתור
            </h2>
            <p className="text-xl opacity-90">
              סקירה טרמוגרפית מול שיטות מסורתיות
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">סקירה טרמוגרפית</h3>
                <ul className="space-y-3">
                  {[
                    "איתור מדויק ללא הרס",
                    "זיהוי בעיות בשלב מוקדם",
                    "חיסכון בזמן ועלויות",
                    "תיעוד ויזואלי מקיף",
                    "דיוק גבוה במיוחד"
                  ].map((pro, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">בדיקה ויזואלית</h3>
                <ul className="space-y-3">
                  {[
                    "מוגבל לנזק נראה לעין",
                    "קושי באיתור מדויק",
                    "לא מזהה בעיות מוקדמות",
                    "דורש ניסיון רב",
                    "אין תיעוד מדויק"
                  ].map((con, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">בדיקת לחץ</h3>
                <ul className="space-y-3">
                  {[
                    "דיוק בינוני",
                    "עלול לגרום נזק",
                    "זמן בדיקה ארוך",
                    "מוגבל לצנרת בלבד",
                    "עלות גבוהה יותר"
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">החזר השקעה (ROI)</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  method: "סקירה טרמוגרפית",
                  savings: "חיסכון של 70% בעלויות תיקון",
                  time: "זיהוי מיידי",
                  prevention: "מניעת נזקים עתידיים"
                },
                {
                  method: "בדיקה ויזואלית",
                  savings: "חיסכון מינימלי",
                  time: "זמן איתור ממושך",
                  prevention: "אין מניעה מוקדמת"
                },
                {
                  method: "בדיקת לחץ",
                  savings: "חיסכון של 30% בעלויות",
                  time: "תהליך ממושך",
                  prevention: "מניעה חלקית"
                }
              ].map((roi, idx) => (
                <div key={idx} className="bg-white/5 rounded-lg p-6">
                  <h4 className="font-bold mb-4">{roi.method}</h4>
                  <ul className="space-y-2 text-sm">
                    <li>חיסכון: {roi.savings}</li>
                    <li>זמן: {roi.time}</li>
                    <li>מניעה: {roi.prevention}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* מקרי בוחן והצלחות */}
        <section id="case-studies" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              מקרי בוחן והצלחות
            </h2>
            <p className="text-lg text-gray-600">
              סיפורי הצלחה אמיתיים של סקירה טרמוגרפית
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "איתור נזילה סמויה בבניין משרדים",
                description: "נזילה שהתגלתה בשלב מוקדם מנעה נזק של מאות אלפי שקלים",
                savings: "450,000 ₪",
                time: "3 שעות",
                image: "/images/case-study-1.jpg"
              },
              {
                title: "זיהוי בעיות בידוד בבית פרטי",
                description: "חיסכון משמעותי בהוצאות החשמל לאחר תיקון הבידוד",
                savings: "15,000 ₪ בשנה",
                time: "4 שעות",
                image: "/images/case-study-2.jpg"
              }
            ].map((case_study, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={case_study.image}
                    alt={case_study.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{case_study.title}</h3>
                  <p className="text-gray-600 mb-4">{case_study.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-3">
                      <span className="block text-sm text-gray-600">חיסכון</span>
                      <span className="font-bold text-green-600">{case_study.savings}</span>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <span className="block text-sm text-gray-600">זמן איתור</span>
                      <span className="font-bold text-blue-600">{case_study.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">סטטיסטיקות הצלחה</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  value: "98%",
                  label: "דיוק באיתור"
                },
                {
                  value: "85%",
                  label: "חיסכון בעלויות"
                },
                {
                  value: "24/7",
                  label: "זמינות שירות"
                },
                {
                  value: "100%",
                  label: "שביעות רצון"
                }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <span className="block text-3xl font-bold text-blue-600 mb-2">{stat.value}</span>
                  <span className="text-gray-600">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* מדריך לבחירת ספק */}
        <section id="supplier-guide" className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl shadow-lg p-8 text-white">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              המדריך לבחירת ספק סקירה טרמוגרפית
            </h2>
            <p className="text-xl opacity-90">
              איך לבחור את הספק המקצועי והמתאים ביותר
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">שאלות חשובות לשאול</h3>
              <ul className="space-y-3">
                {[
                  "מהו הניסיון המקצועי שלכם?",
                  "איזה ציוד משמש אתכם לסקירה?",
                  "האם יש לכם הסמכות מקצועיות?",
                  "האם אתם מספקים דוח מפורט?",
                  "מה כולל השירות שלכם?",
                  "האם יש אחריות על העבודה?"
                ].map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">תעודות והסמכות נדרשות</h3>
              <ul className="space-y-3">
                {[
                  "הסמכת Level I Thermographer",
                  "רישיון חשמלאי מוסמך",
                  "הסמכת בודק מוסמך",
                  "תעודות הכשרה מקצועית",
                  "חברות בארגונים מקצועיים"
                ].map((cert, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">רשימת תיוג לבחירת ספק</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "ניסיון וידע",
                  items: [
                    "מעל 5 שנות ניסיון",
                    "התמחות בתחום",
                    "המלצות לקוחות"
                  ]
                },
                {
                  title: "ציוד ומקצועיות",
                  items: [
                    "ציוד מתקדם ומכויל",
                    "צוות מקצועי",
                    "שירות 24/7"
                  ]
                },
                {
                  title: "שירות ואחריות",
                  items: [
                    "דוח מפורט",
                    "אחריות על העבודה",
                    "מחיר הוגן"
                  ]
                }
              ].map((category, idx) => (
                <div key={idx}>
                  <h4 className="font-bold mb-3">{category.title}</h4>
                  <ul className="space-y-2">
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* מדריך תחזוקה מונעת */}
        <section id="preventive-maintenance" className="bg-white rounded-2xl shadow-lg p-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              מדריך תחזוקה מונעת
            </h2>
            <p className="text-lg text-gray-600">
              תכנית מקיפה לתחזוקה מונעת באמצעות סקירה טרמוגרפית
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תדירות ביצוע סקירות</h3>
              <div className="space-y-4">
                {[
                  {
                    type: "מבני מגורים",
                    frequency: "פעם בשנה",
                    description: "בדיקה שנתית מקיפה של כל המבנה"
                  },
                  {
                    type: "מבני משרדים",
                    frequency: "פעמיים בשנה",
                    description: "בדיקות חצי שנתיות של מערכות קריטיות"
                  },
                  {
                    type: "מפעלי תעשייה",
                    frequency: "כל רבעון",
                    description: "בדיקות תכופות של מערכות ייצור"
                  }
                ].map((item, idx) => (
                  <div key={idx} className="border-r-4 border-blue-500 pr-4">
                    <h4 className="font-bold text-gray-900">{item.type}</h4>
                    <div className="text-sm text-gray-600">
                      <span className="block font-medium">{item.frequency}</span>
                      <span className="block">{item.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">נקודות קריטיות לבדיקה</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    category: "מערכות מים",
                    points: [
                      "צנרת ראשית",
                      "חיבורי צנרת",
                      "ברזים ושסתומים",
                      "מערכות סינון"
                    ]
                  },
                  {
                    category: "מערכות חשמל",
                    points: [
                      "לוחות חשמל",
                      "חיבורים",
                      "שנאים",
                      "מפסקים"
                    ]
                  },
                  {
                    category: "מעטפת המבנה",
                    points: [
                      "קירות חיצוניים",
                      "גג",
                      "חלונות",
                      "דלתות"
                    ]
                  },
                  {
                    category: "מערכות מיזוג",
                    points: [
                      "מזגנים",
                      "תעלות",
                      "מפוחים",
                      "מסננים"
                    ]
                  }
                ].map((category, idx) => (
                  <div key={idx}>
                    <h4 className="font-bold text-gray-900 mb-2">{category.category}</h4>
                    <ul className="space-y-1">
                      {category.points.map((point, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">חיסכון באמצעות תחזוקה מונעת</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "חיסכון כספי",
                  value: "עד 70%",
                  description: "חיסכון בעלויות תיקון ונזק"
                },
                {
                  title: "אורך חיים",
                  value: "+40%",
                  description: "הארכת חיי המערכות"
                },
                {
                  title: "יעילות",
                  value: "95%",
                  description: "מניעת תקלות מראש"
                }
              ].map((saving, idx) => (
                <div key={idx} className="text-center">
                  <span className="block text-3xl font-bold text-yellow-600 mb-2">{saving.value}</span>
                  <h4 className="font-bold text-gray-900 mb-1">{saving.title}</h4>
                  <p className="text-sm text-gray-600">{saving.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
