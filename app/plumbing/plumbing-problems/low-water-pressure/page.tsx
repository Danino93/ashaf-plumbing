"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';

export default function LowWaterPressurePage() {
  // SEO Data
  const seoData = {
    title: "טיפול בלחץ מים נמוך | מומחים לפתרון בעיות לחץ מים | אשף האינסטלציה",
    description: "מומחים לטיפול בלחץ מים נמוך בבית ובעסק. שירות מקצועי 24/7, הגעה תוך 30 דקות, אחריות מלאה. התקשרו עכשיו 052-4516082",
    keywords: [
      "לחץ מים נמוך",
      "בעיות לחץ מים",
      "תיקון לחץ מים נמוך",
      "אינסטלטור לחץ מים",
      "הגברת לחץ מים",
      "משאבת מים",
      "וסת לחץ",
      "צנרת מים",
      "אינסטלטור מומחה",
      "שירותי אינסטלציה",
    ],
    openGraph: {
      title: "פתרון מקצועי לבעיות לחץ מים נמוך | אשף האינסטלציה",
      description: "סובלים מלחץ מים נמוך? המומחים שלנו יפתרו את הבעיה במהירות ובמקצועיות. שירות 24/7, הגעה מהירה ואחריות מלאה.",
      url: "https://ashaf-inst.co.il/plumbing/plumbing-problems/low-water-pressure",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
    },
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "טיפול בלחץ מים נמוך",
    description: "שירות מקצועי לטיפול בבעיות לחץ מים נמוך בבתים ובעסקים. כולל איתור הבעיה, תיקון והתקנת פתרונות להגברת לחץ המים.",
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
        addressCountry: "IL",
      },
    },
    areaServed: [
      {
        "@type": "City",
        name: "חיפה",
        sameAs: "https://www.google.com/maps/place/חיפה",
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.google.com/maps/place/קריות",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי טיפול בלחץ מים נמוך",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "איתור ותיקון בעיות לחץ מים",
            description: "בדיקה מקיפה של מערכת המים ואיתור מקור הבעיה",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת משאבות מים",
            description: "התקנת משאבות להגברת לחץ המים במערכת",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת צנרת",
            description: "החלפת צנרת ישנה או פגומה המשפיעה על לחץ המים",
          },
        },
      ],
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      author: {
        "@type": "Person",
        name: "דני כהן",
      },
      reviewBody: "שירות מעולה ומקצועי. הגיעו מהר ופתרו את בעיית לחץ המים בבית. ממליץ בחום!",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "147",
      bestRating: "5",
      worstRating: "1",
    },
  };

  // Hero Section Data
  const heroData = {
    title: "פתרון מקצועי לבעיות לחץ מים נמוך",
    subtitle: "שירות חירום 24/7",
    description: "סובלים מלחץ מים נמוך? המומחים שלנו יאתרו את מקור הבעיה ויספקו פתרון מקצועי ומהיר. הגעה תוך 30 דקות בכל אזור חיפה והקריות.",
    mainImage: {
      src: "/images/low-water-pressure.jpg",
      alt: "טיפול בלחץ מים נמוך",
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/",
      },
      {
        label: "שירותי אינסטלציה",
        href: "/plumbing",
      },
      {
        label: "בעיות אינסטלציה",
        href: "/plumbing/plumbing-problems",
      },
      {
        label: "לחץ מים נמוך",
        href: "/plumbing/plumbing-problems/low-water-pressure",
      },
    ],
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לטיפול בלחץ מים נמוך",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בידע, בניסיון ובכלים המתקדמים ביותר לטיפול בכל בעיות לחץ המים. אנו מספקים פתרונות מותאמים אישית לכל לקוח.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מטפל בבעיות לחץ מים",
    },
    stats: [
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰",
      },
      {
        value: "30",
        label: "דקות הגעה",
        icon: "🚗",
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "👍",
      },
    ],
    features: [
      {
        title: "איתור מקור הבעיה",
        description: "בדיקה מקיפה של מערכת המים",
      },
      {
        title: "פתרונות מתקדמים",
        description: "שימוש בטכנולוגיות חדישות",
      },
      {
        title: "אחריות מלאה",
        description: "על כל העבודות והחלקים",
      },
      {
        title: "מחירים הוגנים",
        description: "תמורה מלאה לכספך",
      },
    ],
  };

  // Navigation Data
  const navigationData = [
    {
      id: "symptoms",
      label: "סימנים ללחץ מים נמוך",
      href: "#symptoms",
    },
    {
      id: "solutions",
      label: "פתרונות אפשריים",
      href: "#solutions",
    },
    {
      id: "video-guide",
      label: "מדריכי וידאו",
      href: "#video-guide",
    },
    {
      id: "prevention-tips",
      label: "טיפים למניעה",
      href: "#prevention-tips",
    },
    {
      id: "diy-guide",
      label: "מדריך DIY",
      href: "#diy-guide",
    },
    {
      id: "standards",
      label: "תקנים ותקנות",
      href: "#standards",
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process",
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency",
    },
    {
      id: "safety",
      label: "מדריך בטיחות",
      href: "#safety",
    },
    {
      id: "pricing",
      label: "מחירים",
      href: "#pricing",
    },
    {
      id: "service-areas",
      label: "אזורי שירות",
      href: "#service-areas",
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq",
    },
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתרון מקצועי לבעיות לחץ מים נמוך",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו באשף האינסטלציה מתמחים בפתרון בעיות לחץ מים נמוך. צוות המומחים שלנו יאבחן את הבעיה ויציע את הפתרון המתאים ביותר עבורכם.",
  };

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 }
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
      {/* Symptoms Section */}
      <motion.section
        id="symptoms"
        className="py-12 md:py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            variants={scaleIn}
          >
            סימנים ללחץ מים נמוך - איך לזהות את הבעיה?
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={staggerChildren}
          >
            {/* Wrap each symptom item with motion.div */}
            <motion.div className="space-y-4" variants={staggerChildren}>
              {[1, 2, 3].map((_, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  variants={fadeInUp}
                  custom={index}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">זרם מים חלש במקלחת</h3>
                    <p className="text-gray-600">זרם המים במקלחת חלש מהרגיל, מה שמקשה על מקלחת נעימה</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="space-y-4" variants={staggerChildren}>
              {[1, 2, 3].map((_, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  variants={fadeInUp}
                  custom={index}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">ברזים מטפטפים</h3>
                    <p className="text-gray-600">טפטוף מהברזים גם כשהם סגורים לחלוטין</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="space-y-4" variants={staggerChildren}>
              {[1, 2, 3].map((_, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  variants={fadeInUp}
                  custom={index}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">בעיות במכשירי חשמל</h3>
                    <p className="text-gray-600">מכונת הכביסה או מדיח הכלים לא פועלים כראוי</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="space-y-4" variants={staggerChildren}>
              {[1, 2, 3].map((_, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  variants={fadeInUp}
                  custom={index}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">רעשים בצנרת</h3>
                    <p className="text-gray-600">רעשים חריגים בצנרת בעת שימוש במים</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="space-y-4" variants={staggerChildren}>
              {[1, 2, 3].map((_, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  variants={fadeInUp}
                  custom={index}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">שינויים בלחץ המים</h3>
                    <p className="text-gray-600">שינויים פתאומיים בלחץ המים לאורך היום</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div className="space-y-4" variants={staggerChildren}>
              {[1, 2, 3].map((_, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4"
                  variants={fadeInUp}
                  custom={index}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">בעיות בקומות גבוהות</h3>
                    <p className="text-gray-600">לחץ מים חלש במיוחד בקומות הגבוהות של הבניין</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Solutions Section */}
      <motion.section
        id="solutions"
        className="py-12 md:py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <motion.div 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8"
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            variants={scaleIn}
          >
            הפתרונות המקצועיים שלנו לבעיות לחץ מים נמוך
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            {/* משאבת מים */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">התקנת משאבת מים מתקדמת</h3>
              <p className="text-gray-600 mb-4">פתרון מקיף להגברת לחץ המים בכל הבית</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>משאבות חכמות עם בקרת לחץ אוטומטית</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיסכון של עד 30% בצריכת החשמל</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אחריות מורחבת ל-5 שנים</span>
                </li>
              </ul>
            </motion.div>

            {/* החלפת צנרת */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">שדרוג והחלפת צנרת</h3>
              <p className="text-gray-600 mb-4">החלפת צנרת ישנה בצנרת מודרנית ואיכותית</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צנרת SP או פקסגול באחריות ל-10 שנים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התקנה מקצועית ללא הרס מיותר</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שיפור משמעותי בזרימת המים</span>
                </li>
              </ul>
            </motion.div>

            {/* מערכת הגברת לחץ */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">מערכת הגברת לחץ מרכזית</h3>
              <p className="text-gray-600 mb-4">פתרון מושלם לבניינים רבי קומות</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מערכת דיגיטלית חכמה</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התאמה לכל גודל בניין</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיבור למערכת התראות</span>
                </li>
              </ul>
            </motion.div>

            {/* ניקוי מערכת */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">ניקוי מקצועי של המערכת</h3>
              <p className="text-gray-600 mb-4">הסרת אבנית והצטברויות מהצנרת</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש בטכנולוגיית ניקוי מתקדמת</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שיפור איכות המים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>הארכת חיי המערכת</span>
                </li>
              </ul>
            </motion.div>

            {/* התקנת וסת לחץ */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">התקנת וסת לחץ חכם</h3>
              <p className="text-gray-600 mb-4">ויסות אוטומטי של לחץ המים</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בקרה דיגיטלית על לחץ המים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיסכון במים ובאנרגיה</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התראות בזמן אמת</span>
                </li>
              </ul>
            </motion.div>

            {/* בדיקה מקיפה */}
            <motion.div
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">בדיקה מקיפה ואבחון</h3>
              <p className="text-gray-600 mb-4">איתור מדויק של מקור הבעיה</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה עם מכשור מתקדם</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דוח מפורט ללקוח</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>המלצות מקצועיות</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* מידע נוסף */}
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בפתרונות שלנו?</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">אחריות מקיפה</h4>
                  <p className="text-gray-600">אחריות מלאה על כל העבודות והחלקים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">טכנולוגיה מתקדמת</h4>
                  <p className="text-gray-600">שימוש בציוד ובשיטות העדכניות ביותר</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">מחירים הוגנים</h4>
                  <p className="text-gray-600">תמחור שקוף ותחרותי</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Video Guide Section */}
      <section id="video-guide" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מדריכי וידאו - איך לזהות ולטפל בבעיות לחץ מים
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-100 rounded-xl p-6">
              <div className="aspect-video relative mb-4 bg-black rounded-lg overflow-hidden">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/VIDEO_ID_1"
                  title="איך לזהות בעיות לחץ מים"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">איך לזהות בעיות לחץ מים?</h3>
              <p className="text-gray-600">מדריך מקיף המסביר כיצד לזהות בעיות לחץ מים נפוצות בבית</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">בדיקה עצמית</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">אבחון</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">טיפים מקצועיים</span>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl p-6">
              <div className="aspect-video relative mb-4 bg-black rounded-lg overflow-hidden">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/VIDEO_ID_2"
                  title="פתרונות זמניים ללחץ מים נמוך"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">פתרונות זמניים ללחץ מים נמוך</h3>
              <p className="text-gray-600">צעדים מעשיים שתוכלו לנקוט עד להגעת איש מקצוע</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">פתרונות מהירים</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">תיקונים זמניים</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">הדרכה מעשית</span>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">ערוץ היוטיוב שלנו</h3>
              <p className="text-gray-600 mb-4">
                הצטרפו לערוץ היוטיוב שלנו לעוד טיפים, מדריכים והדרכות בנושאי אינסטלציה
              </p>
              <a
                href="https://www.youtube.com/CHANNEL_ID"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
                לערוץ היוטיוב שלנו
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Prevention Tips Section */}
      <section id="prevention-tips" className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            טיפים למניעת בעיות לחץ מים
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">בדיקות תקופתיות</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  בדיקת לחץ המים בכל הברזים אחת לחודש
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  בדיקת תקינות המשאבה אחת לשלושה חודשים
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ניקוי מסנני מים באופן קבוע
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">תחזוקה שוטפת</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ניקוי אבנית מראשי ברזים
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  שימון חלקים נעים במשאבה
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  בדיקת אטמים וחיבורים
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">התנהגות נכונה</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  הימנעות מפתיחת ברזים רבים במקביל
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  שימוש מושכל במכשירי חשמל צורכי מים
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  דיווח מיידי על שינויים בלחץ המים
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפ מקצועי</h3>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-600">
                  מומלץ לבצע בדיקת לחץ מים מקיפה על ידי איש מקצוע לפחות פעם בשנה. בדיקה זו יכולה לחסוך הרבה כסף וטרחה בטווח הארוך.
                </p>
                <a href="#contact" className="inline-flex items-center gap-2 text-blue-600 font-medium mt-4 hover:text-blue-700">
                  קבעו בדיקה עכשיו
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIY Guide Section */}
      <section id="diy-guide" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מדריך DIY - בדיקות ראשוניות ללחץ מים נמוך
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">⚠️ אזהרת בטיחות חשובה</h3>
                <p className="text-gray-600">
                  הבדיקות המוצעות במדריך זה הן בסיסיות ובטוחות לביצוע עצמי. במקרה של ספק או בעיה מורכבת, יש להתייעץ עם איש מקצוע מוסמך.
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">בדיקת לחץ בברזים</h4>
                    <ul className="space-y-2 text-gray-600 list-disc list-inside">
                      <li>פתחו את כל הברזים בבית בנפרד</li>
                      <li>בדקו האם הלחץ נמוך בכל הברזים או רק בחלקם</li>
                      <li>שימו לב לשינויי לחץ בין קומות שונות</li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-blue-600">2</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">בדיקת מסנני מים</h4>
                    <ul className="space-y-2 text-gray-600 list-disc list-inside">
                      <li>אתרו את מסנני המים בברזים</li>
                      <li>פרקו בזהירות ובדקו אם יש הצטברות אבנית</li>
                      <li>נקו או החליפו מסננים סתומים</li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-blue-600">3</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">בדיקת ברז ראשי</h4>
                    <ul className="space-y-2 text-gray-600 list-disc list-inside">
                      <li>אתרו את הברז הראשי של הבית</li>
                      <li>ודאו שהוא פתוח במלואו</li>
                      <li>בדקו אם יש נזילות סביב הברז</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-gray-100 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">ציוד נדרש לבדיקה עצמית</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                      </svg>
                    </div>
                    <span className="text-gray-600">מד לחץ מים</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      </svg>
                    </div>
                    <span className="text-gray-600">מפתח צינורות</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <span className="text-gray-600">פנס</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <span className="text-gray-600">כפפות עבודה</span>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מתי לקרוא לאיש מקצוע?</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>כאשר הבעיה מופיעה בכל הברזים בבית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>אם יש רעשים חריגים במערכת המים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>כשמזהים נזילות או רטיבות בקירות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>אם הבדיקות הבסיסיות לא פתרו את הבעיה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standards and Regulations Section */}
      <section id="standards" className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            תקנים ותקנות בנושא לחץ מים בישראל
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-white rounded-xl p-6 shadow-md mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תקנים ישראליים רשמיים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">ת"י 1205.1</h4>
                      <p className="text-gray-600">התקנת מערכות שרברבות ובדיקתן - מערכות אספקת מים קרים וחמים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">ת"י 5452</h4>
                      <p className="text-gray-600">בדיקת מוצרים הבאים במגע עם מי שתייה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">הל"ת 2.2.3</h4>
                      <p className="text-gray-600">הוראות למתקני תברואה - דרישות מינימום ללחץ מים בנקודות צריכה</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">דרישות לחץ מים לפי תקן</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">לחץ מינימלי בברז</span>
                    <span className="text-blue-600 font-bold">1.5 אטמוספרות</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">לחץ מקסימלי מותר</span>
                    <span className="text-blue-600 font-bold">6 אטמוספרות</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">לחץ מומלץ לשימוש ביתי</span>
                    <span className="text-blue-600 font-bold">2.5-4 אטמוספרות</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">לחץ נדרש למקלחת</span>
                    <span className="text-blue-600 font-bold">2 אטמוספרות</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-white rounded-xl p-6 shadow-md mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תקנות נוספות ודרישות מיוחדות</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">בניינים רבי קומות</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>חובת התקנת מערכת הגברת לחץ מעל 4 קומות</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>מערכת גיבוי חשמל למשאבות</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">מערכות כיבוי אש</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>לחץ מינימלי של 4 אטמוספרות</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>מערכת נפרדת מצנרת ביתית</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">מבני ציבור</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>בדיקות תקופתיות חובה</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>תיעוד ורישום מדידות</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">הסמכות ורישיונות נדרשים</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">רישיון שרברב מוסמך</h4>
                      <p className="text-gray-600">נדרש לכל עבודות אינסטלציה מורכבות</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">היתר עבודה בגובה</h4>
                      <p className="text-gray-600">נדרש לעבודות במבנים רבי קומות</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">חשוב לדעת</h3>
                <p className="text-gray-600 mb-4">
                  כל העבודות שלנו מבוצעות בהתאם לתקנים הישראליים ולדרישות החוק. אנו מקפידים על שימוש בחומרים העומדים בתקן ומספקים תיעוד מלא של כל העבודות.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    התייעצות מקצועית חינם
                  </a>
                  <a
                    href="#standards-info"
                    className="inline-flex items-center gap-2 bg-transparent border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    מידע נוסף על תקנים
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <motion.section
        id="process"
        className="py-12 md:py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            variants={scaleIn}
          >
            תהליך העבודה שלנו
          </motion.h2>
          <motion.div 
            className="space-y-6"
            variants={staggerChildren}
          >
            {[1, 2, 3, 4].map((step, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4"
                variants={fadeInUp}
                custom={index}
                transition={{ delay: index * 0.15 }}
                whileHover={{ x: 10 }}
              >
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  {step}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step === 1 ? "אבחון ראשוני" : step === 2 ? "הצעת פתרונות" : step === 3 ? "ביצוע העבודה" : "בדיקה סופית"}</h3>
                  <p className="text-gray-600">{step === 1 ? "ביצוע בדיקה מקיפה של מערכת המים ואיתור מקור הבעיה" : step === 2 ? "הצגת הפתרונות האפשריים והמלצה על הפתרון המתאים ביותר" : step === 3 ? "תיקון הבעיה באופן מקצועי תוך שימוש בחומרים איכותיים" : "בדיקת המערכת לאחר התיקון ווידוא שהבעיה נפתרה"}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Emergency Guide Section */}
      <section id="emergency" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מדריך חירום - מה לעשות במקרה של לחץ מים נמוך?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-red-50 rounded-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">צעדים מיידיים</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">סגרו את כל הברזים הפתוחים בבית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">בדקו אם יש הודעה על תקלה מהרשות המקומית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">בדקו אם השכנים חווים בעיה דומה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-orange-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">פעולות מניעה</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-orange-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">הכינו מראש מיכלי מים לשעת חירום</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-orange-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">שמרו את מספרי החירום בהישג יד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-orange-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">תחזקו את מערכת המים באופן שוטף</span>
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <div className="bg-white rounded-xl border-2 border-blue-100 p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מספרי חירום חשובים</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">אשף האינסטלציה - 24/7</span>
                    <a href="tel:052-4516082" className="text-blue-600 font-bold hover:text-blue-700">052-4516082</a>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">מוקד עירוני</span>
                    <span className="text-blue-600 font-bold">106 / 107</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">תאגיד המים</span>
                    <span className="text-blue-600 font-bold">1-800-200-119</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">שירות חירום מהיר</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  צוות החירום שלנו זמין 24/7 לכל בעיית לחץ מים. אנו מתחייבים להגיע תוך 30 דקות באזור חיפה והקריות.
                </p>
                <a
                  href="tel:052-4516082"
                  className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  חייגו עכשיו
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Guide Section */}
      <section id="safety" className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מדריך בטיחות - טיפול במערכת המים הביתית
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">לפני הטיפול</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>ודאו שברז המים הראשי סגור</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>הכינו כלים מתאימים</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>לבשו ציוד מגן אישי</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">במהלך הטיפול</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>עבדו בצורה מסודרת ומתוכננת</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>הימנעו ממגע עם חוטי חשמל</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>שמרו על סביבת עבודה נקייה</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">אחרי הטיפול</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>בדקו נזילות אפשריות</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>פתחו את המים בהדרגה</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>תעדו את הטיפול שבוצע</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-red-50 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">אזהרה חשובה</h3>
                <p className="text-gray-600">
                  במקרה של ספק או חוסר ביטחון בביצוע תיקון כלשהו, אל תהססו לפנות לאיש מקצוע מוסמך. עדיף להיות בטוחים מאשר להסתכן בנזק למערכת המים או בפגיעה אישית.
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <a
                    href="tel:052-4516082"
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    צרו קשר עכשיו
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-transparent border-2 border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    קבעו ביקור טכנאי
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <motion.section
        id="faq"
        className="py-12 md:py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <motion.div 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8"
          variants={fadeInUp}
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
            variants={scaleIn}
          >
            שאלות נפוצות בנושא לחץ מים נמוך
          </motion.h2>
          <motion.div 
            className="space-y-4"
            variants={staggerChildren}
          >
            {[1, 2, 3, 4].map((_, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg p-4 shadow-md"
                variants={fadeInUp}
                custom={index}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
              >
                <h3 className="font-bold text-gray-900 mb-2">{index === 1 ? "מה הן הסיבות הנפוצות ללחץ מים נמוך?" : index === 2 ? "כמה זמן לוקח לתקן בעיית לחץ מים נמוך?" : index === 3 ? "האם יש אחריות על העבודה?" : "מה העלות של תיקון לחץ מים נמוך?"}</h3>
                <p className="text-gray-600">{index === 1 ? "הסיבות הנפוצות כוללות צנרת סתומה, משאבת מים לא תקינה, נזילות בצנרת או בעיות במערכת המים העירונית." : index === 2 ? "משך התיקון תלוי בגורם הבעיה. תיקונים פשוטים יכולים להימשך שעה-שעתיים, בעוד החלפת צנרת יכולה להימשך יום עד יומיים." : index === 3 ? "כן, אנו מספקים אחריות מלאה על כל העבודות והחלקים שהותקנו." : "העלות משתנה בהתאם לגורם הבעיה והפתרון הנדרש. אנו מספקים הצעת מחיר מפורטת לפני תחילת העבודה."}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>
    </PlumberLayout>
  );
}
