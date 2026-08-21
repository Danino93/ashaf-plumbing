"use client";

import PlumberLayout from '@/app/components/plumberlayout';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function HaifaPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "plumbing-haifa",
    name: "שירותי אינסטלציה בחיפה",
    description: "שירותי אינסטלציה מקצועיים בחיפה והסביבה. זמינות 24/7, הגעה מהירה, ומחירים הוגנים.",
    features: [
      "פתיחת סתימות מקצועית",
      "איתור נזילות מתקדם",
      "תיקוני צנרת",
      "שירותי ביוב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה"
    ],
    images: [{
      url: "/images/plumber-haifa-hero.jpg",
      width: 1920,
      height: 1080,
      alt: "אינסטלטור מקצועי בחיפה בעבודה"
    }],
    priceRange: "₪₪"
  };

  // City Info
  const cityInfo: CityInfo = {
    id: "haifa",
    name: "חיפה",
    nameInEnglish: "Haifa",
    region: "חיפה",
    description: "חיפה, העיר השלישית בגודלה בישראל, ידועה כעיר הנמל הגדולה ומרכז תעשייתי חשוב.",
    coordinates: {
      latitude: 32.8191218,
      longitude: 34.9983856
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בחיפה | הגעה ב-30 דקות | מחיר מוסכם מראש",
    description: "סתימה? נזילה? ברז שבור בחיפה? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 ת. ",
    keywords: [
      "אינסטלטור בחיפה",
      "שירותי אינסטלציה בחיפה",
      "פתיחת סתימות בחיפה",
      "תיקון צנרת בחיפה",
      "אינסטלטור המקצוענים בחיפה",
      "ביובית בחיפה"
    ],
    openGraph: {
      title: "אינסטלטור בחיפה | הגעה ב-30 דקות | מחיר מוסכם מראש",
      description: "סתימה? נזילה? ברז שבור בחיפה? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 ת. ",
      url: "https://ashaf-d.com/plumbing/areas/haifa",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [{
        url: "/images/plumber-haifa-hero.jpg",
        width: 1920,
        height: 1080,
        alt: "אינסטלטור מקצועי בחיפה בעבודה"
      }]
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/haifa",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בחיפה",
    subtitle: "שירות מקצועי 24/7 עם הגעה תוך 30 דקות",
    description: "מפתיחת סתימות בהדר הכרמל ועד תיקון צנרת ישנה בנווה שאנן — אינסטלטור מקצועי עם 15+ שנות ניסיון משרת את כל שכונות חיפה: קריית חיים, כרמל מזרחי, בת גלים ונווה דוד. מחיר מוסכם מראש, אחריות מלאה, הגעה תוך 30 דקות.",
    mainImage: {
      src: "/images/plumber-haifa-hero.jpg",
      alt: "אינסטלטור מקצועי בחיפה בעבודה"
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
        label: "אזורי שירות",
        href: "/plumbing/areas"
      },
      {
        label: "אינסטלטור בחיפה",
        href: "/plumbing/areas/haifa"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "האינסטלטור המוביל בחיפה",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המקצועי שלנו בחיפה עומד לרשותכם 24/7 עם ניסיון של שנים בפתרון כל בעיות האינסטלציה. בתור האינסטלטור המוביל בחיפה, אנחנו מתחייבים לשירות מקצועי ואיכותי.",
    image: {
      src: "/images/plumber-haifa-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בחיפה"
    },
    features: [
      "מומחיות מקומית",
      "ציוד מתקדם",
      "שירות מקצועי",
      "זמינות 24/7"
    ],
    benefits: [
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה",
      "שירות אדיב"
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "pricing",
      label: "מחירים",
      href: "#pricing"
    },
    {
      id: "plumber-guide",
      label: "בחירת אינסטלטור",
      href: "#plumber-guide"
    },
    {
      id: "warranty",
      label: "אחריות ושירות",
      href: "#warranty"
    },
    {
      id: "eco-friendly",
      label: "פתרונות ירוקים",
      href: "#eco-friendly"
    },
    {
      id: "innovations",
      label: "חדשנות באינסטלציה",
      href: "#innovations"
    },
    {
      id: "service-areas",
      label: "אזורי שירות בחיפה",
      href: "#service-areas"
    },
    {
      id: "benefits",
      label: "יתרונות",
      href: "#benefits"
    },
    {
      id: "additional-services",
      label: "שירותים נוספים",
      href: "#additional-services"
    },
    {
      id: "professional-info",
      label: "מידע מקצועי",
      href: "#professional-info"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בחיפה",
    subtitle: "מענה מהיר ומקצועי 24/7",
    description: "אנו מספקים שירותי אינסטלציה מקיפים בחיפה והסביבה. הצוות המקצועי שלנו מצויד בידע, ניסיון וכלים מתקדמים לטיפול בכל בעיית אינסטלציה."
  };

  // Custom Content Sections
  const CustomContent = () => {
    return (
      <>
        {/* מדריך לבחירת אינסטלטור */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-16 bg-gradient-to-br from-gray-50 to-white"
          id="plumber-guide"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                המדריך המלא
              </div>
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">איך לבחור אינסטלטור מקצועי?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                בחירת אינסטלטור מקצועי ואמין בחיפה היא החלטה חשובה. הכנו עבורכם מדריך מקיף שיעזור לכם לקבל את ההחלטה הנכונה.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* שאלות חשובות */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">שאלות חשובות לשאול</h3>
                <div className="space-y-4">
                  {[
                    {
                      question: "האם יש לך רישיון והסמכות?",
                      explanation: "חשוב לוודא שהאינסטלטור מוסמך ומורשה"
                    },
                    {
                      question: "האם אתה מספק אחריות על העבודה?",
                      explanation: "אחריות מעידה על ביטחון באיכות העבודה"
                    },
                    {
                      question: "מה המחיר המשוער והאם יש הערכה בכתב?",
                      explanation: "שקיפות במחירים מונעת אי הבנות"
                    },
                    {
                      question: "כמה זמן אתה בתחום?",
                      explanation: "ניסיון הוא מפתח לעבודה איכותית"
                    },
                    {
                      question: "האם יש המלצות מלקוחות קודמים?",
                      explanation: "חוות דעת של לקוחות מספקות תמונה אמיתית"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{item.question}</h4>
                        <p className="text-gray-600 text-sm">{item.explanation}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* סימני איכות */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">סימני איכות לאינסטלטור מקצועי</h3>
                <div className="space-y-6">
                  {[
                    {
                      title: "מקצועיות",
                      description: "ידע טכני מקיף, שימוש בכלים מתקדמים, והתעדכנות מתמדת",
                      icon: "👨‍🔧"
                    },
                    {
                      title: "אמינות",
                      description: "עמידה בזמנים, שקיפות במחירים, ומתן אחריות על העבודה",
                      icon: "🤝"
                    },
                    {
                      title: "ניסיון",
                      description: "שנות ותק בתחום, היכרות עם מגוון בעיות וניסיון בפתרונן",
                      icon: "⭐"
                    },
                    {
                      title: "שירות",
                      description: "יחס אדיב, הסברים ברורים, וזמינות גבוהה",
                      icon: "🎯"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="text-3xl">{item.icon}</div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* טיפים נוספים */}
            <div className="bg-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">טיפים נוספים לבחירה נכונה</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    tip: "בקשו הצעות מחיר ממספר אינסטלטורים",
                    icon: "💰"
                  },
                  {
                    tip: "בדקו חוות דעת ברשת ובקבוצות מקומיות",
                    icon: "🔍"
                  },
                  {
                    tip: "וודאו שיש ביטוח מקצועי",
                    icon: "📋"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 text-center shadow-md"
                  >
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <p className="text-gray-800">{item.tip}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* קריאה לפעולה */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mt-12"
            >
              <p className="text-xl text-gray-600 mb-6">
                אצלנו באשף האינסטלציה, אנחנו האינסטלטור בחיפה שעומד בכל הקריטריונים למקצועיות ואמינות
              </p>
              <a
                href="tel:+972524516082"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                התקשרו עכשיו לייעוץ מקצועי
              </a>
            </motion.div>
          </div>
        </motion.section>

        {/* אחריות ושירות */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white"
          id="warranty"
        >
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-12"
            >
              <div className="inline-block bg-blue-800/50 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                אחריות מלאה על כל עבודה
              </div>
              <h2 className="text-4xl font-bold mb-4">אחריות ושירות ללא פשרות</h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                אנו מתחייבים לאיכות הגבוהה ביותר ומספקים אחריות מקיפה על כל עבודה שאנחנו מבצעים
              </p>
            </motion.div>

            {/* תעודות והסמכות */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                {
                  title: "רישיון משרד העבודה",
                  description: "הסמכה רשמית לביצוע עבודות אינסטלציה",
                  icon: "🏆"
                },
                {
                  title: "ביטוח מקצועי",
                  description: "ביטוח מלא לכל עבודה שאנחנו מבצעים",
                  icon: "📋"
                },
                {
                  title: "תו תקן",
                  description: "שימוש בחומרים באיכות גבוהה עם תו תקן",
                  icon: "✅"
                },
                {
                  title: "ISO 9001",
                  description: "עמידה בתקני איכות בינלאומיים",
                  icon: "🌟"
                }
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    rotate: [0, 2, -2, 0]
                  }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all"
                >
                  <div className="text-4xl mb-4">{cert.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                  <p className="text-blue-100">{cert.description}</p>
                </motion.div>
              ))}
            </div>

            {/* פירוט האחריות */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6">מה כוללת האחריות שלנו?</h3>
                <div className="space-y-4">
                  {[
                    "אחריות מלאה על כל עבודה למשך 12 חודשים",
                    "החלפת חלקים תקולים ללא עלות",
                    "טיפול מיידי בכל תקלה חוזרת",
                    "שירות תמיכה טלפוני 24/7",
                    "ביקורת תקופתית ללא תשלום"
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <svg className="w-6 h-6 text-blue-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-blue-100">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6">התחייבות לשירות מעולה</h3>
                <div className="space-y-6">
                  {[
                    {
                      title: "זמינות מלאה",
                      description: "צוות השירות שלנו זמין 24/7 לכל פנייה או שאלה"
                    },
                    {
                      title: "מקצועיות",
                      description: "צוות מיומן ומקצועי עם ניסיון רב בתחום"
                    },
                    {
                      title: "שקיפות",
                      description: "מחירים ותנאים ברורים ושקופים ללא הפתעות"
                    },
                    {
                      title: "אמינות",
                      description: "עמידה בזמנים ובהתחייבויות שלנו"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="border-b border-white/10 pb-4 last:border-0"
                    >
                      <h4 className="font-bold mb-2">{item.title}</h4>
                      <p className="text-blue-100">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* קריאה לפעולה */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mt-12"
            >
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-8 rounded-2xl max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4">צריכים עזרה? אנחנו כאן בשבילכם</h3>
                <p className="text-blue-100 mb-6">
                  צוות המומחים שלנו זמין 24/7 לכל שאלה או בעיית אינסטלציה
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="tel:+972524516082"
                    className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    התקשרו עכשיו
                  </a>
                  <button className="inline-flex items-center gap-2 bg-blue-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    צ'אט עם נציג
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* אזור ירוק - פתרונות אינסטלציה ידידותיים לסביבה */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-16 bg-gradient-to-br from-green-50 to-white"
          id="eco-friendly"
        >
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-12"
            >
              <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                חושבים על הסביבה
              </div>
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">פתרונות אינסטלציה ירוקים מהאינסטלטור המוביל בחיפה</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                אנחנו מחויבים לספק פתרונות אינסטלציה ידידותיים לסביבה שחוסכים במים ובאנרגיה
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "חסכמים חכמים",
                  description: "התקנת חסכמים מתקדמים שמפחיתים צריכת מים ב-50%",
                  icon: "💧"
                },
                {
                  title: "דודי שמש יעילים",
                  description: "מערכות סולאריות מתקדמות לחימום מים בצורה יעילה",
                  icon: "☀️"
                },
                {
                  title: "מערכות השקיה חכמות",
                  description: "מערכות השקיה אוטומטיות עם חיישני לחות לחיסכון במים",
                  icon: "🌱"
                },
                {
                  title: "מחזור מים אפורים",
                  description: "מערכות למחזור מי כביסה ומקלחת להשקיה",
                  icon: "♻️"
                },
                {
                  title: "ברזים חכמים",
                  description: "ברזים עם חיישנים לחיסכון אוטומטי במים",
                  icon: "🚰"
                },
                {
                  title: "איתור נזילות מתקדם",
                  description: "שימוש בטכנולוגיה מתקדמת לאיתור וטיפול מהיר בנזילות",
                  icon: "🔍"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-green-100 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">היתרונות של אינסטלציה ירוקה</h3>
                  <div className="space-y-4">
                    {[
                      "חיסכון משמעותי בהוצאות המים והחשמל",
                      "שמירה על איכות הסביבה והפחתת פליטת גזי חממה",
                      "שיפור איכות המים בבית",
                      "עמידה בתקנים הירוקים המחמירים ביותר",
                      "הגדלת ערך הנכס"
                    ].map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">המחויבות שלנו לסביבה</h3>
                  <p className="text-gray-600 mb-6">
                    אנחנו באשף האינסטלציה מחויבים לספק פתרונות שלא רק פותרים את בעיות האינסטלציה שלכם, אלא גם תורמים לשמירה על הסביבה. אנחנו משתמשים בחומרים ידידותיים לסביבה ומציעים פתרונות חכמים לחיסכון במים ובאנרגיה.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors"
                  >
                    קבלו ייעוץ לפתרונות ירוקים
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* חדשנות באינסטלציה */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-16 bg-gradient-to-br from-purple-50 to-white"
          id="innovations"
        >
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-12"
            >
              <div className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                טכנולוגיה מתקדמת
              </div>
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">חדשנות באינסטלציה - האינסטלטור הטכנולוגי המוביל בחיפה</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                בתור האינסטלטור המוביל בחיפה, אנחנו משלבים טכנולוגיות מתקדמות ופתרונות חדשניים כדי לספק את השירות הטוב ביותר
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "מצלמות אינספקציה",
                  description: "שימוש במצלמות HD לאיתור מדויק של בעיות בצנרת",
                  icon: "📹"
                },
                {
                  title: "איתור נזילות דיגיטלי",
                  description: "מערכות מתקדמות לאיתור נזילות ללא הרס",
                  icon: "🔍"
                },
                {
                  title: "ניטור חכם",
                  description: "מערכות IoT לניטור צריכת מים ואיתור תקלות בזמן אמת",
                  icon: "📱"
                },
                {
                  title: "רובוטים לניקוי צנרת",
                  description: "שימוש ברובוטים מתקדמים לניקוי יסודי של צנרת",
                  icon: "🤖"
                },
                {
                  title: "מיפוי תלת מימדי",
                  description: "סריקה ומיפוי תלת מימדי של מערכות אינסטלציה",
                  icon: "🗺️"
                },
                {
                  title: "בדיקות לחץ דיגיטליות",
                  description: "בדיקות לחץ מים מדויקות באמצעות מערכות דיגיטליות",
                  icon: "📊"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    rotate: [0, 1, -1, 0],
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-purple-100 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">היתרונות של טכנולוגיה מתקדמת</h3>
                  <div className="space-y-4">
                    {[
                      "איתור מדויק ומהיר של תקלות",
                      "פתרונות יעילים וחסכוניים",
                      "מניעת נזקים מיותרים",
                      "חיסכון בזמן ובעלויות",
                      "תוצאות מדויקות ואמינות"
                    ].map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <svg className="w-6 h-6 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">המחויבות שלנו כאינסטלטור מוביל בחיפה</h3>
                  <p className="text-gray-600 mb-6">
                    בתור האינסטלטור המוביל בחיפה, אנחנו מתעדכנים באופן קבוע בטכנולוגיות החדשות ביותר בתחום. השימוש בטכנולוגיה מתקדמת מאפשר לנו לספק פתרונות מדויקים, יעילים וחסכוניים יותר עבור לקוחותינו.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-purple-700 transition-colors"
                  >
                    גלו עוד על הטכנולוגיות שלנו
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* אזורי שירות בחיפה */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-16 bg-gradient-to-br from-blue-50 to-white"
          id="service-areas"
        >
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אזורי שירות בחיפה והסביבה</h2>
              <p className="text-xl text-gray-600">בתור האינסטלטור המוביל בחיפה, אנחנו מספקים שירותי אינסטלציה מקצועיים בכל רחבי העיר והסביבה, עם זמינות 24/7</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "הדר הכרמל",
                "נווה שאנן",
                "כרמל צרפתי",
                "בת גלים",
                "קריית חיים",
                "קריית שמואל",
                "רמת הנשיא",
                "רמת אלמוגי",
                "נווה דוד"
              ].map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{area}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* יתרונות */}
      <MidPageCTA
        title='צריכים אינסטלטור בחיפה?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section className="py-16 bg-white" id="benefits">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">למה לבחור באשף האינסטלציה - האינסטלטור המוביל בחיפה?</h2>
              <p className="text-xl text-gray-600">הצוות המקצועי שלנו מחויב לספק את השירות הטוב ביותר</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "זמינות 24/7",
                  description: "צוות האינסטלטורים שלנו זמין 24 שעות ביממה, 7 ימים בשבוע",
                  icon: "⏰"
                },
                {
                  title: "מחירים הוגנים",
                  description: "מחירים שקופים וללא הפתעות, עם אחריות מלאה על העבודה",
                  icon: "💰"
                },
                {
                  title: "ניסיון רב",
                  description: "למעלה מ-10 שנות ניסיון בתחום האינסטלציה בחיפה והסביבה",
                  icon: "🏆"
                },
                {
                  title: "ציוד מתקדם",
                  description: "שימוש בטכנולוגיה מתקדמת לאיתור ותיקון תקלות",
                  icon: "🔧"
                },
                {
                  title: "שירות מקצועי",
                  description: "צוות מוסמך ומקצועי עם ידע נרחב בכל סוגי התקלות",
                  icon: "👨‍🔧"
                },
                {
                  title: "אחריות מלאה",
                  description: "אחריות על כל עבודה שאנחנו מבצעים",
                  icon: "✅"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* שירותים נוספים */}
        <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white" id="additional-services">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">שירותי אינסטלציה נוספים בחיפה והסביבה</h2>
              <p className="text-xl opacity-90">האינסטלטור המקצועי והאמין ביותר בחיפה מציע מגוון רחב של שירותי אינסטלציה לבית ולעסק</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "התקנת דודי שמש",
                  description: "התקנה ותיקון דודי שמש וחשמל"
                },
                {
                  title: "שיפוץ אמבטיה",
                  description: "שיפוץ והחלפת אביזרי אמבטיה"
                },
                {
                  title: "טיפול בביוב",
                  description: "פתרונות מקצועיים לבעיות ביוב"
                },
                {
                  title: "התקנת מערכות מים",
                  description: "התקנת מערכות מים חדשות"
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors"
                >
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="opacity-90">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* מידע מקצועי */}
        <section className="py-16 bg-white" id="professional-info">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מידע מקצועי מהאינסטלטור המוביל בחיפה</h2>
              <p className="text-xl text-gray-600">טיפים ומידע שימושי בנושא אינסטלציה מהאינסטלטור המקצועי והמנוסה ביותר בחיפה</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "איך למנוע סתימות?",
                  content: "טיפים חשובים למניעת סתימות בכיור ובאסלה"
                },
                {
                  title: "חיסכון במים",
                  content: "דרכים יעילות לחיסכון בצריכת המים"
                },
                {
                  title: "תחזוקה שוטפת",
                  content: "המלצות לתחזוקה נכונה של מערכת האינסטלציה"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.content}</p>
                  <button className="mt-4 text-blue-600 font-medium hover:text-blue-700 transition-colors">
                    קרא עוד ←
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* אזורים קרובים */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לחיפה</h2>
              <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/plumbing/areas/nesher" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-800">אינסטלטור בנשר</span>
              </Link>
              <Link href="/plumbing/areas/tirat-carmel" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-800">אינסטלטור בטירת הכרמל</span>
              </Link>
              <Link href="/plumbing/areas/krayot" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-800">אינסטלטור בהקריות</span>
              </Link>
              <Link href="/plumbing/areas/atlit" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-800">אינסטלטור בעתלית</span>
              </Link>
            </div>
          </div>
        </section>

        {/* מדריכים שיעניינו אתכם */}
        <section className="py-16 bg-white" id="related-articles">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריכים שיעניינו אתכם</h2>
              <p className="text-xl text-gray-600">טיפים ומידע מקצועי בנושאי אינסטלציה ושיפוצים</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Link href="/blog/renovations/bathroom-renovation-haifa" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">שיפוץ אמבטיה בחיפה: מדריך מקיף לתכנון וביצוע</h3>
                <span className="text-blue-600 font-medium">קרא עוד ←</span>
              </Link>
              <Link href="/blog/plumbing/fix-leaking-faucet" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">תיקון ברז דולף: מדריך מקיף לאיתור וטיפול בנזילות</h3>
                <span className="text-blue-600 font-medium">קרא עוד ←</span>
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  };

  const reviews = [
      {
        "name": "רמי ב.",
        "location": "הדר הכרמל, חיפה",
        "rating": 5,
        "text": "שירות מדהים! הגיעו תוך 20 דקות לתיקון נזילה תחת הכיור. מקצועיים ולא השאירו אחריהם בלגן."
      },
      {
        "name": "יעל כ.",
        "location": "נווה שאנן, חיפה",
        "rating": 5,
        "text": "פתחו סתימה קשה שכלים אחרים לא הצליחו. הסבירו מה עשו ונתנו מחיר לפני כן. ממליצה בחום!"
      },
      {
        "name": "משה ד.",
        "location": "רמת שאול, חיפה",
        "rating": 5,
        "text": "החלפת מכשיר דיוד במים – טכנאי מנוסה, עבד מהר ובצורה נקייה. שירות 24/7 ממש מציל חיים."
      }
    ];

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={reviews}
    >
      <CustomContent />
    </PlumberLayout>
  );
}
