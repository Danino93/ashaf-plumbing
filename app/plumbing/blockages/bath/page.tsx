"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ServiceInfo, CityInfo, PageMetadata, LeakDetectionLayoutProps } from '@/lib/metadata/types';
import { createServiceSchema } from '@/lib/metadata/schemas';

export default function BathBlockagePage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'bath-blockage',
    name: "פתיחת סתימה באמבטיה",
    description: "שירות מקצועי לפתיחת סתימות באמבטיה עם זמינות 24/7, הגעה מהירה ואחריות מלאה",
    shortDescription: "פתיחת סתימות באמבטיה באופן מקצועי",
    features: [
      "צוות מקצועי ומנוסה",
      "ציוד מתקדם לאיתור ופתיחת סתימות",
      "שירות מהיר ואדיב",
      "מחירים הוגנים",
      "אחריות על כל עבודה"
    ],
    benefits: [
      "הגעה מהירה תוך 30 דקות",
      "זמינות 24/7",
      "שירות מקצועי ואמין",
      "מחירים ללא תחרות",
      "אחריות מלאה"
    ],
    equipment: [
      "קפיץ אינסטלציה חשמלי",
      "מצלמת צנרת",
      "ציוד לחץ מים מתקדם",
      "כלים מקצועיים"
    ],
    images: [{
      url: "/images/bath-blockage-service.jpg",
      width: 1200,
      height: 630,
      alt: "שירות פתיחת סתימות באמבטיה"
    }],
    relatedServices: ['shower-blockage', 'sink-blockage', 'toilet-blockage'],
    priceRange: "₪₪-₪₪₪"
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'haifa',
    name: "חיפה והקריות",
    nameInEnglish: "Haifa",
    region: "חיפה",
    description: "שירותי אינסטלציה מקצועיים באזור חיפה והקריות",
    coordinates: {
      latitude: 32.794044,
      longitude: 34.989571
    },
    neighborhoods: ["הדר", "כרמל", "נווה שאנן", "קריית חיים"],
    nearbyAreas: ["קריות", "טירת כרמל", "נשר"]
  };

  // SEO Data
  const seoData = {
    title: "פתיחת סתימה באמבטיה | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות באמבטיה ✓ זמינות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ צוות מקצועי ומנוסה ✓ אחריות מלאה על כל עבודה",
    keywords: [
      "פתיחת סתימה באמבטיה",
      "שחרור סתימה באמבטיה",
      "אינסטלטור מקצועי",
      "פתיחת סתימות",
      "תיקון סתימה באמבטיה",
      "שירותי אינסטלציה"
    ],
    openGraph: {
      title: "פתיחת סתימה באמבטיה - שירות מקצועי 24/7",
      description: "צריכים לפתוח סתימה באמבטיה? אשף האינסטלציה מספק שירות מקצועי 24/7 עם הגעה מהירה והתחייבות למחיר הוגן. התקשרו עכשיו!",
      url: "https://ashaf-d.com/plumbing/blockages/bath",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [{
        url: "/images/bath-blockage-hero.jpg",
        width: 1920,
        height: 1080,
        alt: "פתיחת סתימה באמבטיה - שירות מקצועי"
      }]
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/blockages/bath",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "פתיחת סתימה באמבטיה",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מתמחה בפתיחת סתימות באמבטיה באופן מקצועי, מהיר ויסודי. אנחנו מגיעים תוך 30 דקות עם כל הציוד הנדרש.",
    mainImage: {
      src: "/images/bath-blockage-hero.jpg",
      alt: "שירות פתיחת סתימות באמבטיה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "פתיחת סתימות", href: "/plumbing/blockages" },
      { label: "פתיחת סתימה באמבטיה", href: "/plumbing/blockages/bath" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לפתיחת סתימות באמבטיה",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בידע, בניסיון ובטכנולוגיה המתקדמת ביותר לטיפול בכל סוגי הסתימות באמבטיה",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מטפל בסתימה באמבטיה"
    },
    features: [
      "צוות מקצועי ומנוסה",
      "ציוד מתקדם לאיתור ופתיחת סתימות",
      "שירות מהיר ואדיב",
      "מחירים הוגנים",
      "אחריות על כל עבודה"
    ],
    benefits: [
      "הגעה מהירה תוך 30 דקות",
      "זמינות 24/7",
      "שירות מקצועי ואמין",
      "מחירים ללא תחרות",
      "אחריות מלאה"
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "symptoms", label: "סימנים לסתימה", href: "#symptoms" },
    { id: "causes", label: "סיבות נפוצות", href: "#causes" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "pricing", label: "השוואת מחירים", href: "#pricing" },
    { id: "diy", label: "מדריך DIY", href: "#diy" },
    { id: "materials", label: "מדריך חומרים", href: "#materials" },
    { id: "methods", label: "השוואת שיטות", href: "#methods" },
    { id: "prevention", label: "מניעת סתימות", href: "#prevention" },
    { id: "advantages", label: "למה אנחנו?", href: "#advantages" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "testimonials", label: "המלצות", href: "#testimonials" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירות מקצועי לפתיחת סתימות באמבטיה",
    subtitle: "פתרון מהיר ויעיל",
    description: "אנחנו מספקים שירות מקצועי לפתיחת סתימות באמבטיה, עם צוות מיומן וציוד מתקדם. הגעה מהירה תוך 30 דקות, מחירים הוגנים ואחריות מלאה על העבודה."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן הדף */}
      <div className="space-y-12">
        {/* סקשן 1: סימנים לסתימה באמבטיה */}
        <section id="symptoms" className="bg-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              סימנים לסתימה באמבטיה - איך לזהות את הבעיה?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">סימנים ראשוניים</h3>
                  <div className="space-y-4">
                    {[
                      {
                        symptom: "ניקוז איטי של המים",
                        description: "המים נשארים באמבטיה זמן רב לאחר המקלחת ומתנקזים לאט",
                        severity: "קלה",
                        action: "מומלץ לטפל בהקדם למניעת החמרה",
                        icon: "💧"
                      },
                      {
                        symptom: "הצטברות מים עומדים",
                        description: "המים מצטברים במהלך המקלחת ומגיעים לגובה הקרסוליים",
                        severity: "בינונית",
                        action: "דרוש טיפול מקצועי בקרוב",
                        icon: "🌊"
                      },
                      {
                        symptom: "בועות אוויר בניקוז",
                        description: "בועות עולות מהניקוז בזמן הזרמת מים או במקלחת",
                        severity: "קלה-בינונית",
                        action: "סימן לחסימה חלקית שדורשת בדיקה",
                        icon: "🫧"
                      }
                    ].map((item, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{item.icon}</span>
                          <div>
                            <h4 className="font-bold">{item.symptom}</h4>
                            <span className={`text-sm px-2 py-1 rounded ${
                              item.severity === "קלה" ? "bg-green-100 text-green-700" :
                              item.severity === "בינונית" ? "bg-yellow-100 text-yellow-700" :
                              "bg-red-100 text-red-700"
                            }`}>
                              חומרה: {item.severity}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-3">{item.description}</p>
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <span className="font-bold text-blue-700">המלצה: </span>
                          <span className="text-blue-600">{item.action}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-red-600 mb-4">סימנים מתקדמים - דורשים טיפול מיידי</h3>
                  <div className="space-y-4">
                    {[
                      {
                        symptom: "ריחות רעים מהניקוז",
                        description: "ריח ביוב או עובש חזק שעולה מהניקוז גם כשלא משתמשים באמבטיה",
                        risk: "סכנה בריאותית מחיידקים ועובש",
                        action: "יש להזמין אינסטלטור בדחיפות",
                        icon: "🦠"
                      },
                      {
                        symptom: "רעשי בעבוע חזקים",
                        description: "קולות חזקים של בעבוע ושאיבה מהניקוז בזמן השימוש",
                        risk: "סימן לבעיה במערכת האוורור של הצנרת",
                        action: "נדרשת בדיקה מקצועית של המערכת",
                        icon: "🔊"
                      },
                      {
                        symptom: "הצפות ונזילות",
                        description: "מים עולים על גדותיהם או מחלחלים לקומה מתחת",
                        risk: "נזק לרכוש ולמבנה, סכנת התחשמלות",
                        action: "להפסיק את השימוש ולהזמין שירות חירום",
                        icon: "⚠️"
                      }
                    ].map((item, index) => (
                      <div key={index} className="bg-red-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{item.icon}</span>
                          <h4 className="font-bold">{item.symptom}</h4>
                        </div>
                        <p className="text-gray-600 mb-3">{item.description}</p>
                        <div className="bg-red-100 p-3 rounded-lg mb-2">
                          <span className="font-bold text-red-700">סיכון: </span>
                          <span className="text-red-600">{item.risk}</span>
                        </div>
                        <div className="bg-yellow-100 p-3 rounded-lg">
                          <span className="font-bold text-yellow-700">פעולה נדרשת: </span>
                          <span className="text-yellow-600">{item.action}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-100">
                  <h3 className="text-lg font-bold text-yellow-800 mb-4">⚠️ חשוב לדעת</h3>
                  <ul className="space-y-3">
                    {[
                      "ככל שמטפלים בבעיה מוקדם יותר, כך הטיפול פשוט וזול יותר",
                      "סימנים קלים יכולים להתפתח במהירות לבעיות חמורות",
                      "בעיות חוזרות מצביעות על בעיה מערכתית שדורשת טיפול שורש",
                      "מומלץ לתעד את תדירות הסימנים ומתי הם מופיעים"
                    ].map((tip, index) => (
                      <li key={index} className="flex items-start gap-2 text-yellow-900">
                        <span className="font-bold mt-1">!</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 2: הסיבות הנפוצות לסתימות */}
        <section id="causes" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              הסיבות הנפוצות לסתימות באמבטיה
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">סיבות שכיחות</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "הצטברות שיער",
                        description: "הגורם המוביל לסתימות באמבטיה. שיער מצטבר ויוצר רשת צפופה שלוכדת לכלוך נוסף",
                        severity: "גבוהה",
                        prevention: "שימוש במסנן שיער, ניקוי קבוע של המסנן",
                        icon: "💇‍♂️"
                      },
                      {
                        title: "משקעי סבון ושמפו",
                        description: "שאריות של מוצרי רחצה מתקשות ויוצרות שכבת משקעים שמצטברת עם הזמן",
                        severity: "בינונית",
                        prevention: "שטיפה במים חמים אחרי המקלחת, שימוש בחומרי ניקוי מונעי משקעים",
                        icon: "🧴"
                      },
                      {
                        title: "אבנית והצטברויות מינרלים",
                        description: "במים קשים, מינרלים מצטברים על דפנות הצנרת ומצמצמים את קוטר המעבר",
                        severity: "גבוהה",
                        prevention: "התקנת מרכך מים, טיפול תקופתי נגד אבנית",
                        icon: "🪨"
                      },
                      {
                        title: "חול ולכלוך",
                        description: "שאריות חול, אדמה ולכלוך שנכנסים למערכת הניקוז, במיוחד אחרי ביקור בים או גינה",
                        severity: "בינונית",
                        prevention: "שטיפת רגליים לפני הכניסה לאמבטיה, שימוש במסנן",
                        icon: "🏖️"
                      }
                    ].map((cause, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{cause.icon}</span>
                          <div>
                            <h4 className="font-bold">{cause.title}</h4>
                            <span className={`text-sm px-2 py-1 rounded ${
                              cause.severity === "גבוהה" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                            }`}>
                              רמת חומרה: {cause.severity}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-3">{cause.description}</p>
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <span className="font-bold text-blue-700">מניעה: </span>
                          <span className="text-blue-600">{cause.prevention}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">סיבות מבניות ומורכבות</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "בעיות בשיפוע הצנרת",
                        description: "שיפוע לא תקין או שינויים במבנה הצנרת שמקשים על זרימת המים",
                        solution: "בדיקה מקצועית ותיקון השיפוע",
                        warning: "דורש התערבות של איש מקצוע",
                        icon: "📐"
                      },
                      {
                        title: "צנרת ישנה ופגומה",
                        description: "סדקים, חלודה או בלאי בצנרת שגורמים להצטברות לכלוך",
                        solution: "החלפת קטעי צנרת פגומים",
                        warning: "עלול להוביל לנזקי רטיבות",
                        icon: "🔧"
                      },
                      {
                        title: "חפצים זרים",
                        description: "חפצים שנפלו לניקוז כמו צעצועים, תכשיטים או כלי רחצה",
                        solution: "שימוש במצלמת צנרת לאיתור ושליפה",
                        warning: "עלול לגרום לסתימה מלאה",
                        icon: "🎯"
                      }
                    ].map((cause, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{cause.icon}</span>
                          <h4 className="font-bold">{cause.title}</h4>
                        </div>
                        <p className="text-gray-600 mb-3">{cause.description}</p>
                        <div className="bg-green-50 p-3 rounded-lg mb-2">
                          <span className="font-bold text-green-700">פתרון: </span>
                          <span className="text-green-600">{cause.solution}</span>
                        </div>
                        <div className="bg-red-50 p-3 rounded-lg">
                          <span className="font-bold text-red-700">⚠️ </span>
                          <span className="text-red-600">{cause.warning}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-100">
                  <h3 className="text-lg font-bold text-yellow-800 mb-4">⚠️ חשוב לדעת</h3>
                  <ul className="space-y-3">
                    {[
                      "סתימות יכולות להיות תוצאה של מספר גורמים במקביל",
                      "ככל שמטפלים בסתימה מוקדם יותר, כך קל יותר לפתור אותה",
                      "סתימות חוזרות עלולות להצביע על בעיה מבנית בצנרת",
                      "חשוב להימנע משימוש בחומרים כימיים חריפים שעלולים לפגוע בצנרת"
                    ].map((tip, index) => (
                      <li key={index} className="flex items-start gap-2 text-yellow-900">
                        <span className="font-bold mt-1">!</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 3: פתרונות מקצועיים */}
        <section id="solutions" className="bg-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              הפתרונות המקצועיים שלנו
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">טכנולוגיות מתקדמות</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "מצלמת צנרת HD",
                        description: "מצלמה מתקדמת לאיתור מדויק של הסתימה ומיקומה",
                        benefits: ["איתור מדויק של הבעיה", "תיעוד מצב הצנרת", "חיסכון בזמן ועלויות"],
                        icon: "📹"
                      },
                      {
                        title: "קפיץ אינסטלציה חשמלי",
                        description: "מכשיר חשמלי מתקדם לפתיחת סתימות עמוקות ועקשניות",
                        benefits: ["יעיל לסתימות קשות", "מגיע לעומק הצנרת", "לא פוגע בצינורות"],
                        icon: "⚡"
                      },
                      {
                        title: "לחץ מים מבוקר",
                        description: "מערכת לחץ מים מתקדמת עם בקרת עוצמה חכמה",
                        benefits: ["ניקוי יסודי", "בטוח לצנרת", "מתאים לכל סוגי הסתימות"],
                        icon: "💧"
                      }
                    ].map((tech, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{tech.icon}</span>
                          <h4 className="font-bold">{tech.title}</h4>
                        </div>
                        <p className="text-gray-600 mb-3">{tech.description}</p>
                        <div className="space-y-2">
                          {tech.benefits.map((benefit, i) => (
                            <div key={i} className="flex items-center gap-2 text-blue-600">
                              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">תהליך הטיפול המקצועי</h3>
                  <div className="space-y-4">
                    {[
                      {
                        stage: "אבחון מקצועי",
                        description: "בדיקה מקיפה של הסתימה והגורמים לה",
                        steps: ["צילום וידאו של הצנרת", "בדיקת מצב כללי", "איתור מוקד הבעיה"],
                        icon: "🔍"
                      },
                      {
                        stage: "בחירת פתרון מותאם",
                        description: "התאמת הטכנולוגיה המתאימה ביותר לסוג הסתימה",
                        steps: ["ניתוח ממצאי הבדיקה", "בחירת כלים וציוד", "תכנון תהליך העבודה"],
                        icon: "⚙️"
                      },
                      {
                        stage: "טיפול ובקרה",
                        description: "ביצוע העבודה ובדיקת איכות התוצאה",
                        steps: ["פתיחת הסתימה", "ניקוי יסודי", "בדיקת זרימה"],
                        icon: "✅"
                      }
                    ].map((stage, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{stage.icon}</span>
                          <div>
                            <h4 className="font-bold">{stage.stage}</h4>
                            <p className="text-sm text-gray-600">{stage.description}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {stage.steps.map((step, i) => (
                            <div key={i} className="flex items-center gap-2 text-gray-700">
                              <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm">
                                {i + 1}
                              </span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-lg font-bold text-blue-800 mb-4">💡 יתרונות הטיפול המקצועי</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      {
                        title: "פתרון מהיר",
                        description: "חיסכון בזמן ומניעת נזקים נוספים"
                      },
                      {
                        title: "איכות מובטחת",
                        description: "שימוש בציוד מקצועי ומתקדם"
                      },
                      {
                        title: "אחריות מלאה",
                        description: "ביטחון מלא בתוצאות הטיפול"
                      },
                      {
                        title: "מניעה לעתיד",
                        description: "המלצות למניעת סתימות חוזרות"
                      }
                    ].map((advantage, index) => (
                      <div key={index} className="bg-white rounded-lg p-3 shadow-sm">
                        <h4 className="font-bold text-blue-600 mb-1">{advantage.title}</h4>
                        <p className="text-sm text-gray-600">{advantage.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
        <section id="pricing" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              השוואת מחירים - פתיחת סתימות באמבטיה
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-md">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 py-3 text-right">סוג הטיפול</th>
                    <th className="px-4 py-3 text-center">מחיר ממוצע</th>
                    <th className="px-4 py-3 text-center">משך טיפול</th>
                    <th className="px-4 py-3 text-center">כולל</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      type: "טיפול בסיסי",
                      price: "200-300 ₪",
                      duration: "30-60 דקות",
                      includes: "פתיחת סתימה קלה, ניקוי בסיסי"
                    },
                    {
                      type: "טיפול מקיף",
                      price: "400-600 ₪",
                      duration: "1-2 שעות",
                      includes: "פתיחת סתימה, ניקוי יסודי, בדיקת מערכת"
                    },
                    {
                      type: "טיפול מתקדם",
                      price: "800-1200 ₪",
                      duration: "2-3 שעות",
                      includes: "פתיחת סתימה קשה, צילום וידאו, ניקוי מקיף"
                    },
                    {
                      type: "חבילת תחזוקה שנתית",
                      price: "1500-2000 ₪",
                      duration: "4 ביקורים",
                      includes: "טיפול מונע, ניקוי תקופתי, אחריות שנתית"
                    }
                  ].map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                      <td className="px-4 py-3 font-medium">{item.type}</td>
                      <td className="px-4 py-3 text-center">{item.price}</td>
                      <td className="px-4 py-3 text-center">{item.duration}</td>
                      <td className="px-4 py-3 text-right">{item.includes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              * המחירים הם להערכה בלבד ועשויים להשתנות בהתאם למורכבות העבודה
            </div>
          </motion.div>
        </section>

        {/* סקשן חדש: מדריך DIY */}
        <section id="diy" className="bg-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              מדריך DIY - מתי כדאי לנסות לבד ומתי להזמין איש מקצוע?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-blue-600 mb-4">מתי כדאי לנסות לבד?</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "סתימה קלה",
                      description: "כאשר המים עדיין מתנקזים, אך לאט",
                      steps: [
                        "שימוש בפומפה ביתית",
                        "ניקוי שיער גלוי מהניקוז",
                        "שטיפה במים רותחים"
                      ]
                    },
                    {
                      title: "תחזוקה שוטפת",
                      description: "פעולות מניעה פשוטות",
                      steps: [
                        "ניקוי תקופתי של המסנן",
                        "שימוש במונע סתימות טבעי",
                        "הסרת שיער באופן קבוע"
                      ]
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-600 mb-2">{item.description}</p>
                      <ul className="space-y-2">
                        {item.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-600 mb-4">מתי חייבים להזמין איש מקצוע?</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "סתימה חמורה",
                      description: "המים לא מתנקזים כלל",
                      reasons: [
                        "סיכון להצפה",
                        "אפשרות לנזק לצנרת",
                        "צורך בציוד מקצועי"
                      ]
                    },
                    {
                      title: "בעיות חוזרות",
                      description: "סתימות שחוזרות על עצמן",
                      reasons: [
                        "בעיה מבנית בצנרת",
                        "צורך בפתרון שורש",
                        "דרוש אבחון מקצועי"
                      ]
                    },
                    {
                      title: "ריחות חריגים",
                      description: "ריח ביוב או עובש",
                      reasons: [
                        "אפשרות לבעיה בביוב",
                        "סכנה בריאותית",
                        "דרוש טיפול מקיף"
                      ]
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-600 mb-2">{item.description}</p>
                      <ul className="space-y-2">
                        {item.reasons.map((reason, reasonIndex) => (
                          <li key={reasonIndex} className="flex items-center gap-2">
                            <span className="text-red-500">⚠️</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 font-bold">⚠️ אזהרה חשובה</p>
              <p className="text-gray-600">
                לעולם אין להשתמש בחומרים כימיים חריפים או לנסות לפרק את הצנרת ללא ידע מקצועי. 
                פעולות אלו עלולות לגרום נזק חמור למערכת האינסטלציה ולסכן את בטיחותכם.
              </p>
            </div>
          </motion.div>
        </section>

        {/* סקשן חדש: מדריך חומרים */}
        <section id="materials" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              מדריך חומרים - איך לטפל בסתימות באמבטיה
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 grid gap-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">חומרים מומלצים</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      {
                        name: "חומר אנזימטי טבעי",
                        description: "מפרק שומנים ושאריות אורגניות",
                        pros: ["ידידותי לסביבה", "בטוח לשימוש", "יעיל לטווח ארוך"],
                        cons: ["פועל לאט יותר", "יקר יחסית"],
                        icon: "🌱"
                      },
                      {
                        name: "תמיסת מלח ומים רותחים",
                        description: "פתרון טבעי לסתימות קלות",
                        pros: ["זול", "זמין", "בטוח לצנרת"],
                        cons: ["מוגבל בהשפעתו", "לא יעיל לסתימות קשות"],
                        icon: "🧂"
                      },
                      {
                        name: "חומר מקצועי לפתיחת סתימות",
                        description: "לשימוש על ידי אנשי מקצוע בלבד",
                        pros: ["יעיל מאוד", "פועל מהר", "מתאים לסתימות קשות"],
                        cons: ["יקר", "מסוכן לשימוש ביתי", "עלול להזיק לצנרת"],
                        icon: "⚗️"
                      },
                      {
                        name: "תערובת סודה לשתייה וחומץ",
                        description: "פתרון ביתי יעיל",
                        pros: ["זול", "טבעי", "בטוח לשימוש"],
                        cons: ["יעילות מוגבלת", "דורש סבלנות"],
                        icon: "🧪"
                      }
                    ].map((material, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{material.icon}</span>
                          <h4 className="font-bold">{material.name}</h4>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{material.description}</p>
                        <div className="space-y-2">
                          <div>
                            <span className="text-green-600 font-bold text-sm">יתרונות:</span>
                            <ul className="text-sm">
                              {material.pros.map((pro, i) => (
                                <li key={i} className="flex items-center gap-1">
                                  <span className="text-green-500">✓</span>
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span className="text-red-600 font-bold text-sm">חסרונות:</span>
                            <ul className="text-sm">
                              {material.cons.map((con, i) => (
                                <li key={i} className="flex items-center gap-1">
                                  <span className="text-red-500">✗</span>
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-100">
                  <h3 className="text-lg font-bold text-yellow-800 mb-4">⚠️ אזהרות שימוש בחומרים</h3>
                  <ul className="space-y-3">
                    {[
                      "לעולם אין לערבב חומרי ניקוי שונים",
                      "יש להשתמש בכפפות וציוד מגן",
                      "חובה לאוורר את החדר היטב",
                      "לשמור הרחק מהישג ידם של ילדים",
                      "לקרוא היטב את הוראות היצרן"
                    ].map((warning, index) => (
                      <li key={index} className="flex items-start gap-2 text-yellow-900">
                        <span className="font-bold mt-1">!</span>
                        <span>{warning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-lg font-bold text-blue-800 mb-4">💡 טיפים מקצועיים</h3>
                  <ul className="space-y-3">
                    {[
                      "התחילו תמיד עם הפתרון העדין ביותר",
                      "המתינו מספיק זמן בין טיפול לטיפול",
                      "שטפו היטב במים חמים אחרי כל טיפול",
                      "במקרה של ספק - התייעצו עם מקצוען"
                    ].map((tip, index) => (
                      <li key={index} className="flex items-start gap-2 text-blue-900">
                        <span>•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן חדש: השוואת שיטות */}
        <section id="methods" className="bg-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              השוואת שיטות לפתיחת סתימות באמבטיה
            </h2>
            <div className="space-y-8">
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-xl shadow-md">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="px-4 py-3 text-right">שיטה</th>
                      <th className="px-4 py-3 text-center">יעילות</th>
                      <th className="px-4 py-3 text-center">מחיר</th>
                      <th className="px-4 py-3 text-center">זמן טיפול</th>
                      <th className="px-4 py-3 text-center">מתאים ל</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        method: "פומפת לחץ ידנית",
                        efficiency: "בינונית",
                        price: "נמוך",
                        time: "10-20 דקות",
                        suitableFor: "סתימות קלות"
                      },
                      {
                        method: "קפיץ אינסטלציה",
                        efficiency: "גבוהה",
                        price: "בינוני",
                        time: "20-40 דקות",
                        suitableFor: "סתימות עמוקות"
                      },
                      {
                        method: "לחץ מים מקצועי",
                        efficiency: "גבוהה מאוד",
                        price: "גבוה",
                        time: "30-60 דקות",
                        suitableFor: "כל סוגי הסתימות"
                      },
                      {
                        method: "חומרים כימיים",
                        efficiency: "משתנה",
                        price: "נמוך-בינוני",
                        time: "1-24 שעות",
                        suitableFor: "סתימות קלות-בינוניות"
                      },
                      {
                        method: "פירוק והרכבה",
                        efficiency: "גבוהה מאוד",
                        price: "גבוה",
                        time: "1-2 שעות",
                        suitableFor: "סתימות קשות במיוחד"
                      }
                    ].map((method, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                        <td className="px-4 py-3 font-medium">{method.method}</td>
                        <td className="px-4 py-3 text-center">{method.efficiency}</td>
                        <td className="px-4 py-3 text-center">{method.price}</td>
                        <td className="px-4 py-3 text-center">{method.time}</td>
                        <td className="px-4 py-3 text-center">{method.suitableFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-xl p-6 border border-green-100">
                  <h3 className="text-lg font-bold text-green-800 mb-4">✓ שיטות מומלצות לפי סוג הסתימה</h3>
                  <div className="space-y-4">
                    {[
                      {
                        type: "סתימת שיער",
                        methods: ["קפיץ אינסטלציה", "פומפת לחץ", "חומרים אנזימטיים"]
                      },
                      {
                        type: "סתימת סבון ומשקעים",
                        methods: ["חומרים כימיים", "לחץ מים חם", "ניקוי מכני"]
                      },
                      {
                        type: "סתימה עמוקה",
                        methods: ["לחץ מים מקצועי", "צילום וניקוי", "פירוק והרכבה"]
                      }
                    ].map((item, index) => (
                      <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                        <h4 className="font-bold mb-2">{item.type}</h4>
                        <ul className="space-y-1">
                          {item.methods.map((method, mIndex) => (
                            <li key={mIndex} className="flex items-center gap-2 text-sm">
                              <span className="text-green-500">✓</span>
                              {method}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                    <h3 className="text-lg font-bold text-blue-800 mb-4">💡 גורמים לבחירת השיטה</h3>
                    <ul className="space-y-3">
                      {[
                        "חומרת הסתימה ומיקומה",
                        "תקציב זמין",
                        "דחיפות הטיפול",
                        "סוג הצנרת וגילה",
                        "נגישות לאזור הסתימה"
                      ].map((factor, index) => (
                        <li key={index} className="flex items-start gap-2 text-blue-900">
                          <span>•</span>
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-100">
                    <h3 className="text-lg font-bold text-yellow-800 mb-4">⚠️ שיקולים חשובים</h3>
                    <ul className="space-y-3">
                      {[
                        "השפעה על הצנרת לטווח ארוך",
                        "בטיחות השימוש בשיטה",
                        "יעילות מול עלות",
                        "זמן התיקון הנדרש"
                      ].map((consideration, index) => (
                        <li key={index} className="flex items-start gap-2 text-yellow-900">
                          <span>!</span>
                          <span>{consideration}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 4: מניעת סתימות */}
        <section id="prevention" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              טיפים למניעת סתימות באמבטיה
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {[
                  "התקנת מסנן שיער איכותי",
                  "ניקוי המסנן באופן קבוע",
                  "הימנעות מהשלכת פסולת לניקוז",
                  "שטיפה במים חמים באופן קבוע",
                  "תחזוקה מונעת תקופתית"
                ].map((tip, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                    <span className="text-blue-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <Image
                  src="/images/prevention-tips.jpg"
                  alt="טיפים למניעת סתימות באמבטיה"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 5: יתרונות השירות */}
        <section id="advantages" className="bg-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              למה לבחור בשירות שלנו?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "זמינות 24/7",
                  description: "שירות זמין בכל שעות היממה, כולל שבתות וחגים",
                  icon: "⏰"
                },
                {
                  title: "הגעה מהירה",
                  description: "הגעה תוך 30 דקות לכל מקום בחיפה והקריות",
                  icon: "🚗"
                },
                {
                  title: "מחיר הוגן",
                  description: "מחירים תחרותיים ושקיפות מלאה מול הלקוח",
                  icon: "💰"
                },
                {
                  title: "צוות מקצועי",
                  description: "אינסטלטורים מוסמכים עם ניסיון רב",
                  icon: "👨‍🔧"
                },
                {
                  title: "ציוד מתקדם",
                  description: "שימוש בטכנולוגיה החדישה ביותר",
                  icon: "🔧"
                },
                {
                  title: "אחריות מלאה",
                  description: "אחריות על כל עבודה שמבוצעת",
                  icon: "✅"
                }
              ].map((advantage, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-4 hover:bg-blue-100 transition-colors">
                  <div className="text-3xl mb-2">{advantage.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        <section id="faq" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              שאלות נפוצות
            </h2>
            <div className="space-y-4">
              {[
                {
                  question: "כמה זמן לוקח לפתוח סתימה באמבטיה?",
                  answer: "ברוב המקרים, פתיחת סתימה באמבטיה אורכת בין 30-60 דקות, תלוי בחומרת הסתימה ומיקומה."
                },
                {
                  question: "האם אתם נותנים אחריות על העבודה?",
                  answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה שמבוצעת."
                },
                {
                  question: "מה המחיר לפתיחת סתימה באמבטיה?",
                  answer: "המחיר משתנה בהתאם לסוג הסתימה וחומרתה. אנחנו מציעים הצעת מחיר מדויקת לאחר בדיקה ראשונית."
                },
                {
                  question: "האם אתם עובדים בשבת?",
                  answer: "כן, אנחנו מספקים שירות 24/7, כולל שבתות וחגים."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section id="testimonials" className="bg-white rounded-2xl p-6 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              מה הלקוחות שלנו אומרים?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "דני כהן",
                  rating: 5,
                  review: "שירות מעולה ומקצועי! הגיעו תוך 20 דקות ופתרו את הבעיה במהירות.",
                  date: "לפני שבוע"
                },
                {
                  name: "מירי לוי",
                  rating: 5,
                  review: "מחיר הוגן ושירות אדיב. ממליצה בחום!",
                  date: "לפני חודש"
                },
                {
                  name: "יוסי אברהם",
                  rating: 5,
                  review: "מקצוענים אמיתיים. פתרו סתימה שהייתה לי באמבטיה כבר שנה.",
                  date: "לפני חודשיים"
                }
              ].map((review, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-2">{review.review}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold">{review.name}</span>
                    <span className="text-gray-500">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section id="contact" className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              יש לכם סתימה באמבטיה?
            </h2>
            <p className="text-xl mb-6">
              אל תחכו! צרו קשר עכשיו ונגיע תוך 30 דקות
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                חייגו עכשיו
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/972524516082"
                className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z"/>
                </svg>
                שלחו הודעה
              </motion.a>
            </div>
          </motion.div>
        </section>
      </div>
    </PlumberLayout>
  );
}
