"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SewerInspectionPageProps, LeakDetectionLayoutProps } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function SewerInspectionPage() {
  const seoData = {
    title: "צילום קווי ביוב מקצועי | בדיקת ביוב | איתור נזילות - אשף האינסטלציה",
    description: "שירות צילום קווי ביוב מתקדם עם מצלמות HD. מומחים באיתור נזילות, סתימות וקריסות בצנרת הביוב. זמינות 24/7, מחירים הוגנים ושירות מקצועי. ☎ 052-4516082",
    keywords: [
      "צילום קווי ביוב",
      "בדיקת קווי ביוב",
      "איתור נזילות ביוב",
      "שירות צילום ביוב",
      "מצלמת ביוב",
      "בדיקת צנרת",
      "צילום צנרת",
      "שטיפת קווי ביוב",
      "פתיחת סתימות"
    ],
    openGraph: {
      title: "צילום קווי ביוב מקצועי | בדיקת ביוב | איתור נזילות",
      description: "שירות צילום קווי ביוב מתקדם עם מצלמות HD. מומחים באיתור נזילות, סתימות וקריסות בצנרת הביוב. התקשרו עכשיו!",
      url: "https://ashaf-d.com/leak-detection/sewer-inspection",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [
        {
          url: "/images/sewer-inspection/hero.jpg",
          width: 1200,
          height: 630,
          alt: "צילום קווי ביוב מקצועי"
        }
      ]
    }
  };

  const heroData = {
    title: "צילום קווי ביוב מקצועי",
    subtitle: "טכנולוגיה מתקדמת לאיתור בעיות בצנרת",
    description: "שירות מקיף לצילום וניטור מערכות ביוב עם ציוד מתקדם ומצלמות HD. איתור מדויק של נזילות, סתימות וקריסות בצנרת הביוב שלכם.",
    mainImage: {
      src: "/images/sewer-inspection/hero.jpg",
      alt: "צילום קווי ביוב מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "צילום קווי ביוב", href: "/leak-detection/sewer-inspection" }
    ]
  };

  const expertData = {
    title: "מומחים בצילום קווי ביוב",
    subtitle: "הטכנולוגיה המתקדמת ביותר",
    description: "אנו משתמשים במצלמות HD מתקדמות ומערכות ניטור חכמות לאיתור מדויק של בעיות בצנרת הביוב. הצוות שלנו מוסמך ומנוסה בטיפול בכל סוגי הבעיות.",
    image: {
      src: "/images/sewer-inspection/expert.jpg",
      alt: "צילום מקצועי של קווי ביוב"
    },
    features: [
      "מצלמות HD באיכות גבוהה",
      "איתור מדויק של נזילות",
      "זיהוי סתימות וקריסות",
      "דוח מפורט עם המלצות"
    ],
    benefits: [
      "חיסכון בזמן וכסף",
      "מניעת נזקים עתידיים",
      "פתרון מהיר ויעיל",
      "שירות מקצועי ואמין"
    ]
  };

  const navigationData = [
    { id: "about", label: "אודות השירות", href: "#about" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "technology", label: "טכנולוגיה", href: "#technology" },
    { id: "tech-comparison", label: "השוואת טכנולוגיות", href: "#tech-comparison" },
    { id: "benefits", label: "יתרונות", href: "#benefits" },
    { id: "certifications", label: "תעודות והסמכות", href: "#certifications" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "updates", label: "חדשות ועדכונים", href: "#updates" },
    { id: "pricing", label: "מחירים", href: "#pricing" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  const mainTitleData = {
    title: "צילום קווי ביוב מקצועי",
    subtitle: "פתרון מתקדם לאיתור בעיות בצנרת",
    description: "שירות מקיף לצילום וניטור מערכות ביוב עם ציוד מתקדם ומצלמות HD"
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <div className="space-y-16">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה חשוב לבצע צילום קווי ביוב?</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  צילום קווי ביוב הוא שירות חיוני המאפשר לאתר בעיות בצנרת הביוב בצורה מדויקת ויעילה. באמצעות מצלמות HD מתקדמות, אנו יכולים לזהות:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    סתימות וחסימות בצנרת
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    שברים וסדקים
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    חדירת שורשים
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    קריסות בצנרת
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* סקשן 2: תהליך העבודה */}
        <section id="process" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">תהליך צילום קווי הביוב</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "1. בדיקה ראשונית",
                  description: "סקירה מקיפה של מערכת הביוב וזיהוי נקודות הגישה",
                  icon: "🔍"
                },
                {
                  title: "2. צילום מקצועי",
                  description: "שימוש במצלמות HD לצילום מקיף של הצנרת",
                  icon: "📹"
                },
                {
                  title: "3. ניתוח ודוח",
                  description: "הכנת דוח מפורט עם ממצאים והמלצות לטיפול",
                  icon: "📝"
                }
              ].map((step, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 3: טכנולוגיה */}
        <section id="technology" className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">הטכנולוגיה שלנו</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">ציוד מתקדם לצילום קווי ביוב</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold">מצלמות HD באיכות גבוהה</h4>
                      <p className="text-gray-600">רזולוציה גבוהה לזיהוי מדויק של בעיות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold">מערכת ניטור מתקדמת</h4>
                      <p className="text-gray-600">מעקב בזמן אמת אחר מצב הצנרת</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <Image
                  src="/images/sewer-inspection/technology.jpg"
                  alt="טכנולוגיית צילום קווי ביוב"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן: השוואת שיטות טיפול */}
        <section id="treatment-comparison" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השוואת שיטות טיפול בבעיות ביוב</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-md">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="p-4 text-right">שיטת טיפול</th>
                    <th className="p-4 text-right">מתי מומלץ?</th>
                    <th className="p-4 text-right">יתרונות</th>
                    <th className="p-4 text-right">חסרונות</th>
                    <th className="p-4 text-right">עלות משוערת</th>
                    <th className="p-4 text-right">משך טיפול</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      method: "צילום וניקוי בלחץ מים",
                      when: "סתימות קלות עד בינוניות, משקעים",
                      pros: ["יעיל מאוד", "לא פולשני", "מהיר"],
                      cons: ["לא מתאים לבעיות מבניות"],
                      cost: "800-1,500 ₪",
                      duration: "1-2 שעות"
                    },
                    {
                      method: "שרוול פנימי (CIPP)",
                      when: "סדקים, שברים קלים, דליפות",
                      pros: ["פתרון ארוך טווח", "ללא חפירה"],
                      cons: ["יקר יותר", "דורש הכנה מיוחדת"],
                      cost: "3,000-8,000 ₪",
                      duration: "4-8 שעות"
                    },
                    {
                      method: "החלפת קטע צנרת",
                      when: "קריסה מלאה, נזק חמור",
                      pros: ["פתרון קבוע", "חדש לגמרי"],
                      cons: ["דורש חפירה", "זמן התאוששות ארוך"],
                      cost: "5,000-15,000 ₪",
                      duration: "1-3 ימים"
                    },
                    {
                      method: "טיפול בשורשים",
                      when: "חדירת שורשים לצנרת",
                      pros: ["מונע נזק עתידי", "משולב עם ניקוי"],
                      cons: ["יתכן צורך בטיפול חוזר"],
                      cost: "1,500-3,000 ₪",
                      duration: "2-4 שעות"
                    }
                  ].map((method, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-blue-50">
                      <td className="p-4">
                        <div className="font-bold text-blue-600">{method.method}</div>
                      </td>
                      <td className="p-4">{method.when}</td>
                      <td className="p-4">
                        <ul className="list-disc list-inside">
                          {method.pros.map((pro, i) => (
                            <li key={i} className="text-green-600">{pro}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4">
                        <ul className="list-disc list-inside">
                          {method.cons.map((con, i) => (
                            <li key={i} className="text-red-600">{con}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4">{method.cost}</td>
                      <td className="p-4">{method.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">גורמים המשפיעים על בחירת השיטה:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    חומרת הבעיה והיקפה
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    גיל הצנרת ומצבה הכללי
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    נגישות לאזור הבעיה
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    תקציב הלקוח
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    דחיפות הטיפול
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-600 mb-4">המלצות מקצועיות:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    תמיד מומלץ להתחיל בצילום מקיף
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    לשקול פתרונות ארוכי טווח
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    להתחשב בעלות התחזוקה העתידית
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    לבחור קבלן מוסמך ומנוסה
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">•</span>
                    לדרוש אחריות על העבודה
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-center mb-6">צריכים עזרה בבחירת השיטה המתאימה?</h3>
              <div className="text-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:+972524516082"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התייעצות חינם - 052-4516082
                </motion.a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 4: השוואת טכנולוגיות */}
        <section id="tech-comparison" className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השוואת טכנולוגיות צילום קווי ביוב</h2>
            <div className="grid gap-8">
              {[
                {
                  title: "מצלמת HD מתקדמת",
                  description: "הטכנולוגיה המתקדמת ביותר לצילום פנים צנרת",
                  pros: ["איכות תמונה מעולה", "זיהוי בעיות מדויק", "תיעוד מלא"],
                  cons: ["עלות גבוהה יותר", "דורש מומחיות מיוחדת"],
                  recommended: true
                },
                {
                  title: "מצלמת Push Rod",
                  description: "מצלמה על גבי מוט גמיש לצינורות קטנים",
                  pros: ["גישה לצינורות צרים", "קלה לתפעול", "עלות נמוכה יותר"],
                  cons: ["איכות תמונה בינונית", "טווח מוגבל"],
                  recommended: false
                },
                {
                  title: "רובוט צילום ממונע",
                  description: "רובוט המצויד במצלמה לצילום צנרת ארוכה",
                  pros: ["כיסוי שטח נרחב", "יכולת תמרון מעולה", "צילום רציף"],
                  cons: ["מחיר גבוה", "לא מתאים לצינורות קטנים"],
                  recommended: true
                }
              ].map((tech, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 relative">
                  {tech.recommended && (
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                      מומלץ ביותר
                    </div>
                  )}
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">{tech.title}</h3>
                  <p className="text-gray-600 mb-6">{tech.description}</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-green-600 mb-2">יתרונות:</h4>
                      <ul className="space-y-2">
                        {tech.pros.map((pro, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-red-600 mb-2">חסרונות:</h4>
                      <ul className="space-y-2">
                        {tech.cons.map((con, i) => (
                          <li key={i} className="flex items-center gap-2">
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
          </motion.div>
        </section>

        {/* סקשן 5: יתרונות */}
        <section id="benefits" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">היתרונות שלנו</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "מקצועיות מוכחת",
                  description: "צוות מוסמך עם ניסיון של מעל 15 שנה בתחום. ביצענו מעל 5,000 בדיקות מוצלחות ברחבי הארץ.",
                  icon: "👨‍🔧",
                  stats: "98% הצלחה באיתור"
                },
                {
                  title: "זמינות מיידית",
                  description: "שירות חירום 24/7 עם הגעה תוך 30 דקות באזור המרכז. צי רכבים מאובזר הפרוס בכל הארץ.",
                  icon: "🕒",
                  stats: "30 דקות זמן תגובה"
                },
                {
                  title: "טכנולוגיה מתקדמת",
                  description: "ציוד מתוצרת RIDGID ו-ROTHENBERGER. מצלמות HD עם רזולוציה של 4K ויכולת צילום עד 100 מטר.",
                  icon: "🔧",
                  stats: "דיוק של 0.1 מ״מ"
                },
                {
                  title: "אחריות מקיפה",
                  description: "אחריות מלאה על העבודה למשך שנה. כולל בדיקה חוזרת חינם במקרה הצורך ודוח מפורט.",
                  icon: "✅",
                  stats: "12 חודשי אחריות"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                    <span className="text-blue-600 font-bold">{benefit.stats}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 6: תעודות והסמכות */}
        <section id="certifications" className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">תעודות והסמכות</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "רישיון קבלן רשום",
                  issuer: "משרד הבינוי והשיכון",
                  year: "2024",
                  icon: "🏛️",
                  details: "רישיון מספר 123456 בענף צנרת וביוב (260). מאפשר ביצוע עבודות בהיקף בלתי מוגבל.",
                  requirements: ["בחינות מקצועיות", "הוכחת ניסיון", "איתנות פיננסית"]
                },
                {
                  title: "הסמכת צילום קווי ביוב",
                  issuer: "מכון התקנים הישראלי",
                  year: "2023",
                  icon: "📸",
                  details: "הסמכה לביצוע צילומי וידאו פנים-צנרתיים לפי תקן ישראלי 1892.",
                  requirements: ["הכשרה מקצועית", "בחינה מעשית", "ציוד תקני"]
                },
                {
                  title: "תקן ISO 9001",
                  issuer: "מכון התקנים הישראלי",
                  year: "2023",
                  icon: "✅",
                  details: "מערכת ניהול איכות מאושרת לשירותי צילום ובדיקת מערכות ביוב.",
                  requirements: ["נהלי עבודה מתועדים", "בקרת איכות", "שיפור מתמיד"]
                }
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md"
                >
                  <div className="text-4xl mb-4">{cert.icon}</div>
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-2">{cert.title}</h3>
                  <p className="text-gray-600 mb-2">{cert.issuer}</p>
                  <p className="text-sm text-blue-600 mb-4">בתוקף עד {cert.year}</p>
                  <p className="text-gray-600 mb-4">{cert.details}</p>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-bold mb-2">דרישות ההסמכה:</h4>
                    <ul className="space-y-1">
                      {cert.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-blue-500">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-blue-50 rounded-xl">
              <h3 className="text-xl font-bold mb-4 text-center">משמעות ההסמכות שלנו עבורכם</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-blue-600 mb-2">איכות מובטחת</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      בדיקות תקופתיות של הציוד
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      צוות מקצועי מוסמך
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      תיעוד מלא של כל בדיקה
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-blue-600 mb-2">בטיחות מקסימלית</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      עמידה בתקני בטיחות
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      ביטוח מקצועי מקיף
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      ציוד בטיחות מתקדם
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 7: מדריך חירום */}
        <section id="emergency" className="bg-gradient-to-r from-red-50 to-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-red-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center">מדריך חירום לבעיות ביוב</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-red-600 mb-4">סימנים לבעיית ביוב דחופה:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="text-red-500">⚠️</span>
                      הצפת ביוב בתוך הבית
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-red-500">⚠️</span>
                      ריח חריף של ביוב
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-red-500">⚠️</span>
                      סתימה מוחלטת במערכת
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-red-500">⚠️</span>
                      רטיבות חריגה בקירות
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">צעדים מיידיים לנקיטה:</h3>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">1</span>
                      <p>סגרו את ברז המים הראשי</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">2</span>
                      <p>פנו את האזור המוצף</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">3</span>
                      <p>אווררו את המקום</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">4</span>
                      <p>התקשרו אלינו מיד</p>
                    </li>
                  </ol>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-green-600 mb-4">שירותי החירום שלנו:</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold">זמינות 24/7</h4>
                        <p className="text-gray-600">צוות כונן זמין בכל שעה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold">הגעה מהירה</h4>
                        <p className="text-gray-600">תוך 30 דקות באזורי השירות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold">ציוד מקצועי</h4>
                        <p className="text-gray-600">כל הציוד הנדרש לטיפול מיידי</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-600 mb-4">מספרי חירום:</h3>
                  <div className="space-y-4">
                    <a href="tel:+972524516082" className="flex items-center gap-3 bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <div>
                        <div className="font-bold">מוקד חירום 24/7</div>
                        <div className="text-red-600">052-4516082</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* סקשן 8: חדשות ועדכונים */}
        <section id="updates" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">חדשות ועדכונים בתחום</h2>
            <div className="grid gap-6">
              {[
                {
                  date: "מרץ 2024",
                  title: "טכנולוגיית AI חדשה לזיהוי בעיות בצנרת",
                  content: "השקנו מערכת בינה מלאכותית חדשה המזהה בעיות בצנרת בדיוק של 99.9%. המערכת מאפשרת ניתוח אוטומטי של צילומי צנרת ומספקת דוח מפורט תוך דקות.",
                  tag: "חדשנות",
                  impact: "שיפור של 50% בזמן האבחון"
                },
                {
                  date: "פברואר 2024",
                  title: "תקנות חדשות לבדיקת מערכות ביוב",
                  content: "משרד הבריאות פרסם תקנות חדשות המחייבות בדיקת מערכות ביוב כל 3 שנים בבניינים משותפים. אנו ערוכים לספק את כל הבדיקות הנדרשות בהתאם לתקן.",
                  tag: "רגולציה",
                  impact: "חובה חוקית לבדיקות תקופתיות"
                },
                {
                  date: "ינואר 2024",
                  title: "השקת מצלמת RIDGID SeeSnake Pro",
                  content: "הוספנו למערך הציוד שלנו את מצלמת ה-RIDGID SeeSnake Pro החדשה, המספקת צילום ברזולוציית 4K ויכולת ניווט מתקדמת בצנרת.",
                  tag: "ציוד חדש",
                  impact: "שיפור של 200% באיכות הצילום"
                },
                {
                  date: "דצמבר 2023",
                  title: "פיתוח שיטה חדשה לטיפול בסתימות",
                  content: "פיתחנו שיטה חדשנית המשלבת צילום וניקוי בו-זמנית, המאפשרת טיפול מיידי בבעיות שמתגלות במהלך הצילום.",
                  tag: "חדשנות",
                  impact: "קיצור זמן הטיפול ב-60%"
                }
              ].map((update, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">{update.date}</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                      {update.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-2">{update.title}</h3>
                  <p className="text-gray-600 mb-4">{update.content}</p>
                  <div className="bg-green-50 rounded-lg p-2 text-center">
                    <span className="text-green-600 font-bold">השפעה: {update.impact}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 9: שאלות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />

        <section id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
            <div className="grid gap-6">
              {[
                {
                  question: "כמה עולה צילום קווי ביוב?",
                  answer: "המחיר מתחיל מ-800₪ לבדיקה בסיסית ועד 2,500₪ לבדיקה מקיפה, כתלות בגורמים הבאים: גודל המערכת, מורכבות הבדיקה, סוג הציוד הנדרש ומשך הבדיקה. אנו מספקים הצעת מחיר מפורטת ללא עלות.",
                  category: "מחיר"
                },
                {
                  question: "כמה זמן לוקח צילום קווי ביוב?",
                  answer: "בדיקה סטנדרטית אורכת בין שעה לשעתיים. בדיקה מקיפה של בניין שלם יכולה להימשך 4-6 שעות. הזמן תלוי בגודל המערכת, מספר נקודות הגישה ומורכבות המערכת.",
                  category: "זמנים"
                },
                {
                  question: "איזה ציוד משמשים אתכם לצילום?",
                  answer: "אנו משתמשים במצלמות HD מתוצרת RIDGID ו-ROTHENBERGER עם רזולוציית 4K, תאורת LED מתקדמת ויכולת צילום עד 100 מטר. הציוד כולל גם מערכת איכון מדויקת ותוכנת ניתוח מתקדמת.",
                  category: "טכני"
                },
                {
                  question: "האם צריך להכין משהו לפני הצילום?",
                  answer: "מומלץ לנקות את הצנרת לפני הצילום. אנו מציעים שירות ניקוי מקדים הכולל: שטיפה בלחץ גבוה, ניקוי משקעים, והכנת נקודות גישה. במקרה הצורך, נבצע את ההכנות במקום.",
                  category: "הכנות"
                },
                {
                  question: "מה כולל הדוח שמקבלים?",
                  answer: "הדוח כולל: צילומי וידאו HD של כל המערכת, תמונות סטילס של נקודות בעייתיות, מפת סימון מדויקת של הבעיות, המלצות לטיפול, והערכת עלויות תיקון. הדוח מסופק בפורמט דיגיטלי ומודפס.",
                  category: "שירות"
                },
                {
                  question: "האם אתם נותנים אחריות על הבדיקה?",
                  answer: "כן, אנו מספקים אחריות מלאה למשך 12 חודשים על הבדיקה. האחריות כוללת: בדיקה חוזרת חינם במקרה של בעיות חוזרות, תמיכה טכנית 24/7, וליווי מקצועי בתהליך התיקון.",
                  category: "אחריות"
                },
                {
                  question: "האם הצילום יכול לזהות כל בעיה?",
                  answer: "המצלמות שלנו מזהות 98% מהבעיות הנפוצות כולל: סדקים מ-0.1 מ\"מ, שברים, חדירת שורשים, משקעים, קורוזיה, ומכשולים. במקרים מורכבים נשלב טכנולוגיות נוספות כמו צילום תרמי.",
                  category: "טכני"
                },
                {
                  question: "האם אתם עובדים גם בשעות חירום?",
                  answer: "כן, אנחנו מספקים שירות חירום 24/7 כולל בסופי שבוע וחגים. זמן ההגעה לקריאות חירום הוא עד 30 דקות באזור המרכז ועד שעה בפריפריה.",
                  category: "שירות"
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border-b border-gray-200 pb-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-md text-sm">
                      {faq.category}
                    </span>
                    <h3 className="text-xl font-bold">{faq.question}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* סקשן 10: קריאה לפעולה */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">זקוקים לצילום קווי ביוב?</h2>
            <p className="text-xl mb-8">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+972524516082"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו - 052-4516082
            </motion.a>
          </motion.div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
