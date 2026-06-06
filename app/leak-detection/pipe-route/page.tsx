"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function PipeRoutePage() {
  // SEO Data
  const seoData = {
    title: 'איתור תוואי צנרת מים | מיפוי צנרת מים | שירות מקצועי',
    description: 'שירות מקצועי לאיתור תוואי צנרת מים בבית ובחצר. מיפוי מדויק של צנרת מים וביוב באמצעות ציוד מתקדם ✓ מחירים הוגנים ✓ הגעה מהירה ✓ מומחים בתחום',
    keywords: 'איתור תוואי צנרת, מיפוי צנרת מים, איתור צנרת מים, גילוי צנרת, בדיקת תוואי צנרת, מכשיר לאיתור צנרת, מיפוי קווי מים, איתור צנרת תת קרקעית',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/pipe-route',
    openGraph: {
      title: 'איתור תוואי צנרת מים | טכנולוגיה מתקדמת | אשף האינסטלציה',
      description: 'שירות מקצועי לאיתור ומיפוי תוואי צנרת מים. שימוש בטכנולוגיה מתקדמת לאיתור מדויק של צנרת מים וביוב. מומחים עם 15+ שנות ניסיון.',
      url: 'https://ashaf-d.com/leak-detection/pipe-route',
      type: 'website',
      image: 'https://ashaf-d.com/images/pipe-route-detection.jpg'
    }
  };

  // Schema.org Data
  const schemaData = {
    name: 'איתור תוואי צנרת מים',
    description: 'שירות מקצועי לאיתור ומיפוי תוואי צנרת מים בבית ובחצר, כולל איתור צנרת תת קרקעית',
    provider: {
      name: 'אשף האינסטלציה',
      image: '/images/logo.png',
      telephone: '052-4516082',
      priceRange: '₪₪₪',
      address: {
        addressLocality: 'חיפה',
        addressRegion: 'צפון'
      }
    },
    areaServed: 'חיפה והצפון',
    offers: [
      {
        name: 'איתור תוואי צנרת מים',
        description: 'שירות מקצועי לאיתור ומיפוי צנרת מים באמצעות ציוד מתקדם'
      },
      {
        name: 'מיפוי צנרת תת קרקעית',
        description: 'איתור ומיפוי מדויק של צנרת מים וביוב מתחת לאדמה'
      }
    ]
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור תוואי צנרת מים',
    subtitle: 'מיפוי מדויק של צנרת מים וביוב',
    description: 'שירות מקצועי לאיתור ומיפוי תוואי צנרת מים בבית ובחצר. צוות מומחים עם 15+ שנות ניסיון, ציוד מתקדם ודיוק מרבי.',
    mainImage: {
      src: '/images/pipe-route-detection.jpg',
      alt: 'איתור תוואי צנרת מים מקצועי'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור תוואי צנרת', href: '/leak-detection/pipe-route' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'מומחים באיתור תוואי צנרת',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור ומיפוי תוואי צנרת מים. אנו מספקים שירות מקצועי, מהיר ואמין.',
    image: {
      src: '/images/pipe-mapping.jpg',
      alt: 'מיפוי תוואי צנרת מקצועי',
      width: 1200,
      height: 800
    },
    stats: [
      {
        value: '99.9%',
        label: 'דיוק באיתור',
        icon: '📍'
      },
      {
        value: '15+',
        label: 'שנות ניסיון',
        icon: '⭐'
      },
      {
        value: '24/7',
        label: 'זמינות',
        icon: '🕒'
      }
    ],
    features: [
      'מיפוי מדויק של תוואי הצנרת',
      'שימוש בטכנולוגיה מתקדמת',
      'צוות מקצועי ומנוסה'
    ],
    benefits: [
      'מניעת נזק לתשתיות',
      'חיסכון בזמן ועלויות',
      'שירות מהיר ואמין'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'על השירות', href: '#about' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'benefits', label: 'יתרונות', href: '#benefits' },
    { id: 'tech-comparison', label: 'השוואת טכנולוגיות', href: '#tech-comparison' },
    { id: 'damage-prevention', label: 'מניעת נזקים', href: '#damage-prevention' },
    { id: 'homeowners-guide', label: 'מדריך לבעלי בתים', href: '#homeowners-guide' },
    { id: 'innovation', label: 'חדשנות וטכנולוגיה', href: '#innovation' },
    { id: 'safety', label: 'אחריות ובטיחות', href: '#safety' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  // Main Content
  const mainContent = (
    <>
      {/* About Section */}
      <article id="about" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="prose max-w-none">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איתור תוואי צנרת מקצועי
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            שירות איתור תוואי צנרת מים מקצועי מאפשר לכם לדעת בדיוק היכן עוברת הצנרת בביתכם או בחצר. 
            באמצעות ציוד מתקדם וטכנולוגיה חדישה, אנו מספקים מיפוי מדויק של מערכת המים והביוב.
          </p>
          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">יתרונות השירות:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מניעת נזק לתשתיות קיימות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיסכון בזמן ועלויות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תכנון מדויק של עבודות בנייה</span>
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
                  <span>ציוד מתקדם ומדויק</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צוות מקצועי ומנוסה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שירות מהיר ואמין</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Technology Section */}
      <article id="technology" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          טכנולוגיה מתקדמת לאיתור צנרת
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                מערכת איתור דיגיטלית
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-bold">דיוק מרבי</span>
                    <p className="text-sm text-gray-600">איתור מדויק עד לרמת הסנטימטר</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-bold">מיפוי תלת מימדי</span>
                    <p className="text-sm text-gray-600">תצוגה מתקדמת של תוואי הצנרת</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                יתרונות הטכנולוגיה
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <span className="font-bold">עבודה ללא הרס</span>
                    <p className="text-sm text-gray-600">איתור צנרת ללא צורך בחפירות</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <span className="font-bold">חיסכון בזמן</span>
                    <p className="text-sm text-gray-600">איתור מהיר ויעיל של תוואי הצנרת</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Process Section */}
      <article id="process" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          תהליך העבודה
        </h2>
        <div className="space-y-6">
          {[
            {
              step: "1",
              title: "הערכת שטח",
              content: "סקירה ראשונית של האזור וקבלת מידע על מערכת הצנרת"
            },
            {
              step: "2",
              title: "סריקה דיגיטלית",
              content: "שימוש במערכת איתור מתקדמת למיפוי תוואי הצנרת"
            },
            {
              step: "3",
              title: "מיפוי ותיעוד",
              content: "יצירת מפה מדויקת של תוואי הצנרת וסימון נקודות חשובות"
            },
            {
              step: "4",
              title: "דוח מפורט",
              content: "הכנת דוח מקיף עם המלצות והנחיות להמשך"
            }
          ].map((phase, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {phase.step}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                <p className="text-gray-600">{phase.content}</p>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Benefits Section */}
      <article id="benefits" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          היתרונות שלנו
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "🎯",
              title: "דיוק מרבי",
              description: "איתור מדויק של תוואי הצנרת"
            },
            {
              icon: "⚡",
              title: "מהירות",
              description: "שירות מהיר ויעיל"
            },
            {
              icon: "💰",
              title: "מחיר הוגן",
              description: "תמורה מלאה לכספך"
            }
          ].map((benefit, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6">
              <div className="text-3xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </article>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


      {/* FAQ Section */}
      <article id="faq" className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          שאלות נפוצות
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "כמה זמן לוקח לאתר תוואי צנרת?",
              a: "זמן האיתור תלוי בגודל השטח ומורכבות המערכת. בממוצע, איתור צנרת בבית פרטי לוקח בין שעה לשעתיים."
            },
            {
              q: "האם השירות כולל מיפוי של כל סוגי הצנרת?",
              a: "כן, אנחנו מאתרים ומפים צנרת מים, ביוב, ניקוז וצנרת השקיה."
            },
            {
              q: "האם יש צורך בחפירות לצורך האיתור?",
              a: "לא! הטכנולוגיה המתקדמת שלנו מאפשרת איתור מדויק ללא צורך בחפירות או הרס."
            }
          ].map((faq, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </article>

      {/* Technology Comparison Section */}
      <article id="tech-comparison" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          השוואת טכנולוגיות איתור צנרת
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-blue-50">
                <th className="p-4 text-right border-b-2 border-blue-100">שיטת איתור</th>
                <th className="p-4 text-right border-b-2 border-blue-100">דיוק</th>
                <th className="p-4 text-right border-b-2 border-blue-100">יתרונות</th>
                <th className="p-4 text-right border-b-2 border-blue-100">חסרונות</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-50">
                <td className="p-4 border-b border-gray-100 font-bold">מערכת דיגיטלית מתקדמת</td>
                <td className="p-4 border-b border-gray-100">גבוה מאוד (99.9%)</td>
                <td className="p-4 border-b border-gray-100">
                  <ul className="list-disc list-inside text-sm">
                    <li>דיוק מרבי</li>
                    <li>ללא הרס</li>
                    <li>מהירות ביצוע</li>
                  </ul>
                </td>
                <td className="p-4 border-b border-gray-100">
                  <ul className="list-disc list-inside text-sm">
                    <li>עלות גבוהה יותר</li>
                  </ul>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 border-b border-gray-100 font-bold">גלאי אלקטרומגנטי</td>
                <td className="p-4 border-b border-gray-100">בינוני-גבוה (85%)</td>
                <td className="p-4 border-b border-gray-100">
                  <ul className="list-disc list-inside text-sm">
                    <li>מחיר נוח</li>
                    <li>קל לשימוש</li>
                  </ul>
                </td>
                <td className="p-4 border-b border-gray-100">
                  <ul className="list-disc list-inside text-sm">
                    <li>מוגבל לצנרת מתכת</li>
                    <li>דיוק נמוך יותר</li>
                  </ul>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 border-b border-gray-100 font-bold">מצלמת תרמית</td>
                <td className="p-4 border-b border-gray-100">גבוה (95%)</td>
                <td className="p-4 border-b border-gray-100">
                  <ul className="list-disc list-inside text-sm">
                    <li>זיהוי נזילות</li>
                    <li>עבודה מהירה</li>
                  </ul>
                </td>
                <td className="p-4 border-b border-gray-100">
                  <ul className="list-disc list-inside text-sm">
                    <li>תלוי בתנאי סביבה</li>
                    <li>מחיר גבוה</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      {/* Damage Prevention Section */}
      <article id="damage-prevention" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          מניעת נזקים וחיסכון בעלויות
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">מקרים לדוגמא</h3>
            <div className="space-y-4">
              {[
                {
                  title: "מניעת פגיעה בתשתיות",
                  description: "איתור מדויק של צנרת מנע נזק של 50,000₪ בפרויקט שיפוץ",
                  saving: "50,000₪"
                },
                {
                  title: "חיסכון בזמן עבודה",
                  description: "קיצור זמן עבודה ב-70% בזכות מיפוי מדויק מראש",
                  saving: "30,000₪"
                },
                {
                  title: "מניעת נזקי רטיבות",
                  description: "איתור נזילה סמויה מנע נזקי רטיבות משמעותיים",
                  saving: "25,000₪"
                }
              ].map((case_, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900">{case_.title}</h4>
                      <p className="text-sm text-gray-600">{case_.description}</p>
                    </div>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                      חיסכון: {case_.saving}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים למניעת נזקים</h3>
            <div className="bg-gray-50 rounded-xl p-6">
              <ul className="space-y-4">
                {[
                  {
                    tip: "תכנון מוקדם",
                    description: "בצעו מיפוי צנרת לפני כל עבודת שיפוץ או בנייה"
                  },
                  {
                    tip: "תיעוד מסודר",
                    description: "שמרו על תיעוד מסודר של מיקום הצנרת בנכס"
                  },
                  {
                    tip: "בדיקות תקופתיות",
                    description: "בצעו בדיקות תקופתיות לאיתור נזילות ובעיות פוטנציאליות"
                  },
                  {
                    tip: "עבודה עם אנשי מקצוע",
                    description: "העסיקו רק אנשי מקצוע מוסמכים לעבודות צנרת"
                  }
                ].map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{tip.tip}</h4>
                      <p className="text-sm text-gray-600">{tip.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Homeowner's Guide Section */}
      <article id="homeowners-guide" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          המדריך המקיף לבעלי בתים
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">מתי צריך איתור תוואי צנרת?</h3>
            <div className="space-y-4">
              {[
                {
                  situation: "לפני שיפוץ",
                  description: "חובה לדעת היכן עוברת הצנרת לפני כל עבודת שיפוץ"
                },
                {
                  situation: "בעת רכישת נכס",
                  description: "בדיקת מצב הצנרת ומיקומה לפני רכישת דירה או בית"
                },
                {
                  situation: "חשד לנזילה",
                  description: "כאשר יש חשד לנזילה סמויה או בעיות בצנרת"
                },
                {
                  situation: "תכנון גינה",
                  description: "לפני עבודות גינון או התקנת מערכת השקיה"
                }
              ].map((item, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-4">
                  <h4 className="font-bold text-gray-900 mb-2">{item.situation}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים לבעיות בצנרת</h3>
            <div className="bg-gray-50 rounded-xl p-6">
              <ul className="space-y-4">
                {[
                  {
                    sign: "חשבון מים גבוה",
                    description: "עלייה חריגה בחשבון המים ללא שינוי בצריכה"
                  },
                  {
                    sign: "רטיבות בקירות",
                    description: "סימני רטיבות או עובש על קירות או תקרות"
                  },
                  {
                    sign: "ירידת לחץ",
                    description: "ירידה פתאומית בלחץ המים בברזים"
                  },
                  {
                    sign: "רעשים חריגים",
                    description: "רעשי זרימה או נקישות בצנרת"
                  }
                ].map((sign, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <h4 className="font-bold text-gray-900">{sign.sign}</h4>
                      <p className="text-sm text-gray-600">{sign.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Innovation and Technology Section */}
      <article id="innovation" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          חדשנות וטכנולוגיה מתקדמת
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="col-span-2">
            <h3 className="text-xl font-bold text-gray-900 mb-4">חידושים טכנולוגיים</h3>
            <div className="grid gap-4">
              {[
                {
                  title: "מיפוי תלת מימדי",
                  description: "טכנולוגיה חדשנית המאפשרת יצירת מודל תלת מימדי של מערכת הצנרת",
                  icon: "🔍"
                },
                {
                  title: "מערכת AI לניתוח נתונים",
                  description: "שימוש בבינה מלאכותית לניתוח מדויק של נתוני הסריקה",
                  icon: "🤖"
                },
                {
                  title: "חיישנים מתקדמים",
                  description: "חיישנים חדשניים המאפשרים איתור מדויק יותר של צנרת",
                  icon: "📡"
                }
              ].map((tech, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{tech.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{tech.title}</h4>
                      <p className="text-sm text-gray-600">{tech.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות הטכנולוגיה</h3>
            <div className="bg-gray-50 rounded-xl p-6">
              <ul className="space-y-4">
                {[
                  "דיוק מרבי באיתור",
                  "חיסכון משמעותי בזמן",
                  "מניעת נזקים מיותרים",
                  "תיעוד דיגיטלי מתקדם",
                  "נגישות למידע בכל זמן"
                ].map((advantage, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Safety and Warranty Section */}
      <article id="safety" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          אחריות ובטיחות
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">תקנים ואישורים</h3>
            <div className="bg-blue-50 rounded-xl p-6">
              <ul className="space-y-4">
                {[
                  {
                    title: "תקן ישראלי",
                    description: "עמידה בכל דרישות התקן הישראלי לאיתור צנרת"
                  },
                  {
                    title: "אישור משרד העבודה",
                    description: "הסמכה רשמית ממשרד העבודה לביצוע עבודות איתור צנרת"
                  },
                  {
                    title: "ביטוח מקצועי",
                    description: "ביטוח מקצועי מקיף לכל עבודה שאנו מבצעים"
                  }
                ].map((cert, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <h4 className="font-bold text-gray-900">{cert.title}</h4>
                      <p className="text-sm text-gray-600">{cert.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">אחריות ובטיחות</h3>
            <div className="space-y-4">
              <div className="bg-green-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-3">אחריות מקיפה</h4>
                <ul className="space-y-2">
                  {[
                    "אחריות מלאה על העבודה",
                    "דוח מפורט ומתועד",
                    "גיבוי דיגיטלי של כל המידע",
                    "תמיכה טכנית זמינה"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-3">נהלי בטיחות</h4>
                <ul className="space-y-2">
                  {[
                    "שימוש בציוד מגן תקני",
                    "עבודה לפי נהלי בטיחות מחמירים",
                    "צוות מוסמך ומיומן",
                    "בדיקות בטיחות שוטפות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );

  const serviceInfo: ServiceInfo = {
    id: 'pipe-route-detection',
    name: 'איתור תוואי צנרת מים',
    description: 'שירות מקצועי לאיתור ומיפוי תוואי צנרת מים בבית ובחצר, כולל איתור צנרת תת קרקעית. אנו משתמשים בטכנולוגיה מתקדמת למיפוי מדויק של מערכת המים והביוב.',
    shortDescription: 'שירות מקצועי לאיתור ומיפוי תוואי צנרת מים באמצעות ציוד מתקדם',
    features: [
      'מיפוי מדויק של תוואי הצנרת',
      'איתור צנרת תת קרקעית',
      'שימוש בטכנולוגיה מתקדמת'
    ],
    benefits: [
      'מניעת נזק לתשתיות קיימות',
      'חיסכון בזמן ועלויות',
      'תכנון מדויק של עבודות בנייה'
    ],
    equipment: [
      'מערכת איתור דיגיטלית',
      'מכשור מיפוי תלת מימדי',
      'ציוד איתור מתקדם'
    ],
    images: [
      {
        url: 'https://ashaf-insta.co.il/images/pipe-route-detection.jpg',
        alt: 'איתור תוואי צנרת מים מקצועי',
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
    description: 'שירות איתור תוואי צנרת מים בחיפה והסביבה, כולל הקריות, עכו, נהריה, כרמיאל וזכרון יעקב',
    coordinates: {
      latitude: 32.8184,
      longitude: 34.9885
    },
    neighborhoods: ['קריית אליעזר', 'הדר', 'כרמל', 'נווה שאנן'],
    nearbyAreas: ['קריות', 'עכו', 'נהריה', 'כרמיאל', 'זכרון יעקב']
  };

  const mainTitleData = {
    title: 'איתור תוואי צנרת מים',
    subtitle: 'מיפוי מדויק של צנרת מים וביוב',
    description: 'שירות מקצועי לאיתור ומיפוי תוואי צנרת מים בבית ובחצר. צוות מומחים עם 15+ שנות ניסיון, ציוד מתקדם ודיוק מרבי.',
    mainImage: {
      src: '/images/pipe-route-detection.jpg',
      alt: 'איתור תוואי צנרת מים מקצועי'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור תוואי צנרת', href: '/leak-detection/pipe-route' }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {mainContent}
    </LeakDetectionLayout>
  );
}
