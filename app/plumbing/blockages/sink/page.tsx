"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function SinkBlockagePage() {
  // SEO Data
  const seoData = {
    title: "פתיחת סתימה בכיור | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות בכיור במטבח ובאמבטיה. זמינות 24/7, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה. צוות מקצועי ומיומן עם ניסיון רב בפתיחת סתימות.",
    keywords: ["פתיחת סתימה בכיור", "פתיחת סתימות", "שחרור סתימה בכיור", "אינסטלטור מקצועי", "פתיחת סתימה במטבח", "שירותי אינסטלציה", "סתימה בכיור המטבח", "פתיחת סתימות בכיור אמבטיה"],
    openGraph: {
      title: "פתיחת סתימה בכיור | שירות מקצועי ומהיר",
      description: "שירות מקצועי לפתיחת סתימות בכיור. זמינות 24/7, הגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה.",
      url: "https://ashaf-inst.co.il/plumbing/blockages/sink",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "פתיחת סתימה בכיור - אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות בכיור במטבח ובאמבטיה. זמינות 24/7, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה.",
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
      name: "שירותי פתיחת סתימות בכיור",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "פתיחת סתימה בכיור מטבח",
            description: "שירות מקצועי לפתיחת סתימות בכיור המטבח כולל ניקוי יסודי של הצנרת"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "פתיחת סתימה בכיור אמבטיה",
            description: "טיפול מקצועי בסתימות בכיור האמבטיה וניקוי מערכת הניקוז"
          }
        }
      ]
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "180",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "פתיחת סתימה בכיור",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות מקצועי ומיומן עם ניסיון של שנים בפתיחת סתימות. הגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה.",
    mainImage: {
      src: "/images/sink-blockage.jpg",
      alt: "פתיחת סתימה בכיור על ידי אינסטלטור מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "פתיחת סתימות", href: "/plumbing/blockages" },
      { label: "פתיחת סתימה בכיור", href: "/plumbing/blockages/sink" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לפתיחת סתימות",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר לפתיחת סתימות בכיור",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מטפל בסתימה בכיור"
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
        value: "30",
        label: "דקות הגעה",
        icon: "🚗"
      }
    ],
    features: [
      {
        title: "צוות מקצועי",
        description: "אינסטלטורים מוסמכים עם ניסיון רב בפתיחת סתימות"
      },
      {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיה החדישה ביותר לאיתור ופתיחת סתימות"
      },
      {
        title: "שירות אמין",
        description: "אחריות מלאה על כל עבודה ומחירים הוגנים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "symptoms", label: "סימנים לסתימה", href: "#symptoms" },
    { id: "blockage-types", label: "סוגי סתימות", href: "#blockage-types" },
    { id: "treatment-comparison", label: "השוואת שיטות", href: "#treatment-comparison" },
    { id: "step-by-step", label: "מדריך צעד אחר צעד", href: "#step-by-step" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "prevention", label: "מניעת סתימות", href: "#prevention" },
    { id: "pricing", label: "מחירון", href: "#pricing" },
    { id: "additional-services", label: "שירותים משלימים", href: "#additional-services" },
    { id: "emergency-guide", label: "מדריך חירום", href: "#emergency-guide" },
    { id: "safety-guide", label: "מדריך בטיחות", href: "#safety-guide" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתיחת סתימה בכיור - שירות מקצועי ומהיר",
    subtitle: "מומחים בפתיחת סתימות",
    description: "אנחנו מספקים שירות מקצועי לפתיחת סתימות בכיור, עם צוות מיומן וציוד מתקדם. אנחנו מתחייבים להגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה."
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
        {/* סימנים לסתימה בכיור */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="symptoms"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            סימנים לסתימה בכיור
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "ניקוז איטי",
                description: "המים מתנקזים לאט מהכיור ונשארים עומדים",
                icon: "🌊"
              },
              {
                title: "ריחות רעים",
                description: "ריחות לא נעימים עולים מהכיור",
                icon: "👃"
              },
              {
                title: "רעשים מוזרים",
                description: "קולות בעבוע ורעשים חריגים בזמן הניקוז",
                icon: "🔊"
              },
              {
                title: "הצפה",
                description: "מים עולים בכיור בזמן השימוש",
                icon: "💧"
              }
            ].map((symptom, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl"
              >
                <span className="text-2xl">{symptom.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{symptom.title}</h3>
                  <p className="text-gray-600">{symptom.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* סוגי סתימות נפוצות בכיור */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          id="blockage-types"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            סוגי סתימות נפוצות בכיור
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "סתימת שומן",
                description: "נוצרת מהצטברות שומנים ושמנים שהתקשו בצנרת. נפוצה במיוחד בכיורי מטבח.",
                icon: "🍳",
                solution: "טיפול באמצעות חומרים מפרקי שומן וניקוי בלחץ מים חם"
              },
              {
                title: "סתימת שיער",
                description: "שכיחה בכיורי אמבטיה ומקלחת. נוצרת מהצטברות שיער וסבון.",
                icon: "💇‍♂️",
                solution: "שימוש בקפיץ מיוחד ומכשיר שאיבה"
              },
              {
                title: "סתימת אבנית",
                description: "הצטברות של משקעי סידן ומינרלים בצנרת שמצמצמת את קוטר הצינור.",
                icon: "🪨",
                solution: "טיפול כימי מיוחד להסרת אבנית"
              },
              {
                title: "סתימת חול ולכלוך",
                description: "נפוצה באזורי בנייה או לאחר שיפוצים. יכולה לגרום לסתימות קשות.",
                icon: "🏗️",
                solution: "ניקוי מכני ושטיפה בלחץ"
              },
              {
                title: "סתימה משולבת",
                description: "שילוב של מספר גורמים שיצרו סתימה מורכבת.",
                icon: "🔄",
                solution: "טיפול משולב הכולל מספר שיטות"
              },
              {
                title: "סתימת חפצים זרים",
                description: "חפצים שנפלו לכיור וגרמו לסתימה (תכשיטים, צעצועים וכו').",
                icon: "💍",
                solution: "שימוש במצלמת אינסטלציה ואחזור מקצועי"
              }
            ].map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <h3 className="font-bold text-xl text-gray-900">{type.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>פתרון מומלץ:</strong> {type.solution}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* השוואת שיטות טיפול */}
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="treatment-comparison"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            השוואת שיטות טיפול
          </motion.h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right border">שיטת טיפול</th>
                  <th className="p-4 text-right border">יתרונות</th>
                  <th className="p-4 text-right border">חסרונות</th>
                  <th className="p-4 text-right border">מתאים במיוחד ל</th>
                  <th className="p-4 text-right border">משך טיפול ממוצע</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    method: "קפיץ אינסטלציה",
                    pros: ["יעיל לסתימות עמוקות", "לא פוגע בצנרת", "מחיר סביר"],
                    cons: ["דורש מיומנות", "לא מתאים לכל סוגי הסתימות"],
                    bestFor: "סתימות שיער וחפצים זרים",
                    duration: "30-45 דקות"
                  },
                  {
                    method: "לחץ מים",
                    pros: ["ניקוי יסודי", "מנקה את כל הצינור", "ידידותי לסביבה"],
                    cons: ["עלול להיות יקר", "דורש ציוד מיוחד"],
                    bestFor: "סתימות שומן וחול",
                    duration: "45-60 דקות"
                  },
                  {
                    method: "טיפול כימי",
                    pros: ["מהיר", "יעיל לשומנים", "זול יחסית"],
                    cons: ["עלול לפגוע בצנרת", "לא ידידותי לסביבה"],
                    bestFor: "סתימות קלות של שומן",
                    duration: "15-30 דקות"
                  },
                  {
                    method: "משאבת ואקום",
                    pros: ["יעיל לסתימות שטחיות", "בטוח לצנרת", "מהיר"],
                    cons: ["לא יעיל לסתימות עמוקות"],
                    bestFor: "סתימות בכיור עצמו",
                    duration: "15-20 דקות"
                  }
                ].map((method, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border hover:bg-gray-50"
                  >
                    <td className="p-4 border font-bold">{method.method}</td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        {method.pros.map((pro, i) => (
                          <li key={i} className="text-green-600">{pro}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        {method.cons.map((con, i) => (
                          <li key={i} className="text-red-600">{con}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 border">{method.bestFor}</td>
                    <td className="p-4 border">{method.duration}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* מדריך צעד אחר צעד */}
        <motion.section
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="step-by-step"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            תהליך הטיפול בסתימה - צעד אחר צעד
          </motion.h2>
          <div className="space-y-6">
            {[
              {
                step: 1,
                title: "יצירת קשר והערכה ראשונית",
                description: "קבלת פרטים על הסתימה וקביעת דחיפות הטיפול",
                icon: "📞",
                details: ["תיאור הבעיה", "מיקום מדויק", "זמן התחלת הבעיה", "דחיפות הטיפול"]
              },
              {
                step: 2,
                title: "הגעה מהירה לבית הלקוח",
                description: "הגעה תוך 30 דקות עם כל הציוד הנדרש",
                icon: "🚗",
                details: ["אישור הגעה", "הערכת זמן מדויקת", "הגעה עם ציוד מקצועי"]
              },
              {
                step: 3,
                title: "אבחון מקצועי",
                description: "בדיקה מקיפה של הסתימה וקביעת שיטת הטיפול",
                icon: "🔍",
                details: ["בדיקת סוג הסתימה", "מיקום מדויק", "בחירת שיטת טיפול", "הערכת עלות"]
              },
              {
                step: 4,
                title: "ביצוע העבודה",
                description: "טיפול מקצועי בסתימה בשיטה המתאימה ביותר",
                icon: "🔧",
                details: ["שימוש בציוד מתקדם", "עבודה נקייה", "טיפול שורש בבעיה"]
              },
              {
                step: 5,
                title: "בדיקה וניקיון",
                description: "וידוא שהסתימה נפתחה וניקיון אזור העבודה",
                icon: "✅",
                details: ["בדיקת זרימה", "ניקיון השטח", "הסבר ללקוח"]
              },
              {
                step: 6,
                title: "אחריות ומעקב",
                description: "מתן אחריות על העבודה והמלצות למניעת סתימות עתידיות",
                icon: "📝",
                details: ["תעודת אחריות", "טיפים למניעה", "מעקב אחרי שביעות רצון"]
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 items-start bg-blue-50 rounded-xl p-6"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {step.step}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{step.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {step.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* פתרונות מקצועיים */}
        <motion.section
          initial={{ opacity: 0, rotateX: 45 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="solutions"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            הפתרונות המקצועיים שלנו
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                {
                  title: "קפיץ אינסטלציה מקצועי",
                  description: "שימוש בקפיץ מיוחד לפתיחת סתימות עמוקות",
                  icon: "🔧"
                },
                {
                  title: "לחץ מים גבוה",
                  description: "שימוש במכשיר לחץ מים מתקדם לניקוי יסודי",
                  icon: "💨"
                },
                {
                  title: "מצלמת אינסטלציה",
                  description: "איתור מדויק של מיקום הסתימה ומקורה",
                  icon: "📹"
                }
              ].map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <span className="text-2xl">{solution.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{solution.title}</h3>
                    <p className="text-gray-600">{solution.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="/images/professional-tools.jpg"
                alt="כלי עבודה מקצועיים לפתיחת סתימות"
                width={500}
                height={400}
                className="object-cover"
              />
            </div>
          </div>
        </motion.section>

        {/* מניעת סתימות */}
        <motion.section
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="prevention"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            טיפים למניעת סתימות
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "התקנת מסננת",
                description: "שימוש במסננת איכותית למניעת כניסת שאריות מזון",
                icon: "🥄"
              },
              {
                title: "ניקוי תקופתי",
                description: "ביצוע ניקוי מונע אחת לחודש",
                icon: "🧹"
              },
              {
                title: "שימוש נכון",
                description: "הימנעות מהשלכת שמנים ושאריות מזון",
                icon: "✋"
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-blue-50 rounded-xl"
              >
                <span className="text-4xl mb-4 inline-block">{tip.icon}</span>
                <h3 className="font-bold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* מחירון דינמי */}
        <motion.section
          initial={{ opacity: 0, y: 50, rotateY: 45 }}
          whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="pricing"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            מחירון שירותי פתיחת סתימות
          </motion.h2>
          <div className="space-y-8">
            {/* טבלת מחירים */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right border">סוג השירות</th>
                    <th className="p-4 text-right border">מחיר התחלתי</th>
                    <th className="p-4 text-right border">משך זמן ממוצע</th>
                    <th className="p-4 text-right border">כולל</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      service: "פתיחת סתימה בסיסית",
                      price: "₪200",
                      duration: "30-45 דקות",
                      includes: ["שימוש בקפיץ", "ניקוי ראשוני", "בדיקת זרימה"]
                    },
                    {
                      service: "טיפול בסתימה עמוקה",
                      price: "₪350",
                      duration: "45-60 דקות",
                      includes: ["שימוש במכשור מתקדם", "ניקוי יסודי", "בדיקת מצלמה"]
                    },
                    {
                      service: "טיפול משולב",
                      price: "₪450",
                      duration: "60-90 דקות",
                      includes: ["שילוב מספר שיטות", "ניקוי מקיף", "טיפול מונע"]
                    }
                  ].map((item, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="border hover:bg-gray-50"
                    >
                      <td className="p-4 border font-bold">{item.service}</td>
                      <td className="p-4 border text-blue-600 font-bold">{item.price}</td>
                      <td className="p-4 border">{item.duration}</td>
                      <td className="p-4 border">
                        <ul className="list-disc list-inside">
                          {item.includes.map((include, i) => (
                            <li key={i} className="text-gray-600">{include}</li>
                          ))}
                        </ul>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* חבילות מיוחדות */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "חבילת חירום 24/7",
                  price: "תוספת ₪100",
                  features: ["זמינות מיידית", "הגעה תוך 30 דקות", "עדיפות בתור"],
                  icon: "🚨"
                },
                {
                  title: "חבילת מניעה שנתית",
                  price: "₪899 לשנה",
                  features: ["4 ביקורות שנתיות", "טיפול מונע", "הנחה על שירותים נוספים"],
                  icon: "🔄"
                },
                {
                  title: "חבילה עסקית",
                  price: "לפי הצעת מחיר",
                  features: ["מותאם לעסקים", "חוזה שירות שנתי", "תעדוף קריאות"],
                  icon: "💼"
                }
              ].map((servicePackage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="text-center mb-4">
                    <span className="text-4xl mb-2 inline-block">{servicePackage.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900">{servicePackage.title}</h3>
                    <p className="text-blue-600 font-bold mt-2">{servicePackage.price}</p>
                  </div>
                  <ul className="space-y-2">
                    {servicePackage.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* שירותים משלימים */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9, rotateZ: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotateZ: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="additional-services"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            שירותים משלימים
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "החלפת צנרת",
                description: "החלפת צנרת ישנה או פגומה בצנרת חדשה ואיכותית",
                icon: "🔄",
                benefits: ["מניעת סתימות עתידיות", "שיפור זרימת המים", "חיסכון בטווח הארוך"],
                price: "לפי הערכה"
              },
              {
                title: "שטיפת קווים",
                description: "ניקוי יסודי של מערכת הצנרת בלחץ מים גבוה",
                icon: "💨",
                benefits: ["הסרת משקעים", "שיפור היגיינה", "מניעת ריחות"],
                price: "החל מ-₪450"
              },
              {
                title: "צילום צנרת",
                description: "בדיקת מצב הצנרת באמצעות מצלמה מתקדמת",
                icon: "📹",
                benefits: ["איתור בעיות נסתרות", "תיעוד מצב הצנרת", "המלצות מקצועיות"],
                price: "החל מ-₪350"
              },
              {
                title: "טיפול באבנית",
                description: "הסרת אבנית והתקנת מערכות למניעת הצטברות",
                icon: "🪨",
                benefits: ["שיפור זרימה", "הגנה על מכשירי חשמל", "חיסכון באנרגיה"],
                price: "החל מ-₪300"
              },
              {
                title: "איטום נזילות",
                description: "איתור וטיפול בנזילות בצנרת הכיור והברזים",
                icon: "💧",
                benefits: ["מניעת נזקי רטיבות", "חיסכון במים", "שמירה על הרכוש"],
                price: "החל מ-₪200"
              },
              {
                title: "התקנת אביזרי מניעה",
                description: "התקנת מסננים ואביזרים למניעת סתימות",
                icon: "🔧",
                benefits: ["הגנה ארוכת טווח", "תחזוקה פשוטה", "חיסכון בעלויות"],
                price: "החל מ-₪150"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl">{service.icon}</span>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">{service.title}</h3>
                    <p className="text-blue-600 font-medium">{service.price}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="space-y-2">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* מדריך חירום */}
        <motion.section
          initial={{ opacity: 0, x: -50, rotateY: -45 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="emergency-guide"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            מדריך חירום לטיפול בסתימה
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚠️</span>
                  פעולות מיידיות לביצוע
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "הפסקת שימוש",
                      description: "הפסיקו מיד את השימוש בכיור למניעת הצפה",
                      icon: "🚫"
                    },
                    {
                      title: "סגירת ברז ראשי",
                      description: "במקרה של חשש להצפה, סגרו את ברז המים הראשי",
                      icon: "🔧"
                    },
                    {
                      title: "ניקוי שאריות",
                      description: "הוציאו שאריות נראות לעין מהכיור",
                      icon: "🧹"
                    },
                    {
                      title: "איוורור",
                      description: "פתחו חלונות לאוורור במקרה של ריחות חזקים",
                      icon: "🪟"
                    }
                  ].map((action, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-2xl">{action.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-900">{action.title}</h4>
                        <p className="text-gray-600">{action.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  פעולות שאין לבצע
                </h3>
                <ul className="space-y-3">
                  {[
                    "שימוש בחומרים כימיים חזקים ללא ידע מקצועי",
                    "ניסיון לפרק את הסיפון ללא כלים מתאימים",
                    "שימוש בלחץ מים גבוה באופן עצמאי",
                    "ערבוב של חומרי ניקוי שונים"
                  ].map((dont, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-2 text-red-600"
                    >
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {dont}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📱</span>
                  יצירת קשר מיידי
                </h3>
                <div className="space-y-4">
                  <motion.a
                    href="tel:052-4516082"
                    className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    חייגו עכשיו - שירות 24/7
                  </motion.a>
                  <div className="text-gray-600">
                    <p className="mb-2">✓ הגעה תוך 30 דקות</p>
                    <p className="mb-2">✓ זמין 24/7 כולל שבתות וחגים</p>
                    <p>✓ טיפול מקצועי ומהיר</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  טיפים מועילים עד להגעת האינסטלטור
                </h3>
                <ul className="space-y-3">
                  {[
                    "הכינו דלי וסמרטוטים למקרה של הצפה",
                    "צלמו את הסתימה והנזק לתיעוד",
                    "פנו חפצים רגישים למים מהאזור",
                    "רשמו מתי התחילה הבעיה ומה קדם לה"
                  ].map((tip, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-2 text-blue-600"
                    >
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {tip}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* מדריך בטיחות */}
        <motion.section
          initial={{ opacity: 0, y: 50, rotateX: -45 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="safety-guide"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            מדריך בטיחות לטיפול בסתימות
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "ציוד מגן אישי",
                description: "הנחיות לשימוש בציוד מגן בזמן טיפול בסתימות",
                items: [
                  "כפפות גומי עמידות",
                  "משקפי מגן",
                  "מסיכת פנים",
                  "נעליים סגורות"
                ],
                icon: "🧤"
              },
              {
                title: "אזהרות חומרים כימיים",
                description: "כללי בטיחות לשימוש בחומרי ניקוי",
                items: [
                  "קראו את הוראות היצרן",
                  "אין לערבב חומרים",
                  "אחסון במקום בטוח",
                  "שימוש באזור מאוורר"
                ],
                icon: "⚗️"
              },
              {
                title: "בטיחות חשמל",
                description: "הנחיות בטיחות בנוגע לחשמל",
                items: [
                  "הרחקת מכשירי חשמל",
                  "ניתוק חשמל באזור רטוב",
                  "שימוש בכלים מבודדים",
                  "זהירות ממים וחשמל"
                ],
                icon: "⚡"
              },
              {
                title: "היגיינה אישית",
                description: "שמירה על היגיינה בזמן ואחרי הטיפול",
                items: [
                  "שטיפת ידיים יסודית",
                  "החלפת בגדים מלוכלכים",
                  "חיטוי אזור העבודה",
                  "שימוש בחומרי חיטוי"
                ],
                icon: "🧼"
              },
              {
                title: "מניעת החלקה",
                description: "הנחיות למניעת החלקה באזור רטוב",
                items: [
                  "ייבוש מיידי של שלוליות",
                  "שימוש בשטיחונים מונעי החלקה",
                  "סימון אזורים רטובים",
                  "נעליים מונעות החלקה"
                ],
                icon: "👞"
              },
              {
                title: "איכות הסביבה",
                description: "שמירה על הסביבה בזמן הטיפול",
                items: [
                  "פינוי פסולת כראוי",
                  "שימוש בחומרים ידידותיים",
                  "מניעת זיהום מים",
                  "מיחזור אריזות"
                ],
                icon: "🌱"
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{category.icon}</span>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">{category.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* שאלות נפוצות */}
        <motion.section
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="faq"
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            שאלות נפוצות
          </motion.h2>
          <div className="space-y-4">
            {[
              {
                question: "כמה זמן לוקח לפתוח סתימה בכיור?",
                answer: "ברוב המקרים, פתיחת סתימה בכיור אורכת בין 30-60 דקות, תלוי בחומרת הסתימה ומיקומה."
              },
              {
                question: "האם יש אחריות על העבודה?",
                answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים."
              },
              {
                question: "מה העלות של פתיחת סתימה?",
                answer: "העלות משתנה בהתאם לסוג הסתימה וחומרתה. אנחנו תמיד נותנים הצעת מחיר מראש."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-4 bg-gray-50 rounded-xl"
              >
                <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </PlumberLayout>
  );
}
