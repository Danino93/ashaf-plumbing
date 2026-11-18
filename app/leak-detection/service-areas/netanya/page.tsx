"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 1, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerChildren = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 1, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5
    }
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: 'איך מטפלים בנזילות בדירות החוף בנתניה?',
                answer: 'דירות קו ראשון בנתניה חשופות ללחות גבוהה ומליחות מהים. אנו משתמשים במצלמה תרמית מיוחדת המותאמת לתנאי החוף, ומבצעים איתור מדויק של נזילות ורטיבות הנובעות מחשיפה לאוויר הימי. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ).'
              },
              {
                question: 'יש רטיבות בדירה בשכונת קריית השרון - זה מהגשמים או נזילה?',
                answer: 'בחורף הגשום בנתניה רבים מתקשים להבחין בין רטיבות מגשם לבין נזילה פנימית. אנו מבצעים בדיקה תרמית ואקוסטית כדי לקבוע את מקור הרטיבות במדויק - האם מדובר באיטום לקוי, נזילה מצנרת או חדירת מים מבחוץ.'
              },
              {
                question: 'האם אתם מטפלים בנזילות בבניינים ישנים בעיר העתיקה?',
                answer: 'כן, אנחנו מתמחים בטיפול בבניינים ישנים באזור העיר העתיקה ושכונות פולג ורמז. הצנרת הישנה דורשת טיפול זהיר. אנו משתמשים בשיטות לא הרסניות כדי לשמור על המבנה ההיסטורי ולמנוע נזק למבנים העתיקים.'
              },
              {
                question: 'כמה זמן לוקח לאתר נזילה בנתניה?',
                answer: 'ברוב המקרים, עם הציוד המתקדם שלנו, נוכל לאתר את הנזילה תוך שעה עד שעתיים. זמן ההגעה לכל אזור בנתניה הוא בין חצי שעה לשעה. בבניינים גבוהים או במקרים מורכבים התהליך עשוי להימשך מעט יותר.'
              },
              {
                question: 'האם אתם זמינים בשבתות לנזילות דחופות?',
                answer: 'כן, אנחנו זמינים 24/7 כולל שבתות וחגים. בשבתות וחגים ישנה תוספת של 50% עד 200% בהתאם לשעה. אנו מבינים שנזילה דחופה דורשת טיפול מיידי, במיוחד בסופי שבוע ובחורף הגשום בנתניה.'
              }
            ];

