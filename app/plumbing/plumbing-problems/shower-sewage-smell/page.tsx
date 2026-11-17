"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function ShowerSewageSmellPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "shower-sewage-smell",
    name: "טיפול בריח ביוב במקלחת",
    description: "שירות מקצועי לטיפול בריחות ביוב במקלחת, כולל איתור מקור הריח, תיקון הבעיה ומניעת הישנותה",
    shortDescription: "שירות מקצועי 24/7 לטיפול בריח ביוב במקלחת",
    features: [
      "איתור מקור הריח במהירות",
      "שימוש בטכנולוגיות מתקדמות",
      "פתרון מקצועי ויסודי",
      "אחריות מלאה על העבודה"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מניעת נזקים עתידיים",
      "שקט נפשי מלא"
    ],
    priceRange: "₪₪₪",
    images: [
      {
        url: "/images/shower-sewage-smell.jpg",
        alt: "טיפול בריח ביוב במקלחת",
        width: 800,
        height: 600
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "ריח ביוב במקלחת? פתרון מקצועי מיידי | אשף האינסטלציה",
    description: "מתמודדים עם ריח ביוב במקלחת? שירות מקצועי 24/7 לטיפול בריחות ביוב, איתור מקור הריח ופתרון מהיר. מחירים הוגנים ✓ שירות מיידי ✓ אחריות מלאה ✓",
    keywords: ["ריח ביוב במקלחת", "ריח רע במקלחת", "ריח ביוב בחדר אמבטיה", "פתרון לריח ביוב", "אינסטלטור מומחה", "תיקון ריח ביוב", "סתימה בביוב מקלחת", "ריח רע מהניקוז"],
    openGraph: {
      title: "פתרון מקצועי לריח ביוב במקלחת | שירות 24/7",
      description: "סובלים מריח ביוב במקלחת? צוות המומחים שלנו יאתר את מקור הריח ויטפל בבעיה באופן מיידי. שירות מקצועי 24/7 עם אחריות מלאה.",
      url: "https://ashaf-d.com/plumbing/plumbing-problems/shower-sewage-smell",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/shower-sewage-smell.jpg",
          width: 800,
          height: 600,
          alt: "טיפול בריח ביוב במקלחת"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Hero Section Data
  const heroData: HeroData = {
    title: "פתרון מקצועי לריח ביוב במקלחת",
    subtitle: "שירות מקצועי 24/7",
    description: "סובלים מריח ביוב במקלחת? צוות המומחים שלנו יגיע תוך 30 דקות עם ציוד מתקדם לאיתור ופתרון הבעיה. אחריות מלאה על כל עבודה!",
    mainImage: {
      src: "/images/shower-sewage-smell-hero.jpg",
      alt: "טיפול מקצועי בריח ביוב במקלחת"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "ריח ביוב במקלחת", href: "/plumbing/plumbing-problems/shower-sewage-smell" }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים לטיפול בריחות ביוב",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בידע וניסיון רב בטיפול בכל סוגי בעיות ריח הביוב במקלחת",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מטפל בבעיות ריח ביוב"
    },
    features: [
      "איתור מקור הבעיה במהירות",
      "שימוש בטכנולוגיות מתקדמות",
      "זמינות 24/7",
      "אחריות מלאה על העבודה"
    ],
    benefits: [
      "פתרון מהיר ויעיל",
      "מניעת נזקים עתידיים",
      "שירות מקצועי ואדיב",
      "מחירים הוגנים"
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    { id: "symptoms", label: "סימנים לבעיה", href: "#symptoms" },
    { id: "causes", label: "גורמים נפוצים", href: "#causes" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "comparison", label: "השוואת פתרונות", href: "#comparison" },
    { id: "cleaning-guide", label: "מדריך חומרי ניקוי", href: "#cleaning-guide" },
    { id: "safety", label: "אזהרות בטיחות", href: "#safety" },
    { id: "prevention", label: "טיפים למניעה", href: "#prevention" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "advantages", label: "למה לבחור בנו", href: "#advantages" },
    { id: "success-stories", label: "סיפורי הצלחה", href: "#success-stories" },
    { id: "homeowners", label: "מדריך לבעלי בתים", href: "#homeowners" },
    { id: "seasonal", label: "מדריך עונתי", href: "#seasonal" }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "פתרון מקצועי לריח ביוב במקלחת",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים פתרון מקיף לבעיות ריח ביוב במקלחת, כולל איתור מקור הריח, תיקון מקצועי ומתן המלצות למניעת הישנות הבעיה"
  };

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 1, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const staggerChildren = {
    initial: { opacity: 1 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  const slideIn = {
    initial: { opacity: 1, x: -20 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const scaleIn = {
    initial: { opacity: 1, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  // Main Content Sections
  const MainContent = () => (
    <div className="space-y-12">
      {/* Section 1: סימנים לבעיה */}
      <motion.section {...fadeInUp} id="symptoms" className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סימנים לבעיית ריח ביוב במקלחת</h2>
        <motion.div {...staggerChildren} className="grid md:grid-cols-2 gap-8">
          {/* סימנים ראשוניים */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                <span className="p-2 bg-blue-100 rounded-lg">🔍</span>
                סימנים ראשוניים
              </h3>
              <ul className="space-y-3">
                {[
                  {
                    symptom: "ריח ביוב קל",
                    description: "בעיקר בשעות הבוקר או אחרי שהמקלחת לא בשימוש",
                    severity: "קלה"
                  },
                  {
                    symptom: "בועות קטנות במים",
                    description: "מופיעות כשהמים זורמים בכיור או במקלחת",
                    severity: "קלה"
                  },
                  {
                    symptom: "ניקוז איטי",
                    description: "המים מתנקזים לאט יותר מהרגיל",
                    severity: "קלה"
                  }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 bg-blue-50 p-3 rounded-lg">
                    <span className="text-blue-500 mt-1">⚠️</span>
                    <div>
                      <span className="font-bold">{item.symptom}</span>
                      <p className="text-sm text-gray-600">{item.description}</p>
                      <span className="text-xs text-blue-600">חומרה: {item.severity}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                <span className="p-2 bg-red-100 rounded-lg">⚡</span>
                סימנים מתקדמים
              </h3>
              <ul className="space-y-3">
                {[
                  {
                    symptom: "ריח ביוב חזק ומתמשך",
                    description: "ריח שנשאר גם אחרי אוורור ממושך",
                    severity: "גבוהה",
                    action: "דורש טיפול מיידי"
                  },
                  {
                    symptom: "רעשים מזדמנים",
                    description: "בולבול או רעשי גרגור בזמן ניקוז המים",
                    severity: "גבוהה",
                    action: "יש לבדוק את מערכת האוורור"
                  },
                  {
                    symptom: "הצפות קלות",
                    description: "מים עולים מהניקוז בזמן שימוש במים במקום אחר בבית",
                    severity: "גבוהה",
                    action: "דורש בדיקת מערכת הניקוז"
                  }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 bg-red-50 p-3 rounded-lg">
                    <span className="text-red-500 mt-1">🚨</span>
                    <div>
                      <span className="font-bold">{item.symptom}</span>
                      <p className="text-sm text-gray-600">{item.description}</p>
                      <div className="flex gap-2 mt-1">
                        <span className="text-xs text-red-600">חומרה: {item.severity}</span>
                        <span className="text-xs text-red-600">{item.action}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* מידע נוסף וטיפים */}
          <div className="space-y-6">
            <div className="bg-gray-50 p-5 rounded-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="p-2 bg-gray-200 rounded-lg">💡</span>
                איך לזהות את חומרת הבעיה
              </h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-green-600 mb-2">חומרה קלה</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• ריח קל שנעלם עם אוורור</li>
                    <li>• ניקוז תקין ברוב הזמן</li>
                    <li>• אין רעשים חריגים</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-yellow-600 mb-2">חומרה בינונית</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• ריח מתמשך שחוזר</li>
                    <li>• ניקוז איטי לעיתים</li>
                    <li>• רעשים מזדמנים</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-bold text-red-600 mb-2">חומרה גבוהה</h4>
                  <ul className="text-sm space-y-1 text-gray-600">
                    <li>• ריח חזק וקבוע</li>
                    <li>• בעיות ניקוז תכופות</li>
                    <li>• רעשים קבועים מהצנרת</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* תיבת אזהרה */}
            <div className="bg-red-100 border-2 border-red-200 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-red-800 font-bold mb-2">
                <span className="text-2xl">⚠️</span>
                <span>חשוב לדעת!</span>
              </div>
              <p className="text-gray-700 text-sm">
                ריח ביוב במקלחת עלול להעיד על בעיה חמורה במערכת האינסטלציה. אל תזניחו את הסימנים הראשוניים - טיפול מוקדם ימנע נזק גדול יותר ועלויות מיותרות.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Section 2: גורמים נפוצים */}
      <motion.section {...fadeInUp} id="causes" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">הגורמים הנפוצים לריח ביוב במקלחת</h2>
        <motion.div {...staggerChildren} className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "סתימה בצנרת",
              description: "הצטברות של שיער, סבון ולכלוך",
              icon: "🚿"
            },
            {
              title: "בעיות אוורור",
              description: "מערכת אוורור לא תקינה בצנרת",
              icon: "💨"
            },
            {
              title: "נזק לצנרת",
              description: "סדקים או שברים בצינורות",
              icon: "🔧"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <motion.div
                initial={{ scale: 1 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.2 + 0.3 }}
                className="text-3xl mb-2"
              >
                {item.icon}
              </motion.div>
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Section 3: פתרונות מקצועיים */}
      <motion.section {...fadeInUp} id="solutions" className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הפתרונות המקצועיים שלנו</h2>
        
        {/* פתרונות לפי רמת חומרה */}
        <div className="space-y-8">
          {/* חומרה קלה */}
          <div className="bg-gradient-to-r from-green-50 to-white p-6 rounded-xl">
            <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-green-100 rounded-lg">🔍</span>
              פתרונות לבעיות קלות
            </h3>
            <motion.div {...staggerChildren} className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "ניקוי מקצועי של הסיפון",
                  description: "פירוק וניקוי יסודי של הסיפון והצנרת הקרובה",
                  duration: "30-60 דקות",
                  price: "₪200-400",
                  includes: [
                    "פירוק והרכבה מחדש",
                    "ניקוי מכני מקצועי",
                    "בדיקת אטימות"
                  ],
                  icon: "🔧"
                },
                {
                  title: "טיפול באיטום בסיסי",
                  description: "חידוש אטמים ובדיקת חיבורים",
                  duration: "30-45 דקות",
                  price: "₪150-300",
                  includes: [
                    "החלפת אטמים",
                    "הידוק חיבורים",
                    "בדיקת תקינות"
                  ],
                  icon: "🔩"
                }
              ].map((solution, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{solution.icon}</span>
                    <div>
                      <h4 className="font-bold text-green-700">{solution.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{solution.description}</p>
                      <div className="text-sm text-gray-500">
                        <div>⏱️ משך טיפול: {solution.duration}</div>
                        <div>💰 מחיר: {solution.price}</div>
                      </div>
                      <ul className="mt-2 space-y-1">
                        {solution.includes.map((item, idx) => (
                          <li key={idx} className="text-sm flex items-center gap-1">
                            <span className="text-green-500">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* חומרה בינונית */}
          <div className="bg-gradient-to-r from-yellow-50 to-white p-6 rounded-xl">
            <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-yellow-100 rounded-lg">⚡</span>
              פתרונות לבעיות בינוניות
            </h3>
            <motion.div {...staggerChildren} className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "טיפול מקיף במערכת האוורור",
                  description: "ניקוי וטיפול במערכת האוורור של הצנרת",
                  duration: "1-2 שעות",
                  price: "₪500-800",
                  includes: [
                    "ניקוי צינורות אוורור",
                    "בדיקת תקינות שסתומים",
                    "כיול מערכת האוורור",
                    "טיפול בנקודות חלשות"
                  ],
                  icon: "🌪️"
                },
                {
                  title: "שטיפת קווים בלחץ",
                  description: "ניקוי מעמיק של הצנרת באמצעות לחץ מים",
                  duration: "1-1.5 שעות",
                  price: "₪400-700",
                  includes: [
                    "שטיפה בלחץ גבוה",
                    "הסרת משקעים",
                    "צילום צנרת לפני ואחרי",
                    "בדיקת זרימה"
                  ],
                  icon: "💧"
                }
              ].map((solution, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{solution.icon}</span>
                    <div>
                      <h4 className="font-bold text-yellow-700">{solution.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{solution.description}</p>
                      <div className="text-sm text-gray-500">
                        <div>⏱️ משך טיפול: {solution.duration}</div>
                        <div>💰 מחיר: {solution.price}</div>
                      </div>
                      <ul className="mt-2 space-y-1">
                        {solution.includes.map((item, idx) => (
                          <li key={idx} className="text-sm flex items-center gap-1">
                            <span className="text-yellow-500">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* חומרה גבוהה */}
          <div className="bg-gradient-to-r from-red-50 to-white p-6 rounded-xl">
            <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-red-100 rounded-lg">🚨</span>
              פתרונות לבעיות חמורות
            </h3>
            <motion.div {...staggerChildren} className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "החלפת צנרת מלאה",
                  description: "החלפה של קטעי צנרת פגומים או מערכת שלמה",
                  duration: "4-8 שעות",
                  price: "₪2000-5000",
                  includes: [
                    "פירוק צנרת ישנה",
                    "התקנת צנרת חדשה",
                    "שדרוג מערכת האוורור",
                    "אחריות מורחבת"
                  ],
                  icon: "🏗️"
                },
                {
                  title: "שיקום מערכת מלא",
                  description: "טיפול כולל במערכת הביוב והאוורור",
                  duration: "3-6 שעות",
                  price: "₪1500-3000",
                  includes: [
                    "איתור כל נקודות הכשל",
                    "תיקון נזקים מבניים",
                    "שדרוג מערכות קיימות",
                    "בדיקות מקיפות"
                  ],
                  icon: "🔨"
                }
              ].map((solution, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{solution.icon}</span>
                    <div>
                      <h4 className="font-bold text-red-700">{solution.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{solution.description}</p>
                      <div className="text-sm text-gray-500">
                        <div>⏱️ משך טיפול: {solution.duration}</div>
                        <div>💰 מחיר: {solution.price}</div>
                      </div>
                      <ul className="mt-2 space-y-1">
                        {solution.includes.map((item, idx) => (
                          <li key={idx} className="text-sm flex items-center gap-1">
                            <span className="text-red-500">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* תיבת מידע */}
        <div className="mt-8 bg-blue-50 p-4 rounded-xl">
          <div className="flex items-center gap-2 text-blue-800 font-bold mb-2">
            <span className="text-2xl">💡</span>
            <span>חשוב לדעת</span>
          </div>
          <p className="text-gray-700 text-sm">
            כל הפתרונות שלנו כוללים אחריות מלאה ומגיעים עם בדיקה מקיפה של המערכת כולה למניעת בעיות עתידיות. המחירים המוצגים הם הערכה בלבד - נשמח לתת הצעת מחיר מדויקת לאחר בדיקה בשטח.
          </p>
        </div>
      </motion.section>

      {/* Section: השוואת פתרונות */}
      <motion.section {...fadeInUp} id="comparison" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg my-8">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת שיטות טיפול בריח ביוב</h2>
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <table className="w-full border-collapse">
            <motion.thead
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <tr className="bg-blue-600 text-white">
                <th className="p-4 text-right border">שיטת טיפול</th>
                <th className="p-4 text-right border">יתרונות</th>
                <th className="p-4 text-right border">חסרונות</th>
                <th className="p-4 text-right border">מחיר משוער</th>
                <th className="p-4 text-right border">משך טיפול</th>
              </tr>
            </motion.thead>
            <motion.tbody {...staggerChildren}>
              <tr className="bg-white hover:bg-blue-50 transition-colors">
                <td className="p-4 border font-bold">ניקוי מכני מקצועי</td>
                <td className="p-4 border">
                  <ul className="list-disc list-inside">
                    <li>יעילות גבוהה</li>
                    <li>פתרון מיידי</li>
                    <li>ללא חומרים כימיים</li>
                  </ul>
                </td>
                <td className="p-4 border">
                  <ul className="list-disc list-inside">
                    <li>דורש איש מקצוע</li>
                    <li>עלות גבוהה יותר</li>
                  </ul>
                </td>
                <td className="p-4 border">₪400-800</td>
                <td className="p-4 border">1-2 שעות</td>
              </tr>
              <tr className="bg-white hover:bg-blue-50 transition-colors">
                <td className="p-4 border font-bold">טיפול כימי מקצועי</td>
                <td className="p-4 border">
                  <ul className="list-disc list-inside">
                    <li>יעיל לסתימות עמוקות</li>
                    <li>מנקה את כל המערכת</li>
                  </ul>
                </td>
                <td className="p-4 border">
                  <ul className="list-disc list-inside">
                    <li>עלול לפגוע בצנרת</li>
                    <li>לא ידידותי לסביבה</li>
                  </ul>
                </td>
                <td className="p-4 border">₪300-600</td>
                <td className="p-4 border">2-3 שעות</td>
              </tr>
              <tr className="bg-white hover:bg-blue-50 transition-colors">
                <td className="p-4 border font-bold">החלפת צנרת</td>
                <td className="p-4 border">
                  <ul className="list-disc list-inside">
                    <li>פתרון ארוך טווח</li>
                    <li>מונע בעיות עתידיות</li>
                  </ul>
                </td>
                <td className="p-4 border">
                  <ul className="list-disc list-inside">
                    <li>עלות גבוהה</li>
                    <li>תהליך ארוך</li>
                  </ul>
                </td>
                <td className="p-4 border">₪2000-5000</td>
                <td className="p-4 border">יום עד יומיים</td>
              </tr>
            </motion.tbody>
          </table>
        </motion.div>
      </motion.section>

      {/* Section: מדריך חומרי ניקוי */}
      <motion.section {...fadeInUp} id="cleaning-guide" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg my-8">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך חומרי ניקוי לטיפול בריחות ביוב</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {/* חומרים מומלצים */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">✅</span>
              <h3 className="text-xl font-bold text-green-700">חומרים מומלצים</h3>
            </div>
            <ul className="space-y-3">
              {[
                {
                  name: "סודה לשתייה",
                  usage: "מנטרל ריחות וממיס שומנים",
                  dosage: "כוס אחת"
                },
                {
                  name: "חומץ לבן",
                  usage: "מחטא ומנקה באופן טבעי",
                  dosage: "חצי כוס"
                },
                {
                  name: "מלח לימון",
                  usage: "ממיס אבנית וחיידקים",
                  dosage: "2-3 כפות"
                }
              ].map((item, index) => (
                <li key={index} className="bg-green-50 p-3 rounded-lg">
                  <div className="font-bold text-green-800">{item.name}</div>
                  <div className="text-sm text-gray-600">{item.usage}</div>
                  <div className="text-sm text-gray-500">מינון: {item.dosage}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* חומרים לא מומלצים */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">⛔</span>
              <h3 className="text-xl font-bold text-red-700">חומרים אסורים</h3>
            </div>
            <ul className="space-y-3">
              {[
                {
                  name: "אקונומיקה",
                  reason: "פוגעת בצנרת ומסוכנת בשילוב עם חומרים אחרים"
                },
                {
                  name: "חומצות חזקות",
                  reason: "גורמות נזק בלתי הפיך לצנרת"
                },
                {
                  name: "תערובות כימיות ביתיות",
                  reason: "עלולות ליצור תגובות מסוכנות"
                }
              ].map((item, index) => (
                <li key={index} className="bg-red-50 p-3 rounded-lg">
                  <div className="font-bold text-red-800">{item.name}</div>
                  <div className="text-sm text-gray-600">{item.reason}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* טיפים לשימוש נכון */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">💡</span>
              <h3 className="text-xl font-bold text-blue-700">טיפים לשימוש נכון</h3>
            </div>
            <ul className="space-y-3">
              {[
                {
                  tip: "תמיד לאוורר את החדר בזמן השימוש",
                  icon: "🪟"
                },
                {
                  tip: "לעולם לא לערבב חומרי ניקוי",
                  icon: "🚫"
                },
                {
                  tip: "להשתמש בכפפות ומשקפי מגן",
                  icon: "🧤"
                },
                {
                  tip: "לקרוא היטב את הוראות השימוש",
                  icon: "📖"
                }
              ].map((item, index) => (
                <li key={index} className="bg-blue-50 p-3 rounded-lg flex items-center gap-3">
                  <span>{item.icon}</span>
                  <span className="text-gray-700">{item.tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Section: אזהרות בטיחות */}
      <motion.section {...fadeInUp} id="safety" className="bg-red-50 rounded-2xl p-6 shadow-lg my-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-4xl">⚠️</span>
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזהרות בטיחות חשובות</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* סכנות בריאותיות */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-red-700 mb-4">סכנות בריאותיות</h3>
            <div className="bg-white p-5 rounded-xl shadow-md space-y-4">
              {[
                {
                  title: "חשיפה לגזי ביוב",
                  description: "עלולה לגרום לבעיות נשימה, כאבי ראש וסחרחורות",
                  icon: "😷"
                },
                {
                  title: "זיהום אוויר",
                  description: "חיידקים ובקטריות באוויר עלולים לגרום למחלות",
                  icon: "🦠"
                },
                {
                  title: "מגע עם מים מזוהמים",
                  description: "עלול לגרום לזיהומים בעור ומחלות",
                  icon: "💧"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-3 bg-red-50 rounded-lg">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="font-bold text-red-800">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* הנחיות בטיחות */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-red-700 mb-4">הנחיות בטיחות חיוניות</h3>
            <div className="bg-white p-5 rounded-xl shadow-md">
              <ul className="space-y-4">
                {[
                  {
                    instruction: "אוורור מיידי של החדר",
                    details: "פתיחת חלונות ודלתות להזרמת אוויר נקי",
                    icon: "🪟"
                  },
                  {
                    instruction: "שימוש בציוד מגן",
                    details: "כפפות, משקפי מגן ומסיכה בזמן הטיפול",
                    icon: "🧤"
                  },
                  {
                    instruction: "הרחקת ילדים וחיות מחמד",
                    details: "מניעת חשיפה לגזים מסוכנים",
                    icon: "👶"
                  },
                  {
                    instruction: "זמינות מספרי חירום",
                    details: "שמירת מספר אינסטלטור ומד״א בהישג יד",
                    icon: "📞"
                  }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className="font-bold text-red-800">{item.instruction}</div>
                      <div className="text-sm text-gray-600">{item.details}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* תיבת אזהרה מיוחדת */}
            <div className="bg-red-100 border-2 border-red-300 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-red-800 font-bold mb-2">
                <span className="text-2xl">🚨</span>
                <span>במקרה חירום</span>
              </div>
              <p className="text-gray-700">
                אם אתם חשים בסחרחורות, כאבי ראש חזקים או קשיי נשימה - צאו מיד מהחדר והתקשרו למד״א 101
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Section 4: מניעה */}
      <motion.section {...fadeInUp} id="prevention" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">טיפים למניעת ריח ביוב במקלחת</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            {[
              "ניקוי קבוע של נקודות הניקוז",
              "שימוש במסנן שיער",
              "בדיקה תקופתית של מערכת האוורור",
              "הימנעות מהשלכת פסולת לניקוז"
            ].map((tip, index) => (
              <div key={index} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                <span className="text-blue-500">💡</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <img
              src="/images/prevention-tips.jpg"
              alt="טיפים למניעת ריח ביוב"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </motion.section>

      {/* Section 5: שאלות נפוצות */}
      <motion.section {...fadeInUp} id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
        <div className="space-y-4">
          {[
            {
              question: "כמה זמן לוקח לטפל בבעיית ריח ביוב במקלחת?",
              answer: "ברוב המקרים, הטיפול אורך בין שעה לשעתיים, תלוי בחומרת הבעיה ומיקומה"
            },
            {
              question: "האם הטיפול כולל אחריות?",
              answer: "כן, אנחנו מספקים אחריות מלאה על כל עבודה שאנחנו מבצעים"
            },
            {
              question: "מה העלות של הטיפול?",
              answer: "העלות משתנה בהתאם לסוג הבעיה. אנחנו מספקים הצעת מחיר מדויקת לאחר בדיקה ראשונית"
            }
          ].map((faq, index) => (
            <div key={index} className="p-4 bg-blue-50 rounded-xl">
              <h3 className="font-bold mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Section 6: יתרונות השירות */}
      <motion.section {...fadeInUp} id="advantages" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">למה לבחור בנו?</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "זמינות 24/7",
              description: "זמינים עבורכם בכל שעה, כולל שבתות וחגים",
              icon: "⏰"
            },
            {
              title: "מחירים הוגנים",
              description: "תמחור שקוף וללא הפתעות",
              icon: "💰"
            },
            {
              title: "צוות מקצועי",
              description: "אנשי מקצוע מוסמכים עם ניסיון רב",
              icon: "🔧‍"
            }
          ].map((advantage, index) => (
            <div key={index} className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl mb-2">{advantage.icon}</div>
              <h3 className="font-bold mb-2">{advantage.title}</h3>
              <p className="text-blue-100">{advantage.description}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Section 7: סיפורי הצלחה */}
      <motion.section {...fadeInUp} id="success-stories" className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סיפורי הצלחה</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              name: "משה כהן",
              location: "חיפה",
              text: "הגיעו תוך 20 דקות וטיפלו בבעיית הריח במקצועיות. מומלץ!",
              rating: 5
            },
            {
              name: "רונית לוי",
              location: "קריית ביאליק",
              text: "שירות מעולה ומקצועי. הבעיה נפתרה לחלוטין",
              rating: 5
            }
          ].map((review, index) => (
            <div key={index} className="bg-blue-50 p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold">{review.name}</span>
                <span className="text-gray-500">|</span>
                <span className="text-gray-600">{review.location}</span>
              </div>
              <p className="mb-2">{review.text}</p>
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Section: מדריך לבעלי בתים */}
      <motion.section {...fadeInUp} id="homeowners" className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-6 shadow-lg my-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-4xl">🏠</span>
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך מיוחד לבעלי בתים</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* אחריות בעל הבית */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                <span>📋</span>
                אחריות בעל הבית
              </h3>
              <ul className="space-y-3">
                {[
                  {
                    title: "תחזוקה שוטפת",
                    description: "בדיקה חודשית של מערכת הניקוז והאוורור",
                    icon: "🔧"
                  },
                  {
                    title: "תיעוד ומעקב",
                    description: "ניהול יומן תחזוקה ותיקונים",
                    icon: "📝"
                  },
                  {
                    title: "ביטוח דירה",
                    description: "וידוא כיסוי לנזקי צנרת וביוב",
                    icon: "📄"
                  }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className="font-bold">{item.title}</div>
                      <div className="text-sm text-gray-600">{item.description}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                <span>💡</span>
                טיפים לחיסכון
              </h3>
              <ul className="space-y-3">
                {[
                  "תחזוקה מונעת חוסכת כסף בטווח הארוך",
                  "השקעה באביזרים איכותיים משתלמת",
                  "ביטוח מקיף מגן מפני הוצאות לא צפויות"
                ].map((tip, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <span className="text-green-500">✓</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* מערכות הבית */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                <span>🏗️</span>
                מערכות חיוניות לבדיקה
              </h3>
              <div className="space-y-4">
                {[
                  {
                    system: "מערכת אוורור",
                    checks: ["תקינות צינורות האוורור", "ניקיון פתחי אוורור", "בדיקת רעשים חריגים"],
                    frequency: "חודשית"
                  },
                  {
                    system: "מערכת ניקוז",
                    checks: ["זרימת מים תקינה", "בדיקת נזילות", "ניקיון סיפונים"],
                    frequency: "שבועית"
                  },
                  {
                    system: "צנרת ראשית",
                    checks: ["בדיקת לחץ מים", "איתור סדקים", "בדיקת חיבורים"],
                    frequency: "רבעונית"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="font-bold text-blue-800 mb-2">{item.system}</div>
                    <ul className="text-sm space-y-1">
                      {item.checks.map((check, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-blue-500">•</span>
                          {check}
                        </li>
                      ))}
                    </ul>
                    <div className="text-sm text-gray-500 mt-2">תדירות בדיקה: {item.frequency}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Section: מדריך עונתי */}
      <motion.section {...fadeInUp} id="seasonal" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg my-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-4xl">🌍</span>
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך עונתי לטיפול בריחות ביוב</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* קיץ */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">☀️</span>
              <h3 className="text-xl font-bold text-yellow-600">קיץ</h3>
            </div>
            <ul className="space-y-3">
              {[
                "ניקוי תכוף יותר בגלל חום",
                "בדיקת אטימות מוגברת",
                "טיפול בריחות חזקים יותר"
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-yellow-500">•</span>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* סתיו */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🍂</span>
              <h3 className="text-xl font-bold text-orange-600">סתיו</h3>
            </div>
            <ul className="space-y-3">
              {[
                "מניעת חסימות מעלים",
                "הכנה לגשמים ראשונים",
                "בדיקת מרזבים וניקוזים"
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-orange-500">•</span>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* חורף */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">❄️</span>
              <h3 className="text-xl font-bold text-blue-600">חורף</h3>
            </div>
            <ul className="space-y-3">
              {[
                "טיפול בנזקי גשמים",
                "מניעת קפיאת צנרת",
                "בדיקת איטום מוגברת"
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-blue-500">•</span>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* אביב */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌸</span>
              <h3 className="text-xl font-bold text-pink-600">אביב</h3>
            </div>
            <ul className="space-y-3">
              {[
                "ניקוי יסודי אחרי החורף",
                "טיפול באבקת פריחה",
                "הכנה לעונה החמה"
              ].map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-pink-500">•</span>
                  <span className="text-gray-700">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* טיפים כלליים לכל העונות */}
        <div className="mt-8 bg-blue-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
            <span>💡</span>
            טיפים לכל העונות
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <ul className="space-y-3">
              {[
                "בדיקה שבועית של ניקוז המקלחת",
                "שימוש במסנן שיער באופן קבוע",
                "ניקוי סיפון אחת לחודש"
              ].map((tip, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-500">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
            <div className="bg-white p-4 rounded-lg">
              <div className="font-bold text-blue-800 mb-2">זכרו!</div>
              <p className="text-gray-600 text-sm">
                טיפול מונע ותחזוקה שוטפת בכל עונות השנה יחסכו לכם כסף וטרחה בטווח הארוך
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Section 8: קריאה לפעולה */}
      <motion.section {...fadeInUp} className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-8 shadow-lg text-white text-center">
        <h2 className="text-3xl font-bold mb-4">סובלים מריח ביוב במקלחת?</h2>
        <p className="text-xl mb-6">צוות המומחים שלנו כאן בשבילכם 24/7</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+972524516082"
            className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>התקשרו עכשיו</span>
            <span>📞</span>
          </a>
          <a
            href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
           target="_blank" rel="noopener noreferrer">
            <span>השאירו פרטים</span>
            <span>✉️</span>
          </a>
        </div>
      </motion.section>
    </div>
  );

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <MainContent />
    
      <MidPageCTA
        title="צריכים אינסטלטור מקצועי?"
        subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
        variant="dark"
      />
</PlumberLayout>
  );
}