"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

export default function OrAkivaLeakDetectionPage() {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 1, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardHover = {
    scale: 1.02,
    transition: { duration: 0.2 }
  };

  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות באור עקיבא והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות באור עקיבא עם מצלמה תרמית וציוד מתקדם',
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד מתקדם לאיתור נזילות',
      'צוות מקצועי ומיומן',
      'שירות 24/7',
      'הגעה מהירה בחצי שעה-שעה'
    ],
    benefits: [
      'איתור נזילות ללא הרס וקידוחים מיותרים',
      'חיסכון בזמן וכסף על ידי איתור מדויק של הנזילה',
      'מניעת נזקי רטיבות ועובש לטווח ארוך',
      'שקט נפשי עם אחריות מלאה על העבודה'
    ],
    images: [
      {
        url: '/images/or-akiva-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות באור עקיבא'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'or-akiva',
    name: 'אור עקיבא',
    nameInEnglish: 'Or Akiva',
    region: 'חוף הכרמל',
    description: 'אור עקיבא היא עיר בחוף הכרמל, המשלבת שכונות חדשות וותיקות. העיר מאופיינת במגוון סוגי בנייה ומערכות אינסטלציה.',
    coordinates: {
      latitude: 32.5006,
      longitude: 34.9165
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות באור עקיבא | מצלמה תרמית | 24/7',
    description: 'חשד לנזילה באור עקיבא? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות באור עקיבא',
      'איתור נזילה באור עקיבא',
      'מאתר נזילות אור עקיבא',
      'חברה לאיתור נזילות באור עקיבא',
      'בדיקת נזילות באור עקיבא',
      'איתור נזילות בקירות אור עקיבא',
      'איתור נזילות מתחת לריצוף אור עקיבא',
      'מצלמה תרמית אור עקיבא'
    ],
    openGraph: {
      title: 'איתור נזילות באור עקיבא | מצלמה תרמית | 24/7',
      description: 'חשד לנזילה באור עקיבא? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/or-akiva',
      images: [
        {
          url: '/images/or-akiva-leak-detection.jpg',
          alt: 'איתור נזילות באור עקיבא'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/or-akiva'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות באור עקיבא',
    subtitle: 'מומחים לאיתור נזילה באור עקיבה',
    description: 'אור עקיבא — עיר קטנה בין קיסריה לחדרה. תשתיות ישנות ובנייה מגוונת. מאתרים בדיוק ללא הרס בכל אזורי אור עקיבא. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/or-akiva-leak-detection.jpg',
      alt: 'איתור נזילות באור עקיבא - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'אור עקיבא', href: '/leak-detection/service-areas/or-akiva' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות באור עקיבא',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילה באור עקיבא',
    description: 'צוות המומחים שלנו באור עקיבא מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות.',
    image: {
      src: '/images/leak-detection-expert-or-akiva.jpg',
      alt: 'מומחה לאיתור נזילות באור עקיבא'
    },
    features: [
      'שימוש במצלמה תרמית FLIR מתקדמת',
      'איתור נזילות בקירות ומתחת לריצוף',
      'שירות מקצועי 24/7',
      'הגעה מהירה בחצי שעה-שעה',
      'צוות מומחים עם ניסיון עשיר מאז 2018',
      'מחירים הוגנים וללא הפתעות'
    ],
    benefits: [
      'איתור נזילות ללא הרס וקידוחים מיותרים',
      'חיסכון בזמן וכסף על ידי איתור מדויק של הנזילה',
      'מניעת נזקי רטיבות ועובש לטווח ארוך',
      'שקט נפשי עם אחריות מלאה על העבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'why-us', label: 'למה לבחור בנו', href: '#why-us' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'seasonal-guide', label: 'מדריך עונתי', href: '#seasonal-guide' },
    { id: 'technologies', label: 'טכנולוגיות', href: '#technologies' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'equipment', label: 'ציוד מומלץ', href: '#equipment' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  const mainTitleData = {
    title: 'איתור נזילות באור עקיבא',
    subtitle: 'שירות מקצועי לאיתור נזילה באור עקיבא',
    description: 'מומחים לאיתור נזילות באור עקיבא עם מצלמה תרמית וציוד מתקדם. שירות מהיר ומקצועי בכל שכונות העיר. הגעה בחצי שעה-שעה 24/7.',
    mainImage: {
      src: '/images/or-akiva-leak-detection.jpg',
      alt: 'איתור נזילות מקצועי באור עקיבא - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'אור עקיבא', href: '/leak-detection/service-areas/or-akiva' }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'מאיר שרון', rating: 5, text: 'שירות מהיר ומקצועי באור עקיבא. הגיעו תוך 40 דקות ואיתרו הכל.', location: 'מרכז אור עקיבא' },
        { name: 'תמר חן', rating: 5, text: 'עבודה נקייה ומדויקת. ממליצה לכל שכן!', location: 'אור עקיבא' },
        { name: 'ברוך כנפו', rating: 5, text: 'מקצוענים אמיתיים. מצאו נזילה בצנרת ישנה שגרמה להרס ממש.', location: 'אור עקיבא' },
      ]}
    >
      <div className="prose max-w-none">
        <h2 id="about" className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
          איתור נזילות באור עקיבא - שירות מקצועי 24/7
        </h2>
        <p className="text-xl mb-4 text-gray-700">
          אנו מספקים שירות מקצועי לאיתור נזילות באור עקיבא והסביבה, עם דגש על שימוש בטכנולוגיה מתקדמת ומומחיות מוכחת. הצוות שלנו מצויד במצלמה תרמית FLIR מתקדמת, מכשור אלקטרוני חדיש ומערכות גילוי מתקדמות לאיתור מדויק של נזילות.
        </p>

        <div id="why-us" className="bg-blue-50 rounded-xl p-6 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
            למה לבחור בנו לאיתור נזילה באור עקיבה?
          </h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>צוות מקצועי עם ניסיון עשיר מאז 2018 באור עקיבא והסביבה</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>שימוש במצלמה תרמית FLIR מתקדמת לאיתור מדויק</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>זמינות 24/7 לקריאות חירום בכל אור עקיבא</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>מחירים הוגנים ושקופים ללא הפתעות</span>
            </li>
          </ul>
        </div>

        <h2 id="services" className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
          שירותי איתור נזילות מקצועיים באור עקיבא
        </h2>
        <div className="grid md:grid-cols-4 gap-6 my-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3">איתור נזילות בקירות באור עקיבא</h3>
            <p className="text-gray-600 mb-4">
              שירות מקצועי לאיתור נזילות בקירות באור עקיבא באמצעות מצלמה תרמית מתקדמת, ללא צורך בהרס מיותר של הקירות.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>איתור מדויק של נזילות</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>שימוש בטכנולוגיה מתקדמת</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>פתרון מהיר ויעיל</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3">איתור נזילות מתחת לריצוף באור עקיבא</h3>
            <p className="text-gray-600 mb-4">
              איתור מדויק של נזילות מתחת לריצוף באור עקיבא באמצעות ציוד מתקדם וטכנולוגיות חדישות.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>זיהוי מדויק של מיקום הנזילה</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>עבודה ללא הרס</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>חיסכון בזמן ובעלויות</span>
              </li>
            </ul>
          </div>
        </div>

        <div id="areas" className="bg-gray-50 rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אזורי שירות - איתור נזילות באור עקיבא והסביבה
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <h3 className="font-bold text-lg mb-2">אור עקיבא מרכז</h3>
              <p className="text-gray-600">שירות מהיר בחצי שעה-שעה לאיתור נזילה</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <h3 className="font-bold text-lg mb-2">שכונת היובל</h3>
              <p className="text-gray-600">איתור נזילות מקצועי בכל השכונה</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <h3 className="font-bold text-lg mb-2">אזור התעשייה</h3>
              <p className="text-gray-600">איתור נזילות למפעלים ועסקים</p>
            </div>
          </div>
        </div>

        <div id="prices" className="bg-blue-50 rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מחירון איתור נזילות באור עקיבא
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6">
              <h4 className="text-xl font-bold text-blue-600 mb-4">בדיקה בסיסית</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה ראשונית של האזור החשוד</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש במכשור בסיסי</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דוח ממצאים ראשוני</span>
                </li>
              </ul>
              <div className="text-center mt-6">
                <span className="text-3xl font-bold text-gray-900">₪350</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h4 className="text-xl font-bold text-blue-600 mb-4">בדיקה מקיפה</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש במצלמה תרמית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה מקיפה של כל האזור</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דוח מפורט עם תמונות תרמיות</span>
                </li>
              </ul>
              <div className="text-center mt-6">
                <span className="text-3xl font-bold text-gray-900">₪550</span>
              </div>
            </div>
          </div>
        </div>

        <div id="seasonal-guide" className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך עונתי למניעת נזילות באור עקיבא
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'חורף', color: 'blue', tips: ['בדיקת איטום גגות לפני הגשמים', 'ניקוי מרזבים ותעלות ניקוז'] },
              { title: 'אביב', color: 'green', tips: ['בדיקת נזקי חורף אפשריים', 'טיפול במערכת המיזוג'] },
              { title: 'קיץ', color: 'yellow', tips: ['בדיקת צנרת מיזוג אוויר', 'איתור נזילות בצנרת השקיה'] },
              { title: 'סתיו', color: 'orange', tips: ['הכנת מערכות לחורף', 'בדיקת אטימות חלונות'] }
            ].map((season, index) => (
              <motion.div
                key={season.title}
                variants={fadeInUp}
                whileHover={cardHover}
                className="bg-white rounded-xl p-6 shadow-md transform transition-all duration-300 hover:shadow-xl"
              >
                <h3 className={`text-xl font-bold text-${season.color}-600 mb-4`}>{season.title}</h3>
                <ul className="space-y-3">
                  {season.tips.map((tip, tipIndex) => (
                    <motion.li
                      key={tipIndex}
                      initial={{ opacity: 1, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (index * 0.1) + (tipIndex * 0.1) }}
                      className="flex items-start gap-2"
                    >
                      <svg className={`w-5 h-5 text-${season.color}-500 mt-1 flex-shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <span>{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="technologies" className="bg-gray-50 rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת טכנולוגיות לאיתור נזילות באור עקיבא
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: 'מצלמה תרמית FLIR',
                description: 'איתור מדויק של נזילות בקירות וברצפה ללא הרס',
                ratings: { דיוק: 5, מהירות: 5, עלות: 3 }
              },
              {
                title: 'גלאי גז מתקדם',
                description: 'איתור נזילות גז ומים בצנרת תת קרקעית',
                ratings: { דיוק: 4, מהירות: 4, עלות: 4 }
              },
              {
                title: 'מצלמת אינספקציה',
                description: 'צילום פנים צנרת לאיתור סדקים ונזילות',
                ratings: { דיוק: 5, מהירות: 3, עלות: 4 }
              }
            ].map((tech, index) => (
              <motion.div
                key={tech.title}
                variants={fadeInUp}
                whileHover={cardHover}
                className="bg-white rounded-xl p-6 shadow-md transform transition-all duration-300 hover:shadow-xl"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-4">{tech.title}</h3>
                <div className="space-y-4">
                  <p className="text-gray-600">{tech.description}</p>
                  {Object.entries(tech.ratings).map(([key, value], ratingIndex) => (
                    <motion.div
                      key={key}
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.5 + (index * 0.2) + (ratingIndex * 0.1), duration: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <span className="font-bold">{key}:</span>
                      <div className="flex text-yellow-400">
                        {"★".repeat(value)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="emergency" className="bg-red-50 rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום - מה לעשות במקרה של נזילה באור עקיבא
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md transform transition-all duration-300 hover:shadow-xl">
                <h3 className="text-xl font-bold text-red-600 mb-4">צעדים מיידיים</h3>
                <ol className="space-y-4">
                  {[
                    'סגרו מיד את ברז המים הראשי של הבית',
                    'נתקו חשמל מהאזור הרטוב',
                    'צלמו את הנזק לצורך תיעוד',
                    'התקשרו אלינו 24/7: 052-4516082'
                  ].map((step, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 1, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (index * 0.1) }}
                      className="flex items-start gap-3"
                    >
                      <span className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center font-bold flex-shrink-0">
                        {index + 1}
                      </span>
                      <p>{step}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md transform transition-all duration-300 hover:shadow-xl">
                <h3 className="text-xl font-bold text-red-600 mb-4">פעולות מניעה</h3>
                <ul className="space-y-4">
                  {[
                    'הכירו את מיקום ברז המים הראשי',
                    'בצעו בדיקה תקופתית של צנרת',
                    'שמרו את מספר החירום שלנו'
                  ].map((action, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 1, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (index * 0.1) }}
                      className="flex items-start gap-3"
                    >
                      <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p>{action}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        <div id="equipment" className="bg-green-50 rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך קניה - ציוד מומלץ למניעת נזילות
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: 'גלאי הצפה חכם',
                image: '/images/flood-sensor.jpg',
                rating: 5,
                description: 'מתריע על נזילות בזמן אמת ישירות לטלפון',
                price: '₪150-300'
              },
              {
                title: 'ברז חכם עם חיישן',
                image: '/images/smart-valve.jpg',
                rating: 4,
                description: 'סוגר את המים אוטומטית בזיהוי נזילה',
                price: '₪500-800'
              },
              {
                title: 'מד לחץ מים דיגיטלי',
                image: '/images/pressure-meter.jpg',
                rating: 4,
                description: 'מודד שינויים בלחץ המים לזיהוי נזילות',
                price: '₪200-400'
              }
            ].map((product, index) => (
              <motion.div
                key={product.title}
                variants={fadeInUp}
                whileHover={cardHover}
                className="bg-white rounded-xl p-6 shadow-md transform transition-all duration-300 hover:shadow-xl"
              >
                <h3 className="text-xl font-bold text-green-600 mb-4">{product.title}</h3>
                <div className="space-y-4">
                  <motion.img
                    initial={{ opacity: 1, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + (index * 0.1) }}
                    src={product.image}
                    alt={product.title}
                    className="rounded-lg w-full"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.5 + (index * 0.2), duration: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <span className="font-bold">דירוג:</span>
                    <div className="flex text-yellow-400">
                      {"★".repeat(product.rating)}
                    </div>
                  </motion.div>
                  <p className="text-gray-600">{product.description}</p>
                  <p className="font-bold">מחיר ממוצע: {product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <MidPageCTA
          title="חשדו בנזילה באור עקיבא?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <div 
id="faq" className="my-8">
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות - איתור נזילות באור עקיבא
          </h3>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "נזילה מהדירה שמעליי בבניין ותיק. איך יודעים מאיפה היא מגיעה?",
              "a": "קודם צריך לדעת אם המים מגיעים מהדירה של השכן, מהצנרת המשותפת או מהאיטום. בשיכונים הוותיקים באור עקיבא כל אחת מהאפשרויות נפוצה. אנחנו מאתרים את המקור ונותנים דוח שאפשר להציג לשכן, לוועד הבית או לחברת הביטוח."
            },
            {
              "q": "כתם על הקיר בחורף. זו נזילה או לחות?",
              "a": "קרוב לים הלחות גבוהה, ולא כל כתם הוא נזילה. מצלמה תרמית ומד לחות מראים אם יש מקור נקודתי בצנרת, או שמדובר בעיבוי או בחדירת מים מבחוץ."
            },
            {
              "q": "האם יש צורך לשבור קירות לצורך איתור הנזילה?",
              "a": "בזכות השימוש במצלמה תרמית וציוד מתקדם, ברוב המקרים אין צורך בהרס כלל. אנחנו מאתרים את הנזילה בשיטות לא הרסניות."
            }
          ]} />
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-bold text-lg mb-2">נזילה מהדירה שמעליי בבניין ותיק. איך יודעים מאיפה היא מגיעה?</h4>
              <p className="text-gray-600">
                קודם צריך לדעת אם המים מגיעים מהדירה של השכן, מהצנרת המשותפת או מהאיטום. בשיכונים הוותיקים באור עקיבא כל אחת מהאפשרויות נפוצה. אנחנו מאתרים את המקור ונותנים דוח שאפשר להציג לשכן, לוועד הבית או לחברת הביטוח.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-bold text-lg mb-2">כתם על הקיר בחורף. זו נזילה או לחות?</h4>
              <p className="text-gray-600">
                קרוב לים הלחות גבוהה, ולא כל כתם הוא נזילה. מצלמה תרמית ומד לחות מראים אם יש מקור נקודתי בצנרת, או שמדובר בעיבוי או בחדירת מים מבחוץ.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-bold text-lg mb-2">האם יש צורך לשבור קירות לצורך איתור הנזילה?</h4>
              <p className="text-gray-600">
                בזכות השימוש במצלמה תרמית וציוד מתקדם, ברוב המקרים אין צורך בהרס כלל. אנחנו מאתרים את הנזילה בשיטות לא הרסניות.
              </p>
            </div>
          </div>
        </div>

        <div id="contact" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 my-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            יצירת קשר - איתור נזילות באור עקיבא
          </h2>
          <p className="text-lg mb-6">
            צריכים עזרה באיתור נזילה באור עקיבא? צוות המומחים שלנו זמין 24/7 לכל קריאה.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:+972524516082" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors">
              התקשרו עכשיו: 052-4516082
            </a>
            <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors" target="_blank" rel="noopener noreferrer">
              השאירו פרטים
            </a>
          </div>
        </div>

      </div>
      {/* תוכן מקומי */}
      <section id="or-akiva-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות באור עקיבא: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            אור עקיבא קמה בתחילת שנות החמישים, ולכן חלק גדול מהבניינים בה הם שיכונים ותיקים, לצד שכונות חדשות שנבנו בשנים האחרונות. כל סוג בנייה מביא איתו נזילות אחרות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שיכונים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים הצנרת ישנה, וחלק ממנה משותף לכל הבניין. נזילה בדירה אחת מגיעה לא פעם לתקרה של השכן מלמטה, וצריך לקבוע אם המקור בדירה, בצנרת המשותפת או באיטום. כשיש מחלוקת, מתעדים את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבנייה חדשה הצנרת עצמה בדרך כלל תקינה, והבעיות מתרכזות בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> ובאיטום של חדרי הרחצה והמרפסות.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">רטיבות או נזילה?</h3>
              <p className="text-gray-700 leading-relaxed">
                הלחות במישור החוף גבוהה, ולא כל כתם על הקיר הוא נזילה. לפעמים מדובר בעיבוי או ברטיבות מבחוץ. לפני שפותחים קיר, כדאי{' '}<Link href="/leak-detection/moisture" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">לאתר את מקור הרטיבות</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/caesarea" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">קיסריה</Link>,{' '}<Link href="/leak-detection/service-areas/binyamina" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בנימינה</Link> ו<Link href="/leak-detection/service-areas/hadera" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדרה</Link>.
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
