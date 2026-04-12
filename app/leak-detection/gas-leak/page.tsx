"use client";

import React from 'react';
import LeakDetectionPageTemplate from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function GasLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'gas-leak-detection',
    name: 'איתור נזילות בגז',
    description: 'שירות מקצועי לאיתור נזילות ודליפות מים באמצעות גז. מומחים באיתור פיצוצי מים, איתור דליפות גז ובדיקת נזילות מים בצנרת',
    priceRange: '₪₪₪',
    images: [{
      url: '/images/gas-leak-detection-og.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות ודליפות בגז | טכנולוגיה מתקדמת | אשף האינסטלציה'
    }],
    features: [
      'איתור מדויק של נזילות מים',
      'שימוש בטכנולוגיית גז מתקדמת',
      'צוות מקצועי ומנוסה',
      'זמינות 24/7'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזקי רטיבות',
      'איתור ללא הרס',
      'שירות מהיר ואמין'
    ]
  };

  const cityInfo: CityInfo = {
    id: 'israel',
    name: 'ישראל',
    nameInEnglish: 'Israel',
    region: 'כל הארץ',
    description: 'שירות איתור נזילות בגז מקצועי בפריסה ארצית. צוות מומחים זמין 24/7 בכל רחבי הארץ.',
    coordinates: {
      latitude: 31.0461,
      longitude: 34.8516
    }
  };

  const seoData = {
    title: 'איתור נזילות בגז | איתור דליפות גז | בדיקת נזילות מים | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות ודליפות מים באמצעות גז. מומחים באיתור פיצוצי מים, איתור דליפות גז ובדיקת נזילות מים בצנרת ✓ זמינות 24/7 ✓ צוות מקצועי ✓ הגעה מהירה ✓ המחירים הטובים ביותר',
    keywords: ['איתור נזילות מים בגז', 'בדיקת נזילות מים', 'איתור דליפות מז', 'איתור פיצוץ מים בגז', 'מכשיר לאיתור נזילות גז', 'חברה לאיתור נזילות', 'שירות איתור נזילות', 'בדיקת דליפות מים', 'איתור דליפת גז', 'בדיקת נזילות גז'],
    openGraph: {
      title: 'איתור נזילות ודליפות בגז | טכנולוגיה מתקדמת | אשף האינסטלציה',
      description: 'שירות מקצועי לאיתור נזילות ודליפות מים באמצעות גז. איתור מדויק של דליפות מים ופיצוצי מים בעזרת טכנולוגיה מתקדמת. הגעה מהירה 24/7 לכל אזור בצפון והמרכז.',
      url: 'https://ashaf-d.com/leak-detection/gas-leak',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      image: {
        url: '/images/gas-leak-detection-og.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות ודליפות בגז | טכנולוגיה מתקדמת | אשף האינסטלציה'
      }
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/gas-leak',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות ודליפות מים בגז',
    subtitle: 'טכנולוגיה מתקדמת לאיתור נזילות ופיצוצי מים',
    description: 'שירות מקצועי לאיתור נזילות, דליפות ופיצוצי מים באמצעות גז עם ציוד מתקדם וצוות מיומן. איתור מדויק ומהיר של דליפות מים בצנרת, זמינות 24/7 והגעה מהירה לכל מקום.'
  };

  const expertData = {
    title: 'מומחים באיתור נזילות בפיצוצי מים בגז',
    subtitle: 'שירות מקצועי 24/7',
    description: 'צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר לאיתור נזילות גדליפות מים באמצעות גז. השיטה המתקדמת מאפשרת לנו לאתר במדויק כל נזילת מים בצנרת, ללא צורך בהריסת קירות או ריצוף.',
    image: {
      src: '/images/gas-leak-expert.jpg',
      alt: 'צוות מומחה באיתור נזילות מדליפות מים'
    },
    features: [
      'טכנולוגיית גז מתקדמת לאיתור מדויק',
      'צוות מקצועי ומנוסה',
      'זמינות 24/7',
      'הגעה מהירה לכל מקום'
    ],
    benefits: [
      'איתור מדויק ללא הריס',
      'חיסכון בעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות אמין ומקצועי'
    ]
  };

  // נתונים עבור Hero Section
  const heroData = {
    title: 'איתור נזילות ודליפות מים בגז',
    subtitle: 'טכנולוגיה מתקדמת לאיתור נזילות ופיצוצי מים',
    description: 'שירות מקצועי לאיתור נזילות, דליפות ופיצוצי מים באמצעות גז עם ציוד מתקדם וצוות מיומן. איתור מדויק ומהיר של דליפות מים בצנרת, זמינות 24/7 והגעה מהירה לכל מקום.',
    mainImage: {
      src: '/images/gas-leak-detection.jpg',
      alt: 'איתור נזילות ודליפות בגז'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות בגז', href: '/leak-detection/gas-leak' }
    ]
  };

  // נתונים עבור Navigation
  const navigationData = [
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'expert', label: 'מומחים', href: '#expert' },
    { id: 'burst-detection', label: 'איתור פיצוצי מים', href: '#burst-detection' },
    { id: 'statistics', label: 'נתונים מספריים', href: '#statistics' },
    { id: 'emergency-guide', label: 'מדריך לאיתור נזילות', href: '#emergency-guide' },
    { id: 'methods-comparison', label: 'השוואת שיטות', href: '#methods-comparison' },
    { id: 'leak-types', label: 'סוגי נזילות', href: '#leak-types' },
    { id: 'success-stories', label: 'הנחיות חשובות', href: '#success-stories' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  return (
    <LeakDetectionPageTemplate
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      mainTitleData={mainTitleData}
      navigationData={navigationData}
    >
      {/* תוכן ייחודי לדף איתור נזילות גז */}
      <div className="space-y-8">
        {/* Technology Section */}
        <article id="technology" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-8" data-aos="fade-right">
                <div>
                  <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">טכנולוגיה מתקדמת לאיתור נזילות בגז</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    אנו משתמשים בטכנולוגיית גז מתקדמת לאיתור נזילות מים. השיטה מבוססת על הזרמת גז מיוחד לצנרת המים, המאפשר לנו לזהות במדויק את מיקום הנזילה. הטכנולוגיה שלנו מאפשרת לנו לאתר נזילות מים בדיוק של 99.9% ולמנוע נזקים נוספים.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-800">הציוד המתקדם שלנו כולל:</h3>
                  <ul className="space-y-6">
                    <li className="flex items-start space-x-4 rtl:space-x-reverse">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800">מערכת הזרקת גז מתקדמת</h4>
                        <p className="text-gray-600 mt-1">מערכת המזרימה גז מיוחד לצנרת המים, המאפשר איתור מדויק של נקודות הדליפה.</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-4 rtl:space-x-reverse">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.828-2.828" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800">מערכות ניטור מתקדמות  </h4>
                        <p className="text-gray-600 mt-1">ציוד דיגיטלי למעקב אחר התפשטות הגז בצנרת המים ואיתור מדויק של נקודות הדליפה.</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-4 rtl:space-x-reverse">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800">סוגי גז מיוחדים  </h4>
                        <p className="text-gray-600 mt-1">1. גז חנקן </p>
                        <p className="text-gray-600 mt-1">2. גז מימן </p>
                        <p className="text-gray-600 mt-1">3. גז הליום </p>
                      </div>    
                    </li>
                  </ul>
                </div>
              </div>
              <div className="relative" data-aos="zoom-in">
                <div className="relative">
                  <img
                    src="/images/gas-leak-tech.jpg"
                    alt="ציוד מתקדם לאיתור נזילות בגז"
                    className="rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-2xl flex flex-col items-center justify-center text-white transform rotate-6">
                  <span className="text-3xl font-bold">99.9%</span>
                  <span className="text-sm">דיוק באיתור</span>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-semibold">טכנולוגיה מאושרת</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        
        {/* Process Section */}
        <article id="process" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4" data-aos="fade-up">תהליך העבודה המקצועי שלנו</h2>
              <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
                פיתחנו תהליך עבודה מובנה ויעיל המבטיח איתור מדויק של נזילות מים באמצעות טכנולוגיית גז מתקדמת
              </p>
            </div>
            
            <div className="relative">
              {/* קו מחבר בין השלבים */}
              <div className="absolute top-1/2 left-4 right-4 h-1 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-600 transform -translate-y-1/2 hidden md:block"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                {/* שלב 1 */}
                <div className="relative" data-aos="fade-up" data-aos-delay="100">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
                    <div className="absolute -top-6 right-1/2 transform translate-x-1/2 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      1
                    </div>
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-4 text-center">אבחון ראשוני</h3>
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>בדיקת חשבונות מים</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>סקירת מערכת המים</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>איתור אזורים חשודים</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* שלב 2 */}
                <div className="relative" data-aos="fade-up" data-aos-delay="200">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
                    <div className="absolute -top-6 right-1/2 transform translate-x-1/2 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      2
                    </div>
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-4 text-center">הכנת המערכת</h3>
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>ניקוז המערכת</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>בדיקת כקודות גישה</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>הכנת ציוד הבדיקה</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* שלב 3 */}
                <div className="relative" data-aos="fade-up" data-aos-delay="300">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
                    <div className="absolute -top-6 right-1/2 transform translate-x-1/2 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      3
                    </div>
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-4 text-center">ביצוע הבדיקה</h3>
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>הזרמת גז לצנרת</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>סריקה עם גלאים</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>מיפוי נקודות דליפה</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* שלב 4 */}
                <div className="relative" data-aos="fade-up" data-aos-delay="400">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
                    <div className="absolute -top-6 right-1/2 transform translate-x-1/2 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      4
                    </div>
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-4 text-center">טיכום ופתרון</h3>
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>דוח מפורט</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>הצעת פתרונות</span>
                        </li>
                        <li className="flex items-start space-x-2 rtl:space-x-reverse">
                          <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>המלצות למניעה</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* יתרונות התהליך */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-blue-50 p-6 rounded-xl" data-aos="fade-up" data-aos-delay="100">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold mb-2">דיוק מרבי</h4>
                <p className="text-gray-600">איתור מדויק של נקודת הנזילה ללא צורך בהריסת קירות או ריצוף</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl" data-aos="fade-up" data-aos-delay="200">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold mb-2">בטיחות מלאה</h4>
                <p className="text-gray-600">שימוש בגז ידידותי למערכות מים, ללא סיכון למערכת או למשתמשים</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl" data-aos="fade-up" data-aos-delay="300">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold mb-2">חיסכון בזמן וכסף</h4>
                <p className="text-gray-600">איתור מהיר ומניעת נזקים מתמשכים למבנה ולרכוש</p>
              </div>
            </div>
          </div>
        </article>

        {/* Expert Section */}
        <article id="expert" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto">
              <div className="space-y-6" data-aos="fade-up">
                <div className="space-y-4 text-center">
                <h2 className="text-3xl font-bold text-gray-900">{expertData.title}</h2>
                  <p className="text-xl font-semibold text-blue-600">{expertData.subtitle}</p>
                  <p className="text-lg text-gray-700 leading-relaxed">{expertData.description}</p>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  {expertData.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="text-center p-4 bg-blue-50 rounded-lg transform hover:scale-105 transition-transform duration-300">
                      <span className="text-3xl mb-2 block">✓</span>
                      <span className="text-lg font-bold text-blue-600 block mb-1">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-800 text-center">היתרונות שלנו:</h3>
                <ul className="space-y-4">
                  {expertData.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start space-x-3 rtl:space-x-reverse bg-white p-4 rounded-lg shadow-sm">
                      <span className="flex-shrink-0 w-6 h-6 text-blue-600">✓</span>
                      <div>
                          <p className="text-gray-600">{benefit}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Statistics Section */}
        <article id="statistics" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4" data-aos="fade-up">נתונים מספריים</h2>
              <p className="text-gray-600">הישגים ומספרים שמדברים בעד עצמם</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="relative" data-aos="zoom-in" data-aos-delay="100">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 transform -rotate-3 rounded-xl"></div>
                <div className="relative bg-white p-6 rounded-xl">
                  <div className="text-4xl font-bold text-blue-600 mb-2">5,000+</div>
                  <div className="text-gray-600">נזילות גז אותרו</div>
                </div>
              </div>
              <div className="relative" data-aos="zoom-in" data-aos-delay="200">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 transform -rotate-3 rounded-xl"></div>
                <div className="relative bg-white p-6 rounded-xl">
                  <div className="text-4xl font-bold text-green-600 mb-2">98%</div>
                  <div className="text-gray-600">דיוק באיתור</div>
                </div>
              </div>
              <div className="relative" data-aos="zoom-in" data-aos-delay="300">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-600 transform -rotate-3 rounded-xl"></div>
                <div className="relative bg-white p-6 rounded-xl">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">15</div>
                  <div className="text-gray-600">דקות זמן תגובה</div>
                </div>
              </div>
              <div className="relative" data-aos="zoom-in" data-aos-delay="400">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 transform -rotate-3 rounded-xl"></div>
                <div className="relative bg-white p-6 rounded-xl">
                  <div className="text-4xl font-bold text-red-600 mb-2">24/7</div>
                  <div className="text-gray-600">זמינות מלאה</div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Emergency Guide Section */}
        <article id="emergency-guide" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4" data-aos="fade-up">מדריך לאיתור נזילות מים</h2>
              <p className="text-gray-600">מידע חיוני על טכנולוגיית איתור נזילות מים באמצעות גז</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6" data-aos="fade-right">
                <div className="bg-red-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-red-700">סימנים לנזילת מים נסתרת</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>חשבונות מים גבוהים באופן חריג</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>רטיבות או עובש בקירות ובתקרות</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>ירידת לחץ מים פתאומית</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-green-700">יתרונות השיטה</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>איתור מדויק ללא הריסת קירות</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>חיסכון משמעותי בעלויות תיקון</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>מניעת נזקי רטיבות עתידיים</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6" data-aos="fade-left">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-700">איך עובדת הטכנולוגיה?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">הזרקת גז מיוחד</h4>
                        <p className="text-gray-600">הזרמת גז ייחודי לצנרת המים שחודר דרך כל נקודת דליפה</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">סריקה מתקדמת</h4>
                        <p className="text-gray-600">שימוש בגלאים מיוחדים לזיהוי הגז שדולף מנקודת הנזילה</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">איתור מדויק</h4>
                        <p className="text-gray-600">זיהוי המיקום המדויק של הנזילה ללא צורך בהריסה</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-purple-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-purple-700">טיפים משובים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-purple-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>בדקו את חשבון המים באופן קבוע</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-purple-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>אל תחכו עם נזילות חשודות</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-purple-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>תעדו סימני רטיבות חשודים</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
  {/* Methods Comparison Section */}
        <article id="methods-comparison" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold mb-4">השוואת שיטות איתור</h2>
              <p className="text-gray-600">השוואה מקיפה בין שיטות שונות לאיתור נזילות מים</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse" data-aos="fade-up">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right border-b-2 border-blue-100">קריטריון</th>
                    <th className="p-4 text-center border-b-2 border-blue-100">שיטת גז מתקדמת</th>
                    <th className="p-4 text-center border-b-2 border-blue-100">שיטות מסורתיות</th>
                    <th className="p-4 text-center border-b-2 border-blue-100">שיטות אקוסטיות</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">דיוק באיתור</td>
                    <td className="p-4 border-b border-gray-200 text-center text-green-600">99.9%</td>
                    <td className="p-4 border-b border-gray-200 text-center text-red-600">50-60%</td>
                    <td className="p-4 border-b border-gray-200 text-center text-yellow-600">70-80%</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">זמן איתור ממוצע</td>
                    <td className="p-4 border-b border-gray-200 text-center text-green-600">2-3 שעות</td>
                    <td className="p-4 border-b border-gray-200 text-center text-red-600">יום עד שבוע</td>
                    <td className="p-4 border-b border-gray-200 text-center text-yellow-600">4-6 שעות</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">צורך בהריסה</td>
                    <td className="p-4 border-b border-gray-200 text-center text-green-600">אין צורך</td>
                    <td className="p-4 border-b border-gray-200 text-center text-red-600">נרחב</td>
                    <td className="p-4 border-b border-gray-200 text-center text-yellow-600">מינימלי</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">עלות כוללת</td>
                    <td className="p-4 border-b border-gray-200 text-center text-green-600">משתלמת</td>
                    <td className="p-4 border-b border-gray-200 text-center text-red-600">גבוהה מאוד</td>
                    <td className="p-4 border-b border-gray-200 text-center text-yellow-600">בינונית</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">התאמה לכל סוגי הנזילות</td>
                    <td className="p-4 border-b border-gray-200 text-center text-green-600">מלאה</td>
                    <td className="p-4 border-b border-gray-200 text-center text-red-600">חלקית</td>
                    <td className="p-4 border-b border-gray-200 text-center text-yellow-600">חלקית</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up">
              <div className="bg-green-50 p-4 rounded-xl">
                <h4 className="font-semibold text-green-700 mb-2">יתרונות שיטת הגז</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור מדויק ללא הריסה</span>
                  </li>
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>חיסכון משמעותי בזמן</span>
                  </li>
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בטוח למערכת המים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 p-4 rounded-xl">
                <h4 className="font-semibold text-red-700 mb-2">חסרונות שיטות מסורתיות</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>הריסה מיותרת</span>
                  </li>
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>זמן איתור ארוך</span>
                  </li>
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>עלויות גבוהות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl">
                <h4 className="font-semibold text-yellow-700 mb-2">מגבלות שיטות אקוסטיות</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>דיוק מוגבל</span>
                  </li>
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>רגישות לרעשי רקע</span>
                  </li>
                  <li className="flex items-center space-x-2 rtl:space-x-reverse">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>לא מתאים לכל סוגי הצנרת</span>
                  </li>
                </ul>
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
        <article id="faq" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4" data-aos="fade-up">שאלות נפוצות על איתור נזילות מים</h2>
            <div className="max-w-3xl mx-auto space-y-6">
              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">איך מובדת שיטת איתור נזילות מים באמצעות גז?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  השיטה מבוססת על הזרמת גז מיוחד וידידותי לסביבה לתוך צנרת המים. במקרה של נזילה, הגז יחדור דרך הסדק או החור ויעלה כלפי מעלה. באמצעות מכשירי גילוי מתקדמים, הטכנאים שלנו מזהים את המיקום המדויק של הגז הדולף, ובכך מאתרים את נקודת הנזילה במדויק.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="100">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">האם השיטה בטוחה למערכת המים הביתית?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  כן, השיטה בטוחה לחלוטין. הגז שאנו משתמשים בו הוא ניטרלי, לא רעיל ומאושר לשימוש במערכות מי שתייה. הוא מתנדף לחלוטין מהמערכת תוך זמן קצר לאחר הבדיקה, ואינו משאיר שום שאריות או השפעות על איכות המים.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="200">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">כמה זמן אורך תהליך איתור נזילת מים?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  משך הבדיקה נע בין שעה לשלוש שעות, תלוי בגודל הנכס ומורכבות מערכת המים. התהליך כולל הכנה ראשונית, הזרמת הגז למערכת, סריקה מקיפה עם מכשירי הגילוי, ולבסוף - איתור מדויק של נקודת הנזילה.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="300">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">האם צריך לפנות את הבית במהלך הבדיקה?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  לא, אין צורך לפנות את הבית. השיטה בטוחה לחלוטין ומאפשרת המשך שהייה בבית במהלך הבדיקה. עם זאת, נבקש להימנע משימוש במים בזמן הבדיקה כדי לאפשר איתור מדויק של הנזילה.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="400">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">האם השיטה מתאימה לכל סוגי הנזילות?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  השיטה מתאימה במיוחד לנזילות נסתרות בצנרת המים, כולל צינורות מתחת לרצפה, בקירות או בתקרות. היא יעילה במיוחד במקרים בהם הנזילה אינה נראית לעין ונדרש איתור מדויק ללא הריסה מיותרת.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="500">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">מה העלות של בדיקת נזילות מים בגז?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  העלות משתנה בהתאם לגודל הנכס ומורכבות המערכת. עם זאת, העלות של איתור נזילה באמצעות גז היא משתלמת מאוד בהשוואה לנזק הפוטנציאלי שעלול להיגרם מנזילה לא מטופלת או מהריסות מיותרות בניסיון לאתר את הנזילה בשיטות מיושנות.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="600">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">האם הבדיקה מכוסה על ידי חברות הביטוח?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  רוב חברות הביטוח מכירות בשיטה זו ומכסות את עלות הבדיקה במסגרת ביטוח הדירה. אנו מספקים את כל המסמכים הנדרשים להגשת התביעה לחברת הביטוח, כולל דוח מפורט על הבדיקה והממצאים.
                </p>
              </details>

              <details className="group bg-gray-50 rounded-lg p-6 [&_summary::-webkit-details-marker]:hidden" data-aos="fade-up" data-aos-delay="700">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="text-lg font-semibold">מה קורה אחרי שמאתרים את הנזילה?</h3>
                  <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                    <svg className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <svg className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  לאחר איתור הנזילה, אנו מספקים דוח מפורט הכולל את מיקום הנזילה המדויק, צילומים והמלצות לתיקון. הצוות שלנו יכול גם לבצע את התיקון הנדרש או להפנות אתכם לאנשי מקצוע מומלצים. אנו גם מציעים ייעוץ לגבי מניעת נזילות עתידיות ושמירה על תקינות מערכת המים.
                </p>
              </details>
            </div>
          </div>
        </article>

        {/* Burst Detection Section */}
        <article id="burst-detection" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">איתור פיצוצי מים בגז</h2>
              <p className="text-gray-600">פתרון מקצועי ומדויק לאיתור פיצוצי מים בצנרת באמצעות טכנולוגיית גז מתקדמת</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-700">סימנים לפיצוץ מים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>ירידה פתאומית בלחץ המים</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>רעשים חריגים בצנרת</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>חשבון מים גבוה באופן חריג</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-green-700">יתרונות השיטה</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור מדויק של מיקום הפיצוץ</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מניעת הריסה מיותרת</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חיסכון בזמן ובעלויות</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-purple-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-purple-700">תהליך האיתור</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-purple-600 font-bold">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">סריקה ראשונית</h4>
                        <p className="text-gray-600">בדיקת לחץ מים ואיתור אזורים חשודים</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-purple-600 font-bold">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">הזרמת גז</h4>
                        <p className="text-gray-600">שימוש בגז מיוחד לאיתור פיצוצים</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-purple-600 font-bold">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">איתור מדויק</h4>
                        <p className="text-gray-600">זיהוי מיקום הפיצוץ באמצעות מכשור מתקדם</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-red-700">מה לעשות במקרה של פיצוץ?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>סגירת ברז המים הראשי</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>התקשרו למומחה מיד</span>
                    </li>
                    <li className="flex items-start space-x-3 rtl:space-x-reverse">
                      <svg className="w-5 h-5 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>תעדו את הנזק</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Success Stories Section */}
        <article id="success-stories" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4" data-aos="fade-up">הנחיות חשובות לאיתור נזילות</h2>
              <p className="text-gray-600">מידע חיוני ומקיף לתהליך מוצלח של איתור נזילות מים באמצעות טכנולוגיית גז מתקדמת</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* הכנה לבדיקה */}
              <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md" data-aos="fade-up">
                <div className="flex items-start space-x-4 rtl:space-x-reverse mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">הכנה לבדיקה</h3>
                    <p className="text-gray-600">שלבי ההכנה המקיפים לבדיקה מוצלחת ומדויקת</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">1.</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">סגירת ברזי מים לא נחוצים</span>
                        <span className="text-gray-600 text-sm">זיהוי וסגירה של ברזי מים שאינם בשימוש לבידוד אזורי בדיקה</span>
                      </div>
                    </li>
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">2.</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">פינוי אזור העבודה</span>
                        <span className="text-gray-600 text-sm">הסרת חפצים וריהוט מאזורי הבדיקה לגישה מיטבית לנקודות הצנרת</span>
                      </div>
                    </li>
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">3.</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">הכנת נקודות גישה</span>
                        <span className="text-gray-600 text-sm">חשיפת נקודות גישה לצנרת וסימון מיקומי ברזים ראשיים</span>
                      </div>
                    </li>
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">4.</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">תיעוד מצב קיים</span>
                        <span className="text-gray-600 text-sm">צילום ותיעוד של אזורים חשודים לנזילות לפני תחילת הבדיקה</span>
                      </div>
                    </li>
                  </ul>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-semibold">משך ההכנה:</p>
                        <p className="text-blue-600 font-bold">15-30 דקות</p>
                      </div>
                      <div>
                        <p className="font-semibold">חשיבות:</p>
                        <p className="text-green-600 font-bold">קריטית</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      * הכנה יסודית מגדילה משמעותית את סיכויי ההצלחה של הבדיקה ומקצרת את זמן האיתור
                    </p>
                  </div>
                </div>
              </div>

              {/* במהלך הבדיקה */}
              <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md" data-aos="fade-up" data-aos-delay="100">
                <div className="flex items-start space-x-4 rtl:space-x-reverse mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">במהלך הבדיקה</h3>
                    <p className="text-gray-600">הנחיות חפורטות לשלב הבדיקה המקצועית</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">✓</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">גישה לצוות המקצועי</span>
                        <span className="text-gray-600 text-sm">אפשרו לצוות גישה חופשית לכל נקודות הבדיקה הנדרשות</span>
                      </div>
                    </li>
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">✓</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">הימנעות משימוש במים</span>
                        <span className="text-gray-600 text-sm">הימנעו מהפעלת ברזים, מכונות כביסה או מדיחי כלים בזמן הבדיקה</span>
                      </div>
                    </li>
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">✓</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">שמירה על שקט</span>
                        <span className="text-gray-600 text-sm">הימנעו מרעשי רקע שעלולים להפריע לציוד הגילוי הרגיש</span>
                      </div>
                    </li>
                    <li className="flex items-start space-x-2 rtl:space-x-reverse">
                      <span className="text-blue-600 font-bold">✓</span>
                      <div>
                        <span className="text-gray-700 font-semibold block">שיתוף מידע רלוונטי</span>
                        <span className="text-gray-600 text-sm">ספקו לצוות מידע על היסטוריית נזילות ותיקונים קודמים</span>
                      </div>
                    </li>
                  </ul>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-semibold">משך הבדיקה:</p>
                        <p className="text-blue-600 font-bold">2-3 שעות</p>
                      </div>
                      <div>
                        <p className="font-semibold">דיוק:</p>
                        <p className="text-green-600 font-bold">99.9%</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        * הבדיקה מתבצעת בשלבים מובנים תוך שימוש בטכנולוגיה מתקדמת
                      </p>
                      <p className="text-sm text-gray-600">
                        * הצוות המקצועי יעדכן אתכם לאורך כל שלבי הבדיקה
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </LeakDetectionPageTemplate>
  );
}
