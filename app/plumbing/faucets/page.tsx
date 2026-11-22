"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import { motion } from 'framer-motion';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

// אנימציות בסיסיות לשימוש חוזר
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

const scaleIn = {
  initial: { scale: 0.8, opacity: 1 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function FaucetsPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "faucets",
    name: "התקנת ברזים",
    description: "שירות מקצועי להתקנת ברזים, החלפת ברזים ותיקון נזילות. מומחים בהתקנת ברזי מטבח, אמבטיה וחצר. זמינות 24/7, הגעה תוך 30 דקות.",
    shortDescription: "התקנה מקצועית של ברזים מכל הסוגים",
    features: [
      "התקנת ברזי מטבח",
      "התקנת ברזי אמבטיה",
      "התקנת ברזי חצר",
      "החלפת ברזים ישנים",
      "תיקון נזילות",
      "שדרוג מערכות קיימות"
    ],
    benefits: [
      "חיסכון במים",
      "מניעת נזקי רטיבות",
      "שיפור זרימת המים",
      "אסתטיקה משופרת",
      "בטיחות מקסימלית",
      "חיסכון בעלויות ארוכות טווח"
    ],
    images: [
      {
        url: "/images/faucet-installation.jpg",
        width: 1200,
        height: 800,
        alt: "התקנת ברז מקצועית"
      }
    ],
    priceRange: "₪₪"
  };

  // SEO Data
  const seoData: PageMetadata & {
    title: string;
    description: string;
    openGraph?: {
      title: string;
      description: string;
      url: string;
      type?: string;
      locale?: string;
      site_name?: string;
      images?: Array<{
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }>;
    }
  } = {
    title: "התקנת ברזים בחיפה והקריות | מומחה להתקנה ותיקון ברזים 24/7",
    description: "שירות מקצועי להתקנת ברזים, החלפת ברזים ותיקון נזילות. מומחים בהתקנת ברזי מטבח, אמבטיה וחצר. זמינות 24/7, הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ אחריות מלאה",
    keywords: ["התקנת ברזים", "החלפת ברז", "תיקון ברזים", "ברז נוזל", "אינסטלטור ברזים", "התקנת ברז מטבח", "החלפת ברז אמבטיה", "תיקון נזילה בברז"],
    openGraph: {
      title: "התקנת ברזים מקצועית - שירות 24/7 בכל הארץ",
      description: "שירות מקצועי להתקנת ברזים בכל הארץ. מומחים בהתקנה, החלפה ותיקון של כל סוגי הברזים. הגעה מהירה ✓ מחיר הוגן ✓ אחריות",
      url: "https://ashaf-d.com/plumbing/faucets",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [
        {
          url: "/images/faucet-installation.jpg",
          width: 1200,
          height: 800,
          alt: "התקנת ברז מקצועית"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  };

  // Hero Section Data
  const heroData: HeroData = {
    title: "התקנת ברזים מקצועית",
    subtitle: "שירות 24/7 בכל הארץ",
    description: "צוות המומחים שלנו מתמחה בהתקנה, החלפה ותיקון של כל סוגי הברזים. עם ניסיון של שנים ומאות לקוחות מרוצים, אנחנו מבטיחים עבודה מקצועית, מחיר הוגן ושירות מעולה.",
    mainImage: {
      src: "/images/faucet-installation.jpg",
      alt: "התקנת ברז מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "התקנת ברזים", href: "/plumbing/faucets" }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים להתקנת ברזים",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו עבר הכשרה מקיפה ומחזיק בכל ההסמכות הנדרשות להתקנת ברזים מקצועית.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקין ברז"
    },
    features: [
      "מומחיות בכל סוגי הברזים",
      "צוות מקצועי ומיומן",
      "שירות 24/7",
      "הגעה מהירה",
      "ציוד מתקדם"
    ],
    benefits: [
      "חיסכון בזמן וכסף",
      "עבודה נקייה ומקצועית",
      "אחריות מלאה",
      "שקט נפשי",
      "תוצאות מובטחות"
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    { id: "about", label: "אודות השירות", href: "#about" },
    { id: "services", label: "סוגי ברזים", href: "#services" },
    { id: "troubleshooting", label: "זיהוי תקלות", href: "#troubleshooting" },
    { id: "faucet-comparison", label: "השוואת ברזים", href: "#faucet-comparison" },
    { id: "maintenance", label: "מדריך תחזוקה", href: "#maintenance" },
    { id: "innovation", label: "חדשנות וטכנולוגיה", href: "#innovation" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "faucet-guide", label: "מדריך בחירת ברז", href: "#faucet-guide" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "pricing", label: "מחירון", href: "#pricing" },
    { id: "reviews", label: "המלצות", href: "#reviews" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "התקנת ברזים מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי להתקנת ברזים מכל הסוגים, כולל ברזי מטבח, אמבטיה, מקלחת וחצר. הצוות שלנו מגיע מצויד בכל הכלים והחלקים הנדרשים לביצוע העבודה במקצועיות ובמהירות."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <div className="space-y-12 md:space-y-24">
        {/* סקשן 1: אודות השירות */}
        <motion.section 
          id="about" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            למה לבחור בשירות התקנת הברזים שלנו?
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="space-y-6"
              variants={staggerChildren}
            >
              <motion.p 
                className="text-lg text-gray-700 leading-relaxed"
                variants={fadeInUp}
              >
                עם ניסיון של למעלה מ-15 שנה בתחום, אנחנו מתמחים בהתקנת ברזים מכל הסוגים והמותגים. הצוות המקצועי שלנו עבר הכשרות מתקדמות ומצויד בכלים החדישים ביותר, מה שמבטיח עבודה מדויקת, נקייה ואיכותית.
              </motion.p>
              
              <motion.div 
                className="grid grid-cols-2 gap-4"
                variants={staggerChildren}
              >
                {[
                  {
                    icon: "⚡",
                    title: "זמינות 24/7",
                    description: "זמינים לקריאות חירום בכל שעה"
                  },
                  {
                    icon: "🛠️",
                    title: "צוות מקצועי",
                    description: "טכנאים מוסמכים עם הסמכות רשמיות"
                  },
                  {
                    icon: "✓",
                    title: "אחריות מורחבת",
                    description: "אחריות מלאה על כל עבודה למשך שנה"
                  },
                  {
                    icon: "💰",
                    title: "מחיר הוגן",
                    description: "תמחור שקוף וללא הפתעות"
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="bg-blue-50 rounded-xl p-4 hover:bg-blue-100 transition-colors"
                    variants={fadeInUp}
                  >
                    <span className="text-3xl mb-2 block">{item.icon}</span>
                    <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white"
                variants={fadeInUp}
              >
                <h3 className="text-xl font-bold mb-4">למה חשוב להזמין איש מקצוע?</h3>
                <ul className="space-y-3">
                  {[
                    "מניעת נזקי רטיבות ועובש",
                    "חיסכון בצריכת המים",
                    "התקנה נכונה שמאריכה את חיי הברז",
                    "שמירה על תקני הבטיחות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="text-blue-200">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            <motion.div 
              className="space-y-6"
              initial={{ opacity: 1, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative rounded-xl overflow-hidden shadow-lg h-[300px]">
                <img
                  src="/images/faucet-types.jpg"
                  alt="התקנת ברז מקצועית"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">התקנה מקצועית</h3>
                    <p className="text-sm">צוות מיומן עם ניסיון בכל סוגי הברזים</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">הסמכות ותקנים</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "📜", label: "תו תקן ישראלי" },
                    { icon: "🏆", label: "הסמכת משרד העבודה" },
                    { icon: "✅", label: "רישיון קבלן רשום" },
                    { icon: "🛡️", label: "ביטוח מקצועי מלא" }
                  ].map((cert, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-2xl">{cert.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{cert.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן 2: סוגי ברזים */}
        <motion.section 
          id="services" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            סוגי ברזים שאנחנו מתקינים
          </motion.h2>
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {/* חזרה על הפריטים עם אנימציה */}
            {[
              {
                title: "ברזי מטבח",
                description: "התקנת ברזי מטבח מכל הסוגים, כולל ברזים נשלפים וברזי מסנן",
                icon: "🚰"
              },
              {
                title: "ברזי אמבטיה",
                description: "התקנת ברזי אמבטיה ומקלחת, כולל ברזים נסתרים",
                icon: "🛁"
              },
              {
                title: "ברזי חצר",
                description: "התקנת ברזי גינה וחצר עמידים לתנאי חוץ",
                icon: "🏡"
              },
              {
                title: "ברזי נשלפים",
                description: "התקנת ברזים נשלפים עם צינור גמיש",
                icon: "💧"
              },
              {
                title: "ברזים אלקטרוניים",
                description: "התקנת ברזים חכמים עם חיישן תנועה",
                icon: "⚡"
              },
              {
                title: "ברזי קיר",
                description: "התקנת ברזי קיר לכיורים ואמבטיות",
                icon: "🔧"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="text-4xl mb-4"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך זיהוי תקלות */}
        <motion.section 
          id="troubleshooting" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            מדריך מקיף לזיהוי תקלות בברזים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {/* תוכן הסקשן עם אנימציות */}
            <div className="space-y-6">
              {[
                {
                  title: "נזילה מפיית הברז",
                  symptoms: ["טפטוף מתמשך", "זרימת מים חלשה"],
                  solution: "בדרך כלל נגרם מאטם או דיסקית שחוקים. נדרשת החלפת חלקים פנימיים.",
                  icon: "💧"
                },
                {
                  title: "רעשים בזמן הפעלת הברז",
                  symptoms: ["שריקות", "רעשי נקישה"],
                  solution: "יתכן לחץ מים גבוה מדי או אוויר בצנרת. נדרשת בדיקה מקצועית.",
                  icon: "🔊"
                },
                {
                  title: "קושי בסיבוב הידית",
                  symptoms: ["התנגדות בסיבוב", "חריקות"],
                  solution: "נדרש ניקוי או החלפת מנגנון הברז עקב הצטברות אבנית.",
                  icon: "🔧"
                },
                {
                  title: "זרימת מים חלשה",
                  symptoms: ["לחץ מים נמוך", "זרימה לא אחידה"],
                  solution: "יתכן וונטיל סתום או מסנן מלוכלך. נדרש ניקוי יסודי.",
                  icon: "📉"
                }
              ].map((issue, index) => (
                <motion.div 
                  key={index}
                  className="bg-blue-50 rounded-xl p-6"
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{issue.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{issue.title}</h3>
                      <div className="space-y-2">
                        <p className="font-medium text-blue-600">סימנים לזיהוי:</p>
                        <ul className="list-disc list-inside text-gray-600">
                          {issue.symptoms.map((symptom, i) => (
                            <li key={i}>{symptom}</li>
                          ))}
                        </ul>
                        <p className="text-gray-700 mt-2">
                          <span className="font-medium text-gray-900">פתרון מומלץ: </span>
                          {issue.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: השוואת סוגי ברזים */}
        <motion.section 
          id="faucet-comparison" 
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            השוואת סוגי ברזים - המדריך המקיף
          </motion.h2>
          <motion.div 
            className="overflow-x-auto"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <table className="w-full">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-right">סוג הברז</th>
                  <th className="p-4">מחיר ממוצע</th>
                  <th className="p-4">יתרונות</th>
                  <th className="p-4">חסרונות</th>
                  <th className="p-4">אורך חיים צפוי</th>
                  <th className="p-4">התאמה ל</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    type: "ברז מטבח נשלף",
                    price: "₪400-1200",
                    pros: ["גמישות מקסימלית", "נוח לשטיפה", "מגוון פונקציות"],
                    cons: ["יקר יותר", "עלול להתקלקל מהר יותר"],
                    lifespan: "5-8 שנים",
                    suitableFor: "מטבחים מודרניים"
                  },
                  {
                    type: "ברז מטבח קבוע",
                    price: "₪200-600",
                    pros: ["אמין ועמיד", "מחיר נוח", "תחזוקה פשוטה"],
                    cons: ["פחות גמיש", "פונקציונליות מוגבלת"],
                    lifespan: "8-12 שנים",
                    suitableFor: "מטבחים קלאסיים"
                  },
                  {
                    type: "ברז אלקטרוני",
                    price: "₪800-2000",
                    pros: ["היגייני", "חסכוני במים", "מודרני"],
                    cons: ["יקר מאוד", "דורש סוללות/חשמל"],
                    lifespan: "4-6 שנים",
                    suitableFor: "חללים ציבוריים"
                  },
                  {
                    type: "ברז קיר",
                    price: "₪300-800",
                    pros: ["חסכון במקום", "מראה נקי", "קל לניקוי"],
                    cons: ["התקנה מורכבת", "תיקונים מורכבים"],
                    lifespan: "10-15 שנים",
                    suitableFor: "אמבטיות מעוצבות"
                  }
                ].map((item, index) => (
                  <motion.tr 
                    key={index}
                    className={index % 2 === 0 ? "bg-white" : "bg-blue-50"}
                    variants={fadeInUp}
                  >
                    <td className="p-4 font-bold text-gray-900">{item.type}</td>
                    <td className="p-4 text-gray-600">{item.price}</td>
                    <td className="p-4">
                      <ul className="list-disc list-inside text-gray-600">
                        {item.pros.map((pro, i) => (
                          <li key={i}>{pro}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4">
                      <ul className="list-disc list-inside text-gray-600">
                        {item.cons.map((con, i) => (
                          <li key={i}>{con}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 text-gray-600">{item.lifespan}</td>
                    <td className="p-4 text-gray-600">{item.suitableFor}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
          <motion.div 
            className="mt-8 bg-blue-50 rounded-xl p-6"
            variants={fadeInUp}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לבחירת הברז המתאים:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <p className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>התחשבו בסגנון העיצוב הכללי של החדר</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>בדקו את לחץ המים בבית</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>חשבו על תדירות השימוש</span>
                </p>
              </div>
              <div className="space-y-3">
                <p className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>קחו בחשבון את תקציב התחזוקה</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>בדקו את איכות החומרים</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>וודאו התאמה לתשתית הקיימת</span>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: טיפים לתחזוקה */}
        <motion.section 
          id="maintenance" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            מדריך תחזוקה מקיף לברזים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">תחזוקה שוטפת</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "ניקוי יומיומי",
                      description: "נגבו את הברז עם מטלית רכה ומים חמים למניעת הצטברות אבנית",
                      icon: "🧹"
                    },
                    {
                      title: "בדיקה שבועית",
                      description: "בדקו את אטימות החיבורים ואת תקינות הידית",
                      icon: "🔍"
                    },
                    {
                      title: "טיפול חודשי",
                      description: "נקו את הפילטר בפיית הברז והסירו משקעי אבנית",
                      icon: "🛠️"
                    },
                    {
                      title: "טיפול שנתי",
                      description: "בצעו בדיקה מקיפה של כל חלקי הברז והחליפו חלקים שחוקים",
                      icon: "📅"
                    }
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-4"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-900">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">טיפים מקצועיים לתחזוקה</h3>
                <ul className="space-y-4">
                  {[
                    "השתמשו בחומרי ניקוי עדינים המתאימים לסוג הברז",
                    "הימנעו משימוש בכלים חדים או חומרים שוחקים",
                    "טפלו מיד בנזילות קטנות למניעת נזק גדול יותר",
                    "שמרו על לחץ מים מאוזן למניעת שחיקה מואצת",
                    "בצעו כיול תקופתי של טמפרטורת המים בברזים עם וסת חום"
                  ].map((tip, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-3"
                      variants={fadeInUp}
                    >
                      <span className="text-blue-200">✓</span>
                      <span>{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">כלים מומלצים לתחזוקה:</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "מפתח צינורות מתכוונן", icon: "🔧" },
                    { name: "מברג שטוח וכוכב", icon: "🪛" },
                    { name: "סרט טפלון", icon: "📏" },
                    { name: "חומר להסרת אבנית", icon: "🧪" }
                  ].map((tool, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center gap-2"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{tool.icon}</span>
                      <span className="text-gray-700">{tool.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: חדשנות וטכנולוגיה */}
        <motion.section 
          id="innovation" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            חדשנות וטכנולוגיה בעולם הברזים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {/* טכנולוגיות חדשניות */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">טכנולוגיות חדשניות</h3>
              {[
                {
                  title: "ברזים חכמים",
                  description: "בקרת טמפרטורה דיגיטלית ושליטה קולית",
                  icon: "🤖",
                  features: ["שליטה מרחוק", "חיסכון במים", "בקרת טמפרטורה מדויקת"]
                },
                {
                  title: "חיישני תנועה",
                  description: "הפעלה והפסקה אוטומטית לחיסכון במים",
                  icon: "👋",
                  features: ["היגיינה מקסימלית", "חיסכון באנרגיה", "נוחות שימוש"]
                },
                {
                  title: "LED משולב",
                  description: "תאורת LED המשתנה לפי טמפרטורת המים",
                  icon: "💡",
                  features: ["חיווי ויזואלי", "עיצוב מודרני", "בטיחות משופרת"]
                }
              ].map((tech, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md"
                  variants={fadeInUp}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{tech.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{tech.title}</h4>
                      <p className="text-gray-600 mb-3">{tech.description}</p>
                      <ul className="space-y-1">
                        {tech.features.map((feature, i) => (
                          <motion.li 
                            key={i}
                            className="text-sm text-gray-500 flex items-center gap-2"
                            variants={fadeInUp}
                          >
                            <span className="text-blue-500">•</span>
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* יתרונות הטכנולוגיה */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">יתרונות הטכנולוגיה</h3>
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <ul className="space-y-4">
                  {[
                    {
                      title: "חיסכון במים",
                      description: "חיסכון של עד 50% בצריכת המים",
                      icon: "💧"
                    },
                    {
                      title: "נוחות מקסימלית",
                      description: "שליטה מדויקת וקלה בטמפרטורה ובזרימה",
                      icon: "🎯"
                    },
                    {
                      title: "היגיינה משופרת",
                      description: "מניעת מגע והפחתת העברת חיידקים",
                      icon: "🧼"
                    },
                    {
                      title: "חיסכון באנרגיה",
                      description: "ייעול צריכת המים החמים וחיסכון בחשמל",
                      icon: "⚡"
                    }
                  ].map((advantage, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-4"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{advantage.icon}</span>
                      <div>
                        <h4 className="font-bold mb-1">{advantage.title}</h4>
                        <p className="text-blue-100">{advantage.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* מבט לעתיד */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">מבט לעתיד</h3>
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-4">טרנדים עתידיים</h4>
                <ul className="space-y-4">
                  {[
                    {
                      title: "בינה מלאכותית",
                      description: "למידת הרגלי השימוש והתאמה אישית",
                      icon: "🧠"
                    },
                    {
                      title: "אינטגרציה חכמה",
                      description: "שילוב עם מערכות הבית החכם",
                      icon: "🏠"
                    },
                    {
                      title: "חומרים חדשניים",
                      description: "ציפויים מתקדמים נגד חיידקים ואבנית",
                      icon: "🔬"
                    }
                  ].map((trend, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-4"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{trend.icon}</span>
                      <div>
                        <h5 className="font-bold text-gray-900">{trend.title}</h5>
                        <p className="text-gray-600">{trend.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-4">התקנה וטיפול בברזים חכמים</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">התקנה על ידי מומחה מוסמך בלבד</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">תמיכה טכנית זמינה 24/7</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">עדכוני תוכנה שוטפים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">אחריות מורחבת על רכיבים אלקטרוניים</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: תקנים ותקנות */}
        <motion.section 
          id="standards" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            תקנים ותקנות בהתקנת ברזים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">תקנים ישראליים</h3>
                <ul className="space-y-4">
                  {[
                    {
                      standard: "ת״י 1205",
                      description: "התקן הישראלי למערכות שרברבות ואינסטלציה",
                      requirements: ["איכות חומרים", "שיטות התקנה", "בטיחות"]
                    },
                    {
                      standard: "ת״י 5452",
                      description: "בדיקת מוצרים הבאים במגע עם מי שתייה",
                      requirements: ["איכות מים", "בטיחות בריאותית", "חומרים מאושרים"]
                    },
                    {
                      standard: "ת״י 6222",
                      description: "דרישות בטיחות וביצועים של ברזים",
                      requirements: ["עמידות בלחץ", "אטימות", "חוזק מכני"]
                    }
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="bg-white rounded-lg p-4 shadow-sm"
                      variants={fadeInUp}
                    >
                      <h4 className="font-bold text-blue-600 mb-2">{item.standard}</h4>
                      <p className="text-gray-700 mb-2">{item.description}</p>
                      <ul className="list-disc list-inside text-gray-600">
                        {item.requirements.map((req, i) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">דרישות חוקיות</h3>
                <ul className="space-y-4">
                  {[
                    "רישיון קבלן רשום בענף האינסטלציה",
                    "אישור משרד הבריאות לעבודה עם מי שתייה",
                    "היתרי בנייה לשינויים מהותיים במערכת האינסטלציה",
                    "אישור מכון התקנים לחומרים וציוד",
                    "ביטוח אחריות מקצועית"
                  ].map((req, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-3"
                      variants={fadeInUp}
                    >
                      <span className="text-blue-200">✓</span>
                      <span>{req}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">אישורים נדרשים:</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "אישור מכון התקנים", icon: "📜" },
                    { name: "רישיון קבלן", icon: "🔧" },
                    { name: "אישור בטיחות", icon: "🛡️" },
                    { name: "תעודת אחריות", icon: "📋" }
                  ].map((cert, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center gap-2"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{cert.icon}</span>
                      <span className="text-gray-700">{cert.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך בחירת ברז */}
        <motion.section 
          id="faucet-guide" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            המדריך המקיף לבחירת ברז
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {/* שיקולים עיקריים */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">שיקולים בבחירת ברז</h3>
              {[
                {
                  title: "שימוש מיועד",
                  description: "התאמה למטבח, אמבטיה או חצר",
                  icon: "🎯",
                  factors: ["תדירות שימוש", "סוג הפעילות", "גודל הכיור"]
                },
                {
                  title: "סגנון עיצובי",
                  description: "התאמה לעיצוב הכללי של החדר",
                  icon: "🎨",
                  factors: ["סגנון מודרני/קלאסי", "גימור וצבע", "מרקם"]
                },
                {
                  title: "תקציב",
                  description: "עלות כוללת כולל התקנה ותחזוקה",
                  icon: "💰",
                  factors: ["מחיר הברז", "עלות התקנה", "תחזוקה שוטפת"]
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md"
                  variants={fadeInUp}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600 mb-3">{item.description}</p>
                      <ul className="space-y-1">
                        {item.factors.map((factor, i) => (
                          <motion.li 
                            key={i}
                            className="text-sm text-gray-500 flex items-center gap-2"
                            variants={fadeInUp}
                          >
                            <span className="text-blue-500">•</span>
                            {factor}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* מפרט טכני */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">מפרט טכני חשוב</h3>
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <ul className="space-y-4">
                  {[
                    {
                      title: "לחץ מים",
                      description: "התאמה ללחץ המים בבית",
                      icon: "💧"
                    },
                    {
                      title: "חיבורים",
                      description: "סוג וגודל החיבורים הנדרשים",
                      icon: "🔌"
                    },
                    {
                      title: "חומרי גלם",
                      description: "איכות וסוג החומרים",
                      icon: "🛠️"
                    },
                    {
                      title: "מנגנון הפעלה",
                      description: "סוג המנגנון ואיכות הרכיבים",
                      icon: "⚙️"
                    }
                  ].map((spec, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-4"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{spec.icon}</span>
                      <div>
                        <h4 className="font-bold mb-1">{spec.title}</h4>
                        <p className="text-blue-100">{spec.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* המלצות מקצועיות */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">המלצות מקצועיות</h3>
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-4">טיפים מאנשי מקצוע</h4>
                <ul className="space-y-4">
                  {[
                    {
                      tip: "בדקו את אחריות היצרן",
                      explanation: "חשוב לוודא תקופת אחריות ארוכה ושירות תמיכה זמין",
                      icon: "📋"
                    },
                    {
                      tip: "השוו מחירים",
                      explanation: "בדקו מספר הצעות מחיר כולל עלות התקנה",
                      icon: "💳"
                    },
                    {
                      tip: "קראו ביקורות",
                      explanation: "חפשו המלצות וחוות דעת של לקוחות קודמים",
                      icon: "⭐"
                    }
                  ].map((tip, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-4"
                      variants={fadeInUp}
                    >
                      <span className="text-2xl">{tip.icon}</span>
                      <div>
                        <h5 className="font-bold text-gray-900">{tip.tip}</h5>
                        <p className="text-gray-600">{tip.explanation}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-4">שירותים נלווים</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">ייעוץ מקצועי חינם</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">מדידה והתאמה במקום</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">התקנה מקצועית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span className="text-gray-700">אחריות מורחבת</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 3: תהליך העבודה */}
        <motion.section 
          id="process" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            תהליך העבודה שלנו
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              {
                step: "1",
                title: "יצירת קשר",
                description: "התקשרו אלינו או השאירו פרטים ונחזור אליכם תוך דקות",
                icon: "📞"
              },
              {
                step: "2",
                title: "אבחון ראשוני",
                description: "נבצע אבחון מקצועי של הבעיה ונציע פתרון מתאים",
                icon: ""
              },
              {
                step: "3",
                title: "הצעת מחיר",
                description: "נציע מחיר הוגן וברור, ללא הפתעות או עלויות נסתרות",
                icon: "💰"
              },
              {
                step: "4",
                title: "ביצוע העבודה",
                description: "נבצע את העבודה במקצועיות ונוודא שהכל עובד כמו שצריך",
                icon: "✅"
              }
            ].map((step, index) => (
              <motion.div 
                key={index}
                className="relative"
                variants={fadeInUp}
              >
                <div className="bg-blue-50 rounded-xl p-6 text-center">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="text-2xl font-bold text-blue-600 mb-2">שלב {step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-4xl text-blue-300">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 4: יתרונות */}
        <motion.section 
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6 text-center"
            {...scaleIn}
          >
            למה לבחור בנו?
          </motion.h2>
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך עם ניסיון רב",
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
                icon: "✓"
              },
              {
                title: "מחיר",
                description: "מחירים הוגנים וללא הפתעות",
                icon: "💰"
              }
            ].map((advantage, index) => (
              <motion.div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                variants={fadeInUp}
              >
                <div className="text-4xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                <p className="text-blue-100">{advantage.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 5: שאלות נפוצות */}
        <motion.section 
          id="faq" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            שאלות נפוצות
          </motion.h2>
          <motion.div 
            className="space-y-4"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              {
                question: "כמה עולה התקנת ברז?",
                answer: "המחיר משתנה בהתאם לסוג הברז והעבודה הנדרשת. אנחנו מציעים הצעת מחיר מדויקת לאחר בדיקה ראשונית."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים."
              },
              {
                question: "כמה זמן לוקחת התקנת ברז?",
                answer: "התקנה סטנדרטית אורכת בין 30-60 דקות, תלוי בסוג הברז ומורכבות ההתקנה."
              },
              {
                question: "האם אתם מספקים שירות חירום?",
                answer: "כן, אנחנו זמינים 24/7 לקריאות חירום, כולל בשבתות וחגים."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index}
                className="border-b border-gray-200 pb-4"
                variants={fadeInUp}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 6: אזורי שירות */}
        <motion.section 
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            אזורי שירות
          </motion.h2>
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              "חיפה", "קריות", "נשר", "טירת הכרמל", "עכו", "קריית ביאליק",
              "קריית מוצקין", "קריית ים", "קריית אתא", "רכסים", "נהריה", "עתלית"
            ].map((city, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-shadow"
                variants={fadeInUp}
              >
                <h3 className="text-lg font-bold text-gray-900">{city}</h3>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 7: המלצות */}
        <motion.section 
          id="reviews" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
          {...fadeInUp}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            {...scaleIn}
          >
            מה הלקוחות אומרים עלינו
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              {
                name: "יוסי כהן",
                rating: 5,
                text: "שירות מעולה ומקצועי. הגיעו בזמן והתקינו את הברז החדש במהירות וביעילות."
              },
              {
                name: "מירי לוי",
                rating: 5,
                text: "ממליצה בחום! עבודה נקייה ומקצועית, מחיר הוגן ושירות אדיב."
              },
              {
                name: "דוד שמעוני",
                rating: 5,
                text: "הגיעו תוך חצי שעה, פתרו את הבעיה במהירות ובמקצועיות. תודה רבה!"
              }
            ].map((review, index) => (
              <motion.div 
                key={index}
                className="bg-blue-50 rounded-xl p-6"
                variants={fadeInUp}
              >
                <div className="flex items-center mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{review.text}"</p>
                <p className="font-bold text-gray-900">{review.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 8: צור קשר */}
        <motion.section 
          id="contact" 
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white"
          {...fadeInUp}
        >
          <motion.div 
            className="grid md:grid-cols-2 gap-8 items-center"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">צרו איתנו קשר</h2>
              <p className="text-xl mb-8">
                צריכים עזרה עם התקנת ברז? צוות המומחים שלנו כאן בשבילכם 24/7.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold">טלפון</div>
                    <a href="tel:+972524516082" className="text-blue-200 hover:text-white">052-4516082</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold">אימייל</div>
                    <a href="mailto:danino93@gmail.com" className="text-blue-200 hover:text-white">danino93@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">שם מלא</label>
                  <input type="text" className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200" placeholder="הכנס את שמך" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">טלפון</label>
                  <input type="tel" className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200" placeholder="הכנס את מספר הטלפון שלך" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">הודעה</label>
                  <textarea className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 h-32" placeholder="כתוב את הודעתך כאן"></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors">
                  שלח הודעה
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </div>
          </motion.div>
        </motion.section>
      </div>
    
      {/* MidPage CTA */}
      <MidPageCTA
        title="צריכים אינסטלטור מקצועי?"
        subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
        variant="dark"
      />
</PlumberLayout>
  );
}
