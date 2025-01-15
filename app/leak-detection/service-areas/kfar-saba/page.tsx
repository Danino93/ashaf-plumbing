"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { motion } from 'framer-motion';

export default function KfarSabaLeakDetection() {
  const seoData = {
    title: "איתור נזילות בכפר סבא | מומחה לגילוי נזילות מים | אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות בכפר סבא ⭐ מומחים בבדיקת נזילות מים וגז ⭐ גילוי נזילות בקירות ללא הרס ⭐ צוות מקצועי 24/7 ⭐ מחירים הוגנים ⭐ התקשרו עכשיו 052-4516082",
    keywords: "איתור נזילות בכפר סבא, גילוי נזילות בכפר סבא, בדיקת נזילות בכפר סבא, חברת איתור נזילות בכפר סבא, מומחה לאיתור נזילות בכפר סבא, שירות איתור נזילות 24/7, איתור נזילה בכפר סבא, בדיקת נזילה בכפר סבא, גילוי נזילה בכפר סבא",
    ogTitle: "איתור נזילות בכפר סבא | שירות מקצועי 24/7 | אשף האינסטלציה",
    ogDescription: "שירות מקצועי לאיתור נזילות בכפר סבא. צוות מומחים עם ציוד מתקדם לגילוי נזילות. מחירים הוגנים ושירות מהיר. התקשרו עכשיו!",
    ogImage: "/images/leak-detection-kfar-saba.jpg"
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - איתור נזילות בכפר סבא",
    "description": "שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. צוות מומחים עם ציוד מתקדם לגילוי נזילות מים, ביוב וגז.",
    "url": "https://www.ashaf-inst.co.il/leak-detection/service-areas/kfar-saba",
    "telephone": "052-4516082",
    "priceRange": "₪₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "כפר סבא",
      "addressRegion": "השרון",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.175,
      "longitude": 34.907
    },
    "areaServed": {
      "@type": "City",
      "name": "כפר סבא",
      "sameAs": "https://he.wikipedia.org/wiki/כפר_סבא"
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
      "name": "שירותי איתור נזילות",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור נזילות מים",
            "description": "שירות מקצועי לאיתור נזילות מים בכפר סבא עם ציוד מתקדם"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "גילוי נזילות בקירות",
            "description": "איתור נזילות בקירות ללא הרס עם מצלמה טרמית"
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
        "name": "דני כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי. הגיעו במהירות ופתרו את הבעיה. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "120",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const heroData = {
    title: "איתור נזילות בכפר סבא",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. אנו משתמשים בטכנולוגיה המתקדמת ביותר כולל מצלמה טרמית וציוד מתקדם לאיתור מדויק של נזילות.",
    mainImage: {
      src: "/images/leak-detection-hero.jpg",
      alt: "איתור נזילות בכפר סבא - צוות מקצועי"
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
        label: "כפר סבא",
        href: "/leak-detection/service-areas/kfar-saba"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות בכפר סבא",
    subtitle: "טכנולוגיה מתקדמת",
    description: "אנו מתמחים באיתור נזילות בכפר סבא תוך שימוש בציוד המתקדם ביותר בשוק. הצוות שלנו מצויד במצלמה טרמית, גלאי רטיבות, מכשור אקוסטי וציוד נוסף המאפשר איתור מדויק של נזילות ללא הרס.",
    image: {
      src: "/images/leak-detection-expert.jpg",
      alt: "צוות מומחה לאיתור נזילות"
    },
    stats: [
      {
        value: "98%",
        label: "דיוק באיתור",
        icon: "🎯"
      },
      {
        value: "30",
        label: "דקות הגעה",
        icon: "⚡"
      },
      {
        value: "24/7",
        label: "זמינות",
        icon: "🕒"
      }
    ],
    features: [
      {
        title: "מצלמה טרמית",
        description: "איתור נזילות ללא הרס"
      },
      {
        title: "ציוד אקוסטי",
        description: "זיהוי מדויק של מיקום הנזילה"
      }
    ]
  };

  const navigationData = [
    {
      id: "about",
      label: "אודות",
      href: "#about"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "benefits",
      label: "יתרונות",
      href: "#benefits"
    },
    {
      id: "problems",
      label: "בעיות נפוצות",
      href: "#problems"
    },
    {
      id: "technology",
      label: "טכנולוגיה",
      href: "#technology"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "seasonal-guide",
      label: "מדריך עונתי",
      href: "#seasonal-guide"
    },
    {
      id: "technology-comparison",
      label: "השוואת טכנולוגיות",
      href: "#technology-comparison"
    },
    {
      id: "qa-forum",
      label: "פורום שאלות",
      href: "#qa-forum"
    },
    {
      id: "maintenance-guide",
      label: "מדריך תחזוקה",
      href: "#maintenance-guide"
    },
    {
      id: "insurance-guide",
      label: "מדריך ביטוח",
      href: "#insurance-guide"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    }
  ];

  const fadeInUpVariant = {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const listItemVariants = {
    hidden: { x: -10, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
    >
      <div className="space-y-16">
        {/* About Section with Animation */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariant}
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              איתור נזילות מקצועי בכפר סבא
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              חברת אשף האינסטלציה מילה בתחום איתור נזילות בכפר סבא והסביבה. אנו מספקים שירות מקצועי ומהיר 24/7, 
              תוך שימוש בטכנולוגיה המתקדמת ביותר לאיתור נזילות. הצוות שלנו מצויד במיטב הכלים והציוד, 
              כולל מצלמה טרמית, גלאי רטיבות, וציוד אקוסטי מתקדם לגילוי נזילות מדויק.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              אנו מתמחים בכל סוגי בדיקות הנזילות: איתור נזילות מים, גילוי נזילות בקירות, בדיקת נזילות בצנרת,
              ואיתור נזילות גז. השירות שלנו מכסה את כל שכונות כפר סבא, כולל כפר סבא הירוקה, עליה, יוספטל וקפלן.
            </p>
          </div>
        </motion.section>

        {/* Services Section with Stagger Animation */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          id="services"
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 variants={fadeInUpVariant} className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שירותי איתור נזילות בכפר סבא
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">איתור נזילות מים</h3>
                <p className="text-gray-600 mb-4">
                  שירות מקצועי לאיתור נזילות מים בכל רחבי כפר סבא. אנו מאתרים נזילות בצנרת, 
                  ברצפה, בקירות ובתקרות באמצעות ציוד מתקדם וללא הרס.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>איתור נזילות בצנרת ראשית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>גילוי נזילות במערכת המים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>בדיקת נזילות בברזים וכיורים</span>
                  </li>
                </ul>
              </motion.div>
              <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">גילוי נזילות בקירות</h3>
                <p className="text-gray-600 mb-4">
                  שימוש במצלמה טרמית מתקדמת לאיתור נזילות בקירות ללא צורך בהרס. 
                  מאתרים את מקור הנזילה במדויק ומונעים נזק מיותר.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>איתור נזילות מוסתרות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>בדיקת רטיבות בקירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>גילוי נזילות בצנרת סמויה</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Process Section */}
        <section id="process" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              תהליך איתור נזילות בכפר סבא
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">יצירת קשר</h3>
                <p className="text-gray-600">
                  התקשרו אלינו לקבלת שירות מיידי או תיאום בדיקת נזילות
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">אבחון ראשוני</h3>
                <p className="text-gray-600">
                  נבצע סריקה מקיפה לאיתור מקור הנזילה
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">פתרון מקצועי</h3>
                <p className="text-gray-600">
                  איתור מדויק של הנזילה והמלצות לתיקון
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              היתרונות שלנו באיתור נזילות בכפר סבא
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">מומחיות מקצועית</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>צוות מוסמך ומנוסה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>ידע נרחב בתחום</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>פתרונות מותאמים אישית</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">שירות מצוין</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>זמינות 24/7</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>הגעה מהירה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>מחירים הוגנים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Common Problems Section */}
        <section id="problems" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              בעיות נפוצות באיתור נזילות בכפר סבא
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">סימנים לנזילות</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span>
                    <span>חשבון מים גבוה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span>
                    <span>רטיבות בקירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span>
                    <span>עובש ופטריות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span>
                    <span>ריח לא נעים</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">פתרונות מקצועיים</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>בדיקה מקיפה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>איתור מדויק</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>תיקקון מקצועי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>מניעת נזקים עתידיים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          id="technology"
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 variants={fadeInUpVariant} className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              הטכנולוגיה המתקדמת שלנו
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "📸",
                  title: "מצלמה טרמית",
                  description: "מאפשרת לנו לראות נזילות מים מוסתרות בקירות ובתקרות"
                },
                {
                  icon: "🔍",
                  title: "גלאי רטיבות",
                  description: "מזהה רטיבות בקירות ובתקרות בדיוק מרבי"
                },
                {
                  icon: "🎧",
                  title: "ציוד אקוסטי",
                  description: "מאפשר לשמוע נזילות מים בצנרת תת-קרקעית"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="text-4xl mb-4"
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* FAQ Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          id="faq"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 variants={fadeInUpVariant} className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שאלות נפוצות
            </motion.h2>
            <motion.div variants={staggerChildren} className="space-y-6">
              {[
                {
                  question: "כמה זמן לוקח לאתר נזילה?",
                  answer: "בדרך כלל, איתור נזילה אורך בין 30 דקות לשעתיים, תלוי במורכבות המקרה."
                },
                {
                  question: "האם יש צורך לשבור קירות?",
                  answer: "בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אין צורך בהרס כלל."
                },
                {
                  question: "מה העלות של איתור נזילה?",
                  answer: "העלות משתנה בהתאם למורכבות העבודה. אנו מציעים הצעת מחיר ללא התחייבות."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={listItemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="border-b border-gray-200 pb-6"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.question}
                  </h3>
                  <p className="text-gray-600">
                    {item.answer}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Service Areas Section */}
        <section id="areas" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              אזורי שירות בכפר סבא והסביבה
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">שכונות בכפר סבא</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>כפר סבא הירוקה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>שכונת עליה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>שכונת יוספטל</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>שכונת קפלן</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">ערים סמוכות</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>הוד השרון</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>רעננה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>הרצליה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>רמת השרון</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA with Hover Animation */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariant}
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto text-center text-white">
            <motion.h2
              variants={fadeInUpVariant}
              className="text-3xl font-bold mb-4"
            >
              זקוקים לעזרה באיתור נזילה?
            </motion.h2>
            <motion.p
              variants={fadeInUpVariant}
              className="text-xl mb-8"
            >
              צוות המומחים שלנו זמין 24/7 לכל קריאה
            </motion.p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:052-4516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו - 052-4516082
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
              >
                השאירו פרטים
              </motion.a>
            </div>
          </div>
        </motion.section>

        {/* Seasonal Timeline Section */}
        <section id="seasonal-guide" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              המדריך העונתי לאיתור נזילות בכפר סבא
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-4xl mb-4">🌸</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">אביב</h3>
                <p className="text-gray-600 mb-4">מרץ - מאי</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת נזקי חורף</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>איתור נזילות גשמים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>טיפול בעובש חורפי</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-4xl mb-4">☀️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">קיץ</h3>
                <p className="text-gray-600 mb-4">יוני - אוגוסט</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת מערכת המיזוג</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>איתור נזילות בצנרת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת לחץ מים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-4xl mb-4">🍂</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">סתיו</h3>
                <p className="text-gray-600 mb-4">ספטמבר - נובמבר</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>הכנה לחורף</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת מרזבים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>איטום גגות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-4xl mb-4">❄️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">חורף</h3>
                <p className="text-gray-600 mb-4">דצמבר - פברואר</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>טיפול בנזילות גשם</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת בידוד צנרת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>מניעת קפיאת צנרת</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Comparison Section */}
        <section id="technology-comparison" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              השוואת טכנולוגיות לאיתור נזילות
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right border-b">טכנולוגיה</th>
                    <th className="p-4 text-right border-b">יתרונות</th>
                    <th className="p-4 text-right border-b">חסרונות</th>
                    <th className="p-4 text-right border-b">מתי משתמשים?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b font-semibold">מצלמה טרמית</td>
                    <td className="p-4 border-b">
                      <ul className="space-y-1 text-sm">
                        <li>• איתור ללא הרס</li>
                        <li>• זיהוי מדויק</li>
                        <li>• תוצאות מיידיות</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b">
                      <ul className="space-y-1 text-sm">
                        <li>• עלות גבוהה</li>
                        <li>• מוגבל לקירות חיצוניים</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b text-sm">
                      נזילות בקירות ותקרות
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b font-semibold">גלאי אקוסטי</td>
                    <td className="p-4 border-b">
                      <ul className="space-y-1 text-sm">
                        <li>• רגישות גבוהה</li>
                        <li>• יעיל לצנרת תת-קרקעית</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b">
                      <ul className="space-y-1 text-sm">
                        <li>• רעשי רקע משפיעים</li>
                        <li>• דורש מומחיות</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b text-sm">
                      נזילות בצנרת ראשית
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b font-semibold">גז ניטור</td>
                    <td className="p-4 border-b">
                      <ul className="space-y-1 text-sm">
                        <li>• דיוק מרבי</li>
                        <li>• מתאים לכל סוגי הצנרת</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b">
                      <ul className="space-y-1 text-sm">
                        <li>• תהליך ארוך</li>
                        <li>• עלות גבוהה</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b text-sm">
                      נזילות מורכבות ומוסתרות
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Q&A Forum Section */}
        <section id="qa-forum" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שאלות ותשובות מתושבי כפר סבא
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">ש</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">איך אני יודע אם יש לי נזילה סמויה?</h3>
                    <p className="text-gray-600 mt-2">שאלה מאת: דני כהן, כפר סבא הירוקה</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 mr-12">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">ת</span>
                  </div>
                  <div className="text-gray-600">
                    <p>הסימנים הנפוצים ביותר לנזילה סמויה כוללים:</p>
                    <ul className="mt-2 space-y-2">
                      <li>• עלייה פתאומית בחשבון המים</li>
                      <li>• כתמי רטיבות או עובש</li>
                      <li>• ירידה בלחץ המים</li>
                      <li>• רעשי מים כשאין שימוש</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">ש</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">האם המצלמה הטרמית יכולה לזהות נזילות מתחת לריצוף?</h3>
                    <p className="text-gray-600 mt-2">שאלה מאת: רונית לוי, שכונת עליה</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 mr-12">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">ת</span>
                  </div>
                  <div className="text-gray-600">
                    <p>המצלמה הטרמית יכולה לזהות נזילות מתחת לריצוף, אך יש מגבלות:</p>
                    <ul className="mt-2 space-y-2">
                      <li>• יעילה בעיקר כשהנזילה פעילה</li>
                      <li>• עומק הזיהוי מוגבל</li>
                      <li>• לעיתים נדרש שילוב עם ציוד נוסף</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">ש</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">כמה זמן לוקח לתקן נזילה בקיר?</h3>
                    <p className="text-gray-600 mt-2">שאלה מאת: משה אברהם, שכונת קפלן</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 mr-12">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">ת</span>
                  </div>
                  <div className="text-gray-600">
                    <p>משך התיקון תלוי במספר גורמים:</p>
                    <ul className="mt-2 space-y-2">
                      <li>• איתור הנזילה: 30-60 דקות</li>
                      <li>• תיקון פשוט: 1-2 שעות</li>
                      <li>• תיקון מורכב: עד יום עבודה</li>
                      <li>• ייבוש ותיקוני טיח: 2-3 ימים</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Preventive Maintenance Guide */}
        <section id="maintenance-guide" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              המדריך המקיף לתחזוקה מונעת
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">בדיקות תקופתיות מומלצות</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">בדיקה חודשית</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span>
                        <span>בדיקת חשבון המים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span>
                        <span>סריקת רטיבות בקירות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span>
                        <span>בדיקת ברזים ואסלות</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900 mb-2">בדיקה שנתית</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span>
                        <span>בדיקת תקינות צנרת</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span>
                        <span>סריקה טרמית מקיפה</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span>
                        <span>בדיקת איטום גג</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">טיפים למניעת נזילות</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">1.</span>
                      <span>החלפת אטמים בברזים כל שנתיים</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">2.</span>
                      <span>ניקוי קבוע של מרזבים ומרזבי גשם</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">3.</span>
                      <span>בדיקת איטום חלונות לפני החורף</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">4.</span>
                      <span>שמירה על לחץ מים תקין במערכת</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-yellow-900 mb-4">סימני אזהרה</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-3">
                      <span className="text-yellow-500">⚠</span>
                      <span>שינויים פתאומיים בחשבון המים</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-yellow-500">⚠</span>
                      <span>רעשי מים בצנרת</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-yellow-500">⚠</span>
                      <span>ריח עובש או טחב</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Insurance Guide Section */}
        <section id="insurance-guide" className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מדריך ביטוח לנזקי נזילות
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-purple-900 mb-4">כיסוי ביטוחי</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">מה מכוסה?</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span>נזקי מים מנזילות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span>נזק לרכוש כתוצאה מנזילה</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span>עלויות איתור נזילה</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">מה לא מכוסה?</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center gap-2">
                        <span className="text-red-500">✗</span>
                        <span>נזק מהזנחה מתמשכת</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-500">✗</span>
                        <span>בלאי טבעי</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-purple-900 mb-4">תהליך הגשת תביעה</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">תיעוד הנזק</h4>
                      <p className="text-gray-600">צלמו את הנזק ושמרו קבלות על הוצאות</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">דיווח לחברת הביטוח</h4>
                      <p className="text-gray-600">דווחו מיידית על הנזק לסוכן הביטוח</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">הערכת נזק</h4>
                      <p className="text-gray-600">שמאי יגיע להעריך את היקף הנזק</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          id="emergency"
          className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-8 shadow-lg"
        >
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="flex items-center justify-center gap-4 mb-6">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.8, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center"
                >
                  <span className="text-2xl">🚨</span>
                </motion.div>
                <motion.h2 variants={fadeInUpVariant} className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
                  מדריך חירום לנזילות
                </motion.h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-red-900 mb-4">צעדים מיידיים</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-semibold">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">סגירת ברז המים הראשי</h4>
                        <p className="text-gray-600">מיקום נפוץ: ליד שעון המים או בכניסה לבית</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-semibold">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">ניתוק חשמל</h4>
                        <p className="text-gray-600">אם יש חשש למגע מים עם מערכת החשמל</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-semibold">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">פינוי אזור הנזילה</h4>
                        <p className="text-gray-600">הרחקת חפצים ורהיטים מאזור הנזילה</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-red-900 mb-4">פעולות זמניות</h3>
                  <div className="space-y-4">
                    <div className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">נזילה מצינור</h4>
                      <p className="text-gray-600">השתמשו בסרט אטימה או מגבת לעצירה זמנית</p>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">נזילה מתקרה</h4>
                      <p className="text-gray-600">הניחו דלי ונקזו מים באופן קבוע</p>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">נזילה מברז</h4>
                      <p className="text-gray-600">סגרו את ברז הניתוק הספציפי</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-red-50 rounded-xl">
                <h3 className="text-xl font-semibold text-red-900 mb-4">מספרי חירום</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <a href="tel:052-4516082" className="flex items-center gap-3 bg-white p-4 rounded-lg hover:bg-red-100 transition-colors">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-xl">📞</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">אשף האינסטלציה</div>
                      <div className="text-gray-600">052-4516082</div>
                    </div>
                  </a>
                  <a href="tel:106" className="flex items-center gap-3 bg-white p-4 rounded-lg hover:bg-red-100 transition-colors">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-xl">🏢</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">מוקד עירוני</div>
                      <div className="text-gray-600">106</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </LeakDetectionLayout>
  );
}
