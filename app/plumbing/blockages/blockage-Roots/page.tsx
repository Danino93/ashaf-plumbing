"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function BlockageRootsPage() {
  // SEO Data
  const seoData = {
    title: "פתיחת סתימת שורשים | מומחים לטיפול בשורשים בביוב 24/7",
    description: "שירות מקצועי לפתיחת סתימות שורשים בביוב. מומחים בטיפול בחדירת שורשים לצנרת, ניקוי וטיפול מונע. זמינים 24/7 בכל הארץ עם ציוד מתקדם ⭐ מחירים הוגנים ⭐ שירות מהיר",
    keywords: ["פתיחת סתימת שורשים", "שורשים בביוב", "חדירת שורשים לצנרת", "ניקוי שורשים מביוב", "טיפול בשורשים בצנרת", "שירות ביובית לשורשים", "בעיות שורשים בביוב"],
    openGraph: {
      title: "מומחים לפתיחת סתימת שורשים בביוב | שירות 24/7",
      description: "שירות מקצועי לטיפול בחדירת שורשים לצנרת ביוב. צוות מומחים, ציוד מתקדם ופתרונות מקיפים לכל בעיית שורשים בביוב.",
      url: "https://ashaf-plumbing.co.il/plumbing/blockages/blockage-Roots",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "פתיחת סתימת שורשים בביוב",
    description: "שירות מקצועי לטיפול בחדירת שורשים לצנרת ביוב, כולל איתור, ניקוי ומניעה",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪₪",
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
      name: "שירותי פתיחת סתימות שורשים",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "איתור וניקוי שורשים בביוב",
            description: "שירות מקיף לאיתור וניקוי שורשים שחדרו למערכת הביוב"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "טיפול מונע בשורשים",
            description: "שירות מניעה וטיפול בשורשים לפני שיגרמו לנזק משמעותי"
          }
        }
      ]
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5"
      },
      author: {
        "@type": "Person",
        name: "דני כהן"
      },
      reviewBody: "שירות מעולה ומקצועי! הגיעו במהירות וטיפלו בבעיית השורשים ביסודיות. ממליץ בחום!"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "89",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "פתיחת סתימת שורשים מקצועית",
    subtitle: "שירות חירום 24/7",
    description: "צוות המומחים שלנו מתמחה בטיפול בחדירת שורשים למערכת הביוב, עם ציוד מתקדם ופתרונות מקיפים לכל בעיה",
    mainImage: {
      src: "/images/root-blockage-hero.jpg",
      alt: "טיפול בסתימת שורשים בביוב"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "שירותי אינסטלציה",
        href: "/plumbing"
      },
      {
        label: "פתיחת סתימות",
        href: "/plumbing/blockages"
      },
      {
        label: "סתימת שורשים",
        href: "/plumbing/blockages/blockage-Roots"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לטיפול בשורשים בביוב",
    subtitle: "ניסיון של שנים",
    description: "צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר לטיפול בשורשים בביוב",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מטפל בשורשים בביוב"
    },
    stats: [
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
      },
      {
        value: "30",
        label: "דקות הגעה",
        icon: "🚗"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "איתור מדויק",
        description: "מצלמה טרמית לאיתור שורשים"
      },
      {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיה חדישה"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "אודות השירות",
      href: "#about"
    },
    {
      id: "symptoms",
      label: "סימנים לסתימה",
      href: "#symptoms"
    },
    {
      id: "process",
      label: "תהליך הטיפול",
      href: "#process"
    },
    {
      id: "treatment-comparison",
      label: "השוואת שיטות",
      href: "#treatment-comparison"
    },
    {
      id: "plumber-guide",
      label: "בחירת אינסטלטור",
      href: "#plumber-guide"
    },
    {
      id: "prevention",
      label: "מניעה",
      href: "#prevention"
    },
    {
      id: "smart-gardening",
      label: "גינון חכם",
      href: "#smart-gardening"
    },
    {
      id: "homeowners-guide",
      label: "מדריך לבעלי בתים",
      href: "#homeowners-guide"
    },
    {
      id: "technology",
      label: "טכנולוגיה",
      href: "#technology"
    },
    {
      id: "benefits",
      label: "יתרונות",
      href: "#benefits"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתרון מקצועי לסתימות שורשים",
    subtitle: "מומחים בטיפול בשורשים",
    description: "אנחנו מספקים פתרון מקיף לבעיית חדירת שורשים למערכת הביוב, כולל איתור, טיפול ומניעה"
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
      {/* סקשן 1: אודות השירות */}
      <section id="about" className="py-12 md:py-16">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מהי סתימת שורשים בביוב?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-gray-700 leading-relaxed mb-4">
                סתימת שורשים בביוב היא בעיה מורכבת המתרחשת כאשר שורשי עצים וצמחים חודרים למערכת הביוב דרך סדקים, חיבורים רופפים או נקודות חיבור בצנרת. התופעה נפוצה במיוחד בבתים ותיקים ובאזורים עם צמחייה מרובה.
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-3">השלכות מיידיות:</h3>
                  <ul className="space-y-2">
                    {[
                      "חסימה מלאה של זרימת המים והביוב",
                      "הצפות ביוב מסוכנות בבית ובחצר",
                      "ריחות רעים וסכנה בריאותית",
                      "נזק מבני לצנרת ולמערכת הביוב"
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.4 + index * 0.1 }}
                          className="text-red-500 mt-1"
                        >
                          ⚠️
                        </motion.span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">נזק כלכלי:</h3>
                  <ul className="space-y-2">
                    {[
                      "עלויות תיקון גבוהות (10,000-30,000 ₪)",
                      "נזק לרכוש כתוצאה מהצפות",
                      "ירידת ערך הנכס",
                      "הוצאות על תיקונים חוזרים"
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.6 + index * 0.1 }}
                          className="text-yellow-500 mt-1"
                        >
                          💰
                        </motion.span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative rounded-xl overflow-hidden shadow-lg"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: [0, 0.5, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent z-10"
                />
                <Image
                  src="/images/root-blockage-diagram.jpg"
                  alt="דיאגרמה של חדירת שורשים לצנרת"
                  width={500}
                  height={300}
                  className="object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3">למה זה קורה?</h3>
                <ul className="space-y-2">
                  {[
                    "שורשים מחפשים מקורות מים ונמשכים לצנרת",
                    "צנרת ישנה עם חיבורים רופפים",
                    "תנועות קרקע שיוצרות סדקים",
                    "תכנון לקוי של מערכת הביוב"
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-blue-500">•</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* סקשן 2: סימנים לסתימה */}
      <section id="symptoms" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            סימנים לסתימת שורשים
          </h2>
          <div className="space-y-8">
            {/* סימנים מוקדמים */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-green-600 flex items-center gap-2">
                <span>🔍</span>
                סימנים מוקדמים - דרגת דחיפות נמוכה
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    title: "זרימה איטית",
                    description: "ניקוז איטי של מים בכיורים ואסלות",
                    action: "מומלץ לתאם בדיקה מקצועית",
                    icon: "🚰"
                  },
                  {
                    title: "רעשים קלים",
                    description: "קולות בעבוע עדינים מהצנרת",
                    action: "כדאי לתעד את התדירות",
                    icon: "🔊"
                  },
                  {
                    title: "ריח קל",
                    description: "ריח לא נעים מהניקוז",
                    action: "לנטר שינויים בעוצמת הריח",
                    icon: "👃"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h4 className="font-bold">{item.title}</h4>
                    </div>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <p className="text-green-600 text-sm">{item.action}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* סימנים מתקדמים */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-600 flex items-center gap-2">
                <span>⚠️</span>
                סימנים מתקדמים - דרגת דחיפות בינונית
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    title: "הצפות קלות",
                    description: "הצפות מזדמנות במרתף או בחצר",
                    action: "יש לתאם טיפול בהקדם",
                    icon: "💧"
                  },
                  {
                    title: "דשא ירוק חריג",
                    description: "אזורים ירוקים מוגברים בגינה",
                    action: "דרושה בדיקת מצלמה",
                    icon: "🌱"
                  },
                  {
                    title: "שקיעות קלות",
                    description: "שקיעות קלות באדמה מעל הצנרת",
                    action: "נדרשת בדיקה מקצועית",
                    icon: "⛰️"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h4 className="font-bold">{item.title}</h4>
                    </div>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <p className="text-yellow-600 text-sm">{item.action}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* סימנים חמורים */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-600 flex items-center gap-2">
                <span>🚨</span>
                סימנים חמורים - דרגת דחיפות גבוהה
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    title: "הצפות חמורות",
                    description: "הצפות ביוב חוזרות ונשנות",
                    action: "יש להזמין שירות חירום מיידי",
                    icon: "🌊"
                  },
                  {
                    title: "ריח ביוב חריף",
                    description: "ריח חריף ומתמשך בבית או בחצר",
                    action: "התקשרו עכשיו לטיפול דחוף",
                    icon: "☣️"
                  },
                  {
                    title: "שקיעות משמעותיות",
                    description: "שקיעות עמוקות או בורות בקרקע",
                    action: "דרוש טיפול מיידי למניעת קריסה",
                    icon: "🕳️"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-red-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h4 className="font-bold">{item.title}</h4>
                    </div>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <p className="text-red-600 text-sm font-bold">{item.action}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* סקשן 3: תהליך הטיפול */}
      <section id="process" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            תהליך הטיפול המקצועי בסתימת שורשים
          </h2>
          <div className="space-y-8">
            {[
              {
                step: 1,
                title: "אבחון מתקדם",
                description: "שימוש במצלמת צנרת HD עם יכולת ניווט 360° לאיתור מדויק של מיקום השורשים ומידת החדירה",
                duration: "30-60 דקות",
                tech: "מצלמת CCTV רובוטית עם חיישני עומק",
                icon: "🔍"
              },
              {
                step: 2,
                title: "חיתוך והסרה",
                description: "שימוש בלהבים הידראוליים מסתובבים לחיתוך מדויק של השורשים ללא פגיעה בצנרת",
                duration: "60-90 דקות",
                tech: "מערכת חיתוך רובוטית בטכנולוגיית Hydro-Mechanical",
                icon: "⚙️"
              },
              {
                step: 3,
                title: "שטיפה בלחץ",
                description: "ניקוי מקיף בלחץ של 4000PSI להסרת שאריות שורשים וחומר אורגני",
                duration: "45-60 דקות",
                tech: "מערכת שטיפה בלחץ גבוה עם ראשים מסתובבים",
                icon: "💦"
              },
              {
                step: 4,
                title: "טיפול מונע",
                description: "יישום חומר מונע צמיחה ידידותי לסביבה למניעת חדירה חוזרת",
                duration: "30-45 דקות",
                tech: "תמיסה אקולוגית בטכנולוגיית Root-X",
                icon: "🌱"
              },
              {
                step: 5,
                title: "בדיקה סופית",
                description: "צילום חוזר לוידוא הצלחת הטיפול ותקינות הצנרת",
                duration: "30 דקות",
                tech: "מצלמת HD עם מדידת קוטר ושיפוע",
                icon: "✅"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative bg-gradient-to-r from-blue-50 to-white p-6 rounded-xl shadow-md"
              >
                <div className="flex items-start gap-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 150, delay: 0.3 + index * 0.2 }}
                    className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold"
                  >
                    {item.step}
                  </motion.div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <span className="text-sm font-bold text-blue-600">משך זמן משוער:</span>
                        <p className="text-gray-700">{item.duration}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg">
                        <span className="text-sm font-bold text-blue-600">טכנולוגיה:</span>
                        <p className="text-gray-700">{item.tech}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {index < 4 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "4rem" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
                    className="absolute top-full left-6 w-0.5 bg-blue-200"
                  />
                )}
              </motion.div>
            ))}
            
            <div className="mt-8 bg-yellow-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">זמני החלמה והתאוששות המערכת:</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-blue-600 mb-2">מיידי:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>שיפור מיידי בזרימה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>הפסקת הצפות</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-blue-600 mb-2">טווח ארוך:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>התייצבות מלאה תוך 24-48 שעות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>מניעת צמיחה חוזרת למשך 12-24 חודשים</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* סקשן חדש: השוואת שיטות טיפול */}
      <section id="treatment-comparison" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השוואת שיטות טיפול בשורשים
          </h2>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <motion.th 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="p-4 text-right border-l"
                  >
                    שיטת טיפול
                  </motion.th>
                  <th className="p-4 text-right border-l">יתרונות</th>
                  <th className="p-4 text-right border-l">חסרונות</th>
                  <th className="p-4 text-right border-l">משך טיפול</th>
                  <th className="p-4 text-right">מחיר יחסי</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    method: "חיתוך מכני",
                    pros: ["יעיל מאוד", "תוצאות מיידיות", "מתאים לכל סוגי השורשים"],
                    cons: ["עלול לפגוע בצנרת", "דורש מיומנות גבוהה"],
                    duration: "2-3 שעות",
                    price: "₪₪₪"
                  },
                  {
                    method: "שטיפה בלחץ גבוה",
                    pros: ["ידידותי לסביבה", "מנקה את כל הצנרת", "יעיל לשורשים קטנים"],
                    cons: ["פחות יעיל לשורשים גדולים", "עלול להימשך זמן רב"],
                    duration: "1-2 שעות",
                    price: "₪₪"
                  },
                  {
                    method: "טיפול כימי",
                    pros: ["מונע צמיחה חוזרת", "יעיל לטווח ארוך", "מגיע לכל הסדקים"],
                    cons: ["לא ידידותי לסביבה", "דורש זמן לתוצאות"],
                    duration: "24-48 שעות",
                    price: "₪₪₪₪"
                  },
                  {
                    method: "שילוב שיטות",
                    pros: ["פתרון מקיף", "תוצאות מיידיות וארוכות טווח", "יעילות מרבית"],
                    cons: ["עלות גבוהה", "דורש זמן רב יותר"],
                    duration: "4-6 שעות",
                    price: "₪₪₪₪₪"
                  }
                ].map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="p-4 border-l font-bold">{item.method}</td>
                    <td className="p-4 border-l">
                      <ul className="list-disc list-inside">
                        {item.pros.map((pro, i) => (
                          <li key={i} className="text-green-600">{pro}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 border-l">
                      <ul className="list-disc list-inside">
                        {item.cons.map((con, i) => (
                          <li key={i} className="text-red-600">{con}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 border-l">{item.duration}</td>
                    <td className="p-4">{item.price}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      </section>

      {/* סקשן חדש: מדריך לבחירת אינסטלטור */}
      <section id="plumber-guide" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            המדריך המלא לבחירת אינסטלטור מומחה לשורשים
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">קריטריונים חשובים לבדיקה</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "רישיונות והסמכות",
                      description: "ודאו שלאינסטלטור יש את כל הרישיונות וההסמכות הנדרשות לטיפול בביוב",
                      icon: "📜"
                    },
                    {
                      title: "ניסיון מוכח",
                      description: "חפשו אינסטלטור עם ניסיון ספציפי בטיפול בשורשים בביוב",
                      icon: "⭐"
                    },
                    {
                      title: "ציוד מקצועי",
                      description: "ודאו שיש ברשותו ציוד מתקדם כמו מצלמות צנרת וציוד חיתוך",
                      icon: "🛠️"
                    },
                    {
                      title: "המלצות ודירוגים",
                      description: "בדקו חוות דעת של לקוחות קודמים וביקשו המלצות",
                      icon: "👥"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-blue-50 rounded-xl p-4 flex items-start gap-4"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">שאלות מפתח לאינסטלטור</h3>
                <div className="space-y-4">
                  {[
                    "כמה שנות ניסיון יש לך בטיפול בשורשים?",
                    "האם יש לך ביטוח מקצועי?",
                    "איזה ציוד משתמש לאיתור וטיפול בשורשים?",
                    "האם אתה נותן אחריות על העבודה?",
                    "מה כולל המחיר המוצע?",
                    "כמה זמן צפוי לקחת הטיפול?"
                  ].map((question, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-gray-50 p-4 rounded-xl flex items-center gap-3"
                    >
                      <span className="text-blue-600 font-bold">?</span>
                      <span>{question}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span>⚠️</span>
                  <span>סימני אזהרה</span>
                </h4>
                <ul className="space-y-2">
                  {[
                    "מחיר נמוך באופן חשוד",
                    "חוסר נכונות להציג רישיונות",
                    "אי מתן הצעת מחיר בכתב",
                    "לחץ לקבלת החלטה מיידית"
                  ].map((warning, index) => (
                    <li key={index} className="flex items-center gap-2 text-red-600">
                      <span>•</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 4: מניעה */}
      <section id="prevention" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מניעת חדירת שורשים לביוב - המדריך המקיף
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">לוח זמנים לבדיקות תקופתיות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "בדיקה חודשית",
                      tasks: ["בדיקת זרימה בכל הכיורים", "חיפוש סימני רטיבות", "האזנה לרעשים חריגים"],
                      icon: "📅"
                    },
                    {
                      title: "בדיקה רבעונית",
                      tasks: ["בדיקת שקיעות בגינה", "סיור היקפי לאיתור צמחייה חריגה", "בדיקת מכסי ביוב"],
                      icon: "🔍"
                    },
                    {
                      title: "בדיקה שנתית",
                      tasks: ["צילום מקצועי של הצנרת", "ניקוי יסודי מונע", "הערכת מצב כללית"],
                      icon: "📹"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white p-4 rounded-lg shadow-sm"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <h4 className="font-bold text-lg">{item.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {item.tasks.map((task, taskIndex) => (
                          <li key={taskIndex} className="flex items-center gap-2">
                            <span className="text-blue-500">•</span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span>💰</span>
                  השוואת עלויות: מניעה מול תיקון
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-green-600 mb-2">עלויות מניעה שנתיות:</h4>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span>בדיקת מצלמה תקופתית:</span>
                        <span className="font-bold">500-800 ₪</span>
                      </li>
                      <li className="flex justify-between">
                        <span>טיפול מונע כימי:</span>
                        <span className="font-bold">300-500 ₪</span>
                      </li>
                      <li className="flex justify-between">
                        <span>ניקוי מונע:</span>
                        <span className="font-bold">400-700 ₪</span>
                      </li>
                      <li className="border-t pt-2 mt-2 flex justify-between font-bold text-green-600">
                        <span>סה"כ שנתי:</span>
                        <span>1,200-2,000 ₪</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-bold text-red-600 mb-2">עלויות תיקון נזק:</h4>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span>החלפת צנרת פגועה:</span>
                        <span className="font-bold">5,000-15,000 ₪</span>
                      </li>
                      <li className="flex justify-between">
                        <span>תיקון נזקי הצפה:</span>
                        <span className="font-bold">3,000-10,000 ₪</span>
                      </li>
                      <li className="flex justify-between">
                        <span>שיקום תשתיות:</span>
                        <span className="font-bold">2,000-5,000 ₪</span>
                      </li>
                      <li className="border-t pt-2 mt-2 flex justify-between font-bold text-red-600">
                        <span>עלות ממוצעת לאירוע:</span>
                        <span>10,000-30,000 ₪</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">* המחירים משוערים ועשויים להשתנות בהתאם למורכבות העבודה והאזור</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">סוגי צנרת עמידה לשורשים</h3>
                <div className="space-y-4">
                  {[
                    {
                      type: "צנרת HDPE",
                      features: [
                        "עמידות גבוהה במיוחד",
                        "חיבורים אטומים לחלוטין",
                        "אורך חיים 50+ שנה"
                      ],
                      price: "₪₪₪₪",
                      recommendation: "מומלץ ביותר",
                      icon: "🔝"
                    },
                    {
                      type: "צנרת PVC מחוזק",
                      features: [
                        "עמידות טובה לשורשים",
                        "קל להתקנה",
                        "אורך חיים 30-40 שנה"
                      ],
                      price: "₪₪₪",
                      recommendation: "מומלץ",
                      icon: "👍"
                    },
                    {
                      type: "צנרת מצופה",
                      features: [
                        "ציפוי מיוחד דוחה שורשים",
                        "מתאים לשדרוג צנרת קיימת",
                        "אורך חיים 20-30 שנה"
                      ],
                      price: "₪₪",
                      recommendation: "מתאים לשדרוג",
                      icon: "🔄"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{item.icon}</span>
                          <h4 className="font-bold">{item.type}</h4>
                        </div>
                        <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {item.recommendation}
                        </span>
                      </div>
                      <ul className="space-y-2 mb-3">
                        {item.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2 text-sm">
                            <span className="text-green-500">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">רמת מחיר:</span>
                        <span className="text-blue-600">{item.price}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4 text-center">
                  * המלצה: השקעה בצנרת איכותית חוסכת עלויות תחזוקה ותיקונים בטווח הארוך
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-4">טיפים מקצועיים למניעה</h3>
                <ul className="space-y-4">
                  {[
                    {
                      tip: "בדיקה תקופתית מקצועית - כל 6 חודשים",
                      details: "כולל צילום וידאו של הצנרת ובדיקת תקינות",
                      importance: "חיוני"
                    },
                    {
                      tip: "תכנון נכון של שתילת עצים",
                      details: "מרחק מינימלי של 5 מטרים מקווי ביוב ראשיים",
                      importance: "קריטי"
                    },
                    {
                      tip: "שימוש בצנרת מחוזקת נגד שורשים",
                      details: "צנרת HDPE או PVC עם ציפוי מיוחד",
                      importance: "מומלץ"
                    },
                    {
                      tip: "טיפול מונע בחומרים מיוחדים",
                      details: "יישום שנתי של חומרים דוחי שורשים",
                      importance: "חשוב"
                    }
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-blue-500 text-xl">✓</span>
                          <span className="font-bold">{item.tip}</span>
                        </div>
                        <p className="text-gray-600 text-sm">{item.details}</p>
                      </div>
                      <span className={`text-sm px-2 py-1 rounded ${
                        item.importance === 'קריטי' ? 'bg-red-100 text-red-700' :
                        item.importance === 'חיוני' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {item.importance}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך לגינון חכם */}
      <section id="smart-gardening" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מדריך לגינון חכם למניעת נזקי שורשים
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">עקרונות תכנון הגינה</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "מיקום נכון של עצים",
                      description: "שמירת מרחק מינימלי של 3 מטרים מקווי ביוב",
                      icon: "🌳"
                    },
                    {
                      title: "בחירת צמחים",
                      description: "העדפת צמחים בעלי מערכת שורשים שטחית",
                      icon: "🌱"
                    },
                    {
                      title: "חסמי שורשים",
                      description: "התקנת מחסומי שורשים מקצועיים סביב צנרת",
                      icon: "🛡️"
                    },
                    {
                      title: "תכנון השקיה",
                      description: "מערכת השקיה המרחיקה שורשים מאזורי צנרת",
                      icon: "💧"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-green-50 rounded-xl p-4 flex items-start gap-4"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">צמחים מומלצים</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      name: "לבנדר",
                      type: "שיח נמוך",
                      rootSystem: "שטחי",
                      icon: "🌿"
                    },
                    {
                      name: "רוזמרין",
                      type: "שיח בינוני",
                      rootSystem: "מרוכז",
                      icon: "🌿"
                    },
                    {
                      name: "מרווה",
                      type: "שיח נמוך",
                      rootSystem: "שטחי",
                      icon: "🌿"
                    },
                    {
                      name: "זית ננסי",
                      type: "עץ קטן",
                      rootSystem: "מבוקר",
                      icon: "🌳"
                    }
                  ].map((plant, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-green-50 p-4 rounded-xl"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{plant.icon}</span>
                        <h4 className="font-bold">{plant.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600">{plant.type}</p>
                      <p className="text-sm text-green-600">שורשים: {plant.rootSystem}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span>⚠️</span>
                  <span>צמחים להימנע מהם</span>
                </h4>
                <ul className="space-y-2">
                  {[
                    "פיקוס בנימינה - שורשים אגרסיביים",
                    "אקליפטוס - שורשים חודרניים",
                    "ערבה - שורשים מתפשטים",
                    "צפצפה - שורשים חזקים ועמוקים"
                  ].map((warning, index) => (
                    <li key={index} className="flex items-center gap-2 text-red-600">
                      <span>•</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך לבעלי בתים */}
      <section id="homeowners-guide" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            המדריך המקיף לבעלי בתים
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* תחזוקה שוטפת */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span>🔧</span>
                  תחזוקה שוטפת
                </h3>
                <ul className="space-y-3">
                  {[
                    "בדיקה חודשית של זרימת המים",
                    "ניקוי קבוע של תעלות ניקוז",
                    "בדיקת סימני רטיבות",
                    "תיעוד שינויים בזרימה"
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <span className="text-blue-500">✓</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* סימני אזהרה */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span>⚠️</span>
                  סימני אזהרה
                </h3>
                <ul className="space-y-3">
                  {[
                    "שקיעות פתאומיות בגינה",
                    "צמחייה ירוקה חריגה",
                    "ריחות ביוב חריגים",
                    "רעשים מהצנרת"
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-2 text-red-600"
                    >
                      <span>!</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* צעדים מומלצים */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span>📋</span>
                  צעדים מומלצים
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "תיעוד",
                      description: "שמירת היסטוריית טיפולים ובדיקות"
                    },
                    {
                      title: "ביטוח",
                      description: "וידוא כיסוי ביטוחי לנזקי צנרת"
                    },
                    {
                      title: "מיפוי",
                      description: "הכנת מפת צנרת הבית והחצר"
                    },
                    {
                      title: "תקציב",
                      description: "הקצאת תקציב לתחזוקה מונעת"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-blue-50 p-4 rounded-lg"
                    >
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* טיפים נוספים */}
          <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-2xl font-bold mb-4">טיפים מקצועיים לבעלי בתים</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  tip: "בצעו בדיקת מצלמה תקופתית",
                  icon: "📹"
                },
                {
                  tip: "שמרו על תיעוד צילומי של בעיות",
                  icon: "📸"
                },
                {
                  tip: "הכינו תכנית חירום למקרה של הצפה",
                  icon: "🚨"
                },
                {
                  tip: "שמרו על קשר עם אינסטלטור מקצועי",
                  icon: "👨‍🔧"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 p-4 rounded-xl flex items-center gap-3"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-gray-700">{item.tip}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 5: טכנולוגיה */}
      <section id="technology" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            הטכנולוגיה שלנו
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "מצלמת צנרת HD",
                description: "מצלמות באיכות גבוהה לאיתור מדויק",
                icon: "📹"
              },
              {
                title: "ציוד חיתוך מתקדם",
                description: "מכשור מתקדם לחיתוך שורשים",
                icon: "⚡"
              },
              {
                title: "ביובית חכמה",
                description: "ביובית עם מערכות שטיפה מתקדמות",
                icon: "🚛"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all relative overflow-hidden group"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.3 + index * 0.2 }}
                  className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"
                />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.4 + index * 0.2 }}
                  className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300"
                >
                  {item.icon}
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                  className="text-xl font-bold mb-2 relative z-10"
                >
                  {item.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
                  className="text-gray-600 relative z-10"
                >
                  {item.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* סקשן 6: יתרונות */}
      <section id="benefits" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            למה לבחור בנו?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה",
                icon: "🏆"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "⏰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "✅"
              },
              {
                title: "מחיר הוגן",
                description: "תמחור שקוף ללא הפתעות",
                icon: "💰"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  transition: { duration: 0.2 }
                }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all text-center relative overflow-hidden group"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1, rotate: [0, 15, 0] }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.3 + index * 0.1 }}
                  className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300"
                >
                  {item.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* סקשן 7: שאלות נפוצות */}
      <section id="faq" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-6">
            {[
              {
                question: "כמה זמן לוקח לטפל בסתימת שורשים?",
                answer: "משך הטיפול תלוי בחומרת הבעיה, אך בדרך כלל נע בין שעה לשלוש שעות."
              },
              {
                question: "האם הטיפול בשורשים יכול למנוע חדירה חוזרת?",
                answer: "כן, אנו משתמשים בחומרים מיוחדים שמונעים צמיחה חוזרת של שורשים למשך תקופה ארוכה."
              },
              {
                question: "האם הטיפול פוגע בעצים?",
                answer: "לא, הטיפול ממוקד בשורשים שבתוך הצנרת ואינו משפיע על בריאות העץ."
              },
              {
                question: "מה העלות של טיפול בסתימת שורשים?",
                answer: "העלות משתנה בהתאם לחומרת הבעיה והטיפול הנדרש. אנו מספקים הצעת מחיר מדויקת לאחר בדיקה."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-50 rounded-xl p-6 cursor-pointer transform transition-all hover:shadow-md"
              >
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="text-xl font-bold mb-3"
                >
                  {item.question}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="text-gray-600"
                >
                  {item.answer}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* סקשן 8: צור קשר */}
      <section id="contact" className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 md:p-8 text-white relative overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"
          />
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              צריכים עזרה עם סתימת שורשים?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-blue-100 mb-8"
            >
              צוות המומחים שלנו זמין 24/7 לכל בעיית שורשים בביוב. התקשרו עכשיו לייעוץ חינם!
            </motion.p>
            <motion.a
              href="tel:052-4516082"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-50 transition-colors relative overflow-hidden group"
            >
              <motion.div
                initial={{ x: "100%" }}
                whileHover={{ x: "-100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-blue-100/30 to-white/0"
              />
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              052-4516082
            </motion.a>
          </div>
        </motion.div>
      </section>
    </PlumberLayout>
  );
}
