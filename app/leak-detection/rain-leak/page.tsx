"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function RainLeakDetectionPage() {
  // SEO Data
  const seoData = {
    title: 'איתור חדירת מי גשמים | בדיקת נזילות גשם בגג ובקירות | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור חדירת מי גשמים בגגות, קירות ומרפסות. מומחים באיתור נזילות גשם עם ציוד מתקדם ✓ הגעה מהירה ✓ פתרון מקצועי ✓ מחירים הוגנים',
    keywords: 'איתור חדירת מי גשמים, בדיקת נזילות גשם, איתור נזילות בגג, חדירת מים מהגג, נזילות מי גשמים, תיקון נזילות גשם, איטום נגד גשם, בעיות רטיבות בחורף',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/rain-leak',
    openGraph: {

      title: 'איתור חדירת מי גשמים מקצועי | פתרון מהיר לנזילות גשם',
      url: 'https://ashaf-d.com/leak-detection/rain-leak',
      description: 'שירות מקצועי לאיתור חדירת מי גשמים בגגות וקירות. צוות מומחים עם ציוד מתקדם לאיתור מדויק של נקודות החדירה. הגעה מהירה לכל אזור בצפון והמרכז.',

      image: 'https://ashaf-d.com/images/rain-leak-detection.jpg'
    }
  };


  // Service Info
  const serviceInfo = {
    id: 'rain-leak-detection',
    name: 'איתור חדירת מי גשמים',
    description: 'שירות מקצועי לאיתור חדירת מי גשמים בגגות, קירות ומרפסות באמצעות ציוד מתקדם',
    shortDescription: 'איתור מדויק של נקודות חדירת מי גשמים בגגות וקירות',
    features: [
      'איתור מדויק של נקודות חדירה',
      'בדיקת גגות ומרפסות',
      'צילום תרמי מתקדם',
      'פתרונות איטום מקצועיים'
    ],
    benefits: [
      'מניעת נזקי רטיבות',
      'חיסכון בעלויות תיקון',
      'פתרון מהיר ומקצועי',
      'מניעת התפתחות עובש'
    ],
    equipment: [
      'מצלמה תרמית',
      'גלאי לחות מתקדם',
      'ציוד איתור מקצועי'
    ],
    images: [
      {
        url: 'https://ashaf-insta.co.il/images/rain-leak-detection.jpg',
        alt: 'איתור חדירת מי גשמים מקצועי',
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
    description: 'שירות איתור חדירת מי גשמים בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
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
    title: 'איתור חדירת מי גשמים',
    subtitle: 'פתרון מקצועי לנזילות גשם',
    description: 'שירות מקצועי לאיתור חדירת מי גשמים בגגות, קירות ומרפסות. צוות מומחים עם ציוד מתקדם לאיתור מדויק של נקודות החדירה.',
    mainImage: {
      src: '/images/rain-leak-detection.jpg',
      alt: 'איתור חדירת מי גשמים מקצועי'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור חדירת מי גשמים', href: '/leak-detection/rain-leak' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור חדירת מי גשמים',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור מדויק של נקודות חדירת מי גשמים, כולל מצלמות תרמיות ומכשור מתקדם.',
    image: {
      src: '/images/rain-leak-expert.jpg',
      alt: 'מומחה לאיתור חדירת מי גשמים'
    },
    features: [
      'איתור מדויק של נקודות חדירה',
      'שימוש בטכנולוגיה מתקדמת',
      'צוות מקצועי ומנוסה'
    ],
    benefits: [
      'מניעת נזקי רטיבות',
      'חיסכון בעלויות',
      'פתרון מהיר ומקצועי'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'symptoms', label: 'סימני חדירת מים', href: '#symptoms' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'prevention', label: 'מניעה וטיפול', href: '#prevention' },
    { id: 'types', label: 'סוגי חדירות', href: '#types' },
    { id: 'faq', label: 'שאלות ותשובות', href: '#faq' },
    { id: 'methods', label: 'השוואת שיטות', href: '#methods' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'legal', label: 'היבטים משפטיים', href: '#legal' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* About Section */}
      <article id="about" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            איתור חדירת מי גשמים - המדריך המקיף
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            חדירת מי גשמים היא אחת הבעיות המטרידות ביותר בבתים ובמבנים, במיוחד בעונת החורף. 
            הנזק שנגרם כתוצאה מחדירת מים יכול להיות משמעותי ולהוביל לבעיות רטיבות, עובש, 
            ופגיעה במבנה. באמצעות הציוד המתקדם שלנו וצוות המומחים המיומן, אנו מספקים פתרון 
            מקיף לאיתור וטיפול בחדירת מי גשמים.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">היתרונות שלנו:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור מדויק של נקודות החדירה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש בטכנולוגיה מתקדמת</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צוות מקצועי ומנוסה</span>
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
                  <span>15+ שנות ניסיון בתחום</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שירות מהיר ומקצועי</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אחריות מלאה על העבודה</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Symptoms Section */}
      <article id="symptoms" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            סימנים לחדירת מי גשמים
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: "סימנים בקירות",
                items: [
                  "כתמי רטיבות",
                  "התקלפות צבע",
                  "עובש",
                  "סדקים",
                  "טפטוף מים"
                ]
              },
              {
                title: "סימנים בתקרה",
                items: [
                  "כתמים חומים",
                  "נזילות פעילות",
                  "התנפחות",
                  "סדקים",
                  "עיוות בתקרה"
                ]
              },
              {
                title: "סימנים נוספים",
                items: [
                  "ריח עובש",
                  "לחות גבוהה",
                  "נזק לריהוט",
                  "בעיות חשמל",
                  "קילופי טיח"
                ]
              }
            ].map((category, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      </article>

      {/* Process Section */}
      <article id="process" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            תהליך איתור חדירת מי גשמים
          </h2>
          
          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "בדיקה ראשונית",
                content: "סקירה מקיפה של האזור החשוד וביצוע בדיקות ראשוניות",
                details: [
                  "זיהוי סימני רטיבות",
                  "בדיקת היסטוריית נזילות",
                  "הערכת מצב כללית",
                  "תיעוד ראשוני"
                ]
              },
              {
                step: "2",
                title: "בדיקה מתקדמת",
                content: "שימוש בציוד מתקדם לאיתור מדויק של נקודות החדירה",
                details: [
                  "שימוש במצלמה תרמית",
                  "בדיקת לחות",
                  "סריקה דיגיטלית",
                  "מיפוי נקודות חדירה"
                ]
              },
              {
                step: "3",
                title: "אבחון וניתוח",
                content: "ניתוח מעמיק של הממצאים וקביעת תוכנית טיפול",
                details: [
                  "זיהוי מקור החדירה",
                  "הערכת היקף הנזק",
                  "קביעת דרכי טיפול",
                  "הכנת דוח מפורט"
                ]
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {phase.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                  <p className="text-gray-600 mb-4">{phase.content}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {phase.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Technology Section */}
      <article id="technology" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            הטכנולוגיה שלנו
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">מצלמה תרמית מתקדמת</h3>
              <div className="space-y-4">
                <p className="text-gray-700">
                  מצלמה תרמית FLIR E96 המאפשרת זיהוי מדויק של נקודות חדירת מים
                </p>
                <ul className="space-y-2">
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
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">ציוד מדידה מתקדם</h3>
              <div className="space-y-4">
                <p className="text-gray-700">
                  מכשירי מדידת לחות ואיתור נזילות מהמתקדמים בעולם
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מדי לחות דיגיטליים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>גלאי נזילות אולטרסוניים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Prevention Section */}
      <article id="prevention" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מניעה וטיפול בחדירת מי גשמים
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">פעולות מניעה</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">בדיקה תקופתית</h4>
                    <p className="text-gray-600">בדיקה שנתית של מערכת האיטום והניקוז</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">תחזוקה שוטפת</h4>
                    <p className="text-gray-600">ניקוי מרזבים ומערכות ניקוז באופן קבוע</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">טיפול מקצועי</h3>
              <div className="bg-blue-50 rounded-xl p-6">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">איטום מקצועי</span>
                      <p className="text-gray-600 text-sm mt-1">טיפול מקיף בנקודות החדירה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">פתרונות ארוכי טווח</span>
                      <p className="text-gray-600 text-sm mt-1">מניעת הישנות הבעיה בעתיד</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 1. סוגי חדירות מי גשמים */}
      <article id="types" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            סוגי חדירות מי גשמים
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "גג שטוח",
                icon: "🏢",
                problems: [
                  "סדקים באיטום",
                  "בעיות בניקוז",
                  "שקעים ושלוליות"
                ],
                solutions: "איטום מקצועי ושיפור מערכת הניקוז"
              },
              {
                title: "גג רעפים",
                icon: "🏠",
                problems: [
                  "רעפים שבורים",
                  "איטום לקוי",
                  "מרזבים סתומים"
                ],
                solutions: "החלפת רעפים ותיקון איטום"
              },
              {
                title: "מרפסות",
                icon: "🏗️",
                problems: [
                  "סדקים ברצפה",
                  "איטום כושל",
                  "ניקוז לקוי"
                ],
                solutions: "איטום מחדש ושיפור ניקוז"
              },
              {
                title: "חלונות וקירות",
                icon: "🪟",
                problems: [
                  "אטמים בלויים",
                  "סדקים בקירות",
                  "התקנה לקויה"
                ],
                solutions: "החלפת אטמים ואיטום היקפי"
              }
            ].map((type, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{type.title}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">בעיות נפוצות:</h4>
                    <ul className="space-y-2">
                      {type.problems.map((problem, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">פתרון מומלץ:</h4>
                    <p className="text-gray-700">{type.solutions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* 2. שאלות ותשובות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />

      <article id="faq" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            שאלות ותשובות נפוצות
          </h2>
          
          <div className="space-y-6">
            {[
              {
                q: "כמה עולה בדיקת חדירת מי גשמים?",
                a: "עלות הבדיקה מתחילה מ-500 ש״ח ותלויה בגודל השטח והמורכבות. הבדיקה כוללת שימוש במצלמה תרמית ומכשור מתקדם לאיתור מדויק של נקודות החדירה."
              },
              {
                q: "כמה זמן לוקח לאתר את מקור החדירה?",
                a: "ברוב המקרים, איתור מקור החדירה לוקח בין שעה לשעתיים. במקרים מורכבים יותר, התהליך עשוי להימשך עד 3 שעות."
              },
              {
                q: "האם חברת הביטוח מכסה את הבדיקה?",
                a: "ברוב המקרים, חברות הביטוח מכסות את עלות הבדיקה במסגרת ביטוח דירה. אנחנו מספקים דוח מפורט שמתאים לדרישות חברות הביטוח."
              },
              {
                q: "האם צריך לשבור קירות כדי לאתר את החדירה?",
                a: "בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אין צורך בהרס. אנחנו משתמשים במצלמה תרמית ומכשור מתקדם שמאפשר איתור מדויק ללא פגיעה במבנה."
              },
              {
                q: "מה כולל הדוח שמקבלים?",
                a: "הדוח כולל תיעוד מצולם של נקודות החדירה, תמונות תרמיות, הסבר מפורט על מקור הבעיה והמלצות לטיפול. הדוח מתאים גם להגשה לחברת הביטוח."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* 4. השוואת שיטות איתור */}
      <article id="methods" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            השוואת שיטות איתור חדירות מי גשמים
          </h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-xl overflow-hidden">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-right">שיטת איתור</th>
                  <th className="px-6 py-4 text-right">יתרונות</th>
                  <th className="px-6 py-4 text-right">חסרונות</th>
                  <th className="px-6 py-4 text-right">דיוק</th>
                  <th className="px-6 py-4 text-right">מחיר</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    method: "מצלמה תרמית",
                    pros: ["איתור מדויק", "ללא הרס", "תיעוד ויזואלי"],
                    cons: ["מחיר גבוה", "דורש מומחיות"],
                    accuracy: "98%",
                    price: "₪₪₪"
                  },
                  {
                    method: "בדיקת לחות",
                    pros: ["פשוט לביצוע", "זול", "מהיר"],
                    cons: ["דיוק נמוך יותר", "ללא תיעוד ויזואלי"],
                    accuracy: "70%",
                    price: "₪"
                  },
                  {
                    method: "צביעה והמתנה",
                    pros: ["זול", "פשוט"],
                    cons: ["זמן ארוך", "לא מדויק"],
                    accuracy: "50%",
                    price: "₪"
                  },
                  {
                    method: "מערכת אולטרסונית",
                    pros: ["איתור מדויק", "ללא הרס"],
                    cons: ["יקר", "מוגבל לסוגי חדירות"],
                    accuracy: "90%",
                    price: "₪₪₪"
                  }
                ].map((method, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{method.method}</div>
                    </td>
                    <td className="px-6 py-4">
                      <ul className="list-disc list-inside text-gray-700">
                        {method.pros.map((pro, idx) => (
                          <li key={idx}>{pro}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-4">
                      <ul className="list-disc list-inside text-gray-700">
                        {method.cons.map((con, idx) => (
                          <li key={idx}>{con}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-blue-600">
                      {method.accuracy}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {method.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      {/* 6. מדריך חירום */}
      <article id="emergency" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מדריך חירום - מה עושים כשמזהים חדירת מי גשמים?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 rounded-xl p-6 border-r-4 border-red-500">
                <h3 className="text-xl font-bold text-red-900 mb-4">צעדים מיידיים</h3>
                <ol className="space-y-4">
                  {[
                    "נתקו חשמל באזור הרטוב",
                    "הרחיקו חפצים יקרי ערך",
                    "צלמו את הנזק לתיעוד",
                    "הניחו כלים לאיסוף המים"
                  ].map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-red-800 font-bold">{index + 1}</span>
                      </div>
                      <span className="text-red-900">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-yellow-900 mb-4">טיפים להפחתת נזק</h3>
                <ul className="space-y-3">
                  {[
                    "אווררו את האזור הרטוב",
                    "הפעילו מאווררים להאצת הייבוש",
                    "בדקו סימני עובש",
                    "תעדו את התפתחות הנזק"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-yellow-900">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">מספרי חירום</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-white rounded-lg">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div>
                      <div className="font-bold text-blue-900">קריאת חירום 24/7</div>
                      <div className="text-blue-600 text-xl font-bold">052-4516082</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "מכבי אש", number: "102" },
                      { label: "משטרה", number: "100" },
                      { label: "מוקד עירוני", number: "106" },
                      { label: "חברת חשמל", number: "103" }
                    ].map((contact, index) => (
                      <div key={index} className="bg-white p-3 rounded-lg">
                        <div className="text-sm text-gray-600">{contact.label}</div>
                        <div className="font-bold text-blue-900">{contact.number}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-6 mt-6">
                <h3 className="text-xl font-bold text-green-900 mb-4">רשימת ציוד מומלץ</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "דליים וכלי איסוף",
                    "סמרטוטים וספיגה",
                    "מגבים ומטאטאים",
                    "כפפות עבודה",
                    "פנסים",
                    "שקיות אשפה חזקות"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-green-900">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 8. היבטים משפטיים */}
      <article id="legal" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            היבטים משפטיים בנזקי חדירת מי גשמים
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-purple-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-purple-900 mb-4">זכויות דיירים</h3>
                <ul className="space-y-3">
                  {[
                    "זכות לדירה תקינה ואטומה",
                    "זכות לטיפול מיידי בנזילות",
                    "זכות לפיצוי על נזקים",
                    "זכות לדרוש תיקונים מונעים"
                  ].map((right, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-purple-900">{right}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-indigo-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-indigo-900 mb-4">אחריות בעלי בתים</h3>
                <ul className="space-y-3">
                  {[
                    "תחזוקה שוטפת של המבנה",
                    "טיפול מיידי בנזילות",
                    "ביצוע תיקונים מונעים",
                    "שמירה על תקינות האיטום"
                  ].map((responsibility, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-indigo-900">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">ביטוח דירה</h3>
                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-900">מה מכסה הביטוח?</h4>
                  <ul className="space-y-2">
                    {[
                      "נזקי מים ורטיבות",
                      "איתור מקור הנזילה",
                      "תיקון הנזק",
                      "פיצוי על רכוש שניזוק"
                    ].map((coverage, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-blue-900">{coverage}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-green-900 mb-4">טיפים משפטיים</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "תיעוד",
                      content: "צלמו ותעדו את כל הנזקים והתקשורת"
                    },
                    {
                      title: "דיווח",
                      content: "דווחו מיידית לביטוח ולבעל הנכס"
                    },
                    {
                      title: "מומחה",
                      content: "קבלו חוות דעת מקצועית מוסמכת"
                    },
                    {
                      title: "מעקב",
                      content: "שמרו על כל המסמכים והקבלות"
                    }
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold text-green-900">{tip.title}: </span>
                        <span className="text-green-800">{tip.content}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>
    </LeakDetectionLayout>
  );
}
