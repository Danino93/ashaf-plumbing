"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

export default function GivatayimLeakDetection() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בגבעתיים. צוות מומחים עם ציוד מתקדם לאיתור מדויק של נזילות מים בגבעתיים. זמינות 24/7, מחירים הוגנים ושירות מהיר.',
    shortDescription: 'איתור מדויק של נזילות מים בגבעתיים',
    features: [
      'איתור נזילות בקירות',
      'גילוי נזילות תת רצפתי',
      'שימוש במצלמה תרמית',
      'איתור נזילות בצנרת',
      'בדיקת נזילות ללא הרס',
      'שירות מקצועי 24/7'
    ],
    benefits: [
      'הגעה בין חצי שעה לשעה',
      'מחירים הוגנים',
      'ניסיון עשיר מ-2018',
      'ציוד מתקדם'
    ],
    images: [
      {
        url: '/images/leak-detection-givatayim.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בגבעתיים'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'givatayim',
    name: 'גבעתיים',
    nameInEnglish: 'Givatayim',
    region: 'גוש דן',
    description: 'גבעתיים היא עיר במטרופולין תל אביב המתאפיינת בבנייה צפופה ותשתיות עירוניות מפותחות',
    coordinates: {
      latitude: 32.0723,
      longitude: 34.8125
    }
  };

  const seoData = {
    title: 'איתור נזילות בגבעתיים | מצלמה תרמית | שירות 24/7',
    description: 'כתמי רטיבות בגבעתיים? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בגבעתיים',
      'איתור נזילה בגבעתיים',
      'מאתר נזילות בגבעתיים',
      'חברה לאיתור נזילות בגבעתיים',
      'בדיקת נזילות בגבעתיים',
      'איתור נזילות מים בגבעתיים',
      'מומחה לאיתור נזילות בגבעתיים',
      'שירות איתור נזילות בגבעתיים',
      'איתור נזילות בקירות בגבעתיים',
      'איתור נזילות מתחת לריצוף בגבעתיים'
    ],
    openGraph: {
      title: 'איתור נזילות בגבעתיים | מצלמה תרמית | שירות 24/7',
      description: 'כתמי רטיבות בגבעתיים? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/givatayim',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/leak-detection-givatayim.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בגבעתיים'
        }
      ]
    },
    other: {
      'format-detection': 'telephone=yes',
      'revisit-after': '7 days'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות בגבעתיים',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'בניינים ישנים בגבעתיים עם תשתיות מתקופת המדינה — נזילות סמויות בקירות ובתת-הרצפה. מאתרים בדיוק מלא ללא הרס בכל שכונות גבעתיים. לא מאתרים — לא משלמים.'
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - איתור נזילות בגבעתיים",
    "description": "שירות מקצועי לאיתור נזילות בגבעתיים עם מכשור מתקדם וצוות מומחים. זמינות 24/7, פתרון מהיר לכל סוגי הנזילות ומחירים הוגנים.",
    "url": "https://ashaf-d.com/leak-detection/service-areas/givatayim",
    "telephone": "052-4516082",
    "priceRange": "₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "גבעתיים",
      "addressRegion": "מרכז",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.0723,
      "longitude": 34.8125
    },
    "areaServed": {
      "@type": "City",
      "name": "גבעתיים",
      "sameAs": "https://he.wikipedia.org/wiki/גבעתיים"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי איתור נזילות בגבעתיים",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור נזילות מים",
            "description": "שירות מקצועי לאיתור נזילות מים בבתים ובעסקים בגבעתיים"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור נזילות בצנרת",
            "description": "איתור מדויק של נזילות בצנרת המים והביוב"
          }
        }
      ]
    },
    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "רון כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי! הגיעו במהירות ואיתרו את הנזילה בדיוק רב. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.87",
      "reviewCount": "782",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const heroData = {
    title: "איתור נזילות בגבעתיים",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בגבעתיים והסביבה. אנו משתמשים במכשור המתקדם ביותר בשוק לאיתור מדויק של נזילות מים, ומבטיחים פתרון מהיר ויעיל לכל בעיה.",
    mainImage: {
      src: "/images/leak-detection-hero.jpg",
      alt: "איתור נזילות בגבעתיים - צוות מקצועי עם מכשור מתקדם"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "איתור נזילות",
        href: "/leak-detection"
      },
      {
        label: "אזורי שירות",
        href: "/leak-detection/service-areas"
      },
      {
        label: "גבעתיים",
        href: "/leak-detection/service-areas/givatayim"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות בגבעתיים",
    subtitle: "טכנולוגיה מתקדמת ומקצועיות ללא פשרות",
    description: "אנו מתמחים באיתור נזילות בגבעתיים תוך שימוש בטכנולוגיות המתקדמות ביותר בשוק. הצוות שלנו מצויד במצלמה טרמית, מכשור אולטרה-סאונד וציוד מתקדם נוסף לאיתור מדויק של נזילות.",
    image: {
      src: "/images/leak-detection-expert.jpg",
      alt: "צוות מומחה לאיתור נזילות בגבעתיים"
    },
    features: [
      'מצלמה תרמית מתקדמת',
      'גלאי רטיבות דיגיטליים',
      'ציוד אקוסטי חדיש',
      'מערכת סיבים אופטיים',
      'ציוד לאיתור נזילות גז',
      'מכשור לבדיקת לחץ מים'
    ],
    benefits: [
      'דיוק מרבי באיתור',
      'הגעה בחצי שעה-שעה',
      'זמינות 24/7',
      'שירות מקצועי',
      'מחירים הוגנים',
      'אחריות מלאה'
    ]
  };

  const navigationData = [
    {
      id: "about",
      label: "אודות השירות",
      href: "#about"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "technology",
      label: "טכנולוגיה",
      href: "#technology"
    },
    {
      id: "problems",
      label: "בעיות נפוצות",
      href: "#problems"
    },
    {
      id: "why-us",
      label: "למה אנחנו",
      href: "#why-us"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "diy-guide",
      label: "מדריך לאיתור נזילות",
      href: "#diy-guide"
    },
    {
      id: "diagnostic",
      label: "שאלון אבחון",
      href: "#diagnostic"
    },
    {
      id: "seasonal",
      label: "מידע עונתי",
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
      id: "maintenance",
      label: "תחזוקה מונעת",
      href: "#maintenance"
    },
    {
      id: "building-guide",
      label: "מדריך לוועדי בתים",
      href: "#building-guide"
    },
    {
      id: "legal",
      label: "היבטים משפטיים",
      href: "#legal"
    }
  ];

  const fadeInUpVariants = {
    hidden: { opacity: 1, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const staggerChildrenVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 1, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'יואב גולן', rating: 5, text: 'שירות מקצועי ומהיר. איתרו נזילה נסתרת בדירה ישנה ללא שום הרס.', location: 'מרכז גבעתיים' },
        { name: 'אילנה פישר', rating: 5, text: 'הגיעו בחצי שעה-שעה ופתרו בעיה שסבלתי ממנה חודשים. מומלץ!', location: 'שכונת בורוכוב, גבעתיים' },
        { name: 'טל מזרחי', rating: 5, text: 'מחיר הוגן, עבודה מדויקת ונקייה. ממליץ לכל שכן בגבעתיים.', location: 'שכונת כצנלסון, גבעתיים' },
      ]}
    >
      <div className="space-y-16">
        {/* About Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariants}
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איתור נזילות מקצועי בגבעתיים</h2>
          <div className="prose prose-lg max-w-none">
            <p>
              חברת אשף האינסטלציה היא החברה המובילה בתחום <strong>איתור נזילות בגבעתיים</strong> עם ניסיון של שנים רבות. אנו מתמחים <strong>באיתור נזילות מים בגבעתיים</strong> בכל סוגי המבנים - בתים פרטיים, בנייני מגורים, מבני מסחר ומוסדות ציבור. הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה המתקדמת לאיתור נזילות, כולל מצלמות טרמיות, מכשירי אולטרה-סאונד וציוד מתקדם נוסף.
            </p>
            <p>
              כחברה מובילה <strong>לבדיקת נזילות בגבעתיים</strong>, אנו מבינים את החשיבות של איתור מהיר ומדויק של נזילות מים. נזילה לא מטופלת יכולה לגרום לנזקים משמעותיים למבנה ולרכוש שלכם, ולכן אנו מתחייבים להגיע במהירות ולספק <strong>שירות איתור נזילות מקצועי בגבעתיים</strong>.
            </p>
            <p>
              הניסיון הרב שלנו <strong>באיתור נזילות מים בגבעתיים</strong> מאפשר לנו לאתר במדויק את מקור הנזילה ולהציע פתרונות מתאימים. אנו מכסים את כל שכונות גבעתיים, כולל גבעת רמב"ם, בורוכוב, קריית יוסף, גבעת קוזלובסקי ועוד.
            </p>
          </div>
          <motion.div 
            variants={staggerChildrenVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 mt-8"
          >
            <motion.div variants={itemVariants} className="bg-blue-50 rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 rounded-full p-2 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">מומחיות מוכחת</h3>
              </div>
              <p className="text-gray-600">
                צוות מקצועי עם ניסיון רב באיתור נזילות בגבעתיים והסביבה
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-blue-50 rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 rounded-full p-2 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">זמינות מיידית</h3>
              </div>
              <p className="text-gray-600">
                שירות 24/7 עם הגעה מהירה לכל מקום בגבעתיים בחצי שעה-שעה
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-blue-50 rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 rounded-full p-2 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">ציוד מתקדם</h3>
              </div>
              <p className="text-gray-600">
                שימוש בטכנולוגיה החדישה ביותר לאיתור מדויק של נזילות
              </p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Services Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariants}
          id="services"
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שירותי איתור נזילות בגבעתיים</h2>
          <motion.div 
            variants={staggerChildrenVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              <motion.div variants={itemVariants} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-blue-600 mb-4">איתור נזילות בקירות</h3>
                <p className="text-gray-600">
                  שירות מקצועי לאיתור נזילות בקירות בגבעתיים, תוך שימוש במצלמה טרמית מתקדמת המאפשרת איתור מדויק ללא הרס מיותר.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-blue-600 mb-4">איתור נזילות מתחת לריצוף</h3>
                <p className="text-gray-600">
                  מומחים באיתור נזילות תת-רצפתיות בגבעתיים, עם ציוד מתקדם לזיהוי מדויק של מיקום הנזילה.
                </p>
              </motion.div>
            </div>
            <div className="space-y-6">
              <motion.div variants={itemVariants} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-blue-600 mb-4">איתור נזילות בצנרת</h3>
                <p className="text-gray-600">
                  שירות מקצועי לאיתור נזילות בצנרת המים והביוב בגבעתיים, כולל שימוש במצלמות צנרת HD לאבחון מדויק.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-blue-600 mb-4">בדיקת נזילות מקיפה</h3>
                <p className="text-gray-600">
                  בדיקה מקיפה של כל מערכת המים בנכס, כולל איתור נזילות נסתרות ובדיקת תקינות הצנרת.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* Areas Section */}
        <section id="areas" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות בגבעתיים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">גבעת רמב"ם</h3>
              <p className="text-gray-600">
                שירות מקצועי לאיתור נזילות בשכונת גבעת רמב"ם, כולל בדיקת נזילות בבניינים ותיקים וחדשים.
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">בורוכוב</h3>
              <p className="text-gray-600">
                איתור נזילות מקצועי בשכונת בורוכוב, מענה מהיר לכל קריאה ופתרון יעיל לכל בעיית נזילה.
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">קריית יוסף</h3>
              <p className="text-gray-600">
                שירות איתור נזילות מקיף בקריית יוסף, כולל טיפול בנזילות בבתים פרטיים ובנייני מגורים.
              </p>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariants}
          id="technology"
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הטכנולוגיה המתקדמת שלנו</h2>
          <motion.div 
            variants={staggerChildrenVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">מצלמה טרמית מתקדמת</h3>
                <p className="text-gray-600">
                  שימוש במצלמות טרמיות מתקדמות המאפשרות לנו לראות הבדלי טמפרטורה מזעריים ולאתר נזילות בקירות ובתקרות ללא צורך בהרס.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">מכשור אולטרה-סאונד</h3>
                <p className="text-gray-600">
                  ציוד אולטרה-סאונד חדיש המאפשר לנו לאתר נזילות בצנרת תת-קרקעית ובמקומות קשים לגישה.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">מצלמת צנרת</h3>
                <p className="text-gray-600">
                  מצלמות צנרת HD המאפשרות לנו לראות בבירור את מצב הצנרת מבפנים ולאתר סדקים, שברים ובעיות אחרות.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">גלאי גז אלקטרוני</h3>
                <p className="text-gray-600">
                  מכשירים מתקדמים לאיתור דליפות גז ובדיקת תקינות מערכת הגז בבית.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Common Problems Section */}
        <section id="problems" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">בעיות נפוצות באיתור נזילות בגבעתיים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">נזילות בקירות</h3>
              <p className="text-gray-600">
                נזילות בקירות הן בעיה נפוצה בבניינים ישנים בגבעתיים. אנו מאתרים את מקור הנזילה במדויק ללא צורך בהרס מיותר.
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">נזילות מתחת לריצוף</h3>
              <p className="text-gray-600">
                נזילות תת-רצפתיות יכולות לגרום לנזק משמעותי. אנו משתמשים בטכנולוגיה מתקדמת לאיתור מדויק של הנזילה.
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">נזילות בצנרת הביוב</h3>
              <p className="text-gray-600">
                בעיות בצנרת הביוב יכולות לגרום לריחות רעים ונזקים תברואתיים. אנו מאתרים את מקור הבעיה במהירות.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-us" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-bold mb-2">מהירות תגובה</h3>
              <p className="text-blue-100">הגעה בחצי שעה-שעה לכל מקום בגבעתיים</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-bold mb-2">דיוק מרבי</h3>
              <p className="text-blue-100">איתור מדויק של הנזילה ללא הרס מיותר</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-bold mb-2">מחיר הוגן</h3>
              <p className="text-blue-100">תמחור שקוף וללא הפתעות</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="font-bold mb-2">אחריות מלאה</h3>
              <p className="text-blue-100">אחריות על כל עבודה שאנו מבצעים</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <MidPageCTA
        title="חשדו בנזילה בגבעתיים?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <section
