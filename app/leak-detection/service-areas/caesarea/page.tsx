"use client";

import React from 'react';
import Link from 'next/link';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const fadeIn = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
            {
              question: 'כמה עולה איתור נזילה בקיסריה?',
              answer: 'עלות איתור נזילה בקיסריה נעה בדרך כלל בין 1,200 ל-2,400 ₪, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). אנו מציעים הצעת מחיר מדויקת לאחר הבנת פרטי המקרה.'
            },
            {
              question: 'כמה זמן לוקח לאתר נזילה בקיסריה?',
              answer: 'ברוב המקרים, איתור נזילה בקיסריה אורך בין שעה לשעתיים. אנו מגיעים בחצי שעה-שעה לכל מקום בקיסריה ומתחילים מיד בעבודה.'
            },
            {
              question: 'האם אתם מכסים את כל אזורי קיסריה?',
              answer: 'כן, אנו מספקים שירות איתור נזילות בכל אזורי קיסריה כולל שכונת אור ים, שכונת גולף, המרינה, קיסריה העתיקה ושאר השכונות.'
            }
          ];

export default function CaesareaLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בקיסריה. מומחים באיתור נזילה בקירות ומתחת לריצוף באמצעות מצלמה תרמית מתקדמת. שירות מהיר ומקצועי 24/7.',
    shortDescription: 'איתור מדויק של נזילות מים בקיסריה',
    features: [
      'איתור נזילות בקירות',
      'גילוי נזילות תת רצפתי',
      'שימוש במצלמה תרמית',
      'איתור נזילות בצנרת',
      'בדיקת נזילות ללא הרס',
      'שירות מקצועי 24/7'
    ],
    benefits: [
      'הגעה בין חצי שעה לשעה',
      'מחירים הוגנים',
      'ניסיון עשיר מ-2018',
      'ציוד מתקדם'
    ],
    images: [
      {
        url: '/images/leak-detection-caesarea.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בקיסריה'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'caesarea',
    name: 'קיסריה',
    nameInEnglish: 'Caesarea',
    region: 'חוף הכרמל',
    description: 'קיסריה היא עיר עתיקה ומודרנית המשלבת היסטוריה עשירה עם סטנדרטים גבוהים של מגורים ותשתיות מתקדמות',
    coordinates: {
      latitude: 32.5186,
      longitude: 34.9019
    }
  };

  const seoData = {
    title: 'איתור נזילות בקיסריה | ללא הרס | לא מאתרים לא משלמים',
    description: 'חשד לנזילה בקיסריה? מאתרים ווילות ובתים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בקיסריה', 'איתור נזילה בקיסריה', 'מאתר נזילות בקיסריה', 'חברה לאיתור נזילות בקיסריה', 'בדיקת נזילות בקיסריה', 'איתור נזילות מים בקיסריה', 'מומחה לאיתור נזילות בקיסריה', 'שירות איתור נזילות בקיסריה', 'איתור נזילות בקירות בקיסריה', 'איתור נזילות מתחת לריצוף בקיסריה'],
    openGraph: {
      title: 'איתור נזילות בקיסריה | ללא הרס | לא מאתרים לא משלמים',
      description: 'חשד לנזילה בקיסריה? מאתרים ווילות ובתים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/caesarea',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/leak-detection-caesarea.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בקיסריה'
        }
      ]
    },
    other: {
      'format-detection': 'telephone=yes',
      'revisit-after': '7 days'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות בקיסריה',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'וילות ובתים יוקרתיים בקיסריה עם בריכות וגינות — נזילות תת-קרקעיות יקרות. הקרבה לים מאיצה שחיקת צנרת. מאתרים בדיוק מלא ללא הרס. לא מאתרים — לא משלמים.'
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בקיסריה',
    subtitle: 'מומחים לאיתור נזילה בקיסריה והסביבה',
    description: 'שירות מקצועי לאיתור נזילות בקיסריה עם מצלמה תרמית מתקדמת. צוות מומחים עם ניסיון עשיר מאז 2018 באיתור נזילות בקיסריה, הגעה מהירה בחצי שעה-שעה לכל מקום בקיסריה.',
    mainImage: {
      src: '/images/leak-detection-caesarea.jpg',
      alt: 'איתור נזילות בקיסריה - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'קיסריה', href: '/leak-detection/service-areas/caesarea' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'השירות המקצועי ביותר לאיתור נזילות בקיסריה',
    subtitle: 'מומחים באיתור נזילה בקיסריה',
    description: 'אנו מתמחים באיתור נזילות מים בקיסריה והסביבה, עם דגש מיוחד על שימוש בטכנולוגיה מתקדמת ושיטות עבודה חדשניות. הצוות המקצועי שלנו מספק שירות מהיר ואמין הכולל איתור נזילות בקירות ואיתור נזילות בצנרת מתחת לריצוף בכל רחבי קיסריה.',
    image: {
      src: '/images/leak-detection-expert-caesarea.jpg',
      alt: 'מומחה לאיתור נזילות בקיסריה'
    },
    features: [
      'מצלמה תרמית מתקדמת',
      'גלאי רטיבות דיגיטליים',
      'ציוד אקוסטי חדיש',
      'מערכת סיבים אופטיים',
      'ציוד לאיתור נזילות גז',
      'מכשור לבדיקת לחץ מים'
    ],
    benefits: [
      'דיוק מרבי באיתור',
      'הגעה בחצי שעה-שעה',
      'זמינות 24/7',
      'שירות מקצועי',
      'מחירים הוגנים',
      'אחריות מלאה'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'service-areas', label: 'אזורי שירות', href: '#service-areas' },
    { id: 'services', label: 'שירותי איתור נזילות', href: '#services' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'prevention', label: 'מדריך מניעה', href: '#prevention' },
    { id: 'seasonal', label: 'המלצות עונתיות', href: '#seasonal' },
    { id: 'methods', label: 'שיטות איתור', href: '#methods' },
    { id: 'stats', label: 'נתונים וסטטיסטיקות', href: '#stats' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'forum', label: 'פורום שאלות ', href: '#forum' }
  ];

  // Custom Content for Caesarea
  const caesareaContent = (
    <>
      <article id="about" className="prose max-w-none mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          איתור נזילות מקצועי בקיסריה
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          אנו מספקים שירות מקצועי לאיתור נזילות בקיסריה והסביבה, כולל שכונת אור ים, שכונת גולף, המרינה וכל אזורי קיסריה. הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה לאיתור נזילה, כולל מצלמה תרמית FLIR E96 מתקדמת, מכשור אלקטרוני לאיתור נזילות תת קרקעיות, וציוד מתקדם נוסף.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          כמומחים לאיתור נזילות בקיסריה, אנו מתמחים באיתור נזילות בבתים פרטיים, וילות יוקרה ומבנים מסחריים. הניסיון הרב שלנו באזור מאפשר לנו להכיר את המאפיינים הייחודיים של הצנרת והתשתיות בקיסריה, ולספק פתרונות מותאמים אישית לכל לקוח.
        </p>

        <div className="bg-blue-50 rounded-xl p-6 my-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו לאיתור נזילה בקיסריה?</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>מומחים באיתור נזילות בבתי יוקרה בקיסריה</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>זמינות 24/7 לקריאות חירום בכל אזור קיסריה</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>ציוד מתקדם ביותר לאיתור נזילות ללא הרס</span>
            </li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-8 my-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4">שירות מהיר בקיסריה</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>הגעה בחצי שעה-שעה לכל מקום בקיסריה</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>זמינות 24/7 כולל שבתות וחגים</span>
              </li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4">ציוד מתקדם לאיתור נזילה</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>מצלמה תרמית FLIR E96</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>מכשור אלקטרוני מתקדם</span>
              </li>
            </ul>
          </div>
        </div>
      </article>

      <article id="service-areas" className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          אזורי שירות לאיתור נזילות בקיסריה
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            'שכונת אור ים',
            'שכונת גולף',
            'המרינה',
            'קיסריה העתיקה',
            'שכונת הפארק',
            'מרכז העיר',
            'שכונת נווה ים',
            'שדרות רוטשילד',
            'רחוב הברון'
          ].map((area, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-medium">{area}</span>
              </div>
            </div>
          ))}
        </div>
      </article>

      <article id="services" className="bg-gray-50 rounded-xl p-8 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          שירותי איתור נזילות בקיסריה
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'איתור נזילות בקירות בקיסריה',
              description: 'איתור מדויק של נזילות בקירות באמצעות מצלמה תרמית',
              icon: '🔍'
            },
            {
              title: 'איתור נזילות מתחת לריצוף בקיסריה',
              description: 'איתור נזילות בצנרת תת רצפתית ללא הרס',
              icon: '🔧'
            },
            {
              title: 'איתור נזילות בגג בקיסריה',
              description: 'איתור נזילות ורטיבות בגגות ומרפסות',
              icon: '🏠'
            },
            {
              title: 'איתור נזילות בצנרת בקיסריה',
              description: 'איתור נזילות בצנרת המים והביוב',
              icon: '🚰'
            }
          ].map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </article>

      <MidPageCTA
        title="חשדו בנזילה בקיסריה?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
      <article 
