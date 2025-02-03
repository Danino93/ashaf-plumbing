"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';

// אנימציות בסיסיות
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      type: "spring",
      damping: 20
    }
  }
};

export default function TivonLeakDetectionPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בטבעון. צוות מומחים מקומי עם ציוד מתקדם הכולל מצלמה תרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בטבעון והסביבה',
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
        url: '/images/tivon-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בטבעון'
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'tivon',
    name: 'טבעון',
    nameInEnglish: 'Tivon',
    region: 'צפון',
    description: 'קרית טבעון היא מועצה מקומית בצפון ישראל. העיר מציעה איכות חיים גבוהה ושירותים מתקדמים לתושביה.',
    coordinates: {
      latitude: 32.7227,
      longitude: 35.1308
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בטבעון | מומחה לאיתור נזילות מים בקרית טבעון | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות בטבעון והסביבה 24/7 ⭐ מצלמה תרמית מתקדמת ⭐ מכשור חדשני לאיתור נזילות בקירות וברצפה ⭐ מחירים הוגנים ⭐ הגעה תוך 30 דקות ⭐ מומחים באיתור נזילות בקרית טבעון',
    keywords: [
      'איתור נזילות בטבעון',
      'איתור נזילות בקרית טבעון',
      'איתור נזילות מים בטבעון',
      'מאתר נזילות בטבעון',
      'בדיקת נזילות בטבעון',
      'חברת איתור נזילות בטבעון',
      'איתור נזילות בקירות טבעון',
      'איתור נזילות מתחת לריצוף טבעון'
    ],
    openGraph: {
      title: 'איתור נזילות בטבעון - שירות מקצועי 24/7 | מומחה לאיתור נזילות בקרית טבעון',
      description: 'מומחים לאיתור נזילות בטבעון עם ציוד מתקדם ומצלמה תרמית. איתור מדויק של נזילות מים בקירות, רצפה וצנרת תת קרקעית. שירות מהיר ומקצועי 24/7 בקרית טבעון והסביבה.',
      images: [
        {
          url: 'https://ashaf-d.com/images/tivon-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בטבעון'
        }
      ],
      url: 'https://ashaf-d.com/leak-detection/service-areas/tivon',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/tivon',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'advantages', label: 'היתרונות שלנו', href: '#advantages' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'tech', label: 'טכנולוגיה מתקדמת', href: '#tech' },
    { id: 'prevention', label: 'מדריך מניעה', href: '#prevention' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'emergency', label: 'שירותי חירום', href: '#emergency' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "איתור נזילות בטבעון",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות טבעון",
    description: "צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.",
    mainImage: {
      src: "/images/leak-detection-tivon.jpg",
      alt: "איתור נזילות בטבעון - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "טבעון", href: "/leak-detection/service-areas/tivon" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'השירות המקצועי ביותר לאיתור נזילות בטבעון',
    subtitle: 'מומחים באיתור נזילות בקרית טבעון למעלה מ-20 שנה',
    description: 'אנו מספקים שירות מקצועי לאיתור נזילות בטבעון והסביבה, תוך שימוש בטכנולוגיה המתקדמת ביותר. הצוות שלנו מצויד במצלמה תרמית FLIR, מכשור מתקדם לאיתור נזילות וציוד מקצועי נוסף לשירות מושלם בקרית טבעון.',
    image: {
      src: '/images/tivon-expert.jpg',
      alt: 'מומחה לאיתור נזילות בטבעון'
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

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <article id="about" className="prose max-w-none mb-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 mx-auto">
            איתור נזילות מקצועי בקרית טבעון והסביבה
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            אנו מתמחים באיתור נזילות מים בטבעון והסביבה, עם דגש מיוחד על שימוש בטכנולוגיה מתקדמת ושיטות עבודה חדשניות. הצוות המקצועי שלנו מצויד במיטב הכלים והציוד לאיתור מדויק של נזילות בכל מקום - בקירות, מתחת לריצוף, בצנרת התת-קרקעית ובמערכות האינסטלציה בקרית טבעון.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            בקרית טבעון, עם המבנים הייחודיים והתשתיות הוותיקות, נדרשת מומחיות מיוחדת באיתור נזילות. אנו מכירים היטב את מאפייני האזור ומספקים פתרונות מותאמים אישית לכל בעיה. השירות שלנו מכסה את כל שכונות קרית טבעון והיישובים הסמוכים.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8" id="advantages">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">היתרונות שלנו:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>זמינות 24/7 לקריאות חירום בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>הגעה מהירה תוך 30 דקות לכל מקום בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ציוד מתקדם לאיתור מדויק</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">השירותים שלנו בטבעון:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקירות בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות מתחת לריצוף בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בצנרת תת-קרקעית בטבעון</span>
                </li>
              </ul>
            </div>
          </div>

          {/* אזורי שירות בטבעון */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8" id="areas">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">אזורי שירות בקרית טבעון והסביבה:</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קרית טבעון מרכז</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קרית עמל</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קרית חרושת</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רמת טבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אלוני אבא</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אלרואי</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בית זייד</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כפר יהושע</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>נופית</span>
                </li>
              </ul>
            </div>
          </div>

          {/* מידע נוסף */}
          <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 rounded-lg mb-8">
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-3 text-center">
              חשוב לדעת על איתור נזילות בטבעון!
            </h3>
            <p className="text-yellow-800">
              נזילת מים קטנה יכולה לבזבז עד 90 ליטר מים ביום! איתור מוקדם של נזילות יכול לחסוך אלפי שקלים בחשבון המים ולמנוע נזקים חמורים למבנה. אנחנו באשף האינסטלציה מספקים שירות מהיר ומקצועי לתושבי טרית טבעון והסביבה, עם מומחיות מיוחדת במבנים האופייניים לאזור.
            </p>
          </div>

          {/* סקשן FAQ */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8" id="faq">
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שאלות נפוצות על איתור נזילות בטבעון
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-lg mb-2">כמה עולה איתור נזילות בטבעון?</h4>
                <p className="text-gray-700">המחיר מתחיל מ-400 ש"ח לבדיקה בסיסית. המחיר הסופי תלוי בסוג הנזילה, מיקומה ומורכבות האיתור. אנו מציעים הצעת מחיר מדויקת לאחר הערכה ראשונית.</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">כמה זמן לוקח לאתר נזילה בטבעון?</h4>
                <p className="text-gray-700">ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. אנו מגיעים תוך 30 דקות לכל מקום בקרית טבעון.</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">האם אתם עובדים עם חברות ביטוח בטבעון?</h4>
                <p className="text-gray-700">כן, אנחנו עובדים עם כל חברות הביטוח בטבעון ומספקים את כל המסמכים הנדרשים להגשת התביעה.</p>
              </div>
            </div>
          </div>

          {/* סקשן טכנולוגיה מתקדמת */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
            id="tech"
          >
            <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              הטכנולוגיה המתקדמת ביותר לאיתור נזילות בטבעון
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "📸",
                  title: "מצלמה תרמית FLIR",
                  description: "מאתרת נזילות נסתרות בקירות ובתקרות באמצעות טכנולוגיית הדמיה תרמית מתקדמת."
                },
                {
                  icon: "🔍",
                  title: "גלאי לחות דיגיטלי",
                  description: "מודד את רמת הלחות במבנה ומאפשר זיהוי מוקדם של נזילות."
                },
                {
                  icon: "🎧",
                  title: "מכשור אקוסטי",
                  description: "מזהה נזילות בצנרת תת-קרקעית באמצעות חיישנים אקוסטיים רגישים."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05 }}
                  className="bg-blue-50 rounded-lg p-6 transition-shadow hover:shadow-lg"
                >
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-700">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* סקשן מדריך מניעה */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-green-50 rounded-xl p-8 mb-8"
            id="prevention"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מדריך למניעת נזילות בטבעון
            </h3>
            <motion.div
              variants={staggerChildren}
              className="space-y-6"
            >
              {[
                {
                  icon: "⚠️",
                  title: "סימנים מחשידים לנזילה",
                  items: [
                    "כתמי רטיבות או עובש על הקירות",
                    "חשבון מים גבוה מהרגיל",
                    "ירידת לחץ מים פתאומית",
                    "רעשי מים כשאין שימוש במים",
                    "סדקים בקירות או ברצפה"
                  ]
                },
                {
                  icon: "📋",
                  title: "בדיקות תקופתיות מומלצות",
                  items: [
                    "בדיקת מד מים כל חודש",
                    "בדיקת צנרת גלויה כל 3 חודשים",
                    "בדיקת איטום גג שנתית",
                    "בדיקת מערכת ניקוז לפני החורף"
                  ]
                }
              ].map((section, index) => (
                <motion.div
                  key={index}
                  variants={slideInRight}
                  className="flex gap-4 items-start"
                >
                  <div className="text-2xl">{section.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{section.title}</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      {section.items.map((item, i) => (
                        <motion.li
                          key={i}
                          variants={fadeInUp}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* סקשן השוואת מחירים */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
            id="prices"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מחירון שירותי איתור נזילות בטבעון
            </h3>
            <motion.div
              variants={staggerChildren}
              className="overflow-x-auto"
            >
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <motion.th variants={fadeInUp} className="px-6 py-3 text-right font-semibold">סוג השירות</motion.th>
                    <motion.th variants={fadeInUp} className="px-6 py-3 text-right font-semibold">מחיר</motion.th>
                    <motion.th variants={fadeInUp} className="px-6 py-3 text-right font-semibold">מה כלול?</motion.th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    {
                      service: "בדיקה בסיסית",
                      price: "החל מ-400 ₪",
                      includes: "בדיקה ויזואלית, בדיקת לחץ מים, גלאי לחות"
                    },
                    {
                      service: "בדיקה מקיפה",
                      price: "החל מ-800 ₪",
                      includes: "כולל מצלמה תרמית, בדיקה אקוסטית, מיפוי מלא"
                    },
                    {
                      service: "חבילת פרימיום",
                      price: "החל מ-1200 ₪",
                      includes: "בדיקה מקיפה + צילום צנרת + דוח מפורט"
                    }
                  ].map((row, index) => (
                    <motion.tr
                      key={index}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-4">{row.service}</td>
                      <td className="px-6 py-4 font-bold text-blue-600">{row.price}</td>
                      <td className="px-6 py-4">{row.includes}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>

          {/* סקשן שירותי חירום */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-red-50 rounded-xl p-8 mb-8"
            id="emergency"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שירותי חירום 24/7 בטבעון
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div variants={slideInRight}>
                <h4 className="font-bold text-lg mb-4">זמני תגובה לפי אזורים:</h4>
                <motion.ul variants={staggerChildren} className="space-y-3">
                  {[
                    { area: "קרית טבעון מרכז", time: "15-20 דקות" },
                    { area: "קרית עמל", time: "20-25 דקות" },
                    { area: "קרית חרושת", time: "25-30 דקות" }
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      variants={fadeInUp}
                      className="flex items-center justify-between hover:bg-red-100 p-2 rounded-lg transition-colors"
                    >
                      <span>{item.area}</span>
                      <span className="font-bold">{item.time}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
              <motion.div
                variants={scaleIn}
                className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h4 className="font-bold text-lg mb-4">מספרי חירום:</h4>
                <motion.div variants={staggerChildren} className="space-y-4">
                  {[
                    { icon: "📞", label: "טלפון ראשי", number: "052-4516082" },
                    { icon: "💬", label: "וואטסאפ", number: "052-4516082" }
                  ].map((contact, index) => (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-4 cursor-pointer"
                    >
                      <div className="text-2xl">{contact.icon}</div>
                      <div>
                        <div className="font-bold">{contact.label}</div>
                        <div className="text-xl text-blue-600">{contact.number}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* סקשן מדריך ביטוח */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-purple-50 rounded-xl p-8 mb-8"
            id="insurance"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מדריך לעבודה מול חברות ביטוח בטבעון
            </h3>
            <motion.div variants={staggerChildren} className="space-y-6">
              {[
                {
                  title: "מסמכים נדרשים להגשת תביעה",
                  items: [
                    "דוח איתור נזילות מפורט",
                    "תמונות של הנזק והנזילה",
                    "הצעת מחיר לתיקון",
                    "חשבוניות וקבלות",
                    "טופס תביעה מלא"
                  ]
                },
                {
                  title: "תהליך העבודה",
                  items: [
                    "פתיחת קריאה בחברת הביטוח",
                    "תיאום ביקור שמאי",
                    "ביצוע בדיקת איתור נזילות",
                    "הכנת דוח מפורט",
                    "הגשת התביעה",
                    "מעקב עד לקבלת האישור"
                  ]
                }
              ].map((section, index) => (
                <motion.div key={index} variants={slideInRight}>
                  <h4 className="font-bold text-lg mb-3">{section.title}</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {section.items.map((item, i) => (
                      <motion.li
                        key={i}
                        variants={fadeInUp}
                        whileHover={{ x: 10 }}
                        className="hover:text-purple-600 transition-colors"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              <motion.div
                variants={scaleIn}
                className="bg-white rounded-lg p-6"
              >
                <h4 className="font-bold text-lg mb-3">חברות ביטוח שאנו עובדים איתן:</h4>
                <motion.div
                  variants={staggerChildren}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                  {[
                    "הראל", "מגדל", "כלל", "הפניקס",
                    "מנורה", "איילון", "ביטוח ישיר", "AIG"
                  ].map((company, index) => (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.1 }}
                      className="text-center p-4 bg-purple-100 rounded-lg hover:bg-purple-200 transition-colors cursor-pointer"
                    >
                      {company}
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

        </motion.div>
      </article>
    </LeakDetectionLayout>
  );
}
