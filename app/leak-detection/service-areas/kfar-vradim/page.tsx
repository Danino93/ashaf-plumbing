"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { q: "הבית בנוי על שיפוע והקומה התחתונה רטובה. איפה מתחילים?", a: "בבית על מדרון רטיבות בקומה התחתונה מגיעה לעיתים קרובות מכשל באיטום של הקיר התומך או של המרתף, ולא מהצנרת. בודקים את שתי האפשרויות: מצלמה תרמית מראה אם יש מקור נקודתי בצנרת, ובדיקת האיטום מראה אם המים חודרים מבחוץ." },
              { q: "חשבון המים גבוה ויש לנו גינה גדולה. זו ההשקיה?", a: "אולי. סוגרים את ברז ההשקיה הראשי ובודקים את המונה. אם הוא נעצר, הבעיה במערכת ההשקיה. אם הוא עדיין זז, הנזילה בקו של הבית, ומאתרים אותה בחצר בציוד אקוסטי." },
              { q: "אחרי לילה קר הצנרת של הדוד דולפת. מה עושים?", a: "בכפר ורדים לילות החורף קרים, וצנרת חשופה שאינה מבודדת, בעיקר של דוד השמש, יכולה להיסדק מקור. סוגרים את המים לדוד ומזמינים בדיקה. אחרי התיקון כדאי לבודד את הצנרת החשופה." }
            ];

