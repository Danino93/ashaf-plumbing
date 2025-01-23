"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';

// אנימציות בסיסיות
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function SiphonLeakPage() {
  // נתוני SEO
  const seoData = {
    title: "נזילה בסיפון | תיקון מקצועי ומהיר 24/7 | אשף האינסטלציה",
    description: "מומחים בתיקון נזילות בסיפון ✓ שירות מקצועי 24/7 ✓ הגעה תוך 30 דקות ✓ אחריות מלאה על העבודה ✓ צוות מוסמך ומנוסה ✓ פתרון מהיר לכל סוגי הנזילות בסיפון",
    keywords: ["נזילה בסיפון", "תיקון סיפון", "החלפת סיפון", "אינסטלטור מומחה", "נזילה מהסיפון", "סיפון דולף", "תיקון נזילות"],
    ogTitle: "תיקון נזילה בסיפון - שירות מקצועי 24/7 | אשף האינסטלציה",
    ogUrl: "https://ashaf-d.com/plumbing/plumbing-problems/siphon-leak",
    ogDescription: "שירות מקצועי לתיקון נזילות בסיפון. צוות מומחים מוסמך, הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
    ogImage: "/images/siphon-leak-repair.jpg",
  };

  // נתוני Schema.org
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "תיקון נזילה בסיפון",
    description: "שירות מקצועי לתיקון נזילות בסיפון, כולל החלפת סיפון, איטום נזילות ופתרונות מתקדמים",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪",
      address: {
        "@type": "PostalAddress",
        addressLocality: "חיפה והקריות",
        addressRegion: "חיפה",
        addressCountry: "IL"
      }
    },
    areaServed: [
      {
        "@type": "City",
        name: "חיפה",
        sameAs: "https://www.google.com/maps/place/חיפה"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.google.com/maps/place/קריות"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי תיקון נזילות בסיפון",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון נזילה בסיפון",
            description: "איתור ותיקון נזילות בסיפון באופן מקצועי"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת סיפון",
            description: "החלפת סיפון ישן או פגום בחדש"
          }
        }
      ]
    }
  };

  // נתוני Hero Section
  const heroData = {
    title: "תיקון נזילה בסיפון",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מתמחה בתיקון כל סוגי הנזילות בסיפון. אנחנו מגיעים תוך 30 דקות עם כל הציוד הנדרש לפתרון מהיר ומקצועי.",
    mainImage: {
      src: "/images/siphon-leak-main.jpg",
      alt: "תיקון נזילה בסיפון על ידי אינסטלטור מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "נזילה בסיפון", href: "/plumbing/plumbing-problems/siphon-leak" }
    ]
  };

  // נתוני Expert Section
  const expertData = {
    title: "המומחים לתיקון נזילות בסיפון",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו עבר הכשרה מקיפה ומצויד בכל הכלים והידע הנדרשים לטיפול בנזילות בסיפון",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן נזילה בסיפון"
    },
    stats: [
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "מומחיות בתיקון סיפונים",
        description: "צוות מיומן עם ניסיון רב בטיפול בכל סוגי הנזילות בסיפון"
      },
      {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיה חדישה ובכלים מקצועיים לאיתור ותיקון נזילות"
      },
      {
        title: "שירות מהיר",
        description: "הגעה מהירה תוך 30 דקות לכל מקום בחיפה והקריות"
      }
    ]
  };

  // נתוני ניווט
  const navigationData = [
    { id: "symptoms", label: "סימנים לנזילה", href: "#symptoms" },
    { id: "siphon-types", label: "סוגי סיפונים", href: "#siphon-types" },
    { id: "diagnosis", label: "אבחון נזילות", href: "#diagnosis" },
    { id: "solutions", label: "פתרונות", href: "#solutions" },
    { id: "prevention", label: "מניעה", href: "#prevention" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "advantages", label: "למה אנחנו?", href: "#advantages" },
    { id: "innovation", label: "חדשנות", href: "#innovation" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "comparison", label: "השוואת שירותים", href: "#comparison" }
  ];

  // נתוני כותרת ראשית
  const mainTitleData = {
    title: "פתרון מקצועי לנזילות בסיפון",
    subtitle: "שירות 24/7 בפריסה ארצית",
    description: "אנחנו מספקים פתרון מהיר ומקצועי לכל סוגי הנזילות בסיפון. הצוות שלנו מגיע מצויד בכל הכלים והחלקים הנדרשים לתיקון מושלם."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן עיקרי */}
      <div className="space-y-12">
        {/* סקשן 1: סימנים לנזילה בסיפון */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          id="symptoms"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            >
              סימנים לנזילה בסיפון
            </motion.h2>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              {/* עמודה ימנית - סימנים ויזואליים */}
              <motion.div variants={item} className="space-y-6">
                <h3 className="text-xl font-semibold text-blue-800">סימנים ויזואליים</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">רטיבות מתחת לכיור</h4>
                      <p className="text-gray-600 text-sm mt-1">סימן ראשון ובולט לנזילה הוא הופעת כתמי רטיבות או שלוליות מים מתחת לכיור</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">טפטוף מהחיבורים</h4>
                      <p className="text-gray-600 text-sm mt-1">טיפות מים הנוטפות מחיבורי הסיפון או מהאטמים מעידות על בעיה בחיבור או בלאי</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9.172 9.172a4 4 0 015.656 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">סימני חלודה וקורוזיה</h4>
                      <p className="text-gray-600 text-sm mt-1">הופעת כתמי חלודה או שינוי צבע על הסיפון מעידים על בלאי מתקדם ונזילה אפשרית</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* עמודה שמאלית - סימנים נוספים */}
              <motion.div variants={item} className="space-y-6">
                <h3 className="text-xl font-semibold text-blue-800">סימנים נוספים</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">ריח רע מהכיור</h4>
                      <p className="text-gray-600 text-sm mt-1">ריחות לא נעימים עלולים להעיד על נזילה המאפשרת חדירת אוויר או על פגם באטימה</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">ניקוז איטי</h4>
                      <p className="text-gray-600 text-sm mt-1">ניקוז איטי של המים מהכיור יכול להצביע על בעיה בסיפון או חיבור לא תקין</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.828-2.828" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">רעשים חריגים</h4>
                      <p className="text-gray-600 text-sm mt-1">קולות בועות או גרגור בזמן הניקוז מצביעים על בעיה אפשרית בסיפון</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* תיבת מידע חשוב */}
              <motion.div 
                variants={item}
                className="md:col-span-2 bg-yellow-50 border-r-4 border-yellow-400 p-4 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-yellow-800">חשוב לדעת!</h4>
                    <p className="text-yellow-700 text-sm mt-1">
                      נזילה בסיפון עלולה להחמיר במהירות ולגרום לנזקים משמעותיים. אם זיהיתם אחד או יותר מהסימנים הללו, מומלץ להזמין איש מקצוע בהקדם.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן חדש: סוגי סיפונים */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          id="siphon-types"
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            >
              סוגי סיפונים - המדריך המקיף
            </motion.h2>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8"
            >
              <motion.div
                variants={item}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold">סיפון פלסטיק</h3>
                    <p className="text-blue-600">הנפוץ ביותר</p>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <p className="text-gray-600">סיפון העשוי מ-PVC או פלסטיק אחר, פופולרי בזכות:</p>
                  <ul className="space-y-2">
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מחיר משתלם</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>קל להתקנה ולתחזוקה</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>עמידות בפני קורוזיה</span>
                    </motion.li>
                  </ul>
                </motion.div>
              </motion.div>

              {/* סיפון מתכת */}
              <motion.div
                variants={item}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold">סיפון מתכת</h3>
                    <p className="text-blue-600">חזק ועמיד במיוחד</p>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <p className="text-gray-600">סיפון העשוי מנירוסטה או פליז, מתאים במיוחד ל:</p>
                  <ul className="space-y-2">
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>עמידות גבוהה לאורך זמן</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מראה יוקרתי</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>התאמה למים חמים במיוחד</span>
                    </motion.li>
                  </ul>
                </motion.div>
              </motion.div>

              {/* סיפון כפול */}
              <motion.div
                variants={item}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold">סיפון כפול</h3>
                    <p className="text-blue-600">לכיורים עם שני תאים</p>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <p className="text-gray-600">סיפון מיוחד המתאים לכיורים כפולים:</p>
                  <ul className="space-y-2">
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חיבור שני כיורים למוצא אחד</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חסכון במקום</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוז יעיל לשני התאים</span>
                    </motion.li>
                  </ul>
                </motion.div>
              </motion.div>

              {/* סיפון מעוצב */}
              <motion.div
                variants={item}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold">סיפון מעוצב</h3>
                    <p className="text-blue-600">לחללים גלויים</p>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-3"
                >
                  <p className="text-gray-600">סיפון דקורטיבי המתאים לכיורים חשופים:</p>
                  <ul className="space-y-2">
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>עיצוב אסתטי מרשים</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>גימור איכותי</span>
                    </motion.li>
                    <motion.li variants={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מגוון צבעים וסגנונות</span>
                    </motion.li>
                  </ul>
                </motion.div>
              </motion.div>

              {/* תיבת מידע */}
              <motion.div
                variants={item}
                className="md:col-span-2 bg-blue-50 rounded-xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-800">טיפ מקצועי</h4>
                    <p className="text-blue-700 mt-1">
                      בחירת הסיפון המתאים תלויה במספר גורמים: סוג הכיור, תדירות השימוש, תקציב, ודרישות עיצוביות. מומלץ להתייעץ עם איש מקצוע לבחירת הסיפון המתאים ביותר עבורכם.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך צעד אחר צעד */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          id="diagnosis"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            >
              איך לאבחן נזילה בסיפון? מדריך מקיף
            </motion.h2>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* שלב 1 */}
              <motion.div
                variants={item}
                whileHover={{ x: 10 }}
                className="flex gap-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">1</div>
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">בדיקה ויזואלית ראשונית</h3>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-blue-50 rounded-xl p-4"
                  >
                    <ul className="space-y-2">
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו אם יש סימני רטיבות או טפטוף מתחת לכיור</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>חפשו כתמי חלודה או שינויי צבע על הסיפון</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו אם יש ריח רע או עובש באזור</span>
                      </motion.li>
                    </ul>
                  </motion.div>
                </div>
              </motion.div>

              {/* שלב 2 */}
              <motion.div
                variants={item}
                whileHover={{ x: 10 }}
                className="flex gap-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">2</div>
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">בדיקת חיבורים</h3>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-blue-50 rounded-xl p-4"
                  >
                    <ul className="space-y-2">
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו את כל נקודות החיבור של הסיפון</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>וודאו שהאטמים במקומם ובמצב תקין</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו אם יש חלקים רופפים או שבורים</span>
                      </motion.li>
                    </ul>
                  </motion.div>
                </div>
              </motion.div>

              {/* שלב 3 */}
              <motion.div
                variants={item}
                whileHover={{ x: 10 }}
                className="flex gap-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">3</div>
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">בדיקת ניקוז</h3>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-blue-50 rounded-xl p-4"
                  >
                    <ul className="space-y-2">
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>מלאו את הכיור במים ובדקו את קצב הניקוז</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>האזינו לקולות חריגים בזמן הניקוז</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו אם יש גלישה או נזילה בזמן הניקוז</span>
                      </motion.li>
                    </ul>
                  </motion.div>
                </div>
              </motion.div>

              {/* שלב 4 */}
              <motion.div
                variants={item}
                whileHover={{ x: 10 }}
                className="flex gap-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">4</div>
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">בדיקת לחץ</h3>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-blue-50 rounded-xl p-4"
                  >
                    <ul className="space-y-2">
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>הפעילו את הברז בלחץ מקסימלי</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>בדקו אם מופיעות נזילות תחת לחץ</span>
                      </motion.li>
                      <motion.li variants={item} className="flex items-start gap-2">
                        <svg className="w-5 h-5 mt-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>חפשו סימני רטיבות חדשים</span>
                      </motion.li>
                    </ul>
                  </motion.div>
                </div>
              </motion.div>

              {/* תיבת מידע חשוב */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="bg-yellow-50 rounded-xl p-6 mt-8"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ rotate: 20 }}
                    className="flex-shrink-0"
                  >
                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </motion.div>
                  <div>
                    <h4 className="text-lg font-semibold text-yellow-800">חשוב לדעת!</h4>
                    <p className="text-yellow-700">
                      אם זיהיתם נזילה באחד משלבי הבדיקה, מומלץ להזמין איש מקצוע מוסמך. תיקון לא מקצועי עלול להחמיר את הבעיה ולגרום לנזקים נוספים.
                      <br />
                      <span className="block mt-2 font-medium">
                        צוות המומחים שלנו זמין 24/7 לביצוע אבחון מקצועי ומקיף - התקשרו 052-4516082
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* המשך עם שאר הסקשנים באותו אופן */}
        
        {/* סקשן אחרון: קריאה לפעולה */}
        <motion.section
          {...fadeInUp}
          className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-4"
            >
              זקוקים לעזרה עם נזילה בסיפון?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl text-blue-100 mb-8"
            >
              צוות המומחים שלנו זמין 24/7 לכל קריאה
            </motion.p>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                variants={item}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:052-4516082"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                התקשרו עכשיו
              </motion.a>
              <motion.button
                variants={item}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                צ'אט עם נציג
              </motion.button>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </PlumberLayout>
  );
}
