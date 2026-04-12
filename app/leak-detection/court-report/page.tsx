"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function CourtReportPage() {
  const serviceInfo: ServiceInfo = {
    id: "court-report",
    name: "דוחות בתי משפט ודוחות לביטוח - אשף האינסטלציה",
    description: "שירות מקצועי להכנת דוחות בתי משפט, דוח לבית משפט, דוחות לביטוח ודוחות לחברות ביטוח. מומחים בהכנת חוות דעת מקצועית ✓ מוכר בבתי משפט ✓ מקובל בחברות ביטוח ✓ מחירים הוגנים",
    priceRange: "₪₪₪",
    images: [{
      url: "/images/court-report-og.jpg",
      width: 1200,
      height: 630,
      alt: "דוחות בתי משפט ודוחות לביטוח - אשף האינסטלציה"
    }],
    features: [
      "דוחות מקצועיים ומקיפים",
      "מוכר בכל בתי המשפט",
      "מקובל בחברות הביטוח",
      "תיעוד מצולם ותרמי"
    ],
    benefits: [
      "מומחים מוסמכים",
      "ציוד מתקדם",
      "ניסיון רב שנים",
      "אחוזי הצלחה גבוהים"
    ]
  };

  const cityInfo: CityInfo = {
    id: "israel",
    name: "ישראל",
    nameInEnglish: "Israel",
    region: "כל הארץ",
    description: "שירות ארצי להכנת דוחות בתי משפט ודוחות לביטוח",
    coordinates: {
      latitude: 31.7683,
      longitude: 35.2137
    }
  };

  // SEO Data
  const seoData = {
    title: 'דוחות בתי משפט | דוח לבית משפט | דוח לביטוח | חוות דעת מומחה | אשף האינסטלציה',
    description: 'שירות מקצועי להכנת דוחות בתי משפט, דוח לבית משפט, דוחות לביטוח ודוחות לחברות ביטוח. מומחים בהכנת חוות דעת מקצועית ✓ מוכר בבתי משפט ✓ מקובל בחברות ביטוח ✓ מחירים הוגנים',
    keywords: [
      'דוחות בתי משפט',
      'דוח בית משפט',
      'דוח לבית משפט',
      'דוח מומחה לבית משפט',
      'דוח לביטוח',
      'דוחות לביטוח',
      'דוחות לחברות ביטוח',
      'חוות דעת מומחה',
      'חוות דעת הנדסית',
      'דוח נזילות לבית משפט',
      'דוח נזילות לביטוח'
    ],
    openGraph: {
      title: 'דוחות בתי משפט ודוחות לביטוח | דוח מומחה לבית משפט | אשף האינסטלציה',
      description: 'שירות מקצועי להכנת דוחות בתי משפט, דוחות לביטוח וחוות דעת מומחה. צוות מומחים מוסמך עם ציוד מתקדם ומוניטין רב בבתי משפט וחברות ביטוח.',
      url: 'https://ashaf-d.com/leak-detection/court-report',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/court-report-og.jpg',
          width: 1200,
          height: 630,
          alt: 'דוחות בתי משפט ודוחות לביטוח - אשף האינסטלציה'
        }
      ]
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/court-report',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'דוחות בתי משפט ודוחות לביטוח',
    subtitle: 'חוות דעת מקצועית מוכרת',
    description: 'שירות מקצועי להכנת דוחות בתי משפט, דוחות לביטוח וחוות דעת מומחה לאיתור נזילות. צוות מומחים מוסמך עם ציוד מתקדם ומוניטין רב בבתי משפט וחברות ביטוח.',
    mainImage: {
      src: '/images/court-report-hero.jpg',
      alt: 'דוח מומחה לבית משפט ולביטוח לאיתור נזילות'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'דוחות בתי משפט וביטוח', href: '/leak-detection/court-report' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'דוחות בתי משפט מדוחות לביטוח',
    subtitle: 'מומחים מוסמכים',
    description: 'צוות המומחים שלנו מתמחה בהכנת דוחות מקצועיים המוכרים בבתי משפט וחברות ביטוח. אנו משלבים טכנולוגיה מתקדמת עם ניסיון רב שנים להכנת חוות דעת מקיפה ומדויקת.',
    image: {
      src: '/images/court-report-expert.jpg',
      alt: 'מומחה מכין דוח לבית משפט ולביטוח'
    },
    features: [
      "דוחות מקצועיים ומקיפים",
      "מוכר בבתי משפט וביטוח",
      "צוות מומחים מוסמך",
      "ציוד מתקדם ומדויק"
    ],
    benefits: [
      "תיעוד מצולם מקיף",
      "צילומים תרמיים",
      "ניתוח מקצועי",
      "אחוזי הצלחה גבוהים"
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'equipment', label: 'ציוד מתקדם', href: '#equipment' },
    { id: 'statistics', label: 'סטטיסטיקות', href: '#statistics' },
    { id: 'timeline', label: 'לוח זמנים', href: '#timeline' },
    { id: 'dictionary', label: 'מילון מונחים', href: '#dictionary' },
    { id: 'calculator', label: 'מחשבון פיצויים', href: '#calculator' },
    { id: 'comparison', label: 'השוואת דוחות', href: '#comparison' },
    { id: 'simulator', label: 'סימולטור תביעות', href: '#simulator' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "דוחות בתי משפט ודוחות לביטוח",
    subtitle: "שירות מקצועי להכנת דוחות מומחה",
    description: "צוות מומחים מוסמך להכנת דוחות בתי משפט, דוחות לביטוח וחוות דעת מקצועית. מוכר בכל בתי המשפט וחברות הביטוח בישראל."
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* About Section */}
      <section id="about" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            דוחות בתי משפט מדוחות לביטוח - שירות מקצועי ומקיף
          </h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מתמחים בהכנת דוחות מקצועיים ומקיפים לבתי משפט, דוחות לביטוח וחוות דעת מומחה בנושא איתור נזילות. 
              הדוחות שלנו מוכרים ומקובלים בכל בתי המשפט בישראל ובחברות הביטוח המובילות, ומהווים בסיס איתן לתביעות משפטיות וטיפול בנזקי נזילות.
            </p>

            <div className="bg-blue-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">סוגי הדוחות שאנו מספקים:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דוח מומחה לבית משפט</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דוח לחברת ביטוח</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חוות דעת מומחה לתביעות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דוח נזקי נזילות לביטוח</span>
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">יתרונות הדוח המקצועי:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>תיעוד מצולם מקיף ומפורט</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>צילומים תרמיים מתקדמים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ניתוח מקצועי של הממצאים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">למה לבחור בנו?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מומחים מוסמכים ומנוסים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ציוד מתקדם ומדויק</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מוכר בכל בתי המשפט</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            תהליך הכנת דוח מקצועי לבית משפט
          </h2>
          <div className="grid gap-8">
            {[
              {
                step: "1",
                title: "בדיקה מקיפה",
                content: "ביצוע בדיקה מקיפה של האזור הנפגע כולל צילום תרמי ובדיקות מתקדמות",
                icon: "🔍"
              },
              {
                step: "2",
                title: "תיעוד מפורט",
                content: "תיעוד מצולם מקיף של כל הממצאים כולל צילומים תרמיים והסברים מפורטים",
                icon: "📸"
              },
              {
                step: "3",
                title: "ניתוח מקצועי",
                content: "ניתוח מעמיק של הממצאים והכנת חוות דעת מקצועית מפורטת",
                icon: "📊"
              },
              {
                step: "4",
                title: "הכנת הדוח",
                content: "הכנת דוח מפורט הכולל את כל הממצאים, התיעוד והמסקנות המקצועיות",
                icon: "📄"
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl">
                  {phase.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    שלב {index + 1} - {phase.title}
                  </h3>
                  <p className="text-gray-600">{phase.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section id="equipment" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            ציוד מתקדם לאיתור מדויק
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                מצלמה תרמית FLIR E96
              </h3>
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
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תיעוד ויגיטלי מתקדם</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                מערכת סיב אופטי
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צילום פנים צנרת HD</span>
                </li>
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
                  <span>תיעוד וידאו מקצועי</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Success Cases Section */}
      <section id="cases" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מקרי הצלחה
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "תביעת ביטוח מוצלחת",
                description: "דוח מקצועי שהוביל לפיצוי מלא מחברת הביטוח",
                result: "פיצוי של 50,000 ₪"
              },
              {
                title: "הוכחת רשלנות קבלן",
                description: "חוות דעת מקצועית שהוכיחה רשלנות בעבודות אינסטלציה",
                result: "פסיקה לטובת הלקוח"
              },
              {
                title: "איתור נזילה מורכבת",
                description: "איתור וטיפול בנזילה מורכבת שגרמה לנזקים משמעותיים",
                result: "פיצוי מלא מהביטוח"
              }
            ].map((case_, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{case_.title}</h3>
                <p className="text-gray-600 mb-4">{case_.description}</p>
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg text-sm font-medium">
                  {case_.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="statistics" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            סטטיסטיקות והישגים
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                value: "97%",
                label: "הצלחה בתביעות ביטוח",
                description: "אחוז התביעות שהתקבלו במלואן"
              },
              {
                value: "3-5",
                label: "ימי עבודה בממוצע",
                description: "זמן ממוצע להכנת דוח מקיף"
              },
              {
                value: "2500+",
                label: "דוחות שהוגשו",
                description: "בבתי משפט וחברות ביטוח"
              },
              {
                value: "15+",
                label: "שנות ניסיון",
                description: "בהכנת דוחות מקצועיים"
              }
            ].map((stat, index) => (
              <div key={index} className="bg-blue-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="font-semibold text-gray-900 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">התפלגות סוגי התביעות</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="text-lg font-bold text-blue-600">60%</div>
                <div>תביעות ביטוח</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-lg font-bold text-blue-600">30%</div>
                <div>תביעות בבתי משפט</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-lg font-bold text-blue-600">10%</div>
                <div>חוות דעת מקצועיות</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            לוח זמנים - משלב הפנייה ועד קבלת הדוח
          </h2>
          <div className="space-y-8">
            {[
              {
                day: "יום 1",
                title: "פנייה ראשונית",
                description: "קבלת פרטי המקרה וקביעת מועד לביקור בשטח",
                status: "2-4 שעות"
              },
              {
                day: "יום 2",
                title: "ביקור בשטח",
                description: "ביצוע בדיקות מקיפות ותיעוד מלא של הממצאים",
                status: "3-4 שעות"
              },
              {
                day: "יום 3-4",
                title: "ניתוח והכנת הדוח",
                description: "עיבוד הממצאים והכנת חוות דעת מקצועית",
                status: "24-48 שעות"
              },
              {
                day: "יום 5",
                title: "הגשת הדוח",
                description: "העברת הדוח המלא ללקוח ומתן הסברים",
                status: "2-3 שעות"
              }
            ].map((phase, index) => (
              <div key={index} className="relative flex items-start">
                <div className="flex-shrink-0 w-24 text-sm font-semibold text-blue-600">
                  {phase.day}
                </div>
                <div className="flex-grow bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    שלב {index + 1} - {phase.title}
                  </h3>
                  <p className="text-gray-600 mb-2">{phase.description}</p>
                  <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {phase.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Dictionary Section */}
      <section id="dictionary" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מילון מונחים מקצועי
          </h2>
          <div className="grid gap-6">
            {[
              {
                term: "חוות דעת מומחה",
                definition: "מסמך משפטי המכיל את ממצאי הבדיקה, הניתוח המקצועי והמסקנות של המומחה בתחום"
              },
              {
                term: "דוח תרמוגרפי",
                definition: "דוח המבוסס על צילומים באמצעות מצלמה תרמית המאפשרת לזהות הבדלי טמפרטורה ונזילות מים"
              },
              {
                term: "בדיקת סיב אופטי",
                definition: "שיטת בדיקה מתקדמת המאפשרת צילום פנים צנרת וזיהוי מדויק של מיקום הנזילה"
              },
              {
                term: "תקן בדיקה",
                definition: "מערכת כללים והנחיות המגדירה את אופן ביצוע הבדיקה והכנת הדוח בהתאם לדרישות המקצועיות"
              },
              {
                term: "נזק תוצאתי",
                definition: "נזק שנגרם כתוצאה עקיפה מהנזילה, כגון נזקי רטיבות, עובש או פגיעה במבנה"
              },
              {
                term: "סקר נזקים",
                definition: "בדיקה מקיפה של כל הנזקים שנגרמו כתוצאה מהנזילה, כולל תיעוד מפורט והערכת עלויות תיקון"
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.term}</h3>
                <p className="text-gray-600">{item.definition}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compensation Calculator Section */}
      <section id="calculator" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מחשבון פיצויים - הערכה ראשונית
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">הזן את פרטי הנזק</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">סוג הנזק</label>
                  <select className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                    <option>נזילה בצנרת</option>
                    <option>הצפה</option>
                    <option>רטיבות בקירות</option>
                    <option>נזק למבנה</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">גודל השטח הנפגע (מ"ר)</label>
                  <input type="number" className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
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
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  חשב הערכה
                </button>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תוצאות ההערכה</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm text-gray-600">טווח פיצוי משוער</div>
                  <div className="text-2xl font-bold text-blue-600">₪15,000 - ₪25,000</div>
                </div>
                <div className="bg-blue-100 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">המלצות מותאמות אישית:</h4>
                  <ul className="space-y-2 text-blue-800">
                    <li>• מומלץ לתעד את הנזק באופן מיידי</li>
                    <li>• יש לשמור קבלות על כל הוצאה</li>
                    <li>• כדאי להזמין דוח מומחה בהקדם</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reports Comparison Section */}
      <section id="comparison" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השוואת סוגי דוחות מקצועיים
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">סוג הדוח</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">מטרה עיקרית</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">תכולה</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">זמן הכנה</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">שימושים נפוצים</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">דוח מומחה לבית משפט</td>
                  <td className="px-6 py-4 text-sm text-gray-600">הוכחת טענות בבית משפט</td>
                  <td className="px-6 py-4 text-sm text-gray-600">חוות דעת מקיפה, צילומים, מסקנות והמלצות</td>
                  <td className="px-6 py-4 text-sm text-gray-600">4-5 ימים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">תביעות משפטיות, סכסוכי שכנים</td>
                </tr>
                <tr className="hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">דוח לחברת ביטוח</td>
                  <td className="px-6 py-4 text-sm text-gray-600">תביעת ביטוח</td>
                  <td className="px-6 py-4 text-sm text-gray-600">תיעוד נזקים, הערכת עלויות</td>
                  <td className="px-6 py-4 text-sm text-gray-600">3-4 ימים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">תביעות ביטוח, הערכת נזקים</td>
                </tr>
                <tr className="hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">חוות דעת מקצועית</td>
                  <td className="px-6 py-4 text-sm text-gray-600">ייעוץ מקצועי</td>
                  <td className="px-6 py-4 text-sm text-gray-600">ניתוח מצב, המלצות לטיפול</td>
                  <td className="px-6 py-4 text-sm text-gray-600">2-3 ימים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">ייעוץ מקצועי, הערכת מצב</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Claims Simulator Section */}
      <section id="simulator" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            סימולטור תביעות - התנסות אינטראקטיבית
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="col-span-2">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">בחר תרחיש</h3>
                <div className="grid gap-4">
                  <div className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-blue-600">נזילה בדירה</h4>
                    <p className="text-sm text-gray-600">נזילה מצנרת ראשית שגרמה לנזקי רטיבות</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-blue-600">הצפה בחניון</h4>
                    <p className="text-sm text-gray-600">הצפת מי גשמים בחניון תת קרקעי</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-blue-600">רטיבות בקירות</h4>
                    <p className="text-sm text-gray-600">חדירת רטיבות מקירות חיצוניים</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">שלבי הטיפול</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-sm font-semibold">שלב 1</div>
                    <div className="text-xs text-gray-600">תיעוד ראשוני</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-sm font-semibold">שלב 2</div>
                    <div className="text-xs text-gray-600">הזמנת דוח מומחה</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-sm font-semibold">שלב 3</div>
                    <div className="text-xs text-gray-600">הגשת תביעה</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Wall Section */}
      <section id="certificates" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            קיר תעודות והסמכות
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "הסמכת מומחה בית משפט",
                issuer: "בית המשפט המחוזי",
                year: "2023",
                description: "הסמכה רשמית כמומחה מוסמך בתחום איתור נזילות ונזקי מים"
              },
              {
                title: "תעודת הסמכה FLIR",
                issuer: "FLIR Systems",
                year: "2022",
                description: "הסמכה בינלאומית לשימוש במצלמות תרמיות מתקדמות"
              },
              {
                title: "תעודת מהנדס מים",
                issuer: "לשכת המהנדסים",
                year: "2021",
                description: "הסמכת מהנדס מים ומערכות אינסטלציה"
              },
              {
                title: "הסמכת בודק נזקי מים",
                issuer: "מכון התקנים",
                year: "2023",
                description: "הסמכה רשמית לבדיקת נזקי מים ורטיבות במבנים"
              },
              {
                title: "תעודת מומחה לחוות דעת",
                issuer: "משרד המשפטים",
                year: "2022",
                description: "הסמכה להכנת חוות דעת מקצועיות לבתי משפט"
              },
              {
                title: "הסמכת צילום תרמי",
                issuer: "ITC International",
                year: "2023",
                description: "הסמכה בינלאומית לביצוע צילום תרמי מתקדם"
              }
            ].map((cert, index) => (
              <div key={index} className="group bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{cert.title}</h3>
                    <div className="text-sm text-gray-600">{cert.issuer} • {cert.year}</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


      {/* FAQ Section */}
      <section id="faq" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "כמה זמן לוקח להכין דוח מקצועי לבית משפט?",
                a: "הכנת דוח מקצועי אורכת בין 3-5 ימי עבודה, כולל ביצוע כל הבדיקות הנדרשות, תיעוד מקיף וכתיבת חוות הדעת המקצועית."
              },
              {
                q: "האם הדוח מתקבל בכל בתי המשפט?",
                a: "כן, הדוחות שלנו מוכרים ומקובלים בכל בתי המשפט בישראל. אנו עובדים לפי הסטנדרטים המקצועיים הגבוהים ביותר ומוכרים כמומחים בתחום."
              },
              {
                q: "מה כולל הדוח המקצועי?",
                a: "הדוח כולל תיעוד מצולם מקיף, צילומים תרמיים, ניתוח מקצועי של הממצאים, מסקנות והמלצות לטיפול. כל דוח מגובה בתיעוד מפורט ומקצועי."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
