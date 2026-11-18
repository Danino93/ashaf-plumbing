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
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const slideIn = {
  initial: { opacity: 1, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5 }
};

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בחולון והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בחולון עם מצלמה תרמית וציוד מתקדם',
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
      url: '/images/leak-detection-holon.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בחולון'
    },
    {
      url: '/images/leak-detection-expert-holon.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בחולון'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'holon',
  name: 'חולון',
  nameInEnglish: 'Holon',
  region: 'מרכז',
  description: 'חולון היא עיר במחוז תל אביב, ישראל. העיר ממוקמת דרומית לתל אביב וידועה כעיר הילדים של ישראל.',
  coordinates: {
    latitude: 32.0167,
    longitude: 34.7667
  }
};

export default function HolonLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בחולון | מצלמה תרמית | שירות 24/7',
    description: 'כתמי רטיבות בחולון? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בחולון',
      'איתור נזילות מים בחולון',
      'גילוי נזילות בחולון',
      'בדיקת נזילות בחולון',
      'מכשיר לאיתור נזילה בחולון',
      'חברה לאיתור נזילות בחולון',
      'מאתר נזילות בחולון'
    ],
    openGraph: {
      title: 'איתור נזילות בחולון | מצלמה תרמית | שירות 24/7',
      description: 'כתמי רטיבות בחולון? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/holon',
      images: [
        {
          url: '/images/leak-detection-holon.jpg',
          alt: 'איתור נזילות בחולון'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/holon'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בחולון',
    subtitle: 'המומחים לאיתור נזילה בחולון',
    description: 'בניינים ישנים וחדשים בחולון — תשתיות עירוניות ובנייה רוויה. נזילות בצנרת משותפת ופרטית. מאתרים בדיוק מלא ללא הרס בכל שכונות חולון. לא מאתרים — לא משלמים.'
  };

  const heroData = {
    title: 'איתור נזילות בחולון',
    subtitle: 'שירות מקצועי 24/7',
    description: 'צוות מומחים מקצועי עם ציוד מתקדם לאיתור נזילות מים בחולון והסביבה. הגעה מהירה בחצי שעה-שעה, מחירים הוגנים ושירות אמין.',
    mainImage: {
      src: '/images/leak-detection-holon.jpg',
      alt: 'איתור נזילות מים בחולון - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'חולון', href: '/leak-detection/service-areas/holon' }
    ]
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בחולון',
    subtitle: 'טכנולוגיה מתקדמת ושירות מקצועי',
    description: 'צוות המומחים שלנו בחולון מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות.',
    image: {
      src: '/images/leak-detection-expert-holon.jpg',
      alt: 'צוות איתור נזילות מקצועי בחולון'
    },
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד אקוסטי לגילוי נזילות',
      'צוות מקצועי עם ניסיון רב',
      'שירות 24/7 בכל אזור חולון'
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
      id: "problems",
      label: "בעיות נפוצות",
      href: "#problems"
    },
    {
      id: "technology",
      label: "טכנולוגיה מתקדמת",
      href: "#technology"
    },
    {
      id: "when-to-check",
      label: "מתי לבדוק?",
      href: "#when-to-check"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "success-stories",
      label: "סיפורי הצלחה",
      href: "#success-stories"
    },
    {
      id: "emergency",
      label: "שירות חירום",
      href: "#emergency"
    },
    {
      id: "faq",
      label: "שאלות ותשובות",
      href: "#faq"
    },
    {
      id: "seasonal",
      label: "לוח זמנים עונתי",
      href: "#seasonal"
    },
    {
      id: "dictionary",
      label: "מילון מונחים",
      href: "#dictionary"
    },
    {
      id: "tech-comparison",
      label: "השוואת טכנולוגיות",
      href: "#tech-comparison"
    },
    {
      id: "insurance",
      label: "מדריך ביטוח",
      href: "#insurance"
    },
    {
      id: "green",
      label: "חיסכון במים",
      href: "#green"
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
        { name: 'יעל גולן', rating: 5, text: 'נזילה סמויה בחדר הרחצה בחולון העלתה לנו את חשבון המים בכ-200%. אשף האינסטלציה הגיע, איתר ותיקן תוך שעתיים. שירות מקצועי להפליא.', location: 'חולון' },
        { name: 'אבי רון', rating: 5, text: 'חיפשתי איתור נזילות בחולון אחרי שהשכן תלונן על רטיבות. הצוות הגיע מהר, זיהה נזילה מדירתי ותיקן בתוך היום. הציל את היחסים עם השכן!', location: 'חולון' },
        { name: 'פנינה שרון', rating: 5, text: 'שירות אמין ומהיר בחולון. הטכנאי הסביר לי כל מה שמוצא, לא הסתיר כלום ולא גבה תוספות. בדיוק מה שצריך בשעת מצוקה.', location: 'בת ים' },
      ]}
    >
      {/* Custom Content for Holon */}
      <article className="prose max-w-none">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          initial={{ opacity: 1, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          בדיקת נזילות מים בחולון | איתור רטיבות בקירות | פתרונות מתקדמים
        </motion.h2>
        
        <motion.div 
          className="bg-gradient-to-r from-blue-50 to-white p-6 rounded-xl mb-8"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <p className="text-gray-700 leading-relaxed mb-6">
            <span className="font-bold text-blue-800">מומחים לאיתור נזילות בחולון</span> - הצוות המקצועי שלנו מתמחה במגוון שירותים: 
            <span className="text-blue-600">בדיקת נזילות בחולון</span>, 
            <span className="text-blue-600">איתור רטיבות בקירות בחולון</span>, 
            <span className="text-blue-600">גילוי נזילות מים בחולון</span> ועוד. 
            אנו משתמשים בטכנולוגיה המתקדמת ביותר כולל מצלמה תרמית FLIR E96 ומכשור מתקדם לאיתור נזילות.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-lg mb-2 text-blue-800">בדיקת נזילות מים</h3>
              <p className="text-sm text-gray-600">שירות מקיף לבדיקת נזילות בצנרת, קירות ורצפה</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-lg mb-2 text-blue-800">איתור רטיבות</h3>
              <p className="text-sm text-gray-600">זיהוי מדויק של מקורות רטיבות בקירות ותקרות</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-lg mb-2 text-blue-800">גילוי נזילות</h3>
              <p className="text-sm text-gray-600">איתור מהיר של נזילות סמויות בכל רחבי חולון</p>
            </div>
          </div>
        </motion.div>

        {/* Common Problems Section */}
        <motion.div 
          id="problems"
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h3 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInUp}
          >
            בעיות נפוצות של נזילות מים בחולון
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">רטיבות בקירות</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold">כתמי רטיבות בקירות חולון</span>
                    <p className="text-sm text-gray-600">טיפול מהיר ומקצועי בבעיות רטיבות בקירות הבית</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold">עובש ופטריות</span>
                    <p className="text-sm text-gray-600">איתור וטיפול במקור הרטיבות הגורם לעובש</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">נזילות מים נסתרות</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold">נזילות מים מתחת לריצוף</span>
                    <p className="text-sm text-gray-600">איתור מדויק של נזילות תת רצפתיות</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold">נזילות בצנרת המים</span>
                    <p className="text-sm text-gray-600">איתור וטיפול בנזילות בצנרת הביתית</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Advanced Technology Section */}
        <motion.div 
          id="technology"
          className="bg-gradient-to-br from-blue-900 to-blue-700 text-white rounded-xl p-8 mb-8"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-6 text-center">
            טכנולוגיה מתקדמת לאיתור נזילות בחולון
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-xl mb-4">מצלמה תרמית FLIR</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  איתור נזילות ללא הרס
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  זיהוי מדויק של מוקדי רטיבות
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  דיוק של 0.05 מעלות צלזיוס
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-xl mb-4">ציוד מתקדם נוסף</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  מכשיר אולטרה-סוני לגילוי נזילות
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  מערכת לחץ אוויר לבדיקת צנרת
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  מצלמת צנרת HD לצילום פנים הצנרת
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* When to Check Section */}
        <motion.div 
          id="when-to-check"
          className="bg-gray-50 rounded-xl p-8 mb-8"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מתי צריך בדיקת נזילות בחולון?
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div 
              className="bg-white rounded-lg p-6 shadow-md"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">💧</div>
              <h4 className="font-bold text-lg mb-2">חשבון מים גבוה</h4>
              <p className="text-gray-600 text-sm">זיהיתם עלייה חריגה בחשבון המים? יתכן שיש נזילה נסתרת</p>
            </motion.div>
            <motion.div 
              className="bg-white rounded-lg p-6 shadow-md"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">🏠</div>
              <h4 className="font-bold text-lg mb-2">כתמי רטיבות</h4>
              <p className="text-gray-600 text-sm">הופיעו כתמים על הקירות או התקרה? חשוב לאתר את מקור הרטיבות</p>
            </motion.div>
            <motion.div 
              className="bg-white rounded-lg p-6 shadow-md"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">🔧</div>
              <h4 className="font-bold text-lg mb-2">רעשי מים</h4>
              <p className="text-gray-600 text-sm">שומעים רעשי מים בקירות? יתכן שיש נזילה בצנרת</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Expert Tips Section */}
        <motion.div 
          id="tips"
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            טיפים מקצועיים לתושבי חולון
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">מניעת נזילות ורטיבות</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 flex-shrink-0">1</div>
                  <div>
                    <span className="font-semibold block mb-1">בדיקה תקופתית של צנרת המים</span>
                    <p className="text-sm text-gray-600">מומלץ לבצע בדיקת נזילות מקיפה אחת לשנה</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 flex-shrink-0">2</div>
                  <div>
                    <span className="font-semibold block mb-1">מעקב אחר חשבון המים</span>
                    <p className="text-sm text-gray-600">שימו לב לשינויים חריגים בצריכת המים</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">טיפול בנזילות קיימות</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-500 flex-shrink-0">!</div>
                  <div>
                    <span className="font-semibold block mb-1">זיהיתם רטיבות?</span>
                    <p className="text-sm text-gray-600">פנו מיד למומחה לאיתור נזילות בחולון</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-500 flex-shrink-0">!</div>
                  <div>
                    <span className="font-semibold block mb-1">נזילה פעילה?</span>
                    <p className="text-sm text-gray-600">סגרו את ברז המים הראשי והזמינו שירות דחוף</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Success Stories Section */}
        <motion.div 
          id="success-stories"
          className="bg-white rounded-xl p-8 shadow-lg mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הצלחות באיתור נזילות בחולון
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div 
              className="bg-blue-50 rounded-xl p-6"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">איתור נזילה מורכב בקריית בן-גוריון</h4>
                  <p className="text-sm text-gray-600">נזילה מתחת לריצוף שאותרה ללא הרס</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                "הצוות הגיע עם מצלמה תרמית והציוד המתקדם ביותר. איתרו את הנזילה המדויקת תוך שעה, חסכו לנו עשרות אלפי שקלים בנזק אפשרי."
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                לפני שבוע
              </div>
            </motion.div>
            <motion.div 
              className="bg-blue-50 rounded-xl p-6"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">פתרון רטיבות בקירות בשכונת תל-גיבורים</h4>
                  <p className="text-sm text-gray-600">איתור מקור רטיבות בקיר חיצוני</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                "סבלנו מרטיבות כרונית בקיר החיצוני. הצוות איתר את מקור הבעיה במערכת הניקוז ופתר את הבעיה ביסודיות."
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                לפני 3 ימים
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Emergency Contact Section */}
        <motion.div 
          id="emergency"
          className="bg-gradient-to-r from-red-500 to-red-600 text-white p-8 rounded-xl mb-8"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-red-100 to-white mb-6 text-center">
            נזילה דחופה בחולון? אנחנו כאן 24/7!
          </h3>
          <p className="mb-6 text-lg">
            נזילת מים יכולה לגרום לנזק משמעותי לרכוש. הצוות המקצועי שלנו מגיע בחצי שעה-שעה לכל מקום בחולון.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:+972524516082" className="bg-white text-red-600 px-8 py-3 rounded-xl font-bold hover:bg-red-50 transition-colors inline-flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              חייגו עכשיו - 052-4516082
            </a>
            <div className="bg-red-400/20 backdrop-blur px-6 py-3 rounded-xl">
              <span className="font-bold">זמן הגעה ממוצע:</span>
              <span className="block text-2xl font-bold">30 דקות</span>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <MidPageCTA
          title="חשדו בנזילה בחולון?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.div 
          
