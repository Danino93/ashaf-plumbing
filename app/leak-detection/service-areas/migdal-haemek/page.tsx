"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// אנימציות בסיסיות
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

const slideIn = {
  initial: { opacity: 1, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

export default function MigdalHaemekLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות במגדל העמק והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות במגדל העמק עם מצלמה תרמית וציוד מתקדם',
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
        url: '/images/migdal-haemek-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות במגדל העמק'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'migdal-haemek',
    name: 'מגדל העמק',
    nameInEnglish: 'Migdal HaEmek',
    region: 'צפון',
    description: 'מגדל העמק היא עיר בעמק יזרעאל, המשלבת אזורי מגורים ותעשייה. העיר מאופיינת בבנייה מגוונת ותשתיות מודרניות.',
    coordinates: {
      latitude: 32.675556,
      longitude: 35.241667
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות במגדל העמק | מצלמה תרמית | 24/7',
    description: 'חשבון מים גבוה במגדל העמק? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות במגדל העמק',
      'איתור נזילה במגדל העמק',
      'מאתר נזילות מגדל העמק',
      'חברה לאיתור נזילות במגדל העמק',
      'בדיקת נזילות במגדל העמק',
      'איתור נזילות בקירות מגדל העמק',
      'איתור נזילות מתחת לריצוף מגדל העמק',
      'מצלמה תרמית מגדל העמק'
    ],
    openGraph: {
      title: 'איתור נזילות במגדל העמק | מצלמה תרמית | 24/7',
      description: 'חשבון מים גבוה במגדל העמק? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/migdal-haemek',
      images: [
        {
          url: '/images/migdal-haemek-leak-detection.jpg',
          alt: 'איתור נזילות במגדל העמק'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/migdal-haemek'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי במגדל העמק',
    subtitle: 'המומחים לאיתור נזילה במגדל העמק',
    description: 'עיר מתפתחת במגדל העמק עם שכונות חדשות וישנות. נזילות בצנרת ותיקה ובצנרת חדשה כאחד. מאתרים בדיוק ללא הרס בכל אזורי מגדל העמק. לא מאתרים — לא משלמים.'
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות במגדל העמק',
    subtitle: 'שירות מקצועי 24/7 בכל שכונות מגדל העמק',
    description: 'עיר מתפתחת במגדל העמק עם שכונות חדשות וישנות. נזילות בצנרת ותיקה ובצנרת חדשה כאחד. מאתרים בדיוק ללא הרס בכל אזורי מגדל העמק. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/migdal-haemek-leak-detection.jpg',
      alt: 'איתור נזילות במגדל העמק - צוות מקצועי עם מצלמה תרמית'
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
        label: 'מגדל העמק',
        href: '/leak-detection/service-areas/migdal-haemek'
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות במגדל העמק',
    subtitle: 'איתור נזילות מקצועי עם מצלמה תרמית',
    description: 'צוות המומחים שלנו מתמחה באיתור נזילות בכל שכונות מגדל העמק. אנחנו משתמשים בטכנולוגיה המתקדמת ביותר כדי לאתר נזילות בצורה מדויקת ולא הרסנית.',
    image: {
      src: '/images/leak-detection-expert-migdal-haemek.jpg',
      alt: 'מומחה לאיתור נזילות במגדל העמק עם מצלמה תרמית'
    },
    features: [
      'שימוש במצלמה תרמית מתקדמת',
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
      id: 'areas',
      label: 'אזורי שירות',
      href: '#areas'
    },
    {
      id: 'technology',
      label: 'טכנולוגיה מתקדמת',
      href: '#technology'
    },
    {
      id: 'prevention',
      label: 'מדריך מניעה',
      href: '#prevention'
    },
    {
      id: 'faq',
      label: 'שאלות נפוצות',
      href: '#faq'
    },
    {
      id: 'comparison',
      label: 'השוואת שיטות',
      href: '#comparison'
    },
    {
      id: 'membership',
      label: 'תכנית חברות',
      href: '#membership'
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
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: "ג'ורג' נסאר", rating: 5, text: 'שירות מקצועי במגדל העמק. אתרו נזילה תוך שעה וחצי וחסכו לי הרס של קירות.', location: 'מרכז מגדל העמק' },
        { name: 'לאה ברוכי', rating: 5, text: 'הגיעו בזמן, עבדו בשקט ובנקיון. תוצאה מצוינת ומחיר הוגן.', location: 'שכונת הרצל, מגדל העמק' },
        { name: 'אלי רחמים', rating: 5, text: 'ממליץ בחום! מקצועיים עם ציוד מתקדם שמאתר נזילות ללא פגיעה בקירות.', location: 'מגדל העמק' },
      ]}
    >
      {/* Main Content */}
      <div className="space-y-12">
        {/* אודות השירות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="about"
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איתור נזילות מקצועי במגדל העמק
          </h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מספקים שירות מקצועי לאיתור נזילות בכל שכונות מגדל העמק. הצוות המקומי שלנו מכיר היטב את מאפייני הבנייה הייחודיים של העיר ומצויד במיטב הטכנולוגיה המתקדמת, כולל מצלמה תרמית FLIR E96, מערכת גז חנקן לאיתור נזילות וציוד מתקדם נוסף.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              השירות שלנו מתמחה באיתור נזילות מים בכל מחבי מגדל העמק: בשכונות החדשות והוותיקות, באזור התעשייה, במרכז העיר ובכל מקום אחר. אנו מגיעים במהירות לכל קריאה בעיר, עם זמן הגעה ממוצע של 30 דקות.
            </p>
          </div>

          {/* יתרונות השירות */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">מקצועיות</h3>
              </div>
              <p className="text-gray-600">צוות מקצועי עם ניסיון עשיר מאז 2018 במגדל העמק והסביבה</p>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">זמינות</h3>
              </div>
              <p className="text-gray-600">שירות זמין 24/7 עם הגעה מהירה בחצי שעה-שעה</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">אמינות</h3>
              </div>
              <p className="text-gray-600">100% הצלחה באיתור נזילות עם אחריות מלאה</p>
            </div>
          </div>
        </motion.section>

        {/* שירותים מיוחדים למגדל העמק */}
        <section id="services" className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            שירותי איתור נזילות במגדל העמק
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">איתור נזילות בקירות במגדל העמק</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">מצלמה תרמית מתקדמת לאיתור מדויק</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">איתור ללא הרס בכל שכונות העיר</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">פתרון מהיר לכל סוגי הנזילות</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            שכונות וקהילות במגדל העמק
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">שכונות מגורים</h3>
              <ul className="space-y-2">
                <li className="text-gray-700">רובע יזרעאל</li>
                <li className="text-gray-700">נווה שאנן</li>
                <li className="text-gray-700">רמת יזרעאל</li>
                <li className="text-gray-700">גבעת המורה</li>
                <li className="text-gray-700">שכונת הבנים</li>
                <li className="text-gray-700">קריית רבין</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">אזורים נרכזיים</h3>
              <ul className="space-y-2">
                <li className="text-gray-700">מרכז העיר</li>
                <li className="text-gray-700">מרכז מסחרי</li>
                <li className="text-gray-700">קניון העמק</li>
                <li className="text-gray-700">רחוב ראשי</li>
                <li className="text-gray-700">מתחם הספורט</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">אזורי תעשייה</h3>
              <ul className="space-y-2">
                <li className="text-gray-700">פארק התעשייה</li>
                <li className="text-gray-700">אזור תעשייה צפוני</li>
                <li className="text-gray-700">אזור תעשייה דרומי</li>
                <li className="text-gray-700">מתחם העסקים</li>
              </ul>
            </div>
          </div>
        </section>

        {/* צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">צרו קשר עכשיו</h2>
            <p className="text-xl text-blue-100">
              זמינים 24/7 לכל קריאה באזור מגדל העמק והסביבה
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>052-4516082</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>danino93@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">שעות פעילות</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>ימים א'-ה'</span>
                  <span>24/7</span>
                </div>
                <div className="flex justify-between">
                  <span>יום ו'</span>
                  <span>24/7</span>
                </div>
                <div className="flex justify-between">
                  <span>שבת</span>
                  <span>24/7</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן טכנולוגיה מתקדמת */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="technology"
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הטכנולוגיה המתקדמת ביותר לאיתור נזילות במגדל העמק
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={staggerChildren} className="space-y-6">
              <motion.div variants={slideIn} className="bg-blue-50 rounded-xl p-6 hover:scale-105 transition-transform">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-2xl">📸</span>
                  מצלמה תרמית FLIR E96
                </h3>
                <p className="text-gray-700">
                  מאתרת נזילות מוסתרות בקירות ובתקרות ללא צורך בהרס. מדויקת במיוחד לתנאי הבנייה במגדל העמק.
                </p>
              </motion.div>
              <motion.div variants={slideIn} className="bg-green-50 rounded-xl p-6 hover:scale-105 transition-transform">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-2xl">🔍</span>
                  מערכת גז חנקן מתקדמת
                </h3>
                <p className="text-gray-700">
                  לאיתור נזילות בצנרת מים וביוב מתחת לריצוף, מותאמת במיוחד למבנים ותיקים וחדשים.
                </p>
              </motion.div>
              <motion.div variants={slideIn} className="bg-purple-50 rounded-xl p-6 hover:scale-105 transition-transform">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  מכשור אקוסטי חדשני
                </h3>
                <p className="text-gray-700">
                  מזהה נזילות על ידי הקשבה לרעשי מים בצנרת, אידיאלי לבנייני מגורים בשכונות מגדל העמק.
                </p>
              </motion.div>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="relative rounded-xl overflow-hidden h-[500px]"
            >
              <img
                src="/images/thermal-camera-leak-detection.jpg"
                alt="מסך מצלמה תרמית המציג הבדלי טמפרטורה באזור פתח ניקוז"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן מדריך מניעה */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="prevention"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            המדריך המקיף למניעת נזילות במגדל העמק
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="text-2xl mb-4">🚰</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">סימנים מוקדמים לנזילות</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• כתמי רטיבות על הקירות</li>
                <li>• עובש או פטריות</li>
                <li>• חשבון מים גבוה מהרגיל</li>
                <li>• ריח לא נעים</li>
                <li>• סדקים בקירות או ברצפה</li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="text-2xl mb-4">🔧</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">טיפים למניעה</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• בדיקה תקופתית של צנרת</li>
                <li>• ניקוי קבוע של גגות וניקוזים</li>
                <li>• מעקב אחר חשבונות המים</li>
                <li>• תחזוקה שוטפת של אביזרי אינסטלציה</li>
                <li>• איטום נכון של חדרים רטובים</li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="text-2xl mb-4">📅</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">המלצות לתחזוקה</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• בדיקת איטום כל שנתיים</li>
                <li>• החלפת אטמים כל 3-5 שנים</li>
                <li>• ניקוי מסנני מים כל חודש</li>
                <li>• בדיקת לחץ מים שנתית</li>
                <li>• סקר תרמי כל 3 שנים</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן שאלות נפוצות */}
        <MidPageCTA
          title="חשדו בנזילה במגדל העמק?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          
id="faq"
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות על איתור נזילות במגדל העמק
          </motion.h2>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "מה העלות של איתור נזילה במגדל העמק?",
              "a": "העלות נעה בדרך כלל בין 1,200 ל-2,400 ₪, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). אנו מציעים הצעת מחיר מדויקת לאחר הבנת פרטי המקרה."
            },
            {
              "q": "כמה זמן לוקח לאתר נזילה?",
              "a": "ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. אנו מגיעים בחצי שעה-שעה לכל מקום במגדל העמק."
            },
            {
              "q": "האם יש צורך לשבור קירות או רצפה?",
              "a": "בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אין צורך בהרס. אנו מאתרים את הנזילה באופן לא הרסני."
            },
            {
              "q": "האם אתם נותנים אחריות על האיתור?",
              "a": "כן, אנו מעניקים אחריות מלאה על דיוק האיתור. במקרה נדיר של טעות, נחזור ונאתר מחדש ללא עלות נוספת."
            }
          ]} />
          <motion.div variants={staggerChildren} className="space-y-4">
            <motion.details variants={slideIn} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer">מה העלות של איתור נזילה במגדל העמק?</summary>
              <p className="mt-4 text-gray-700">
                העלות נעה בדרך כלל בין 1,200 ל-2,400 ₪, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). אנו מציעים הצעת מחיר מדויקת לאחר הבנת פרטי המקרה.
              </p>
            </motion.details>
            <motion.details variants={slideIn} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer">כמה זמן לוקח לאתר נזילה?</summary>
              <p className="mt-4 text-gray-700">
                ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. אנו מגיעים בחצי שעה-שעה לכל מקום במגדל העמק.
              </p>
            </motion.details>
            <motion.details variants={slideIn} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer">האם יש צורך לשבור קירות או רצפה?</summary>
              <p className="mt-4 text-gray-700">
                בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אין צורך בהרס. אנו מאתרים את הנזילה באופן לא הרסני.
              </p>
            </motion.details>
            <motion.details variants={slideIn} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer">האם אתם נותנים אחריות על האיתור?</summary>
              <p className="mt-4 text-gray-700">
                כן, אנו מעניקים אחריות מלאה על דיוק האיתור. במקרה נדיר של טעות, נחזור ונאתר מחדש ללא עלות נוספת.
              </p>
            </motion.details>
          </motion.div>
        </motion.section>

        {/* סקשן השוואת שיטות איתור */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="comparison"
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות איתור נזילות במגדל העמק
          </motion.h2>
          <motion.div variants={fadeInUp} className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right border-b">שיטת איתור</th>
                  <th className="p-4 text-right border-b">יתרונות</th>
                  <th className="p-4 text-right border-b">מתאים במיוחד ל</th>
                  <th className="p-4 text-right border-b">זמן איתור ממוצע</th>
                </tr>
              </thead>
              <motion.tbody variants={staggerChildren}>
                <motion.tr variants={slideIn} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold">מצלמה תרמית</td>
                  <td className="p-4">איתור מדויק ללא הרס</td>
                  <td className="p-4">קירות, תקרות, רצפות</td>
                  <td className="p-4">60-90 דקות</td>
                </motion.tr>
                <motion.tr variants={slideIn} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold">גז חנקן</td>
                  <td className="p-4">יעיל לצנרת תת-קרקעית</td>
                  <td className="p-4">צנרת מים וביוב</td>
                  <td className="p-4">90-120 דקות</td>
                </motion.tr>
                <motion.tr variants={slideIn} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold">בדיקה אקוסטית</td>
                  <td className="p-4">מהיר ויעיל</td>
                  <td className="p-4">צנרת גלויה</td>
                  <td className="p-4">30-60 דקות</td>
                </motion.tr>
                <motion.tr variants={slideIn} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold">צילום וידאו</td>
                  <td className="p-4">תיעוד מלא של המערכת</td>
                  <td className="p-4">ביוב וניקוז</td>
                  <td className="p-4">60-90 דקות</td>
                </motion.tr>
              </motion.tbody>
            </table>
          </motion.div>
        </motion.section>

        {/* סקשן תכנית חברי אשף */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="membership"
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 mb-12 text-white"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-6 text-center">
            תכנית חברי אשף - בלעדי לתושבי מגדל העמק
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
            <motion.div 
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4">חבילה בסיסית</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה שנתית מקיפה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>10% הנחה על שירותים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קדימות בתור</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-2xl font-bold">₪99</span>
                <span className="text-sm">/לחודש</span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
              className="bg-white/20 backdrop-blur rounded-xl p-6 transform scale-105"
            >
              <div className="absolute top-0 right-0 bg-yellow-400 text-blue-900 px-3 py-1 rounded-bl-xl rounded-tr-xl text-sm font-bold">
                מומלץ
              </div>
              <h3 className="text-xl font-bold mb-4">חבילה מורחבת</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה חצי שנתית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>20% הנחה על שירותים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שירות VIP תוך שעה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סקר תרמי שנתי</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-2xl font-bold">₪179</span>
                <span className="text-sm">/לחודש</span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4">חבילה עסקית</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה רבעונית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>30% הנחה על שירותים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שירות בחצי שעה-שעה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סקר תרמי רבעוני</span>
                </li>
              </ul>
              <div className="mt-6">
                <span className="text-2xl font-bold">₪299</span>
                <span className="text-sm">/לחודש</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="migdal-haemek-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות במגדל העמק: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            מגדל העמק נבנתה בתחילת שנות החמישים על גבעה בשולי עמק יזרעאל. רוב השכונות הוותיקות הן שיכונים, ולצידן נבנו בשנים האחרונות שכונות של בתים צמודי קרקע ובניינים חדשים. כל סוג מביא בעיות אחרות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שיכונים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בשיכונים, צנרת המים והביוב המקורית בת עשרות שנים. נזילה ממנה מגיעה לרוב לקיר או לתקרה של השכנים. ריח או רטיבות סביב קו הביוב מצדיקים{' '}<Link href="/leak-detection/sewer-inspection" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">צילום קווי ביוב</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתים צמודי קרקע</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים החדשים עם החצר, הנזילה יכולה להיות בקו המים שבאדמה או בקווי ההשקיה. כדי לא לחפור בכל החצר, קודם{' '}<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ממפים את תוואי הצנרת</Link>, ורק אז מאתרים את הנקודה.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/afula" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">עפולה</Link>,{' '}<Link href="/leak-detection/service-areas/nof-hagalil" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נוף הגליל</Link> ו<Link href="/leak-detection/service-areas/yokneam" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">יוקנעם</Link>.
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