id="faq" className="bg-white rounded-xl p-8 shadow-lg mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          שאלות נפוצות - איתור נזילות בקיסריה
        </h2>
        <div className="space-y-6">
          <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </article>

      <article id="prevention" className="bg-white rounded-xl p-8 shadow-lg mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          מדריך למניעת נזילות בקיסריה
        </h2>
        <div className="prose max-w-none">
          <p className="text-gray-700 mb-6">
            כתושבי קיסריה, חשוב להכיר את המאפיינים הייחודיים של האזור המשפיעים על מערכת האינסטלציה:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">השפעת הקרבה לים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>בדיקת קורוזיה בצנרת חיצונית כל 6 חודשים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>התקנת אביזרים עמידים למים מליחים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>איטום מוגבר סביב חלונות ופתחים</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">תחזוקה מונעת</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  <span>בדיקת אטימות גג שנתית</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  <span>ניקוי תעלות ניקוז כל 3 חודשים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  <span>בדיקת מערכת השקיה תקופתית</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      <article id="seasonal" className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-8 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          המלצות עונתיות לבדיקת נזילות בקיסריה
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">חורף</h3>
            <ul className="space-y-2">
              <li>בדיקת איטום גגות</li>
              <li>ניקוי מרזבים</li>
              <li>בדיקת חלונות</li>
            </ul>
          </div>
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">אביב</h3>
            <ul className="space-y-2">
              <li>בדיקת מערכות השקיה</li>
              <li>טיפול במזגנים</li>
              <li>בדיקת ברזים</li>
            </ul>
          </div>
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">קיץ</h3>
            <ul className="space-y-2">
              <li>בדיקת צנרת חיצונית</li>
              <li>טיפול במערכת הביוב</li>
              <li>בדיקת דודי שמש</li>
            </ul>
          </div>
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">סתיו</h3>
            <ul className="space-y-2">
              <li>הכנה לחורף</li>
              <li>בדיקת בידוד צנרת</li>
              <li>ניקוי תעלות ניקוז</li>
            </ul>
          </div>
        </div>
      </article>

      <article id="methods" className="bg-white rounded-xl p-8 shadow-lg mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          מדריך לבחירת שיטת איתור נזילות בקיסריה
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-blue-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-600 mb-4">מצלמה תרמית</h3>
            <p className="text-gray-600 mb-4">מתאים במיוחד ל:</p>
            <ul className="space-y-2 text-gray-700">
              <li>• נזילות בקירות</li>
              <li>• נזילות תת רצפתיות</li>
              <li>• איתור גשרי קור</li>
            </ul>
            <div className="mt-4 text-sm text-gray-500">
              דיוק גבוה, ללא הרס
            </div>
          </div>
          <div className="border border-green-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-600 mb-4">בדיקת גז</h3>
            <p className="text-gray-600 mb-4">מתאים במיוחד ל:</p>
            <ul className="space-y-2 text-gray-700">
              <li>• צנרת תת קרקעית</li>
              <li>• מערכות הסקה</li>
              <li>• צנרת גז</li>
            </ul>
            <div className="mt-4 text-sm text-gray-500">
              יעיל לצנרת עמוקה
            </div>
          </div>
          <div className="border border-purple-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-600 mb-4">מכשור אקוסטי</h3>
            <p className="text-gray-600 mb-4">מתאים במיוחד ל:</p>
            <ul className="space-y-2 text-gray-700">
              <li>• צנרת מים ראשית</li>
              <li>• נזילות בלחץ</li>
              <li>• צנרת מתכת</li>
            </ul>
            <div className="mt-4 text-sm text-gray-500">
              מדויק לנזילות פעילות
            </div>
          </div>
        </div>
      </article>

      <article id="stats" className="bg-gray-50 rounded-xl p-8 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          נתונים וסטטיסטיקות - איתור נזילות בקיסריה
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">סוגי נזילות נפוצים בקיסריה</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between mb-2">
                  <span>נזילות בצנרת תת רצפתית</span>
                  <span className="font-bold">35%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '35%'}}></div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between mb-2">
                  <span>נזילות בקירות</span>
                  <span className="font-bold">28%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '28%'}}></div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between mb-2">
                  <span>נזילות בגג</span>
                  <span className="font-bold">22%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '22%'}}></div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">נתונים מעניינים</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">30</div>
                <div className="text-sm text-gray-600">דקות זמן תגובה ממוצע</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-sm text-gray-600">הצלחה באיתור נזילות</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">1.5</div>
                <div className="text-sm text-gray-600">שעות טיפול ממוצע</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-sm text-gray-600">לקוחות בקיסריה</div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <article id="emergency" className="bg-red-50 rounded-xl p-8 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          מדריך חירום - מה לעשות במקרה של נזילה בקיסריה
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-red-600 mb-3">צעדים מיידיים</h3>
              <ol className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-red-600">1</span>
                  <span>סגרו את ברז המים הראשי</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-red-600">2</span>
                  <span>נתקו חשמל באזור הרטוב</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-red-600">3</span>
                  <span>הרחיקו חפצים יקרי ערך</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-red-600">4</span>
                  <span>צלמו את הנזק לביטוח</span>
                </li>
              </ol>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">מספרי חירום</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>שירות חירום 24/7: 052-4516082</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>מוקד עירוני קיסריה: 106</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>אל תנסו לתקן נזילות מורכבות לבד - זה עלול להחמיר את המצב</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>שמרו על אזור הנזילה יבש ככל האפשר למניעת נזקי רטיבות</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>תעדו את כל הנזקים בצילום לצורך הביטוח</span>
              </li>
            </ul>
          </div>
        </div>
      </article>

      <article id="forum" className="bg-white rounded-xl p-8 shadow-lg mb-8">
        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          פורום שאלות ותשובות - איתור נזילות בקיסריה
        </h2>
        <div className="space-y-6">
          <div className="border-b border-gray-200 pb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">האם המים המליחים בקיסריה משפיעים על הצנרת?</h3>
                <p className="text-gray-600">כן, המים המליחים בקיסריה יכולים להאיץ תהליכי קורוזיה בצנרת. אנו ממליצים על בדיקות תקופתיות כל 6 חודשים ושימוש בחומרים עמידים לקורוזיה.</p>
              </div>
            </div>
          </div>
          <div className="border-b border-gray-200 pb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">איך מתמודדים עם נזילות בבתים קרובים לחוף?</h3>
                <p className="text-gray-600">בתים הקרובים לחוף בקיסריה דורשים טיפול מיוחד. אנו ממליצים על איטום מוגבר, שימוש בחומרים עמידים למלח ובדיקות תכופות יותר של מערכת האינסטלציה.</p>
              </div>
            </div>
          </div>
          <div className="border-b border-gray-200 pb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">מה ההבדל בין נזילות בבתים ישנים וחדשים בקיסריה?</h3>
                <p className="text-gray-600">בתים ישנים בקיסריה לרוב סובלים מבעיות בצנרת ישנה ואיטום מתבלה, בעוד בתים חדשים עשויים להתמודד עם בעיות התקנה או חומרים לא מתאימים לאקלים המקומי.</p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'עמי ברנר', rating: 5, text: 'שירות מהיר לעסק שלי. איתרו נזילה מסחרית ללא הפרעה לפעילות.', location: 'אזור תעשייה קיסריה' },
        { name: 'דפנה מלול', rating: 5, text: 'הגיעו תוך פחות משעה, עבדו בצורה נקייה ואיתרו הכל במדויק.', location: 'גן שמואל, קיסריה' },
        { name: 'ניר שחר', rating: 5, text: 'מקצוענים! פתרו בעיה שטכנאים אחרים לא הצליחו לאתר.', location: 'בינת חפר, קיסריה' },
      ]}
    >
      {caesareaContent}
      {/* תוכן מקומי */}
      <section id="caesarea-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בקיסריה: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            קיסריה היא יישוב של בתים פרטיים גדולים עם גינות, רבים מהם קרובים לים. בבית כזה יש הרבה יותר צנרת מאשר בדירה, וגם גימור יקר שלא רוצים לשבור:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">גימור יקר</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית עם ריצוף, חיפויים ועבודות נגרות יקרים, שבירה במקום הלא נכון עולה ביוקר. לכן כאן במיוחד חשוב איתור{' '}<Link href="/leak-detection/non-destructive" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ללא הרס</Link>: מצלמה תרמית ושיטות אקוסטיות מסמנים את הנקודה, ופותחים רק אותה.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">גינה, השקיה ובריכה</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית עם גינה גדולה יש קווי השקיה ארוכים, ולפעמים גם צנרת לבריכה. כשהחשבון קופץ, קודם מבודדים כל מערכת בנפרד כדי לדעת איפה הנזילה. אם היא בקו הבית שבחצר, ממשיכים ל<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור בחצר</Link> ול<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מיפוי תוואי הצנרת</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קרבה לים</h3>
              <p className="text-gray-700 leading-relaxed">
                ליד החוף, האוויר המלוח מאכל צנרת חשופה, ברזים חיצוניים וחיבורים שעל הגג. כדאי לבדוק אותם מדי פעם, לפני שהם הופכים לנזילה.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/or-akiva" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">אור עקיבא</Link>,{' '}<Link href="/leak-detection/service-areas/binyamina" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בנימינה</Link> ו<Link href="/leak-detection/service-areas/hadera" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדרה</Link>.
          </p>
        </div>
      </section>
      {/* מאמרים מקצועיים */}
      <section className="my-10 rounded-xl bg-blue-50 border border-blue-100 p-6" dir="rtl">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">מדריכים מקצועיים לאיתור נזילות</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="/blog/leak-detection/thermal-camera-leak-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות במצלמה תרמית: המדריך המלא</h3>
            <p className="mt-2 text-sm text-gray-600">המדריך המלא לאיתור נזילות ללא הרס באמצעות מצלמה תרמית — יתרונות, עלויות ומתי זה משתלם.</p>
          </a>
          <a
            href="/blog/leak-detection/wall-leaks"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות בקירות: מדריך מקיף לזיהוי וטיפול</h3>
            <p className="mt-2 text-sm text-gray-600">סימנים מחשידים, שיטות איתור מתקדמות ופתרונות לנזילות בקירות.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
