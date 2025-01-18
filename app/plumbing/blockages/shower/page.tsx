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

const staggerChildren = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

const itemFadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }
};

export default function ShowerBlockagePage() {
  // נתוני SEO
  const seoData = {
    title: "פתיחת סתימה במקלחת | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות במקלחת 24/7. מענה מהיר תוך 30 דקות, צוות מקצועי ומיומן, אחריות מלאה על העבודה. התקשרו עכשיו 052-4516082",
    keywords: ["פתיחת סתימה במקלחת", "שחרור סתימה במקלחת", "אינסטלטור מקלחת", "פתיחת סתימות", "שירות 24/7", "אינסטלטור מומחה", "פתיחת סתימה בחיפה"],
    ogTitle: "פתיחת סתימה במקלחת - שירות מקצועי 24/7",
    ogDescription: "שירות מקצועי לפתיחת סתימות במקלחת. זמינות 24/7, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה",
    ogImage: "/images/shower-blockage.jpg",
    openGraph: {
      title: "פתיחת סתימה במקלחת - שירות מקצועי 24/7",
      description: "שירות מקצועי לפתיחת סתימות במקלחת. זמינות 24/7, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה",
      url: "https://ashaf-inst.co.il/plumbing/blockages/shower",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // נתוני Schema.org
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "פתיחת סתימה במקלחת",
    description: "שירות מקצועי לפתיחת סתימות במקלחת 24/7. מענה מהיר, צוות מקצועי ומיומן, אחריות מלאה על העבודה.",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪",
      address: {
        "@type": "PostalAddress",
        addressLocality: "חיפה",
        addressRegion: "חיפה",
        addressCountry: "IL"
      }
    },
    areaServed: [
      {
        "@type": "City",
        name: "חיפה",
        sameAs: "https://www.wikipedia.org/wiki/Haifa"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.wikipedia.org/wiki/Krayot"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי פתיחת סתימות במקלחת",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "פתיחת סתימה במקלחת",
            description: "שירות מקצועי לפתיחת סתימות במקלחת כולל אחריות"
          }
        }
      ]
    }
  };

  // נתוני Hero
  const heroData = {
    title: "פתיחת סתימה במקלחת",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות מקצועי ומיומן לפתיחת כל סוגי הסתימות במקלחת. הגעה מהירה תוך 30 דקות, מחירים הוגנים ואחריות מלאה על העבודה.",
    mainImage: {
      src: "/images/shower-blockage-hero.jpg",
      alt: "פתיחת סתימה במקלחת"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "פתיחת סתימות", href: "/plumbing/blockages" },
      { label: "פתיחת סתימה במקלחת", href: "/plumbing/blockages/shower" }
    ]
  };

  // נתוני Expert
  const expertData = {
    title: "המומחים לפתיחת סתימות במקלחת",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בפתיחת סתימות במקלחת באמצעות ציוד מתקדם וטכנולוגיות חדישות",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה"
    },
    stats: [
      {
        value: "1000+",
        label: "לקוחות מרוצים",
        icon: "👥"
      },
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "⭐"
      },
      {
        value: "24/7",
        label: "זמינות",
        icon: "🕒"
      }
    ],
    features: [
      {
        title: "מומחיות בפתיחת סתימות",
        description: "צוות מקצועי עם ניסיון רב בטיפול בכל סוגי הסתימות"
      },
      {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיות חדישות לאיתור ופתיחת סתימות"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל מקום"
      }
    ]
  };

  // נתוני ניווט
  const navigationData = [
    { id: "symptoms", label: "סימנים לסתימה", href: "#symptoms" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "prevention", label: "מניעת סתימות", href: "#prevention" },
    { id: "benefits", label: "יתרונות השירות", href: "#benefits" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "testimonials", label: "המלצות לקוחות", href: "#testimonials" },
    { id: "comparison", label: "השוואת שיטות", href: "#comparison" },
    { id: "seasonal-tips", label: "טיפים עונתיים", href: "#seasonal-tips" },
    { id: "plumber-guide", label: "מדריך לבחירת אינסטלטור", href: "#plumber-guide" },
    { id: "myths", label: "מיתוסים ועובדות", href: "#myths" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "safety", label: "הנחיות בטיחות", href: "#safety" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // נתוני כותרת ראשית
  const mainTitleData = {
    title: "שירות מקצועי לפתיחת סתימות במקלחת",
    subtitle: "מענה מהיר 24/7",
    description: "אנחנו מספקים שירות מקצועי לפתיחת סתימות במקלחת בכל שעות היממה. הצוות המקצועי שלנו מצויד בכלים המתקדמים ביותר ומגיע אליכם תוך 30 דקות."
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
      {/* תוכן הדף */}
      <div className="space-y-12">
        {/* סקשן 1: סימנים לסתימה במקלחת */}
        <motion.section 
          id="symptoms" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סימנים לסתימה במקלחת</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={staggerChildren}
          >
            <div className="space-y-4">
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">מים עומדים</h3>
                  <p className="text-gray-600">המים לא מתנקזים או מתנקזים לאט מאוד במהלך המקלחת</p>
                </div>
              </motion.div>
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">ריח רע</h3>
                  <p className="text-gray-600">ריחות לא נעימים העולים מהניקוז במקלחת</p>
                </div>
              </motion.div>
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">רעשים מוזרים</h3>
                  <p className="text-gray-600">קולות בעבוע או גרגור בזמן ניקוז המים</p>
                </div>
              </motion.div>
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">הצפה</h3>
                  <p className="text-gray-600">מים עולים מהניקוז בזמן השימוש במקלחת</p>
                </div>
              </motion.div>
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">ניקוז איטי</h3>
                  <p className="text-gray-600">זמן ארוך מהרגיל לניקוז המים מהמקלחת</p>
                </div>
              </motion.div>
            </div>
            <div className="space-y-4">
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">הצפה</h3>
                  <p className="text-gray-600">מים עולים מהניקוז בזמן השימוש במקלחת</p>
                </div>
              </motion.div>
              <motion.div variants={itemFadeIn} className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">ניקוז איטי</h3>
                  <p className="text-gray-600">זמן ארוך מהרגיל לניקוז המים מהמקלחת</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 2: פתרונות מקצועיים */}
        <motion.section 
          id="solutions" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">פתרונות מקצועיים לסתימות במקלחת</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">קפיץ מקצועי</h3>
              <p className="text-gray-600 text-center">שימוש בקפיץ מקצועי לפתיחת סתימות עמוקות וקשות</p>
            </motion.div>

            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">לחץ מים</h3>
              <p className="text-gray-600 text-center">שימוש במכשיר לחץ מים מתקדם לפתיחת סתימות</p>
            </motion.div>

            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">מצלמה טרמית</h3>
              <p className="text-gray-600 text-center">איתור מדויק של מיקום הסתימה באמצעות מצלמה טרמית</p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="mt-8 bg-blue-900 text-white rounded-xl p-6"
            variants={staggerChildren}
          >
            <motion.h3 
              variants={itemFadeIn}
              className="text-xl font-bold mb-4"
            >
              למה לבחור בשירות המקצועי שלנו?
            </motion.h3>
            <motion.div 
              className="grid md:grid-cols-2 gap-4"
              variants={staggerChildren}
            >
              <motion.div 
                variants={itemFadeIn}
                className="flex items-center gap-3"
              >
                <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>ציוד מקצועי ומתקדם</span>
              </motion.div>
              <motion.div 
                variants={itemFadeIn}
                className="flex items-center gap-3"
              >
                <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>צוות מיומן ומקצועי</span>
              </motion.div>
              <motion.div 
                variants={itemFadeIn}
                className="flex items-center gap-3"
              >
                <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>אחריות מלאה על העבודה</span>
              </motion.div>
              <motion.div 
                variants={itemFadeIn}
                className="flex items-center gap-3"
              >
                <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>זמינות 24/7</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 3: מניעת סתימות */}
        <motion.section 
          id="prevention" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איך למנוע סתימות במקלחת?</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.02 }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">התקנת מסנן שיער</h3>
                  <p className="text-gray-600">שימוש במסנן שיער איכותי יכול למנוע הצטברות שיער וסתימות בצנרת</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">ניקוי תקופתי</h3>
                  <p className="text-gray-600">ביצוע ניקוי תקופתי של הניקוז למניעת הצטברות משקעים</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.02 }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">שימוש נכון</h3>
                  <p className="text-gray-600">הימנעות מהשלכת חומרים שעלולים לגרום לסתימות</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">בדיקה תקופתית</h3>
                  <p className="text-gray-600">ביצוע בדיקה מקצועית תקופתית למערכת הניקוז</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 4: יתרונות השירות */}
        <motion.section 
          id="benefits" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בשירות שלנו?</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">זמינות 24/7</h3>
              <p className="text-gray-600 text-center">זמינים עבורכם 24 שעות ביממה, 7 ימים בשבוע</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">הגעה מהירה</h3>
              <p className="text-gray-600 text-center">מגיעים תוך 30 דקות לכל מקום</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">אחריות מלאה</h3>
              <p className="text-gray-600 text-center">אחריות על כל עבודה שאנחנו מבצעים</p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 5: תהליך העבודה */}
        <motion.section 
          id="process" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך העבודה שלנו</h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">1</span>
              </div>
              <h3 className="font-bold mb-2">יצירת קשר</h3>
              <p className="text-gray-600">התקשרו אלינו וקבלו מענה מיידי</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">2</span>
              </div>
              <h3 className="font-bold mb-2">הגעה מהירה</h3>
              <p className="text-gray-600">נגיע אליכם תוך 30 דקות</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">3</span>
              </div>
              <h3 className="font-bold mb-2">אבחון מקצועי</h3>
              <p className="text-gray-600">נבצע בדיקה מקיפה של הבעיה</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">4</span>
              </div>
              <h3 className="font-bold mb-2">פתרון מקצועי</h3>
              <p className="text-gray-600">נטפל בבעיה באופן יסודי ומקצועי</p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 6: שאלות נפוצות */}
        <motion.section 
          id="faq" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <motion.div 
            className="space-y-4"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.02 }}
              className="border border-gray-200 rounded-lg p-4"
            >
              <h3 className="font-bold mb-2">כמה זמן לוקח לפתוח סתימה במקלחת?</h3>
              <p className="text-gray-600">ברוב המקרים, פתיחת סתימה במקלחת אורכת בין 30-60 דקות, תלוי בחומרת הסתימה ומיקומה</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.02 }}
              className="border border-gray-200 rounded-lg p-4"
            >
              <h3 className="font-bold mb-2">האם אתם נותנים אחריות על העבודה?</h3>
              <p className="text-gray-600">כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.02 }}
              className="border border-gray-200 rounded-lg p-4"
            >
              <h3 className="font-bold mb-2">מה העלות של פתיחת סתימה במקלחת?</h3>
              <p className="text-gray-600">העלות משתנה בהתאם לסוג הסתימה וחומרתה. אנחנו מציעים מחירים הוגנים ושקופים</p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 7: המלצות לקוחות */}
        <motion.section 
          id="testimonials" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות אומרים עלינו</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gray-50 rounded-xl p-6"
            >
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-xl text-white">י</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="font-bold">יוסי כהן</h3>
                  <div className="flex text-yellow-400">
                    <span>⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600">"שירות מעולה ומקצועי. הגיעו תוך חצי שעה ופתרו את הבעיה במהירות"</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gray-50 rounded-xl p-6"
            >
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-xl text-white">ר</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="font-bold">רחל לוי</h3>
                  <div className="flex text-yellow-400">
                    <span>⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600">"מקצועיים, אדיבים ונותנים שירות מעולה. ממליצה בחום!"</p>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gray-50 rounded-xl p-6"
            >
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-xl text-white">ד</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="font-bold">דני אברהם</h3>
                  <div className="flex text-yellow-400">
                    <span>⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600">"שירות מהיר ומקצועי. פתרו את הבעיה ביסודיות ובמחיר הוגן"</p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 8: צור קשר */}
        <motion.section 
          id="contact" 
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 shadow-lg text-white"
          {...fadeInUp}
        >
          <motion.div 
            className="text-center max-w-2xl mx-auto"
            variants={staggerChildren}
          >
            <motion.h2 
              variants={itemFadeIn}
              className="text-3xl font-bold mb-4"
            >
              צריכים עזרה עם סתימה במקלחת?
            </motion.h2>
            <motion.div 
              variants={itemFadeIn}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="tel:052-4516082" 
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                052-4516082
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן: השוואת שיטות לפתיחת סתימות במקלחת */}
        <motion.section 
          id="comparison" 
          className="bg-white rounded-2xl p-6 shadow-lg mt-8"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת שיטות לפתיחת סתימות במקלחת</h2>
          <motion.div 
            className="overflow-x-auto"
            variants={staggerChildren}
          >
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-50">
                  <th className="border p-4 text-right">שיטת טיפול</th>
                  <th className="border p-4 text-right">יתרונות</th>
                  <th className="border p-4 text-right">חסרונות</th>
                  <th className="border p-4 text-right">מתי מומלץ?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 font-bold">קפיץ אינסטלציה</td>
                  <td className="border p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>יעיל לסתימות עמוקות</li>
                      <li>מחיר סביר</li>
                      <li>פתרון מהיר</li>
                    </ul>
                  </td>
                  <td className="border p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>עלול לפגוע בצנרת ישנה</li>
                      <li>לא יעיל לסתימות קשות</li>
                    </ul>
                  </td>
                  <td className="border p-4">סתימות קלות עד בינוניות</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border p-4 font-bold">לחץ מים מקצועי</td>
                  <td className="border p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>יעיל במיוחד</li>
                      <li>לא פוגע בצנרת</li>
                      <li>מנקה את כל הצינור</li>
                    </ul>
                  </td>
                  <td className="border p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>עלות גבוהה יותר</li>
                      <li>דורש מומחיות</li>
                    </ul>
                  </td>
                  <td className="border p-4">סתימות קשות ועמוקות</td>
                </tr>
                <tr>
                  <td className="border p-4 font-bold">חומרים כימיים</td>
                  <td className="border p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>זול</li>
                      <li>זמין</li>
                      <li>קל לשימוש</li>
                    </ul>
                  </td>
                  <td className="border p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>מזיק לסביבה</li>
                      <li>עלול להזיק לצנרת</li>
                      <li>לא תמיד יעיל</li>
                    </ul>
                  </td>
                  <td className="border p-4">סתימות קלות בלבד</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </motion.section>

        {/* סקשן: טיפים עונתיים */}
        <motion.section 
          id="seasonal-tips" 
          className="bg-white rounded-2xl p-6 shadow-lg mt-8"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים עונתיים לתחזוקת המקלחת</h2>
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-xl p-6"
            >
              <div className="text-4xl mb-4 text-center">🌞</div>
              <h3 className="text-xl font-bold text-center mb-4">קיץ</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>ניקוי שוטף של מסנן השיער</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>הסרת חול מהמקלחת אחרי חוף הים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>בדיקת אטימות סביב המקלחון</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-red-50 to-yellow-100 rounded-xl p-6"
            >
              <div className="text-4xl mb-4 text-center">🍂</div>
              <h3 className="text-xl font-bold text-center mb-4">סתיו</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>ניקוי יסודי של תעלות הניקוז</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>בדיקת מערכת החימום</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>הכנה לחורף הקרב</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-6"
            >
              <div className="text-4xl mb-4 text-center">❄️</div>
              <h3 className="text-xl font-bold text-center mb-4">חורף</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>בידוד צנרת מפני קפיאה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>בדיקת איטום חלונות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>טיפול בעובש ורטיבות</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-6"
            >
              <div className="text-4xl mb-4 text-center">🌸</div>
              <h3 className="text-xl font-bold text-center mb-4">אביב</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>ניקיון יסודי של המקלחת</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>בדיקת אוורור</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>חידוש איטום במידת הצורך</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן: מדריך לבחירת אינסטלטור */}
        <motion.section 
          id="plumber-guide" 
          className="bg-white rounded-2xl p-6 shadow-lg mt-8"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">המדריך המלא לבחירת אינסטלטור מקצועי</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              className="space-y-6"
            >
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">תעודות והסמכות</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>רישיון ממשרד העבודה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>תעודות הסמכה מקצועיות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>ביטוח מקצועי</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">ניסיון ומוניטין</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>שנות ניסיון בתחום</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>המלצות מלקוחות קודמים</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>דירוג ברשתות החברתיות</span>
                  </li>
                </ul>
              </div>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="space-y-6"
            >
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">שירות ומקצועיות</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>זמינות 24/7</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>מתן הצעת מחיר מראש</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>אחריות על העבודה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">ציוד ומיומנויות</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>ציוד מקצועי מתקדם</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>הכשרות והתמחויות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>פתרונות מתקדמים</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן: מיתוסים ועובדות */}
        <motion.section 
          id="myths" 
          className="bg-white rounded-2xl p-6 shadow-lg mt-8"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מיתוסים ועובדות על סתימות במקלחת</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              className="bg-red-50 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-100 rounded-lg">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">מיתוס</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <div>
                    <p className="font-bold mb-1">חומרים כימיים הם הפתרון הטוב ביותר</p>
                    <p className="text-gray-600">חומרים כימיים עלולים לגרום נזק לצנרת ולסביבה</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <div>
                    <p className="font-bold mb-1">סתימה נעלמת מעצמה</p>
                    <p className="text-gray-600">סתימות בדרך כלל מחמירות עם הזמן ודורשות טיפול מקצועי</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold">✗</span>
                  <div>
                    <p className="font-bold mb-1">מים רותחים פותרים כל סתימה</p>
                    <p className="text-gray-600">מים רותחים עלולים לגרום נזק לצנרת פלסטיק ולא יעילים לרוב הסתימות</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-green-50 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">עובדות</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <div>
                    <p className="font-bold mb-1">תחזוקה מונעת חוסכת כסף</p>
                    <p className="text-gray-600">טיפול מונע וניקוי תקופתי מונעים סתימות חמורות</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <div>
                    <p className="font-bold mb-1">טיפול מקצועי הוא הפתרון היעיל ביותר</p>
                    <p className="text-gray-600">טיפול מקצועי מונע מהסתימות ומונע מהסתימות החמורות</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן: מדריך חירום */}
        <motion.section 
          id="emergency" 
          className="bg-white rounded-2xl p-6 shadow-lg mt-8"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך חירום לטיפול בסתימה במקלחת</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              className="bg-yellow-50 rounded-xl p-6 mb-6"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                צעדים מיידיים
              </h3>
              <ol className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-200 rounded-full w-6 h-6 flex items-center justify-center text-yellow-800 flex-shrink-0">1</span>
                  <p>הפסיקו את זרימת המים למקלחת</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-200 rounded-full w-6 h-6 flex items-center justify-center text-yellow-800 flex-shrink-0">2</span>
                  <p>נקו את מסנן השיער אם קיים</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-200 rounded-full w-6 h-6 flex items-center justify-center text-yellow-800 flex-shrink-0">3</span>
                  <p>בדקו אם יש הצפה ונגבו מים עומדים</p>
                </li>
              </ol>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                מה לא לעשות במקרה חירום
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-white/50 rounded-lg p-4">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <div>
                    <p className="font-bold">אין להשתמש בכוח</p>
                    <p className="text-sm text-gray-600">שימוש בכוח עלול לגרום נזק לצנרת</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white/50 rounded-lg p-4">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <div>
                    <p className="font-bold">אין לערבב חומרי ניקוי</p>
                    <p className="text-sm text-gray-600">ערבוב חומרים כימיים מסוכן לבריאות</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן: הנחיות בטיחות */}
        <motion.section 
          id="safety" 
          className="bg-white rounded-2xl p-6 shadow-lg mt-8"
          {...fadeInUp}
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הנחיות בטיחות חשובות</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-200 rounded-lg">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">ציוד מגן</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>כפפות גומי</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>משקפי מגן</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>נעליים סגורות</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-200 rounded-lg">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">אזהרות חשובות</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>אוורור מתאים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>הרחקת ילדים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>שמירה על היגיינה</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemFadeIn}
              className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-teal-200 rounded-lg">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">טיפים בטיחותיים</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-teal-500">•</span>
                  <span>קריאת הוראות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500">•</span>
                  <span>שמירת מרחק בטוח</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500">•</span>
                  <span>זהירות מחומרים כימיים</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.section>
      </div>
    </PlumberLayout>
  );
}