id="faq"
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות ותשובות נפוצות - איתור נזילות בחולון
          </h2>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "איך מטפלים בנזילות בשכונות הותיקות בחולון?",
              "a": "בשכונות הותיקות בחולון (סביב שוק חולון ורח' ויצמן) רבות מהדירות עם צנרת ישנה הדורשת טיפול זהיר. אנו מבצעים איתור ללא הרס באמצעות מצלמה תרמית ותדרי רדיו, ומספקים דוח מפורט לביטוח. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ)."
            },
            {
              "q": "יש נזילה בדירה בשכונת נווה רמז/נווה אביבים - מה לעשות?",
              "a": "בשכונות החדשות בחולון אנו מאתרים נזילות הנובעות בעיקר מכשלי בנייה ואיטום לקוי. הטיפול כולל איתור מדויק של הבעיה, דוח מפורט למקבלן או לחברת הביטוח, והמלצות לתיקון מניעתי. זמן הגעה: בין חצי שעה לשעה."
            },
            {
              "q": "כמה זמן לוקח לאתר נזילה בחולון?",
              "a": "איתור נזילה מקצועי אורך בין שעה לשעתיים, תלוי במורכבות המקרה. אנו משתמשים בציוד מתקדם שמאפשר איתור מדויק ומהיר. אנו מכסים את כל חולון - מהשכונות הותיקות ועד השכונות החדשות בקצה הדרומי."
            },
            {
              "q": "האם אתם זמינים בשבתות וחגים בחולון?",
              "a": "כן, אנחנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מבינים שנזילה היא מצב דחוף ומגיעים במהירות לכל בקשה בחולון."
            },
            {
              "q": "האם חברת הביטוח מכסה נזקי נזילות?",
              "a": "ברוב המקרים, פוליסות ביטוח דירה מכסות נזקי נזילות. אנו מספקים דוח מפורט המקובל על כל חברות הביטוח בישראל, כולל תיעוד מצלמה תרמית והמלצות לתיקון. הדוח שלנו מקל על תהליך התביעה."
            }
          ]} />
          <div className="space-y-4">
            <motion.details 
              className="bg-gray-50 rounded-xl p-4 transition-all duration-300 hover:bg-gray-100"
              variants={slideIn}
            >
              <summary className="font-bold text-lg cursor-pointer">איך מטפלים בנזילות בשכונות הותיקות בחולון?</summary>
              <div className="mt-4 text-gray-600">
                בשכונות הותיקות בחולון (סביב שוק חולון ורח' ויצמן) רבות מהדירות עם צנרת ישנה הדורשת טיפול זהיר. אנו מבצעים איתור ללא הרס באמצעות מצלמה תרמית ותדרי רדיו, ומספקים דוח מפורט לביטוח. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ).
              </div>
            </motion.details>
            <motion.details 
              className="bg-gray-50 rounded-xl p-4 transition-all duration-300 hover:bg-gray-100"
              variants={slideIn}
            >
              <summary className="font-bold text-lg cursor-pointer">יש נזילה בדירה בשכונת נווה רמז/נווה אביבים - מה לעשות?</summary>
              <div className="mt-4 text-gray-600">
                בשכונות החדשות בחולון אנו מאתרים נזילות הנובעות בעיקר מכשלי בנייה ואיטום לקוי. הטיפול כולל איתור מדויק של הבעיה, דוח מפורט למקבלן או לחברת הביטוח, והמלצות לתיקון מניעתי. זמן הגעה: בין חצי שעה לשעה.
              </div>
            </motion.details>
            <motion.details 
              className="bg-gray-50 rounded-xl p-4 transition-all duration-300 hover:bg-gray-100"
              variants={slideIn}
            >
              <summary className="font-bold text-lg cursor-pointer">כמה זמן לוקח לאתר נזילה בחולון?</summary>
              <div className="mt-4 text-gray-600">
                איתור נזילה מקצועי אורך בין שעה לשעתיים, תלוי במורכבות המקרה. אנו משתמשים בציוד מתקדם שמאפשר איתור מדויק ומהיר. אנו מכסים את כל חולון - מהשכונות הותיקות ועד השכונות החדשות בקצה הדרומי.
              </div>
            </motion.details>
            <motion.details 
              className="bg-gray-50 rounded-xl p-4 transition-all duration-300 hover:bg-gray-100"
              variants={slideIn}
            >
              <summary className="font-bold text-lg cursor-pointer">האם אתם זמינים בשבתות וחגים בחולון?</summary>
              <div className="mt-4 text-gray-600">
                כן, אנחנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מבינים שנזילה היא מצב דחוף ומגיעים במהירות לכל בקשה בחולון.
              </div>
            </motion.details>
            <motion.details 
              className="bg-gray-50 rounded-xl p-4 transition-all duration-300 hover:bg-gray-100"
              variants={slideIn}
            >
              <summary className="font-bold text-lg cursor-pointer">האם חברת הביטוח מכסה נזקי נזילות?</summary>
              <div className="mt-4 text-gray-600">
                ברוב המקרים, פוליסות ביטוח דירה מכסות נזקי נזילות. אנו מספקים דוח מפורט המקובל על כל חברות הביטוח בישראל, כולל תיעוד מצלמה תרמית והמלצות לתיקון. הדוח שלנו מקל על תהליך התביעה.
              </div>
            </motion.details>
          </div>
        </motion.div>

        {/* Seasonal Timeline Section */}
        <motion.div 
          id="seasonal"
          className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-8 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            לוח זמנים עונתי לבדיקת נזילות בחולון
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">🌸</div>
              <h4 className="font-bold text-lg mb-2">אביב</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• בדיקת מרזבים אחרי החורף</li>
                <li>• ניקוי פילטרים</li>
                <li>• בדיקת אטימות גג</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">☀️</div>
              <h4 className="font-bold text-lg mb-2">קיץ</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• בדיקת מערכת המיזוג</li>
                <li>• איתור נזילות בצנרת</li>
                <li>• תחזוקת ברזים</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">🍂</div>
              <h4 className="font-bold text-lg mb-2">סתיו</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• הכנה לחורף</li>
                <li>• בדיקת איטום חלונות</li>
                <li>• ניקוי תעלות ניקוז</li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-3xl mb-4">❄️</div>
              <h4 className="font-bold text-lg mb-2">חורף</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• בדיקת נזילות גג</li>
                <li>• איטום חלונות</li>
                <li>• טיפול במרזבים</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Professional Terms Dictionary */}
        <motion.div 
          id="dictionary"
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מילון מונחים מקצועי לאיתור נזילות
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">מנחי איתור נזילות</h4>
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold">תרמוגרפיה</dt>
                  <dd className="text-gray-600 text-sm">שיטה לאיתור נזילות באמצעות מצלמה תרמית המזהה הבדלי טמפרטורה</dd>
                </div>
                <div>
                  <dt className="font-semibold">גז חנקן</dt>
                  <dd className="text-gray-600 text-sm">משמש לבדיקת לחץ בצנרת ואיתור נקודות דליפה</dd>
                </div>
                <div>
                  <dt className="font-semibold">אולטרסאונד</dt>
                  <dd className="text-gray-600 text-sm">טכנולוגיה המזהה נזילות באמצעות גלי קול בתדר גבוה</dd>
                </div>
              </dl>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">סוגי נזילות</h4>
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold">נזילה נסתרת</dt>
                  <dd className="text-gray-600 text-sm">נזילה שאינה נראית לעין ומתרחשת בתוך קירות או מתחת לרצפה</dd>
                </div>
                <div>
                  <dt className="font-semibold">נזילה צנטריפוגלית</dt>
                  <dd className="text-gray-600 text-sm">נזילה המתפשטת באופן מעגלי מנקודת המקור</dd>
                </div>
                <div>
                  <dt className="font-semibold">קפילריות</dt>
                  <dd className="text-gray-600 text-sm">תופעה של עליית מים בקירות כתוצאה מלחות יסודות</dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </motion.div>

        {/* Technology Comparison */}
        <motion.div 
          id="tech-comparison"
          className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 mb-8"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right">טכנולוגיה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">מתי משתמשים?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4 font-semibold">מצלמה תרמית</td>
                  <td className="p-4">איתור מדויק, ללא הרס</td>
                  <td className="p-4">מחיר גבוה, דורש מומחיות</td>
                  <td className="p-4">נזילות בקירות ותקרות</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">בדיקת גז</td>
                  <td className="p-4">יעיל לצנרת תת-קרקעית</td>
                  <td className="p-4">תהליך ארוך יחסית</td>
                  <td className="p-4">נזילות בצנרת ראשית</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">מצלמת צנרת</td>
                  <td className="p-4">צפייה ישירה בבעיה</td>
                  <td className="p-4">מוגבל לצנרת נגישה</td>
                  <td className="p-4">סתימות ונזילות פנימיות</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Insurance Guide */}
        <motion.div 
          id="insurance"
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך ביטוח לנזקי נזילות
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">מה הביטוח מכסה?</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <span className="font-semibold">נזק לרכוש</span>
                    <p className="text-sm text-gray-600">כיסוי לנזקים שנגרמו לרכוש כתוצאה מנזילה</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <span className="font-semibold">עלות התיקון</span>
                    <p className="text-sm text-gray-600">כיסוי לעלות תיקון הנזילה עצמה</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-blue-800">טיפם להתנהלות מול הביטוח</h4>
              <ol className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 flex-shrink-0">1</div>
                  <div>
                    <span className="font-semibold block">תיעוד מקיף</span>
                    <p className="text-sm text-gray-600">צלמו את הנזק ושמרו את כל המסמכים הרלוונטיים</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 flex-shrink-0">2</div>
                  <div>
                    <span className="font-semibold block">דוח מקצועי</span>
                    <p className="text-sm text-gray-600">הזמינו איש מקצוע מוסמך שיספק דוח מפורט</p>
                  </div>
                </li>
              </ol>
            </motion.div>
          </div>
        </motion.div>

        {/* Green Section */}
        <motion.div 
          id="green"
          className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 mb-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            חיסכון במים ואיכות הסביבה
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-green-800">נתוני בזבוז מים בחולון</h4>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold">נזילות ביתיות</span>
                      <span>35%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '35%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold">צנרת עירונית</span>
                      <span>25%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '25%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h4 className="font-bold text-lg mb-4 text-green-800">טיפים לחיסכון במים</h4>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold">בדיקה תקופתית של מד המים</span>
                      <p className="text-sm text-gray-600">מעקב אחר צריכת המים ואיתור חריגות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold">התקנת חסכמים</span>
                      <p className="text-sm text-gray-600">שימוש באביזרים חוסכי מים בברזים ומקלחות</p>
                    </div>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </article>
      {/* תוכן מקומי */}
      <section id="holon-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בחולון: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            חולון נבנתה על חולות, ורוב השכונות שלה הן שיכונים ובנייני מגורים מהעשורים הראשונים של המדינה, לצד שכונות חדשות בשוליים. שלושה דברים משפיעים כאן על האיתור:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">אדמה חולית</h3>
              <p className="text-gray-700 leading-relaxed">
                באדמה חולית, מים מנזילה תת-קרקעית מחלחלים מהר למטה ולא עולים אל פני השטח. לכן נזילה בקו המים שמחוץ לבניין או מתחתיו יכולה להישאר בלי שום סימן גלוי, חוץ מחשבון מים גבוה. במקרה כזה צריך איתור בשיטות אקוסטיות ו<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מיפוי של תוואי הצנרת</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שיכונים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בשיכונים הוותיקים הצנרת ישנה, וחלק ממנה משותף לכל הבניין. נזילה מחדר הרחצה או מהמטבח מגיעה לא פעם לתקרה של השכן מלמטה. צריך לקבוע אם המקור בדירה, בצנרת המשותפת או באיטום, ולפעמים לתעד את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבנייה החדשה הצנרת עצמה בדרך כלל תקינה, והבעיות מתרכזות בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> ובאיטום חדרי הרחצה והמרפסות.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/bat-yam" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בת ים</Link> ו<Link href="/leak-detection/service-areas/tel-aviv" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">תל אביב</Link>.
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
            href="/blog/leak-detection/water-pipe-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור צנרת מים: טכנולוגיות ושיטות מתקדמות</h3>
            <p className="mt-2 text-sm text-gray-600">טכנולוגיות ושיטות מקצועיות לאיתור נזילות בצנרת המים.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}

// הוספת CSS גלובלי לאנימציות נוספות
const style = `
  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
    100% { transform: translateY(0px); }
  }

  .float-animation {
    animation: float 3s ease-in-out infinite;
  }

  .hover-scale {
    transition: transform 0.3s ease;
  }

  .hover-scale:hover {
    transform: scale(1.05);
  }

  details summary {
    transition: all 0.3s ease;
  }

  details[open] summary {
    margin-bottom: 1rem;
  }

  details:not([open]) summary:hover {
    background-color: #f3f4f6;
  }
`;