export default function KfarVradimLeakDetection() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בכפר ורדים והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בכפר ורדים עם מצלמה תרמית וציוד מתקדם',
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד מתקדם לאיתור נזילות',
      'צוות מקצועי ומיומן',
      'שירות 24/7',
      'הגעה מהירה בחצי שעה-שעה'
    ],
    benefits: [
      'איתור מדויק של נזילות',
      'מניעת נזקי רטיבות',
      'חיסכון בעלויות תיקון',
      'שירות מקצועי ואמין',
      'אחריות על העבודה'
    ],
    images: [
      {
        url: '/images/kfar-vradim-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בכפר ורדים'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'kfar-vradim',
    name: 'כפר ורדים',
    nameInEnglish: 'Kfar Vradim',
    region: 'צפון',
    description: 'כפר ורדים הוא יישוב קהילתי במחוז הצפון, ישראל. היישוב ידוע באיכות החיים הגבוהה ובאופיו הירוק והמטופח.',
    coordinates: {
      latitude: 33.0209,
      longitude: 35.2792
    }
  };

  const seoData = {
    title: 'איתור נזילות בכפר ורדים | לא מאתרים לא משלמים',
    description: 'ריח עובש? נזילה בכפר ורדים? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בכפר ורדים',
      'מאתר נזילות בכפר ורדים',
      'חברת איתור נזילות בכפר ורדים',
      'שירות איתור נזילות בכפר ורדים',
      'איתור נזילות מים בכפר ורדים',
      'בדיקת נזילות בכפר ורדים'
    ],
    openGraph: {
      title: 'איתור נזילות בכפר ורדים | לא מאתרים לא משלמים',
      description: 'ריח עובש? נזילה בכפר ורדים? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/kfar-vradim',
      images: [
        {
          url: '/images/kfar-vradim-leak-detection.jpg',
          alt: 'איתור נזילות בכפר ורדים'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/kfar-vradim'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בכפר ורדים',
    subtitle: 'המומחים לאיתור נזילה בכפר ורדים',
    description: 'יישוב קהילתי בכפר ורדים בהרי הגליל — בתים פרטיים עם גינות ומערכות השקייה. נזילות תת-קרקעיות קשות לאיתור. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.'
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בכפר ורדים',
    subtitle: 'שירות מקצועי 24/7',
    description: 'יישוב קהילתי בכפר ורדים בהרי הגליל — בתים פרטיים עם גינות ומערכות השקייה. נזילות תת-קרקעיות קשות לאיתור. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/kfar-vradim-leak-detection.jpg',
      alt: 'איתור נזילות בכפר ורדים - אשף האינסטלציה'
    },
    breadcrumbs: [
      {
        label: 'דף הבית',
        href: '/'
      },
      {
        label: 'איתור נזילות',
        href: '/leak-detection'
      },
      {
        label: 'אזורי שירות',
        href: '/leak-detection/service-areas'
      },
      {
        label: 'כפר ורדים',
        href: '/leak-detection/service-areas/kfar-vradim'
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בכפר ורדים',
    subtitle: 'טכנולוגיה מתקדמת ושירות מקצועי',
    description: 'צוות המומחים שלנו בכפר ורדים מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה לאיתור נזילות בכפר ורדים'
    },
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד אלקטרוני חדיש',
      'צוות מקצועי עם ניסיון רב',
      'שירות 24/7 בכל אזור כפר ורדים'
    ],
    benefits: [
      'איתור מדויק של נזילות ללא הרס',
      'חיסכון בזמן ובעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: 'about',
      label: 'אודות השירות',
      href: '#about'
    },
    {
      id: 'services',
      label: 'השירותים שלנו',
      href: '#services'
    },
    {
      id: 'technology',
      label: 'טכנולוגיה',
      href: '#technology'
    },
    {
      id: 'success-stories',
      label: 'סיפורי הצלחה',
      href: '#success-stories'
    },
    {
      id: 'seasonal-guide',
      label: 'מדריך עונתי',
      href: '#seasonal-guide'
    },
    {
      id: 'tech-comparison',
      label: 'השוואת טכנולוגיות',
      href: '#tech-comparison'
    },
    {
      id: 'water-quality',
      label: 'איכות המים',
      href: '#water-quality'
    },
    {
      id: 'contact',
      label: 'צור קשר',
      href: '#contact'
    }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      reviews={[
        { name: 'עמית שחר', rating: 5, text: 'כפר ורדים — הגיעו עד אלינו לגליל המערבי מבלי להסס. זיהו נזילה בצנרת הישנה של הבית ותיקנו מהר. שירות עם כבוד לתושבי הפריפריה.', location: 'כפר ורדים' },
        { name: 'ריקי בן-דוד', rating: 5, text: 'לא ציפיתי שחברה מקצועית תגיע עד כפר ורדים, אבל אשף האינסטלציה הגיעו ועשו עבודה מעולה. נזילה בחדר שינה זוהתה ותוקנה ביום אחד.', location: 'כפר ורדים' },
        { name: 'גדי עמר', rating: 5, text: 'חיפשתי איתור נזילות באזור הגליל המערבי ומצאתי את אשף האינסטלציה. שירות אמין, מחיר הוגן ועבודה מקצועית גם בעיירות קטנות.', location: 'טמרה' },
      ]}
    >
      {/* Local Content Sections */}
      <section id="about" className="py-16">
        <div className="container mx-auto px-4">
          {/* About Kfar Vradim Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              איתור נזילות מקצועי בכפר ורדים והסביבה
            </h2>
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                אנו מספקים שירות מקצועי לאיתור נזילות בכפר ורדים והסביבה, עם דגש על איכות, מקצועיות ושירות אמין. הצוות שלנו מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR מתקדמת, מכשור אלקטרוני חדיש ומערכות גילוי מתקדמות.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                בכפר ורדים, אנו מכירים את האתגרים הייחודיים של האזור ומספקים פתרונות מותאמים לתנאי האקלים והתשתיות המקומיות. הניסיון הרב שלנו באזור מאפשר לנו לספק שירות מהיר, יעיל ומקצועי.
              </p>
            </div>

            {/* Local Services Grid */}
            <div id="services" className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">השירותים שלנו בכפר ורדים:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בקירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות מתחת לריצוף</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בצנרת</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">היתרונות שלנו:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זמינות 24/7</span>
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
                    <span>מחירים הוגנים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Local Technology Section */}
          <MidPageCTA
            title="חשדו בנזילה בכפר ורדים?‬"
            subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
          />
          <div 
id="technology" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">הטכנולוגיה המתקדמת שלנו</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-4">מצלמה תרמית FLIR</h4>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-bold">1</span>
                      </div>
                      <h5 className="font-bold text-gray-900">דיוק מרבי</h5>
                    </div>
                    <p className="text-gray-600">איתור מדויק של נזילות סמויות ללא צורך בהרס</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-bold">2</span>
                      </div>
                      <h5 className="font-bold text-gray-900">טכנולוגיה מתקדמת</h5>
                    </div>
                    <p className="text-gray-600">זיהוי הבדלי טמפרטורה מזעריים לאיתור נזילות</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">ציוד נוסף</h4>
                <div className="bg-white rounded-xl p-6 shadow">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold text-gray-900">מערכת גז חנקן</span>
                        <p className="text-gray-600 text-sm mt-1">לאיתור נזילות בצנרת תת קרקעית</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold text-gray-900">מצלמת צנרת</span>
                        <p className="text-gray-600 text-sm mt-1">לצילום פנים הצנרת ואיתור סדקים</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Local Success Stories */}
          <div id="success-stories" className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">סיפורי הצלחה מכפר ורדים</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👨</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">משפחת כהן, כפר ורדים</h4>
                    <p className="text-sm text-gray-600">איתור נזילה מתחת לריצוף</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "הגיעו במהירות, איתרו את הנזילה במדויק ללא צורך בהרס מיותר. מקצועיות ושירות מעולה!"
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👩</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">משפחת לוי, כפר ורדים</h4>
                    <p className="text-sm text-gray-600">איתור נזילה בקיר</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  "מקצוענים אמיתיים! איתרו את הנזילה בקיר במהירות ודייקנות מרשימה. ממליצים בחום!"
                </p>
              </div>
            </div>
          </div>

          {/* Seasonal Prevention Guide Section */}
          <motion.section 
            id="seasonal-guide"
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="py-16 bg-gradient-to-br from-blue-50 to-white"
          >
            <div className="container mx-auto px-4">
              <motion.div 
                initial={{ y: 50, opacity: 1 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריך מניעה עונתי</h2>
                <p className="text-xl text-gray-600">המלצות מותאמות לכל עונה בכפר ורדים</p>
              </motion.div>

              <div className="grid md:grid-cols-4 gap-6">
                {[
                  {
                    season: 'חורף',
                    icon: '❄️',
                    title: 'הכנה לחורף',
                    tips: [
                      'בידוד צנרת חיצונית',
                      'בדיקת איטום גגות',
                      'ניקוי מרזבים',
                      'הגנה מפני קפיאה'
                    ],
                    bgColor: 'bg-blue-50'
                  },
                  {
                    season: 'אביב',
                    icon: '🌸',
                    title: 'התחדשות אביבית',
                    tips: [
                      'בדיקת נזקי חורף',
                      'טיפול במערכת ההשקיה',
                      'ניקוי פילטרים',
                      'בדיקת אטמים'
                    ],
                    bgColor: 'bg-pink-50'
                  },
                  {
                    season: 'קיץ',
                    icon: '☀️',
                    title: 'התמודדות עם החום',
                    tips: [
                      'בדיקת לחץ מים',
                      'איתור סדקים בצנרת',
                      'בקרת מערכת מיזוג',
                      'חיסכון במים'
                    ],
                    bgColor: 'bg-yellow-50'
                  },
                  {
                    season: 'סתיו',
                    icon: '🍂',
                    title: 'הכנה לגשמים',
                    tips: [
                      'בדיקת תעלות ניקוז',
                      'טיפול במרזבים',
                      'איטום חלונות',
                      'בדיקת גג'
                    ],
                    bgColor: 'bg-orange-50'
                  }
                ].map((season, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, scale: 0.8, y: 50 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                    className={`${season.bgColor} rounded-2xl p-6 shadow-lg cursor-pointer`}
                  >
                    <motion.div 
                      initial={{ scale: 1 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                      className="text-4xl mb-4"
                    >
                      {season.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{season.season}</h3>
                    <h4 className="text-lg text-gray-700 mb-4">{season.title}</h4>
                    <ul className="space-y-2">
                      {season.tips.map((tip, tipIndex) => (
                        <motion.li 
                          key={tipIndex}
                          initial={{ opacity: 1, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 + tipIndex * 0.1 }}
                          className="flex items-start gap-2 text-gray-600"
                        >
                          <svg className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{tip}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Technology Comparison Section */}
          <motion.section 
            id="tech-comparison"
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="py-16 bg-white"
          >
            <div className="container mx-auto px-4">
              <motion.div 
                initial={{ y: 50, opacity: 1 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">השוואת טכנולוגיות איתור נזילות</h2>
                <p className="text-xl text-gray-600">הטכנולוגיה המתקדמת ביותר לאיתור נזילות בכפר ורדים</p>
              </motion.div>

              <div className="grid lg:grid-cols-3 gap-8">
                {[
                  {
                    title: 'מצלמה תרמית FLIR',
                    icon: '📸',
                    features: [
                      'דיוק של 0.05°C',
                      'איתור ללא הרס',
                      'זיהוי מיידי',
                      'תיעוד ויזואלי'
                    ],
                    description: 'הטכנולוגיה המתקדמת ביותר לאיתור נזילות סמויות',
                    recommended: true
                  },
                  {
                    title: 'מערכת גז חנקן',
                    icon: '🔍',
                    features: [
                      'איתור נזילות עמוקות',
                      'מתאים לכל סוגי הצנרת',
                      'ללא סכנה לתשתיות',
                      'דיוק גבוה'
                    ],
                    description: 'פתרון מושלם לאיתור נזילות בצנרת תת קרקעית',
                    recommended: true
                  },
                  {
                    title: 'שיטות מסורתיות',
                    icon: '🔧',
                    features: [
                      'פתיחת קירות',
                      'זמן איתור ארוך',
                      'נזק אפשרי למבנה',
                      'עלות גבוהה'
                    ],
                    description: 'שיטות ישנות שעלולות לגרום נזק מיותר',
                    recommended: false
                  }
                ].map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    whileHover={{ y: -10, transition: { duration: 0.2 } }}
                    className={`rounded-2xl p-6 ${
                      tech.recommended
                        ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200'
                        : 'bg-gray-50'
                    } cursor-pointer`}
                  >
                    <motion.div 
                      initial={{ scale: 1, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      className="text-4xl mb-4"
                    >
                      {tech.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{tech.title}</h3>
                    <p className="text-gray-600 mb-6">{tech.description}</p>
                    <ul className="space-y-3">
                      {tech.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex}
                          initial={{ opacity: 1, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 + featureIndex * 0.1 }}
                          className="flex items-center gap-2"
                        >
                          <svg
                            className={`w-5 h-5 ${
                              tech.recommended ? 'text-blue-500' : 'text-gray-400'
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d={tech.recommended ? 'M5 13l4 4L19 7' : 'M6 18L18 6M6 6l12 12'}
                            />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    {tech.recommended && (
                      <motion.div 
                        initial={{ opacity: 1, scale: 1 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.2 + 0.5 }}
                        className="mt-6"
                      >
                        <span className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm">
                          מומלץ ביותר
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Water Quality Index Section */}
          <motion.section 
            id="water-quality"
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="py-16 bg-gradient-to-br from-blue-50 to-white"
          >
            <div className="container mx-auto px-4">
              <motion.div 
                initial={{ y: 50, opacity: 1 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדד איכות המים בכפר ורדים</h2>
                <p className="text-xl text-gray-600">מידע חשוב על איכות המים באזורכם</p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <motion.div 
                  initial={{ x: -50, opacity: 1 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">השפעת נזילות על איכות המים</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: 'חדירת מזהמים',
                        description: 'נזילות עלולות לאפשר חדירת מזהמים למערכת המים',
                        severity: 'high'
                      },
                      {
                        title: 'שינויי לחץ',
                        description: 'נזילות משפיעות על לחץ המים ועלולות לפגוע באיכותם',
                        severity: 'medium'
                      },
                      {
                        title: 'היווצרות עובש',
                        description: 'נזילות מתמשכות מובילות להיווצרות עובש ובקטריות',
                        severity: 'high'
                      }
                    ].map((issue, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 1, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.2 }}
                        whileHover={{ x: 10, transition: { duration: 0.2 } }}
                        className="flex items-start gap-4 cursor-pointer"
                      >
                        <motion.div 
                          initial={{ scale: 1 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.2 }}
                          className={`w-3 h-3 rounded-full mt-2 ${
                            issue.severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                          }`} 
                        />
                        <div>
                          <h4 className="font-bold text-gray-900">{issue.title}</h4>
                          <p className="text-gray-600">{issue.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ x: 50, opacity: 1 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">המלצות לשמירה על איכות המים</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: 'בדיקות תקופתיות',
                        description: 'ביצוע בדיקות איכות מים תקופתיות',
                        icon: '🔍'
                      },
                      {
                        title: 'תחזוקה מונעת',
                        description: 'טיפול מונע במערכת המים והצנרת',
                        icon: '🔧'
                      },
                      {
                        title: 'ניטור שוטף',
                        description: 'מעקב אחר שינויים בלחץ ואיכות המים',
                        icon: '📊'
                      },
                      {
                        title: 'טיפול מיידי',
                        description: 'טיפול מיידי בנזילות שמתגלות',
                        icon: '⚡'
                      }
                    ].map((tip, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 1, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.2 }}
                        whileHover={{ x: -10, transition: { duration: 0.2 } }}
                        className="flex items-start gap-4 cursor-pointer"
                      >
                        <motion.div 
                          initial={{ scale: 1, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.2 }}
                          className="text-2xl"
                        >
                          {tip.icon}
                        </motion.div>
                        <div>
                          <h4 className="font-bold text-gray-900">{tip.title}</h4>
                          <p className="text-gray-600">{tip.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <motion.div 
                initial={{ y: 50, opacity: 1 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-blue-600 text-white rounded-2xl p-8"
              >
                <div className="text-center">
                  <motion.h3 
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="text-2xl font-bold mb-4"
                  >
                    דאגה לאיכות המים שלכם
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 1 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="text-xl text-blue-100 mb-8"
                  >
                    אנחנו כאן כדי להבטיח את איכות המים בביתכם
                  </motion.p>
                  <motion.a
                    initial={{ scale: 0.8, opacity: 1 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    href="tel:+972524516082"
                    className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    צרו קשר לבדיקה מקצועית
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.section>
        </div>
      </section>
      {/* תוכן מקומי */}
      <section id="kfar-vradim-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בכפר ורדים: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            כפר ורדים הוא יישוב של בתים פרטיים על גבעות הגליל המערבי, ורוב הבתים בו נבנו משנות השמונים ואילך. בבית פרטי על גבעה יש כמה מקומות שבהם נזילה נפוצה במיוחד:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בית על מדרון</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית שבנוי על שיפוע, הקיר והרצפה שצמודים לאדמה סופגים את מי הגשם שזורמים במורד. רטיבות בקומה התחתונה היא לעיתים קרובות{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link> של הקיר התומך או של המרתף, ולא נזילה מהצנרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צנרת ארוכה בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                בחלקות גדולות, קו המים מהמונה לבית ארוך, ולצידו יש קווי השקיה רבים. כדי לדעת אם הנזילה בקו הבית או בהשקיה, סוגרים את ההשקיה ובודקים את המונה. אם הוא עדיין זז, ממשיכים ל<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">חורף קר</h3>
              <p className="text-gray-700 leading-relaxed">
                בגובה של הגליל, לילות החורף קרים. צנרת חשופה שאינה מבודדת, בעיקר זו של{' '}<Link href="/water-heaters" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">דוד השמש</Link>, עלולה להיסדק מקור.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/maalot" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מעלות</Link> ו<Link href="/leak-detection/service-areas/karmiel" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כרמיאל</Link>.
          </p>
        </div>
      </section>

      {/* שאלות נפוצות מקומיות */}
      <section id="faq" className="my-10 scroll-mt-32" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">שאלות נפוצות - איתור נזילות בכפר ורדים</h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((f) => (
              <div key={f.q} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.q}</h3>
                <p className="text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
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