id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות לאיתור נזילות בגבעתיים</h2>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "איך מטפלים בנזילות בבניינים משותפים בגבעתיים?",
              "a": "גבעתיים מלאה בבניינים משותפים בני 4-5 קומות. אנו מתמחים באיתור נזילות בצנרת משותפת ובהפרדה בין נזילות פרטיות למשותפות. הדוח שלנו מסייע לוועד הבית לקבוע אחריות ולתאם תיקון. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ)."
            },
            {
              "q": "נזילה בדירה בשכונת בורוכוב/גבעת רמב\"ם - מה לעשות?",
              "a": "בשכונות הותיקות של גבעתיים הצנרת לעיתים בת עשרות שנים. אנו מבצעים איתור מדויק ללא פגיעה במבנה, באמצעות מצלמה תרמית ואקוסטיקה. השירות כולל המלצות למניעת נזילות עתידיות וייעוץ לגבי חידוש צנרת. זמן הגעה: בין חצי שעה לשעה."
            },
            {
              "q": "האם אתם זמינים בשבתות וחגים בגבעתיים?",
              "a": "כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מכסים את כל רחבי גבעתיים והסביבה, עם זמן תגובה מהיר במיוחד בשל הקרבה הגיאוגרפית."
            },
            {
              "q": "האם חברות הביטוח מקבלות את הדוחות שלכם?",
              "a": "כן, הדוחות שלנו מקובלים על כל חברות הביטוח בישראל. אנו מספקים דוח מפורט הכולל תיעוד מצלמה תרמית, תמונות ממוקדות, מיקום מדויק של הנזילה והמלצות לתיקון. הדוח עומד בכל התקנים הנדרשים לתביעת ביטוח."
            }
          ]} />
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">איך מטפלים בנזילות בבניינים משותפים בגבעתיים?</h3>
              <p className="text-gray-600">
                גבעתיים מלאה בבניינים משותפים בני 4-5 קומות. אנו מתמחים באיתור נזילות בצנרת משותפת ובהפרדה בין נזילות פרטיות למשותפות. הדוח שלנו מסייע לוועד הבית לקבוע אחריות ולתאם תיקון. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ).
              </p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">נזילה בדירה בשכונת בורוכוב/גבעת רמב"ם - מה לעשות?</h3>
              <p className="text-gray-600">
                בשכונות הותיקות של גבעתיים הצנרת לעיתים בת עשרות שנים. אנו מבצעים איתור מדויק ללא פגיעה במבנה, באמצעות מצלמה תרמית ואקוסטיקה. השירות כולל המלצות למניעת נזילות עתידיות וייעוץ לגבי חידוש צנרת. זמן הגעה: בין חצי שעה לשעה.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">האם אתם זמינים בשבתות וחגים בגבעתיים?</h3>
              <p className="text-gray-600">
                כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מכסים את כל רחבי גבעתיים והסביבה, עם זמן תגובה מהיר במיוחד בשל הקרבה הגיאוגרפית.
              </p>
            </div>
            <div className="pb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">האם חברות הביטוח מקבלות את הדוחות שלכם?</h3>
              <p className="text-gray-600">
                כן, הדוחות שלנו מקובלים על כל חברות הביטוח בישראל. אנו מספקים דוח מפורט הכולל תיעוד מצלמה תרמית, תמונות ממוקדות, מיקום מדויק של הנזילה והמלצות לתיקון. הדוח עומד בכל התקנים הנדרשים לתביעת ביטוח.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 shadow-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-4">זקוקים לעזרה באיתור נזילה?</h2>
          <p className="text-xl mb-8">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <div className="flex justify-center gap-4">
            <a href="tel:+972524516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              התקשרו עכשיו
            </a>
            <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-blue-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors" target="_blank" rel="noopener noreferrer">
              השאירו פרטים
            </a>
          </div>
        </section>

        {/* DIY Guide Section */}
        <section id="diy-guide" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך איתור נזילות ביתי</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-yellow-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-yellow-500 rounded-full p-2 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">סימנים ראשונים לנזילה</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-yellow-500">•</span>
                  כתמי רטיבות על הקירות או התקרה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-yellow-500">•</span>
                  ריח עובש או טחב
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-yellow-500">•</span>
                  חשבון מים גבוה מהרגיל
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-yellow-500">•</span>
                  רעשי מים בקירות
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-500 rounded-full p-2 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">פעולות מיידיות</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">1.</span>
                  סגירת ברז המים הראשי
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">2.</span>
                  צילום המקום הרטוב
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">3.</span>
                  ייבוש ראשוני של האזור
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">4.</span>
                  התקשרות למומחה
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 rounded-full p-2 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">טיפים חשובים</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  בדקו את קריאת המונה בשעות הלילה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  תעדו את כל הממצאים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  שמרו על האזור יבש
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  דווחו לחברת הביטוח
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Diagnostic Quiz Section */}
        <section id="diagnostic" className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלון אבחון ראשוני</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-purple-600 mb-4">היכן אתם מזהים את הנזילה?</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    בקירות או בתקרה
                  </button>
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    מתחת לריצוף
                  </button>
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    באזור השירותים
                  </button>
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    במטבח
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-purple-600 mb-4">מה הסימנים שאתם רואים?</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer">
                    <input type="checkbox" className="form-checkbox text-purple-600 h-5 w-5" />
                    <span>כתמי רטיבות</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer">
                    <input type="checkbox" className="form-checkbox text-purple-600 h-5 w-5" />
                    <span>ריח עובש</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer">
                    <input type="checkbox" className="form-checkbox text-purple-600 h-5 w-5" />
                    <span>רעשי מים</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer">
                    <input type="checkbox" className="form-checkbox text-purple-600 h-5 w-5" />
                    <span>חשבון מים גבוה</span>
                  </label>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-purple-600 mb-4">כמה זמן אתם מבחינים בבעיה?</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    היום הבחנתי
                  </button>
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    מספר ימים
                  </button>
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    כשבוע
                  </button>
                  <button className="p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-right">
                    יותר משבועיים
                  </button>
                </div>
              </div>

              <button className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition-colors">
                קבלו הערכה ראשונית
              </button>
            </div>
          </div>
        </section>

        {/* Seasonal Information Section */}
        <section id="seasonal" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מידע עונתי - איתור נזילות לפי עונות השנה</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-orange-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🌞</span>
                <h3 className="text-xl font-bold text-gray-900">קיץ</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• התפשטות צנרת בחום</li>
                <li>• עומס על מערכת המים</li>
                <li>• נזילות ממזגנים</li>
                <li>• בדיקות מומלצות</li>
              </ul>
              <div className="mt-4 p-4 bg-orange-100 rounded-lg">
                <p className="text-sm text-orange-800">
                  טיפ: בדקו את הצנרת בשעות הבוקר המוקדמות כשהטמפרטורה נמוכה
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🍂</span>
                <h3 className="text-xl font-bold text-gray-900">סתיו</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• הכנה לחורף</li>
                <li>• בדיקת מרזבים</li>
                <li>• איטום גגות</li>
                <li>• ניקוי תעלות</li>
              </ul>
              <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
                <p className="text-sm text-yellow-800">
                  טיפ: זה הזמן המושלם להכין את הבית לקראת החורף
                </p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🌧️</span>
                <h3 className="text-xl font-bold text-gray-900">חורף</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• נזילות גשם</li>
                <li>• בעיות איטום</li>
                <li>• סדקים בקירות</li>
                <li>• רטיבות בתקרה</li>
              </ul>
              <div className="mt-4 p-4 bg-blue-100 rounded-lg">
                <p className="text-sm text-blue-800">
                  טיפ: בדקו את האיטום לפני הגשם הראשון
                </p>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🌸</span>
                <h3 className="text-xl font-bold text-gray-900">אביב</h3>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li>• בדיקות תקופתיות</li>
                <li>• תחזוקת מערכות</li>
                <li>• ניקוי צנרת</li>
                <li>• טיפול מונע</li>
              </ul>
              <div className="mt-4 p-4 bg-green-100 rounded-lg">
                <p className="text-sm text-green-800">
                  טיפ: זה הזמן האידיאלי לתחזוקה שנתית
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Terms Dictionary */}
        <section id="dictionary" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מילון מונחים מקצועי</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">מונחי איתור נזילות</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-bold text-gray-900">תרמוגרפיה</dt>
                    <dd className="text-gray-600">שיטה לאיתור נזילות באמצעות מצלמה טרמית המזהה הבדלי טמפרטורה</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">גז מימן</dt>
                    <dd className="text-gray-600">שיטת איתור באמצעות הזרקת גז מימן לצנרת וגילוי דליפות</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">אולטרה-סאונד</dt>
                    <dd className="text-gray-600">טכנולוגיה המזהה נזילות באמצעות גלי קול בתדר גבוה</dd>
                  </div>
                </dl>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">סוגי צנרת</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-bold text-gray-900">צנרת PVC</dt>
                    <dd className="text-gray-600">צינורות פלסטיק קשיח, נפוצים במערכות ביוב</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">צנרת פקסגול</dt>
                    <dd className="text-gray-600">צנרת גמישה מפוליאתילן מצולב, נפוצה במערכות מים חמים</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">צנרת נחושת</dt>
                    <dd className="text-gray-600">צינורות מתכת איכותיים, עמידים בפני קורוזיה</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">בעיות נפוצות</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-bold text-gray-900">קורוזיה</dt>
                    <dd className="text-gray-600">חלודה והתבלות של צנרת מתכת עקב תהליכים כימיים</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">אבנית</dt>
                    <dd className="text-gray-600">משקעי מינרלים הנוצרים בצנרת ומצמצמים את זרימת המים</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">סדק נימי</dt>
                    <dd className="text-gray-600">סדק זעיר בצנרת הגורם לנזילה איטית ומתמשכת</dd>
                  </div>
                </dl>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">חומרי איטום</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-bold text-gray-900">סיליקון סניטרי</dt>
                    <dd className="text-gray-600">חומר איטום גמיש המתאים במיוחד לחדרים רטובים</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">אפוקסי</dt>
                    <dd className="text-gray-600">חומר איטום חזק במיוחד המתאים לתיקוני צנרת</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900">פוליאוריתן</dt>
                    <dd className="text-gray-600">חומר איטום המתרחב המתאים לסדקים גדולים</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Comparison Section */}
        <section id="tech-comparison" className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת טכנולוגיות לאיתור נזילות</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-md">
              <thead>
                <tr className="bg-indigo-600 text-white">
                  <th className="p-4 text-right">טכנולוגיה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">מתאים במיוחד ל</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold">מצלמה טרמית</td>
                  <td className="p-4">איתור מדויק, ללא הרס, זיהוי מהיר</td>
                  <td className="p-4">מחיר גבוה, דורש מומחיות</td>
                  <td className="p-4">נזילות בקירות ותקרות</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold">גז מימן</td>
                  <td className="p-4">יעיל מאוד, מדויק, מזהה נזילות קטנות</td>
                  <td className="p-4">תהליך ארוך, עלות גבוהה</td>
                  <td className="p-4">נזילות תת-קרקעיות</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold">מצלמת צנרת</td>
                  <td className="p-4">זיהוי ויזואלי, תיעוד מלא</td>
                  <td className="p-4">מוגבל לצנרת נגישה</td>
                  <td className="p-4">סתימות וסדקים בצנרת</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">אולטרה-סאונד</td>
                  <td className="p-4">לא פולשני, מהיר</td>
                  <td className="p-4">רגיש לרעשי רקע</td>
                  <td className="p-4">נזילות בצנרת לחץ</td>
                </tr>
              </tbody>
            </table>
      </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-indigo-600 mb-4">חדשנות טכנולוגית</h3>
              <p className="text-gray-600">
                אנו משקיעים באופן קבוע בטכנולוגיות החדשות ביותר לאיתור נזילות בגבעתיים. הציוד שלנו מתעדכן באופן שוטף כדי להבטיח את הדיוק והיעילות המרביים.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-indigo-600 mb-4">התאמה אישית</h3>
              <p className="text-gray-600">
                אנו מתאימים את הטכנולוגיה המתאימה ביותר לכל מקרה, תוך התחשבות בסוג הנזילה, מיקומה והנגישות אליה.
              </p>
            </div>
          </div>
        </section>

        {/* Preventive Maintenance Section */}
        <section id="maintenance" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תחזוקה מונעת - המדריך המלא</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-600 mb-4">בדיקות תקופתיות מומלצות</h3>
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">בדיקה חודשית</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• בדיקת קריאת מונה מים</li>
                    <li>• חיפוש סימני רטיבות</li>
                    <li>• בדיקת ברזים ואסלות</li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">בדיקה רבעונית</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• ניקוי מסנני מים</li>
                    <li>• בדיקת לחץ מים</li>
                    <li>• בדיקת מערכת הביוב</li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">בדיקה שנתית</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• בדיקת תקינות צנרת</li>
                    <li>• בדיקת איטום</li>
                    <li>• החלפת אטמים</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-600 mb-4">טיפים למניעת נזילות</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    שמירה על לחץ מים תקין
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    החלפת צנרת ישנה
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    טיפול מיידי בנזילות קטנות
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    התקנת מערכת ניטור מים
                  </li>
                </ul>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-yellow-600 mb-4">סימני אזהרה</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠️</span>
                    שינויים פתאומיים בלחץ המים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠️</span>
                    רעשים חריגים בצנרת
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠️</span>
                    עלייה בחשבון המים
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Building Committee Guide Section */}
        <section id="building-guide" className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך לוועדי בתים - איתור וטיפול בנזילות</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-green-600 mb-4">נוהלי חירום</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-red-500">1</span>
                  רשימת אנשי קשר לחירום
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">2</span>
                  מיקום ברזים ראשיים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">3</span>
                  נוהל דיווח לדיירים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">4</span>
                  תיעוד ומעקב
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-green-600 mb-4">תחזוקה שוטפת</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  בדיקות תקופתיות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  ניהול תקציב תחזוקה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  תכנית תחזוקה שנתית
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  שדרוג תשתיות
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-green-600 mb-4">המלצות לוועד</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  קביעת נהלים ברורים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  שיתוף פעולה עם דיירים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  תקשורת שוטפת
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">💡</span>
                  גיבוי מסמכים
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Legal Aspects Section */}
        <section id="legal" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">היבטים משפטיים באיתור נזילות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">זכויות וחובות דיירים</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📋</span>
                    חובת טיפו בנזילות
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📋</span>
                    אחריות על נזקים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📋</span>
                    זכות לפיצוי
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תביעות ביטוח</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    תיעוד נזקים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    הערכת שמאי
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    הגשת תביעה
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">אחריות משפטית</h3>
                <div className="prose prose-lg text-gray-600">
                  <p>
                    חשוב להבין את האחריות המשפטית בנושא נזילות מים. במקרים רבים, בעל הנכס אחראי לטיפול בנזילות ולמניעת נזק לשכנים.
                  </p>
                  <p>
                    מומלץ לשמור על כל המסמכים הרלוונטיים, כולל דוחות איתור נזילות, חשבוניות תיקון וצילומים של הנזק.
                  </p>
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-yellow-600 mb-4">טיפים משפטיים</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚖️</span>
                    תעדו כל תקשורת בכתב
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚖️</span>
                    שמרו על כל המסמכים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚖️</span>
                    התייעצו עם מומחים
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* תוכן מקומי */}
      <section id="givatayim-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בגבעתיים: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            גבעתיים היא עיר צפופה, ורוב הבניינים בה נבנו בעשורים הראשונים של המדינה ואף לפני כן, החל משכונת בורוכוב הוותיקה. בשנים האחרונות רבים מהם עוברים התחדשות עירונית. זה משנה את סוג הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צנרת בת עשרות שנים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניין בן חמישים או שישים שנה, צנרת המים המקורית שעוברת בקירות כבר מתאכלת מבפנים. הנזילה מתחילה קטנה ומתגלה בדרך כלל דרך קפיצה בחשבון המים או כתם שמתרחב לאט. כאן מצלמה תרמית מוצאת את{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הנזילה הסמויה</Link> בלי לפתוח קיר שלם.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניין בהתחדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                כשבניין עובר חיזוק והרחבה, הדירות מקבלות צנרת חדשה, אבל הקווים הראשיים והחיבורים לדירות הישנות נשארים לפעמים כמו שהם. אחרי עבודות כאלה כדאי לבדוק במיוחד את החיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> ואת האיטום של המרפסות שנוספו.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צפיפות ושכנים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים צפופים, מים מנזילה בדירה אחת מגיעים מהר לקיר או לתקרה של הדירה הסמוכה. כשצריך להכריע מאיפה הנזילה ומי אחראי, מתעדים את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/ramat-gan" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת גן</Link> ו<Link href="/leak-detection/service-areas/tel-aviv" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">תל אביב</Link>.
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
