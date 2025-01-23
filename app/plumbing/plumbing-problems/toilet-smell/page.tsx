"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';

// אנימציות בסיסיות
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeInScale = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

export default function ToiletSmellPage() {
  // SEO Data
  const seoData = {
    title: "טיפול בריח רע בשירותים | אשף האינסטלציה - מומחים לפתרון ריחות",
    description: "מתמודדים עם ריח רע בשירותים? המומחים של אשף האינסטלציה יטפלו בבעיה במהירות ובמקצועיות. שירות 24/7, הגעה תוך 30 דקות, אחריות מלאה על כל עבודה",
    keywords: ["ריח רע בשירותים", "ריח ביוב בשירותים", "איך להעלים ריח רע מהשירותים", "סתימה בשירותים עם ריח", "אינסטלטור מומחה לריחות", "תיקון ריח רע בשירותים", "פתרון לריח שירותים", "ריח ביוב בבית"],
    ogTitle: "פתרון מקצועי לריח רע בשירותים | שירות מהיר 24/7",
    ogUrl: "https://ashaf-d.com/plumbing/plumbing-problems/toilet-smell",
    ogDescription: "סובלים מריח רע בשירותים? צוות המומחים שלנו יאבחן את מקור הריח ויטפל בבעיה באופן מקצועי. הגעה מהירה, מחירים הוגנים ואחריות מלאה",
    ogImage: "/images/toilet-smell-service.jpg"
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "טיפול בריח רע בשירותים",
    "description": "שירות מקצועי לטיפול בריחות רעים בשירותים, כולל איתור מקור הריח, תיקון תשתיות ופתרונות מתקדמים",
    "provider": {
      "@type": "LocalBusiness",
      "name": "אשף האינסטלציה",
      "image": "/images/logo.png",
      "telephone": "052-4516082",
      "priceRange": "₪₪",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "חיפה והקריות",
        "addressRegion": "חיפה",
        "addressCountry": "IL"
      }
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "חיפה"
      },
      {
        "@type": "City",
        "name": "קריות"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי טיפול בריח רע בשירותים",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור מקור הריח",
            "description": "שימוש בציוד מתקדם לאיתור מקור הריח ופתרון שורש הבעיה"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "תיקון אטימות",
            "description": "תיקון אטימות בצנרת הביוב למניעת ריחות"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "180",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "פתרון מקצועי לריח רע בשירותים",
    subtitle: "שירות מהיר 24/7",
    description: "סובלים מריח רע בשירותים? צוות המומחים שלנו יגיע תוך 30 דקות עם הציוד המתקדם ביותר לאיתור וטיפול בבעיה. אחריות מלאה על כל עבודה.",
    mainImage: {
      src: "/images/toilet-smell-hero.jpg",
      alt: "טיפול מקצועי בריח רע בשירותים"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "ריח רע בשירותים", href: "/plumbing/plumbing-problems/toilet-smell" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לטיפול בריחות רעים",
    subtitle: "צוות מקצועי ומנוסה",
    description: "הצוות שלנו מצויד בטכנולוגיה המתקדמת ביותר לאיתור וטיפול בריחות רעים בשירותים",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "צוות מקצועי של אשף האינסטלציה"
    },
    stats: [
      {
        value: "98%",
        label: "שביעות רצון לקוחות",
        icon: "⭐"
      },
      {
        value: "24/7",
        label: "זמינות מלאה",
        icon: "🕒"
      },
      {
        value: "+1000",
        label: "לקוחות מרוצים",
        icon: "👥"
      }
    ],
    features: [
      {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיה החדישה ביותר לאיתור וטיפול בריחות"
      },
      {
        title: "צוות מקצועי",
        description: "אנשי מקצוע מנוסים עם הכשרה מתקדמת"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל עבודה שאנחנו מבצעים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "symptoms", label: "סימנים לבעיה", href: "#symptoms" },
    { id: "causes", label: "סיבות עיקריות", href: "#causes" },
    { id: "process", label: "תהליך הטיפול", href: "#process" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "comparison", label: "השוואת פתרונות", href: "#comparison" },
    { id: "materials", label: "מדריך חומרים", href: "#materials" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "safety", label: "הנחיות בטיחות", href: "#safety" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתרון מקצועי לריח רע בשירותים",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים פתרון מקיף לבעיית ריח רע בשירותים, כולל איתור מקור הבעיה, תיקון מקצועי ומתן המלצות למניעת הישנות הבעיה"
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
      <div className="space-y-12">
        {/* סקשן 1: סימנים לבעיה */}
        <motion.section 
          id="symptoms" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            סימנים לריח רע בשירותים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={staggerContainer}
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">ריח ביוב חזק</h3>
                  <p className="text-gray-600">ריח חזק של ביוב שמגיע מהאסלה או מהכיור</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">בעיות בהורדת המים</h3>
                  <p className="text-gray-600">המים באסלה יורדים לאט או נשמעים קולות מוזרים</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">בועות באסלה</h3>
                  <p className="text-gray-600">הופעת בועות באסלה בזמן השימוש בכיור או במקלחת</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">ריח מתמשך</h3>
                  <p className="text-gray-600">הריח נשאר גם לאחר ניקיון יסודי של השירותים</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 2: הסיבות לריח רע */}
        <motion.section 
          id="causes" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            הסיבות העיקריות לריח רע בשירותים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
          >
            {/* סיבה 1 */}
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-red-100 rounded-lg text-red-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">סתימה בצנרת</h3>
              </div>
              <p className="text-gray-600 mb-3">הצטברות של לכלוך ופסולת בצנרת מונעת זרימה תקינה ויוצרת ריחות</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-red-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  הצטברות שיער ושאריות סבון
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-red-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  משקעי אבנית ומינרלים
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-red-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  חפצים זרים שנתקעו בצנרת
                </li>
              </ul>
            </div>

            {/* סיבה 2 */}
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">בעיות אוורור</h3>
              </div>
              <p className="text-gray-600 mb-3">מערכת אוורור לא תקינה מאפשרת לגזי ביוב לחדור לחלל השירותים</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  צינור אוורור סתום או פגום
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  מאוורר לא תקין או חלש מדי
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  חוסר בפתחי אוורור מספקים
                </li>
              </ul>
            </div>

            {/* סיבה 3 */}
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">אטם פגום</h3>
              </div>
              <p className="text-gray-600 mb-3">אטם שנשחק או נפגם מאפשר לריחות לעלות מצנרת הביוב</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  אטם סיליקון שהתייבש או התקלף
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  גומיות אטימה סדוקות
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  חיבורים רופפים בין חלקי האסלה
                </li>
              </ul>
            </div>

            {/* סיבה 4 */}
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">בעיות מבניות</h3>
              </div>
              <p className="text-gray-600 mb-3">בעיות במבנה הצנרת או בתכנון מערכת האינסטלציה</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  שיפוע לא תקין בצנרת
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  צינורות סדוקים או שבורים
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  חיבורים לא תקניים
                </li>
              </ul>
            </div>

            {/* סיבה 5 */}
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">בעיות תחזוקה</h3>
              </div>
              <p className="text-gray-600 mb-3">חוסר בתחזוקה שוטפת או שימוש בחומרי ניקוי לא מתאימים</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-purple-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  ניקוי לא סדיר
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-purple-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  שימוש בחומרים אגרסיביים מדי
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-purple-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  התעלמות מבעיות קטנות
                </li>
              </ul>
            </div>

            {/* סיבה 6 */}
            <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900">גורמים חיצוניים</h3>
              </div>
              <p className="text-gray-600 mb-3">השפעות חיצוניות שעלולות לגרום לריחות רעים</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  שינויי מזג אוויר קיצוניים
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  בעיות בביוב העירוני
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  השפעות מבניינים סמוכים
                </li>
              </ul>
            </div>
          </motion.div>

          {/* טיפ חשוב */}
          <motion.div 
            className="mt-8 bg-blue-50 rounded-xl p-5"
            variants={fadeInScale}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-gray-900 mb-1">טיפ חשוב!</p>
                <p className="text-gray-600">
                  אם אתם מזהים ריח רע מתמשך בשירותים, מומלץ לפנות לאיש מקצוע בהקדם. טיפול מוקדם יכול למנוע נזקים חמורים יותר ועלויות גבוהות בעתיד.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 3: תהליך הטיפול */}
        <motion.section 
          id="process" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            תהליך הטיפול בריח רע בשירותים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerContainer}
          >
            <div className="relative">
              <div className="absolute top-0 right-0 w-px h-full bg-blue-200 md:block hidden"></div>
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500 rounded-full text-white font-bold">1</div>
                  <h3 className="font-semibold text-gray-900">אבחון ראשוני</h3>
                </div>
                <p className="text-gray-600">בדיקה מקיפה של מערכת האינסטלציה ואיתור מקור הריח</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 right-0 w-px h-full bg-blue-200 md:block hidden"></div>
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500 rounded-full text-white font-bold">2</div>
                  <h3 className="font-semibold text-gray-900">הצעת פתרונות</h3>
                </div>
                <p className="text-gray-600">הסבר מפורט על הבעיה והצגת אפשרויות הטיפול המתאימות</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 right-0 w-px h-full bg-blue-200 md:block hidden"></div>
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500 rounded-full text-white font-bold">3</div>
                  <h3 className="font-semibold text-gray-900">טיפול מקצועי</h3>
                </div>
                <p className="text-gray-600">ביצוע העבודה בצורה מקצועית עם ציוד מתקדם</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-500 rounded-full text-white font-bold">4</div>
                <h3 className="font-semibold text-gray-900">בדיקה סופית</h3>
              </div>
              <p className="text-gray-600">וידוא שהבעיה נפתרה ומתן המלצות למניעת הישנות</p>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 4: הפתרונות שלנו */}
        <motion.section 
          id="solutions" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            הפתרונות המקצועיים שלנו
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
          >
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-500 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">ניקוי מקצועי</h3>
                </div>
                <p className="text-gray-600 mb-4">שימוש בטכנולוגיות מתקדמות לניקוי יסודי של מערכת הביוב והאינסטלציה</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    ניקוי בלחץ מים גבוה
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    שימוש בחומרים מקצועיים
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-purple-500 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">איתור נזילות</h3>
                </div>
                <p className="text-gray-600 mb-4">שימוש במצלמות טרמיות ומכשור מתקדם לאיתור נזילות נסתרות</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    בדיקה טרמית מקיפה
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    איתור מדויק של הבעיה
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-green-500 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">החלפת צנרת</h3>
                </div>
                <p className="text-gray-600 mb-4">החלפת צנרת ישנה או פגומה בצנרת חדשה ואיכותית</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    שימוש בחומרים איכותיים
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אחריות מלאה על העבודה
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-yellow-500 rounded-xl text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">טיפול מונע</h3>
                </div>
                <p className="text-gray-600 mb-4">תכנית תחזוקה מונעת למניעת בעיות עתידיות</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    בדיקות תקופתיות
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    המלצות לתחזוקה שוטפת
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: השוואת פתרונות */}
        <motion.section 
          id="comparison" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            השוואת פתרונות לטיפול בריח רע
          </motion.h2>

          {/* טבלת השוואה */}
          <motion.div 
            className="overflow-x-auto"
            variants={fadeInScale}
          >
            <table className="w-full min-w-[800px]">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-6 py-4 text-right font-bold text-gray-900 border-b">סוג הטיפול</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900 border-b">יעילות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900 border-b">זמן טיפול</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900 border-b">עלות משוערת</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900 border-b">אחריות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900 border-b">מתי מומלץ?</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">ניקוי מקצועי עם לחץ מים</div>
                    <div className="text-sm text-gray-600">שטיפה יסודית של הצנרת</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-green-500 font-bold">גבוהה מאוד</span>
                      <div className="mr-2 flex">
                        {[1,2,3,4,5].map((star) => (
                          <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">1-2 שעות</td>
                  <td className="px-6 py-4">₪800-1200</td>
                  <td className="px-6 py-4">שנה</td>
                  <td className="px-6 py-4 text-sm text-gray-600">כאשר יש סתימות והצטברות משקעים</td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">החלפת אטמים</div>
                    <div className="text-sm text-gray-600">החלפת אטמים פגומים</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-green-500 font-bold">גבוהה</span>
                      <div className="mr-2 flex">
                        {[1,2,3,4].map((star) => (
                          <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">30-60 דקות</td>
                  <td className="px-6 py-4">₪400-600</td>
                  <td className="px-6 py-4">שנתיים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">כשיש בעיות אטימה וחיבורים רופפים</td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">החלפת צנרת</div>
                    <div className="text-sm text-gray-600">החלפה מלאה של צנרת פגומה</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-green-500 font-bold">מקסימלית</span>
                      <div className="mr-2 flex">
                        {[1,2,3,4,5].map((star) => (
                          <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">4-8 שעות</td>
                  <td className="px-6 py-4">₪2000-5000</td>
                  <td className="px-6 py-4">10 שנים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">במקרה של צנרת ישנה או נזק משמעותי</td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">טיפול כימי מקצועי</div>
                    <div className="text-sm text-gray-600">שימוש בחומרים מקצועיים</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-green-500 font-bold">בינונית-גבוהה</span>
                      <div className="mr-2 flex">
                        {[1,2,3,4].map((star) => (
                          <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">1-3 שעות</td>
                  <td className="px-6 py-4">₪600-1000</td>
                  <td className="px-6 py-4">6 חודשים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">לטיפול בבעיות קלות עד בינוניות</td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">שיפור מערכת האוורור</div>
                    <div className="text-sm text-gray-600">התקנה או שדרוג מערכת האוורור</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-green-500 font-bold">גבוהה מאוד</span>
                      <div className="mr-2 flex">
                        {[1,2,3,4,5].map((star) => (
                          <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">2-4 שעות</td>
                  <td className="px-6 py-4">₪1500-3000</td>
                  <td className="px-6 py-4">5 שנים</td>
                  <td className="px-6 py-4 text-sm text-gray-600">כשיש בעיות אוורור או חוסר בפתחי אוורור</td>
                </tr>
              </tbody>
            </table>
          </motion.div>

          {/* מידע נוסף */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <motion.div 
              className="bg-blue-50 rounded-xl p-5"
              variants={fadeInScale}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">גורמים המשפיעים על בחירת הפתרון</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <p className="text-gray-600">חומרת הבעיה והיקפה</p>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <p className="text-gray-600">גיל המערכת ומצבה הכללי</p>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <p className="text-gray-600">תקציב זמין לטיפול</p>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              className="bg-green-50 rounded-xl p-5"
              variants={fadeInScale}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות לבחירת פתרון</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-gray-600">התייעצות עם איש מקצוע מוסמך</p>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-gray-600">בדיקת אחריות וזמן הטיפול</p>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-gray-600">שקילת פתרון ארוך טווח</p>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="mt-6 bg-yellow-50 rounded-xl p-4 text-sm text-gray-600">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-bold text-gray-900 mb-1">הערה חשובה:</p>
                <p>המחירים המוצגים הם הערכה בלבד ועשויים להשתנות בהתאם למורכבות העבודה, מיקום הנכס והיקף הבעיה. מומלץ לקבל הצעת מחיר מדויקת לאחר בדיקה מקצועית.</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך חומרים */}
        <motion.section 
          id="materials" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            מדריך חומרים מקצועי לטיפול בריחות
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
          >
            <div className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <img src="/images/cleaning-materials/antibacterial.png" alt="חומר אנטי-בקטריאלי" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">חומרים אנטי-בקטריאליים</h3>
                  <p className="text-sm text-blue-600">לניקוי יסודי</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">חומצה מלחית מדוללת</p>
                    <p className="text-sm text-gray-600">לניקוי משקעים קשים</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">אקונומיקה מקצועית</p>
                    <p className="text-sm text-gray-600">לחיטוי והלבנה</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-800">⚠️ יש להשתמש בכפפות ומיגון מתאים</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <img src="/images/cleaning-materials/eco-friendly.png" alt="חומרים ידידותיים לסביבה" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">חומרים אקולוגיים</h3>
                  <p className="text-sm text-green-600">ידידותי לסביבה</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">חומץ טבעי</p>
                    <p className="text-sm text-gray-600">לניקוי אבנית</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">סודה לשתייה</p>
                    <p className="text-sm text-gray-600">לנטרול ריחות</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">♻️ בטוח לשימוש ולסביבה</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <img src="/images/cleaning-materials/professional.png" alt="חומרים מקצועיים" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">חומרים מקצועיים</h3>
                  <p className="text-sm text-purple-600">לשימוש מקצועי</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">תרכובות מקצועיות</p>
                    <p className="text-sm text-gray-600">לפתיחת סתימות קשות</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">חומרי איטום</p>
                    <p className="text-sm text-gray-600">לתיקון דליפות</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-red-50 rounded-lg">
                <p className="text-sm text-red-800">⚠️ לשימוש אנשי מקצוע בלבד</p>
              </div>
            </div>
          </motion.div>
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לשימוש נכון בחומרי ניקוי</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">לעולם אין לערבב חומרי ניקוי שונים - הדבר עלול להיות מסוכן</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">יש לאוורר היטב את החדר בזמן השימוש בחומרי ניקוי</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך תקנים ותקנות */}
        <motion.section 
          id="standards" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            תקנים ותקנות באינסטלציה
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
          >
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-5 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900">תקן ישראלי 1205</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-gray-600">תקן מחייב למערכות שרברבות ותברואה בבניינים</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p className="text-gray-600">הנחיות לתכנון וביצוע מערכות אינסטלציה</p>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p className="text-gray-600">דרישות לחומרים ומוצרים</p>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900">תקנות התכנון והבנייה</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-gray-600">הוראות בנושא מערכות תברואה בבניינים</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p className="text-gray-600">דרישות לאוורור ונידוף</p>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p className="text-gray-600">מפרטים טכניים מחייבים</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חשיבות העמידה בתקנים</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">בטיחות המשתמשים</h4>
                      <p className="text-gray-600">מניעת סיכונים בריאותיים ובטיחותיים</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">איכות העבודה</h4>
                      <p className="text-gray-600">הבטחת ביצוע מקצועי ואיכותי</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4">אישורים נדרשים</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">אישור מכון התקנים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">רישיון קבלן רשום</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
          <div className="mt-6 bg-yellow-50 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-gray-700">
                <span className="font-bold">חשוב לזכור:</span> במקרה של חשיפה לחומרים מסוכנים, יש לשטוף מיד במים נקיים ולפנות לקבלת טיפול רפואי
              </p>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: הנחיות בטיחות */}
        <motion.section 
          id="safety" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInScale}
          >
            הנחיות בטיחות חשובות
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={staggerContainer}
          >
            {/* סכנות ומניעה */}
            <div className="space-y-4">
              <div className="bg-red-50 rounded-xl p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  סכנות אפשריות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">גזים רעילים</p>
                      <p className="text-gray-600">חשיפה לגזי ביוב מסוכנים כמו מתאן ומימן גופרי</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">חומרים כימיים מסוכנים</p>
                      <p className="text-gray-600">שימוש בחומרי ניקוי חזקים ותערובות מסוכנות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">חיידקים ובקטריות</p>
                      <p className="text-gray-600">חשיפה לגורמים ביולוגיים מסוכנים במערכת הביוב</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* ציוד מגן והוראות */}
            <div className="space-y-4">
              <div className="bg-green-50 rounded-xl p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  ציוד מגן נדרש
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">כפפות עמידות לכימיקלים</p>
                      <p className="text-gray-600">להגנה מפני חומרים מסוכנים ובקטריות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">משקפי מגן</p>
                      <p className="text-gray-600">להגנה על העיניים מפני התזות ואדים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">מסכת נשימה מתאימה</p>
                      <p className="text-gray-600">להגנה מפני גזים רעילים ואדים</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* כללי בטיחות כלליים */}
          <motion.div 
            className="mt-6 bg-blue-50 rounded-xl p-5"
            variants={fadeInScale}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">כללי בטיחות חשובים</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">יש לאוורר היטב את החדר לפני ובמהלך העבודה</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">אין לערבב חומרי ניקוי שונים בשום מקרה</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">יש לשמור על היגיינה אישית קפדנית בסיום העבודה</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600">במקרה חירום יש לפנות מיד לקבלת טיפול רפואי</p>
              </div>
            </div>
          </motion.div>

          {/* הנחיות למקרה חירום */}
          <motion.div 
            className="mt-6 bg-yellow-50 rounded-xl p-5"
            variants={fadeInScale}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              הנחיות למקרה חירום
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <span className="text-xl">🚑</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">במקרה של חשיפה לחומרים מסוכנים</p>
                  <ul className="list-disc list-inside text-gray-600 mt-1">
                    <li>שטיפה מיידית במים נקיים למשך 15 דקות</li>
                    <li>פינוי לחדר מיון במקרה של תגובה חריפה</li>
                    <li>יש להביא את תווית החומר לצוות הרפואי</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <span className="text-xl">☎️</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">מספרי חירום חשובים</p>
                  <ul className="list-disc list-inside text-gray-600 mt-1">
                    <li>מגן דוד אדום: 101</li>
                    <li>מרכז מידע לחומרים מסוכנים: 08-9253321</li>
                    <li>המשרד להגנת הסביבה: *6911</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 8: קריאה לפעולה */}
        <motion.section 
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            variants={fadeInScale}
          >
            סובלים מריח רע בשירותים?
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100 mb-8"
            variants={fadeInScale}
          >
            צוות המומחים שלנו כאן בשבילכם 24/7
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            variants={staggerContainer}
          >
            <a href="tel:052-4516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו
            </a>
            <button className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              צ'אט עם מומחה
            </button>
          </motion.div>
        </motion.section>
      </div>
    </PlumberLayout>
  );
}