export default function NetanyaLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בנתניה והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בנתניה עם מצלמה תרמית וציוד מתקדם',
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
        url: '/images/netanya-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בנתניה'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'netanya',
    name: 'נתניה',
    nameInEnglish: 'Netanya',
    region: 'השרון',
    description: 'נתניה היא עיר במחוז המרכז, הממוקמת לחוף הים התיכון. העיר מאופיינת במגוון סוגי בנייה, מבניינים ותיקים ועד מגדלי יוקרה חדשים.',
    coordinates: {
      latitude: 32.321457,
      longitude: 34.853196
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בנתניה | לא מאתרים לא משלמים | מהיר',
    description: 'כתמי רטיבות בנתניה? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בנתניה',
      'איתור נזילה בנתניה',
      'מאתר נזילות נתניה',
      'חברה לאיתור נזילות בנתניה',
      'בדיקת נזילות בנתניה',
      'איתור נזילות בקירות נתניה',
      'איתור נזילות מתחת לריצוף נתניה',
      'מצלמה תרמית נתניה'
    ],
    openGraph: {
      title: 'איתור נזילות בנתניה | לא מאתרים לא משלמים | מהיר',
      description: 'כתמי רטיבות בנתניה? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/netanya',
      images: [
        {
          url: '/images/netanya-leak-detection.jpg',
          alt: 'איתור נזילות בנתניה'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/netanya'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בנתניה',
    subtitle: 'מומחים לאיתור נזילה בנתניה',
    description: 'עיר חוף גדולה — נתניה עם בניינים ישנים וחדשים, לחות גבוהה מהים מאיצה שחיקת צנרת. מאתרים בכל שכונות נתניה ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/netanya-leak-detection.jpg',
      alt: 'איתור נזילות בנתניה - שירות מקצועי לאיתור נזילה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'נתניה', href: '/leak-detection/service-areas/netanya' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'השירות המקצועי ביותר לאיתור נזילות בנתניה',
    subtitle: 'מומחים באיתור נזילה בנתניה',
    description: 'אנו מספקים שירות מקצועי לאיתור נזילות בנתניה והסביבה, כולל איתור נזילות בקירות, איתור נזילות מתחת לריצוף ואיתור נזילות בצנרת. הצוות שלנו מצויד במיטב הטכנולוגיה המתקדמת ביותר לאיתור נזילות מים בנתניה.',
    image: {
      src: '/images/leak-detection-expert-netanya.jpg',
      alt: 'מומחה לאיתור נזילות בנתניה - אשף האינסטלציה'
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
    { id: 'about', label: 'אודות', href: '#about' },
    { id: 'why-us', label: 'למה אנחנו?', href: '#why-us' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'issues', label: 'בעיות נפוצות', href: '#issues' },
    { id: 'faq', label: 'שאלות ותשובות', href: '#faq' },
    { id: 'tips', label: 'טיפים מקצועיים', href: '#tips' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'comparison', label: 'השוואת שיטות', href: '#comparison' },
    { id: 'regulations', label: 'תקנות ותקנים', href: '#regulations' },
    { id: 'warranty', label: 'אחריות ושירות', href: '#warranty' },
    { id: 'knowledge', label: 'מרכז ידע', href: '#knowledge' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בנתניה',
    subtitle: 'המומחים לאיתור נזילה בנתניה',
    description: 'שירות מקצועי לאיתור נזילות בנתניה עם מצלמה תרמית וציוד מתקדם. צוות מומחים עם ניסיון עשיר מאז 2018, הגעה מהירה בחצי שעה-שעה ומחירים הוגנים.'
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'רחל אברמוב', rating: 5, text: 'שירות מהיר ומקצועי בנתניה. איתרו נזילה בדירה ישנה ללא שום הרס.', location: 'מרכז נתניה' },
        { name: 'אלי כהן', rating: 5, text: 'הגיעו בזמן, עבדו בשקט ופתרו הכל. מחיר הוגן ושקוף מראש.', location: 'שכונת קריית השרון, נתניה' },
        { name: 'דנה ויס', rating: 5, text: 'מקצוענים עם ציוד מתקדם. חסכו לי אלפים בשיפוץ מיותר.', location: 'שכונת עיר ימים, נתניה' },
      ]}
    >
      {/* Main Content */}
      <div className="space-y-12">
        {/* About Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איתור נזילות מקצועי בנתניה
          </motion.h2>
          <div className="prose max-w-none">
            <p>
              אנו מתמחים באיתור נזילות מים בנתניה והסביבה, עם דגש מיוחד על שימוש בטכנולוגיה מתקדמת ושיטות עבודה חדשניות. הצוות המקצועי שלנו מצויד במצלמה תרמית FLIR מתקדמת, מכשור לאיתור נזילות תת קרקעי, וציוד מתקדם נוסף המאפשר איתור מדויק של נזילות ללא צורך בהרס מיותר.
            </p>
            <p>
              אנו מספקים שירות מהיר ומקצועי לתושבי נתניה, כולל שכונות: קריית נורדאו, נאות גנים, קריית השרון, עיר ימים ועוד. הניסיון הרב שצברנו באזור נתניה מאפשר לנו להכיר היטב את מאפייני הבנייה המקומיים ולספק פתרונות מותאמים במיוחד.
            </p>
          </div>

          {/* Service Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-blue-600 text-4xl mb-4">🔍</div>
              <h3 className="font-bold text-xl mb-2">איתור מדויק</h3>
              <p className="text-gray-600">
                שימוש בטכנולוגיה מתקדמת לאיתור מדויק של נזילות ללא הרס מיותר
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <div className="text-green-600 text-4xl mb-4">⚡</div>
              <h3 className="font-bold text-xl mb-2">זמינות מיידית</h3>
              <p className="text-gray-600">
                הגעה מהירה בחצי שעה-שעה לכל מקום בנתניה והסביבה
              </p>
            </div>
            <div className="bg-purple-50 rounded-xl p-6">
              <div className="text-purple-600 text-4xl mb-4">💰</div>
              <h3 className="font-bold text-xl mb-2">מחיר הוגן</h3>
              <p className="text-gray-600">
                תמחור שקוף והוגן עם אחריות מלאה על העבודה
              </p>
            </div>
          </div>
        </motion.section>

        {/* Local Info Section */}
        <motion.section
          id="why-us"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה לבחור בנו לאיתור נזילות בנתניה?
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">מומחיות מקומית</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>היכרות מעמיקה עם מערכות המים בנתניה</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ניסיון רב בטיפול בנזילות בבניינים ותיקים וחדשים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>זמינות גבוהה לכל שכונות נתניה</span>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">יתרונות השירות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ציוד מתקדם לאיתור נזילות</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צוות מקצועי ומנוסה</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אחריות מלאה על העבודה</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Service Areas in Netanya */}
        <motion.section
          id="areas"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אזורי שירות בנתניה
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'קריית השרון',
              'נאות גנים',
              'עיר ימים',
              'קריית נורדאו',
              'נווה עוז',
              'רמת פולג',
              'נת 600',
              'מרכז העיר',
              'בן ציון'
            ].map((area, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <h3 className="font-bold text-lg mb-2">{area}</h3>
                <p className="text-gray-600">איתור נזילות מקצועי</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Common Issues Section */}
        <motion.section
          id="issues"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            בעיות נפוצות באיתור נזילות בנתניה
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">נזילות בבניינים ותיקים</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <span className="font-bold">צנרת ישנה</span>
                    <p className="text-gray-600 text-sm mt-1">
                      בעיות נפוצות בצנרת ישנה בבניינים ותיקים בנתניה
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <span className="font-bold">קורוזיה</span>
                    <p className="text-gray-600 text-sm mt-1">
                      בעיות קורוזיה בצנרת בגלל קרבה לים
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">נזילות בבנייה חדשה</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <span className="font-bold">בעיות איטום</span>
                    <p className="text-gray-600 text-sm mt-1">
                      נזילות בגלל איטום לקוי בבנייה חדשה
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <span className="font-bold">נזקי רטיבות</span>
                    <p className="text-gray-600 text-sm mt-1">
                      בעיות רטיבות בדירות חדשות
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* FAQ Section */}
        <MidPageCTA
        title="חשדו בנזילה בנתניה?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
