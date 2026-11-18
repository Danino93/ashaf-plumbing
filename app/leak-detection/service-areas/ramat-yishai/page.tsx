"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 1, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const staggerChildren = {
  initial: { opacity: 1 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

const scaleIn = {
  initial: { scale: 0.8, opacity: 1 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function RamatYishaiLeakDetection() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות ברמת ישי. צוות מומחים מקומי עם ציוד מתקדם הכולל מצלמה טרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות ברמת ישי והסביבה',
    features: [
      'איתור נזילות בקירות ללא הרס',
      'זיהוי מדויק של מיקום הנזילה',
      'מדידת רמת הרטיבות בקירות',
      'צילום פנים הצנרת לאיתור בעיות'
    ],
    benefits: [
      'חיסכון בזמן ועלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין',
      'אחריות מלאה על העבודה'
    ],
    images: [
      {
        url: '/images/leak-detection-ramat-yishai.jpg',
        width: 1200,
        height: 800,
        alt: 'איתור נזילות ברמת ישי - אשף האינסטלציה'
      }
    ],
    priceRange: '₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'ramat-yishai',
    name: 'רמת ישי',
    nameInEnglish: 'Ramat Yishai',
    region: 'צפון',
    description: 'רמת ישי היא מועצה מקומית בעמק יזרעאל, המציעה איכות חיים גבוהה ושירותים מתקדמים לתושביה.',
    coordinates: {
      latitude: 32.704192,
      longitude: 35.174242
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות ברמת ישי | לא מאתרים לא משלמים',
    description: 'כתמי רטיבות ברמת ישי? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות ברמת ישי',
      'איתור נזילה ברמת ישי',
      'איתור נזילות מים ברמת ישי',
      'איתור נזילה בקירות רמת ישי',
      'מאתר נזילות רמת ישי',
      'בדיקת נזילות רמת ישי',
      'חברת איתור נזילות ברמת ישי',
      'שירות איתור נזילות ברמת ישי'
    ],
    openGraph: {
      title: 'איתור נזילות ברמת ישי | לא מאתרים לא משלמים',
      description: 'כתמי רטיבות ברמת ישי? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      images: [{ url: 'https://ashaf-d.com/images/leak-detection-ramat-yishai.jpg' }],
      url: 'https://ashaf-d.com/leak-detection/service-areas/ramat-yishai',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/ramat-yishai',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות ברמת ישי',
    subtitle: 'שירות מקצועי לאיתור נזילה בכל שכונות רמת ישי',
    description: 'בתים פרטיים ברמת ישי ובעמק יזרעאל — צנרת חיצונית, גינות ומערכות השקייה. נזילות תת-קרקעיות שלא נראות לעין. מאתרים עם ציוד מתקדם. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/leak-detection-ramat-yishai.jpg',
      alt: 'איתור נזילות ברמת ישי - אשף האינסטלציה'
    },
    breadcrumbs: [
      {
        label: 'עמוד הבית',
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
        label: 'רמת ישי',
        href: '/leak-detection/service-areas/ramat-yishai'
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות ברמת ישי',
    subtitle: 'שירות מקצועי ומהיר לתושבי רמת ישי',
    description: 'צוות המומחים המקומי שלנו ברמת ישי מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות. אנחנו מכירים היטב את מאפייני הבנייה ברמת ישי ומספקים שירות מהיר ומקצועי.',
    image: {
      src: '/images/leak-detection-expert-ramat-yishai.jpg',
      alt: 'צוות איתור נזילות מקצועי ברמת ישי'
    },
    features: [
      'איתור נזילות בקירות ללא הרס',
      'זיהוי מדויק של מיקום הנזילה',
      'מדידת רמת הרטיבות בקירות',
      'צילום פנים הצנרת לאיתור בעיות'
    ],
    benefits: [
      'חיסכון בזמן ועלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין',
      'אחריות מלאה על העבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: 'about',
      label: 'אודות',
      href: '#about'
    },
    {
      id: 'technology',
      label: 'טכנולוגיה מתקדמת',
      href: '#technology'
    },
    {
      id: 'areas',
      label: 'אזורי שירות',
      href: '#areas'
    },
    {
      id: 'pricing',
      label: 'מחירון',
      href: '#pricing'
    },
    {
      id: 'success-stories',
      label: 'סיפורי הצלחה',
      href: '#success-stories'
    },
    {
      id: 'prevention-guide',
      label: 'מדריך מניעה',
      href: '#prevention-guide'
    },
    {
      id: 'faq',
      label: 'שאלות נפוצות',
      href: '#faq'
    },
    {
      id: 'emergency',
      label: 'מדריך חירום',
      href: '#emergency'
    },
    {
      id: 'tech-comparison',
      label: 'השוואת טכנולוגיות',
      href: '#tech-comparison'
    },
    {
      id: 'seasonal-guide',
      label: 'מדריך עונתי',
      href: '#seasonal-guide'
    },
  ];

  const mainTitleData = {
    title: "איתור נזילות ברמת ישי",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות רמת ישי",
    description: "צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.",
    mainImage: {
      src: "/images/leak-detection-ramat-yishai.jpg",
      alt: "איתור נזילות ברמת ישי - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "רמת ישי", href: "/leak-detection/service-areas/ramat-yishai" }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      heroData={heroData}
      reviews={[
        { name: 'עינת קרן', rating: 5, text: 'גרה ברמת ישי ולא הבנתי מאיפה הרטיבות בקיר. אשף האינסטלציה הגיע, השתמש בציוד מיוחד ומצא נזילה מסתתרת מאחורי הגבס. עבודה מקצועית.', location: 'רמת ישי' },
        { name: 'אורן בקר', rating: 5, text: 'חיפשתי שרברב לאיתור נזילות ברמת ישי — ההמלצה שקיבלתי הייתה לאשף האינסטלציה. לא אכזב! הגיעו מהר ותיקנו ביסודיות.', location: 'רמת ישי' },
        { name: 'מאיה שם-טוב', rating: 5, text: 'צוות מקצועי ואדיב שהגיע עד רמת ישי. הנזילה בגינה שלנו זוהתה בדיוק ותוקנה ביום אחד. ממליצה מאוד לשכנים שלי.', location: 'נהלל' },
      ]}
    >
      <section className="space-y-12 max-w-7xl mx-auto px-4">
        {/* מידע מקומי על רמת ישי */}
        <motion.article 
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            איתור נזילות מקצועי ברמת ישי
          </motion.h2>
          <motion.div 
            className="prose max-w-none"
            variants={staggerChildren}
          >
            <motion.p 
              className="text-lg text-gray-700 leading-relaxed mb-6"
              variants={fadeInUp}
            >
              אנו מספקים שירות מקצועי לאיתור נזילות ברמת ישי והסביבה, עם דגש על שימוש בטכנולוגיה מתקדמת ושירות מהיר ואמין. הצוות המקצועי שלנו מכיר היטב את מאפייני הבנייה הייחודיים של רמת ישי, כולל הבתים הפרטיים, הבניינים המשותפים והמבנים המסחריים באזור.
            </motion.p>
            <motion.p 
              className="text-lg text-gray-700 leading-relaxed mb-6"
              variants={fadeInUp}
            >
              אנו מציעים פתרונות מקיפים לכל סוגי הנזילות, החל מאיתור נזילות בצנרת הביתית, דרך טיפול בנזילות בגגות ועד לפתרון בעיות מורכבות במערכות מים מסחריות. השירות שלנו זמין 24/7 לתושבי רמת ישי, עם הגעה מהירה בחצי שעה-שעה לכל קריאה.
            </motion.p>
          </motion.div>

          {/* יתרונות השירות */}
          <motion.div 
            className="grid md:grid-cols-2 gap-8 mt-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <motion.h3 
                className="text-xl font-semibold text-gray-900 mb-4"
                variants={scaleIn}
              >
                למה לבחור בנו?
              </motion.h3>
              <motion.ul 
                className="space-y-3"
                variants={staggerChildren}
              >
                <motion.li 
                  className="flex items-center gap-3"
                  variants={fadeInUp}
                >
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>הגעה מהירה לכל מקום ברמת ישי</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-3"
                  variants={fadeInUp}
                >
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ציוד מתקדם לאיתור מדויק</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-3"
                  variants={fadeInUp}
                >
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מחירים הוגנים ושקופים</span>
                </motion.li>
              </motion.ul>
            </motion.div>

            <motion.div 
              className="bg-green-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <motion.h3 
                className="text-xl font-semibold text-gray-900 mb-4"
                variants={scaleIn}
              >
                השירותים שלנו ברמת ישי
              </motion.h3>
              <motion.ul 
                className="space-y-3"
                variants={staggerChildren}
              >
                <motion.li 
                  className="flex items-center gap-3"
                  variants={fadeInUp}
                >
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקירות</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-3"
                  variants={fadeInUp}
                >
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות מתחת לריצוף</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-3"
                  variants={fadeInUp}
                >
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בצנרת</span>
                </motion.li>
              </motion.ul>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* טכנולוגיה מתקדמת */}
        <motion.article 
          id="technology"
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl font-bold mb-6"
            {...scaleIn}
          >
            הטכנולוגיה המתקדמת ביותר לאיתור נזילות ברמת ישי
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">מצלמה תרמית FLIR</h3>
              <p className="text-blue-100">
                איתור מדויק של נזילות סמויות באמצעות טכנולוגיה תרמית מתקדמת
              </p>
            </motion.div>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-2">ציוד אלקטרוני</h3>
              <p className="text-blue-100">
                מכשור מתקדם לאיתור נזילות בצנרת תת-קרקעית
              </p>
            </motion.div>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">מערכת גז חנקן</h3>
              <p className="text-blue-100">
                בדיקת לחץ מדויקת לאיתור נזילות בצנרת
              </p>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* אזורי שירות */}
        <motion.article 
          id="areas"
          className="bg-white rounded-2xl p-8 shadow-lg md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            אזורי שירות ברמת ישי והסביבה
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="flex flex-col gap-2"
              variants={fadeInUp}
            >
              <motion.h3 
                className="text-xl font-bold text-gray-900 mb-4"
                variants={scaleIn}
              >
                שכונות ברמת ישי
              </motion.h3>
              <motion.ul 
                className="space-y-2"
                variants={staggerChildren}
              >
                <motion.li 
                  className="flex items-center gap-2"
                  variants={fadeInUp}
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>נווה רם</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-2"
                  variants={fadeInUp}
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>גבעת אלונים</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-2"
                  variants={fadeInUp}
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מרכז הישוב</span>
                </motion.li>
              </motion.ul>
            </motion.div>
            <motion.div 
              className="flex flex-col gap-2"
              variants={fadeInUp}
            >
              <motion.h3 
                className="text-xl font-bold text-gray-900 mb-4"
                variants={scaleIn}
              >
                ישובים בסביבה
              </motion.h3>
              <motion.ul 
                className="space-y-2"
                variants={staggerChildren}
              >
                <motion.li 
                  className="flex items-center gap-2"
                  variants={fadeInUp}
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כפר יהושע</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-2"
                  variants={fadeInUp}
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בית שערים</span>
                </motion.li>
                <motion.li 
                  className="flex items-center gap-2"
                  variants={fadeInUp}
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>נהלל</span>
                </motion.li>
              </motion.ul>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* מחירון */}
        <MidPageCTA
          title="חשדו בנזילה ברמת ישי?"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.article 
          
id="pricing"
          className="bg-white rounded-2xl p-8 shadow-lg md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            מחירון שירותי איתור נזילות ברמת ישי
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              className="border border-blue-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">₪250</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">קריאת שירות בסיסית</h3>
              <ul className="space-y-2 text-gray-600">
                <li>הגעה לבית הלקוח</li>
                <li>בדיקה ראשונית</li>
                <li>הערכת מצב</li>
              </ul>
            </motion.div>
            <motion.div 
              className="border-2 border-blue-500 rounded-xl p-6 hover:shadow-lg transition-shadow relative"
              variants={fadeInUp}
            >
              <div className="absolute -top-3 right-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
                פופולרי
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-2">₪450</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">איתור נזילה מקיף</h3>
              <ul className="space-y-2 text-gray-600">
                <li>שימוש במצלמה תרמית</li>
                <li>בדיקת לחץ מים</li>
                <li>איתור מדויק</li>
              </ul>
            </motion.div>
            <motion.div 
              className="border border-blue-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">₪650</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">חבילה מורחבת</h3>
              <ul className="space-y-2 text-gray-600">
                <li>איתור נזילות מקיף</li>
                <li>צילום וידאו של הצנרת</li>
                <li>דוח מפורט</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* סיפורי הצלחה */}
        <motion.article 
          id="success-stories"
          className="bg-white rounded-2xl p-8 shadow-lg md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            סיפורי הצלחה מרמת ישי
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-gray-50 rounded-xl p-6"
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  מ.כ
                </div>
                <div>
                  <div className="font-bold">משה כהן</div>
                  <div className="text-sm text-gray-600">נווה רם, רמת ישי</div>
                </div>
              </div>
              <p className="text-gray-700">
                "הגיעו תוך 20 דקות, איתרו את הנזילה במהירות ובמקצועיות. חסכו לי המון כסף ועוגמת נפש. ממליץ בחום!"
              </p>
            </motion.div>
            <motion.div 
              className="bg-gray-50 rounded-xl p-6"
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  ר.ל
                </div>
                <div>
                  <div className="font-bold">רונית לוי</div>
                  <div className="text-sm text-gray-600">גבעת אלונים, רמת ישי</div>
                </div>
              </div>
              <p className="text-gray-700">
                "שירות מקצועי ואדיב. השתמשו במצלמה תרמית ואיתרו את הנזילה ללא צורך בהרס. מומלץ ביותר!"
              </p>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* מדריך מניעת נזילות */}
        <motion.article 
          id="prevention-guide"
          className="bg-white rounded-2xl p-8 shadow-lg md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            המדריך המקיף למניעת נזילות ברמת ישי
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-3xl mb-4">💧</div>
              <h3 className="text-xl font-bold mb-3">בדיקות תקופתיות</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• בדיקת לחץ מים חודשית</li>
                <li>• סריקת צנרת כל 6 חודשים</li>
                <li>• בדיקת אטימות גג שנתית</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-3xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-3">סימני אזהרה</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• כתמי רטיבות בקירות</li>
                <li>• שינויים בלחץ המים</li>
                <li>• חשבון מים גבוה</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
            >
              <div className="text-3xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold mb-3">תחזוקה מונעת</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• החלפת אטמים ישנים</li>
                <li>• ניקוי מרזבים</li>
                <li>• בידוד צנרת חיצונית</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* שאלות ותשובות נפוצות */}
        <motion.article 
          id="faq"
          className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            שאלות נפוצות על איתור נזילות ברמת ישי
          </motion.h2>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "כמה זמן לוקח לאתר נזילה בבית פרטי ברמת ישי?",
              "a": "ברוב המקרים, איתור נזילה בבית פרטי ברמת ישי אורך בין שעה לשעתיים. הזמן המדויק תלוי במורכבות הנזילה ומיקומה. אנו משתמשים במצלמה תרמית מתקדמת שמאפשרת איתור מהיר ומדויק."
            },
            {
              "q": "האם חייבים לשבור את הקיר או הריצוף כדי לאתר נזילה?",
              "a": "לא! בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אנחנו מצליחים לאתר נזילות ללא הרס כלל. רק במקרים נדירים ומורכבים במיוחד יש צורך בפתיחה מינימלית של הקיר או הריצוף."
            },
            {
              "q": "מה העלות של איתור נזילה בדירה ברמת ישי?",
              "a": "העלות נעה בדרך כלל בין 1,200 ל-2,400 ₪, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). המחיר המדויק תלוי בסוג הנזילה, מיקומה ומורכבות האיתור. אנו מספקים הצעת מחיר מדויקת לפני תחילת העבודה."
            }
          ]} />
          <motion.div 
            className="space-y-6"
            variants={staggerChildren}
          >
            <motion.details 
              className="bg-white rounded-xl p-6 shadow-sm"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <summary className="text-xl font-bold cursor-pointer">
                כמה זמן לוקח לאתר נזילה בבית פרטי ברמת ישי?
              </summary>
              <p className="mt-4 text-gray-700">
                ברוב המקרים, איתור נזילה בבית פרטי ברמת ישי אורך בין שעה לשעתיים. הזמן המדויק תלוי במורכבות הנזילה ומיקומה. אנו משתמשים במצלמה תרמית מתקדמת שמאפשרת איתור מהיר ומדויק.
              </p>
            </motion.details>
            <motion.details 
              className="bg-white rounded-xl p-6 shadow-sm"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <summary className="text-xl font-bold cursor-pointer">
                האם חייבים לשבור את הקיר או הריצוף כדי לאתר נזילה?
              </summary>
              <p className="mt-4 text-gray-700">
                לא! בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אנחנו מצליחים לאתר נזילות ללא הרס כלל. רק במקרים נדירים ומורכבים במיוחד יש צורך בפתיחה מינימלית של הקיר או הריצוף.
              </p>
            </motion.details>
            <motion.details 
              className="bg-white rounded-xl p-6 shadow-sm"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <summary className="text-xl font-bold cursor-pointer">
                מה העלות של איתור נזילה בדירה ברמת ישי?
              </summary>
              <p className="mt-4 text-gray-700">
                העלות נעה בדרך כלל בין 1,200 ל-2,400 ₪, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). המחיר המדויק תלוי בסוג הנזילה, מיקומה ומורכבות האיתור. אנו מספקים הצעת מחיר מדויקת לפני תחילת העבודה.
              </p>
            </motion.details>
          </motion.div>
        </motion.article>

        {/* מדריך חירום */}
        <motion.article 
          id="emergency"
          className="bg-red-50 rounded-2xl p-8 md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            מדריך חירום לנזילות ברמת ישי
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold text-red-600 mb-4">
                צעדים מיידיים במקרה של נזילה
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">1.</span>
                  <span>סגרו מיד את ברז המים הראשי של הבית</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">2.</span>
                  <span>נתקו חשמל באזור הנזילה</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">3.</span>
                  <span>צלמו את הנזק לצורך תיעוד</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">4.</span>
                  <span>התקשרו אלינו - 052-4516082</span>
                </li>
              </ol>
            </motion.div>
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                מיקום ברזים ראשיים בשכונות רמת ישי
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span><strong>נווה רם:</strong> בדרך כלל בארון המים בכניסה לבניין</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span><strong>גבעת אלונים:</strong> בגינה הקדמית, בתוך שוחת מים</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* השוואת טכנולוגיות */}
        <motion.article 
          id="tech-comparison"
          className="bg-white rounded-2xl p-8 shadow-lg md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            השוואת טכנולוגיות לאיתור נזילות
          </motion.h2>
          <motion.div 
            className="overflow-x-auto"
            variants={staggerChildren}
          >
            <motion.table 
              className="w-full"
              variants={fadeInUp}
            >
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right">טכנולוגיה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">מתי משתמשים?</th>
                  <th className="p-4 text-right">דיוק</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-4 font-bold">מצלמה תרמית FLIR</td>
                  <td className="p-4">איתור ללא הרס, זיהוי מדויק</td>
                  <td className="p-4">נזילות בקירות ותקרות</td>
                  <td className="p-4 text-green-600">98%</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">בדיקת גז חנקן</td>
                  <td className="p-4">איתור נזילות קטנות מאוד</td>
                  <td className="p-4">צנרת תת-קרקעית</td>
                  <td className="p-4 text-green-600">95%</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">מערכת אקוסטית</td>
                  <td className="p-4">זיהוי מיקום מדויק</td>
                  <td className="p-4">צנרת מים ראשית</td>
                  <td className="p-4 text-green-600">90%</td>
                </tr>
              </tbody>
            </motion.table>
          </motion.div>
        </motion.article>

        {/* מדריך עונתי */}
        <motion.article 
          id="seasonal-guide"
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            מדריך עונתי לאיתור וטיפול בנזילות ברמת ישי
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.2)"
              }}
            >
              <div className="text-4xl mb-4">☀️</div>
              <h3 className="text-xl font-bold mb-3">קיץ</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• בדיקת מזגנים ונזילות עיבוי</li>
                <li>• איטום גגות לפני החורף</li>
                <li>• בדיקת צנרת השקיה</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.2)"
              }}
            >
              <div className="text-4xl mb-4">🍂</div>
              <h3 className="text-xl font-bold mb-3">סתיו</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• ניקוי מרזבים</li>
                <li>• בדיקת אטימות חלונות</li>
                <li>• הכנה לחורף</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.2)"
              }}
            >
              <div className="text-4xl mb-4">🌧️</div>
              <h3 className="text-xl font-bold mb-3">חורף</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• בדיקת נזילות גג</li>
                <li>• איתור חדירות מים</li>
                <li>• טיפול בעובש</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.2)"
              }}
            >
              <div className="text-4xl mb-4">🌸</div>
              <h3 className="text-xl font-bold mb-3">אביב</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• תחזוקת מערכות השקיה</li>
                <li>• בדיקת נזקי חורף</li>
                <li>• טיפול מונע</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.article>

        {/* צור קשר */}
        <motion.article 
          id="contact"
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white md:col-span-4 col-span-3"
          {...fadeInUp}
        >
          <motion.div 
            className="text-center max-w-2xl mx-auto"
            variants={staggerChildren}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
              variants={scaleIn}
            >
              זקוקים לעזרה באיתור נזילות ברמת ישי?
            </motion.h2>
            <p className="text-xl text-blue-100 mb-8">
              צוות המומחים שלנו זמין 24/7 לכל קריאה
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                התקשרו עכשיו - 052-4516082
              </motion.a>
              <motion.a
                href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
                className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
               target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </motion.a>
            </div>
          </motion.div>
        </motion.article>
      </section>
      {/* תוכן מקומי */}
      <section id="ramat-yishai-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות ברמת ישי: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            רמת ישי היא יישוב של בתים צמודי קרקע עם גינות, בשולי עמק יזרעאל. ברוב הבתים יש יותר צנרת מתחת לאדמה מאשר בדירה, וזה מה שקובע איפה מחפשים:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">אדמה כבדה וצנרת בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                אדמת החרסית של העמק מתנפחת בחורף ומתכווצת בקיץ, וכך היא מעמיסה על צנרת שעוברת בה. קו המים שבין המונה לבית הוא המקום הנפוץ לנזילה, והיא נבלעת באדמה בלי סימן. כשהחשבון עולה, עוברים ל<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צנרת מתחת לרצפת הבית</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים רבים צנרת המים עוברת בתוך הרצפה. נזילה שם מורגשת כאריח שמתרומם, כרצפה לחה ליד הקיר או כעובש בפינה. אחרי האיתור והתיקון, לפעמים צריך גם{' '}<Link href="/leak-detection/underfloor-drying" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ייבוש תת-רצפתי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/tivon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">טבעון</Link>,{' '}<Link href="/leak-detection/service-areas/yokneam" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">יוקנעם</Link> ו<Link href="/leak-detection/service-areas/migdal-haemek" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מגדל העמק</Link>.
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