id="faq"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות ותשובות נפוצות - איתור נזילות בנתניה
          </motion.h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h3 className="font-bold text-xl mb-2">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Professional Tips Section */}
        <motion.section
          id="tips"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 text-white"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            טיפים מקצועיים לזיהוי נזילות
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold">סימנים לנזילה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כתמי רטיבות או עובש על הקירות</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חשבון מים גבוה באופן חריג</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ירידת לחץ מים</span>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold">פעולות מניעה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת צנרת תקופתית</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מעקב אחר חשבונות המים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>טיפול מיידי בבעיות קטנות</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Emergency Guide Section */}
        <motion.section
          id="emergency"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום - מה עושים כשמגלים נזילה?
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                color: 'red',
                number: '1️⃣',
                title: 'סגירת המים',
                description: 'סגרו מיד את ברז המים הראשי למניעת נזק נוסף'
              },
              {
                color: 'yellow',
                number: '2️⃣',
                title: 'תיעוד',
                description: 'צלמו את הנזק ותעדו את המיקום המדויק'
              },
              {
                color: 'green',
                number: '3️⃣',
                title: 'התקשרו למומחה',
                description: 'צרו קשר עם מומחה לאיתור נזילות'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                className={`bg-${step.color}-50 rounded-xl p-6 cursor-pointer`}
              >
                <div className={`text-${step.color}-600 text-4xl mb-4`}>{step.number}</div>
                <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Comparison Section */}
        <motion.section
          id="comparison"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות לאיתור נזילות
          </motion.h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4 text-right">שיטה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">מתי מומלץ?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-bold">מצלמה תרמית</td>
                  <td className="p-4">איתור מדויק, ללא הרס</td>
                  <td className="p-4">מחיר גבוה יחסית</td>
                  <td className="p-4">נזילות בקירות ותקרות</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-bold">גז חנקן</td>
                  <td className="p-4">יעיל לצנרת תת קרקעית</td>
                  <td className="p-4">דורש זמן רב יותר</td>
                  <td className="p-4">נזילות מתחת לריצוף</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">מצלמת צנרת</td>
                  <td className="p-4">זיהוי מדויק של הבעיה</td>
                  <td className="p-4">מוגבל לצנרת נגישה</td>
                  <td className="p-4">סתימות ונזילות בביוב</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Regulations Section */}
        <motion.section
          id="regulations"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gray-100 rounded-2xl p-8"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תקנות ותקנים - איתור נזילות בנתניה
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">תקנות עירוניות</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-bold">חוק העזר העירוני</span>
                    <p className="text-gray-600 text-sm mt-1">
                      תקנות עיריית נתניה לטיפול בנזילות מים
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-bold">זמני תגובה נדרשים</span>
                    <p className="text-gray-600 text-sm mt-1">
                      הנחיות לטיפול בנזילות בבניינים משותפים
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">תקנים מקצועיים</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-bold">תקן ישראלי 1205</span>
                    <p className="text-gray-600 text-sm mt-1">
                      תקן למערכות שרברבות ואיתור נזילות
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-bold">תקן ISO 9001</span>
                    <p className="text-gray-600 text-sm mt-1">
                      תקן איכות לשירותי איתור נזילות
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Warranty and Service Section */}
        <motion.section
          id="warranty"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-blue-50 rounded-2xl p-8"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אחריות ושירות
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">מדיניות אחריות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אחריות מלאה על העבודה</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>6 חודשי אחריות על האיתור</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ביקורת חוזרת ללא עלות</span>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold mb-4">שירות לקוחות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>זמינות 24/7</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מענה מהיר בווטסאפ</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מעקב אחרי פניות</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Knowledge Center Section */}
        <motion.section
          id="knowledge"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מרכז ידע - איתור נזילות
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              variants={fadeInUp}
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 className="font-bold text-xl mb-4">סוגי נזילות</h3>
              <ul className="space-y-2">
                <li>נזילות בצנרת</li>
                <li>נזילות גג</li>
                <li>נזילות מרצפה</li>
                <li>נזילות ביוב</li>
              </ul>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 className="font-bold text-xl mb-4">שיטות איתור</h3>
              <ul className="space-y-2">
                <li>מצלמה תרמית</li>
                <li>בדיקת גז</li>
                <li>מצלמת צנרת</li>
                <li>בדיקת לחץ</li>
              </ul>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="bg-gray-50 rounded-xl p-6"
            >
              <h3 className="font-bold text-xl mb-4">מקרי בוחן</h3>
              <ul className="space-y-2">
                <li>בניין בעיר ימים</li>
                <li>וילה בקריית השרון</li>
                <li>מסחרי במרכז העיר</li>
                <li>בניין בנאות גנים</li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          >
            זקוקים לעזרה באיתור נזילות בנתניה?
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl mb-8"
          >
            צוות המומחים שלנו זמין 24/7 לכל קריאה
          </motion.p>
          <motion.div
            variants={staggerChildren}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.a
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
              href="tel:+972524516082"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
            >
              התקשרו עכשיו - 052-4516082
            </motion.a>
            <motion.a
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
              href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
              className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
             target="_blank" rel="noopener noreferrer">
              השאירו פרטים
            </motion.a>
          </motion.div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="netanya-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בנתניה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            נתניה היא עיר חוף. במרכז העיר יש בניינים ותיקים, ולאורך המצוק ובשכונות החדשות, כמו עיר ימים, עומדים מגדלי מגורים. הקרבה לים משפיעה על הכול:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">אוויר ים</h3>
              <p className="text-gray-700 leading-relaxed">
                האוויר הלח והמלוח מאיץ חלודה בצנרת חשופה, במעקות ובחיבורים שעל הגג. בחורף, הרוח מהים דוחפת גשם אל החזיתות, ולכן חלק מהרטיבות כאן היא{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> או{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>, ולא נזילה מהצנרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">מגדלים לאורך החוף</h3>
              <p className="text-gray-700 leading-relaxed">
                במגדלים הנזילה נמצאת בדרך כלל בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link>, ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובאיטום המרפסות, שחשופות לים.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">מרכז העיר הוותיק</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים נפוצה צנרת מתכת ישנה בתוך הקירות, שיוצרת{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות</Link>. הסימן הראשון הוא בדרך כלל קפיצה בחשבון המים או כתם שמתפשט.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/hadera" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדרה</Link>,{' '}<Link href="/leak-detection/service-areas/kfar-saba" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כפר סבא</Link> ו<Link href="/leak-detection/service-areas/raanana" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רעננה</Link>.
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
            href="/blog/leak-detection/under-floor-moisture"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">רטיבות מתחת לריצוף? כל הסימנים ואיך מתמודדים</h3>
            <p className="mt-2 text-sm text-gray-600">כתמים סביב הפאנלים? אדמה קרה ורטובה? מדריך לזיהוי ותיקון רטיבות תת רצפתית.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
