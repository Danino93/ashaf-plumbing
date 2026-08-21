"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

// הוספת variants לאנימציות
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const slideVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const fadeInVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function KrayotPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "plumber-krayot",
    name: "אינסטלטור בקריות",
    description: "שירותי אינסטלציה מקצועיים בקריות והסביבה. מתמחים בפתיחת סתימות, תיקון נזילות, התקנת צנרת ושירותי ביוב. זמינות 24/7.",
    features: [
      "פתיחת סתימות",
      "תיקון נזילות",
      "התקנת צנרת",
      "שירותי ביוב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה"
    ],
    images: [{
      url: "/images/plumber-krayot-hero.jpg",
      width: 1200,
      height: 800,
      alt: "אינסטלטור מקצועי בקריות בעבודה"
    }],
    priceRange: "₪₪-₪₪₪"
  };

  // City Info
  const cityInfo: CityInfo = {
    id: "krayot",
    name: "הקריות",
    nameInEnglish: "Krayot",
    region: "צפון",
    description: "הקריות הן אגד ערים במטרופולין חיפה הכולל את קריית ביאליק, קריית מוצקין, קריית ים וקריית אתא. האזור מציע שירותי אינסטלציה מקצועיים לכל התושבים.",
    coordinates: {
      latitude: 32.8275,
      longitude: 35.0729
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בקריות | הגעה ב-30 דקות | שירות 24/7",
    description: "אינסטלטור בקריות? ברז שבור בקריות? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מיר מוסכם לפני העבודה ✓ שירות 24/7 ת. ",
    keywords: ["אינסטלטור בקריות", "אינסטלטור המקצוענים בקריות", "שרברב בקריות", "אינסטלטור בקריית ביאליק", "אינסטלטור בקריית מוצקין", "אינסטלטור בקריית ים", "תיקון נזילות בקריות", "פתיחת סתימות בקריות"],
    openGraph: {
      title: "אינסטלטור בקריות | הגעה ב-30 דקות | שירות 24/7",
      description: "סתימה? ברז שבור בקריות? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      url: "https://ashaf-d.com/plumbing/areas/krayot",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [{
        url: "/images/plumber-krayot-hero.jpg",
        width: 1200,
        height: 630,
        alt: "אינסטלטור מקצועי בקריות"
      }]
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/krayot",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בקריות",
    subtitle: "שירות 24/7 עם הגעה תוך 30 דקות",
    description: "אינסטלטור מקצועי בכל הקריות: קריית ביאליק, קריית מוצקין, קריית ים, קריית אתא וקריית חיים. 15+ שנות ניסיון בפתיחת סתימות, תיקון נזילות והחלפת צנרת במתחמי דיור גדולים. הגעה ב-30 דקות.",
    mainImage: {
      src: "/images/plumber-krayot-main.jpg",
      alt: "אינסטלטור מקצועי בקריות בעבודה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בקריות", href: "/plumbing/areas/krayot" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לאינסטלציה בקריות",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המקצועי שלנו מספק שירות מהיר ואיכותי בכל רחבי הקריות. אנחנו מתמחים בפתרון כל בעיות האינסטלציה, מפתיחת סתימות ועד החלפת צנרת.",
    image: {
      src: "/images/plumber-expert-krayot.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בקריות"
    },
    features: [
      "פתיחת סתימות",
      "תיקון נזילות",
      "התקנת צנרת",
      "שירותי ביוב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה"
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "אודות",
      href: "#about"
    },
    {
      id: "green-solutions",
      label: "פתרונות ירוקים",
      href: "#green-solutions"
    },
    {
      id: "innovation",
      label: "חדשנות",
      href: "#innovation"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "pricing",
      label: "מחירון",
      href: "#pricing"
    },
    {
      id: "service-areas",
      label: "אזורי שירות",
      href: "#service-areas"
    },
    {
      id: "testimonials",
      label: "המלצות",
      href: "#testimonials"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "plumber-guide",
      label: "מדריך לבחירת אינסטלטור",
      href: "#plumber-guide"
    },
    {
      id: "warranty",
      label: "אחריות ושירות",
      href: "#warranty"
    },
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בקריות",
    subtitle: "פתרונות אינסטלציה מתקדמים",
    description: "אנחנו מספקים שירותי אינסטלציה מקצועיים בכל רחבי הקריות, כולל קריית ביאליק, קריית מוצקין, קריית ים וקריית אתא. הצוות שלנו מצויד בכלים המתקדמים ביותר ומספק פתרונות מהירים ויעילים לכל בעיית אינסטלציה."
  };

  const reviews = [
      {
        "name": "גיל ה.",
        "location": "קריית ים",
        "rating": 5,
        "text": "שירות מצוין לתיקון דוד שמש שדלף. מהירים, מקצועיים ומחיר הוגן. אחריות על העבודה."
      },
      {
        "name": "ריבה מ.",
        "location": "קריית מוצקין",
        "rating": 5,
        "text": "פתחו סתימה קשה בביוב. הגיעו מהר בלילה, פתרו הכל ולא השאירו לכלוך. ממליצה!"
      },
      {
        "name": "אלי ש.",
        "location": "קריית ביאליק",
        "rating": 5,
        "text": "תיקון נזילה תחת האמבטיה. אינסטלטור מנוסה שידע בדיוק מה לעשות. שירות מקצועי לחלוטין."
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
      {/* תקשן 1: אודות השירות */}
      <section id="about" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אינסטלטור מקצועי בקריות - למה לבחור בנו?</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">מקצועיות ואמינות</h3>
                    <p className="text-gray-600">צוות האינסטלטורים שלנו מוסמך ובעל ניסיון רב בטיפול בכל סוגי בעיות האינסטלציה. אנחנו מתחייבים לאיכות ומקצועיות ללא פשרות.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">זמינות מיידית</h3>
                    <p className="text-gray-600">אנחנו זמינים 24/7, כולל בשבתות וחגים. מגיעים תוך 30 דקות לכל מקום בקריות - קריית ביאליק, קריית מוצקין, קריית ים וקריית אתא.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">מחירים הוגנים</h3>
                    <p className="text-gray-600">אנחנו מציעים מחירים הוגנים ושקופים, ללא הפתעות. תקבלו הצעת מחיר מדויקת לפני תחילת העבודה.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">אחריות מלאה</h3>
                    <p className="text-gray-600">אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים. אתם יכולים להיות רגועים שהעבודה תתבצע על הצד הטוב ביותר.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-800 mb-4">שירות אינסטלציה מקצועי בכל הקריות</h3>
              <p className="text-blue-700 leading-relaxed">
                אנחנו מספקים שירותי אינסטלציה מקיפים בכל רחבי הקריות. הצוות המקצועי שלנו מצויד בכלים המתקדמים ביותר ומביא איתו ניסיון של שנים בטיפול בכל סוגי בעיות האינסטלציה. אנחנו מתמחים בפתיחת סתימות, תיקון נזילות, החלפת צנרת, התקנת דודי שמש וכל שירותי האינסטלציה הנדרשים.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן: אזור ירוק */}
      <section id="green-solutions" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl p-6 md:p-8"
          >
            <motion.div
              variants={fadeInVariants}
              className="text-center mb-8"
            >
              <span className="inline-block text-4xl mb-4">🌱</span>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">פתרונות אינסטלציה ירוקים</h2>
              <p className="text-xl text-gray-600">חוסכים במים, שומרים על הסביבה</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                variants={containerVariants}
                className="space-y-6"
              >
                <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">פתרונות חסכוניים במים</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: "ברזים חסכוניים",
                        description: "התקנת ברזים עם חסכמים המפחיתים את צריכת המים ב-50%"
                      },
                      {
                        title: "מערכות השקיה חכמות",
                        description: "מערכות טפטוף וחיישני גשם לחיסכון במים בגינה"
                      },
                      {
                        title: "אסלות דו-כמותיות",
                        description: "חיסכון משמעותי במים בכל הדחה"
                      },
                      {
                        title: "מערכות סינון",
                        description: "מערכות לטיהור וסינון מים לשימוש חוזר"
                      }
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-green-900">{item.title}</h4>
                          <p className="text-green-700 text-sm">{item.description}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <div className="space-y-6">
                <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">יתרונות לסביבה ולכיס</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "חיסכון כספי",
                        description: "הפחתה משמעותית בחשבון המים החודשי",
                        icon: "💰"
                      },
                      {
                        title: "ידידותי לסביבה",
                        description: "הפחתת צריכת המים והשפעה על משבר המים",
                        icon: "🌍"
                      },
                      {
                        title: "יעילות אנרגטית",
                        description: "שימוש במערכות חסכוניות באנרגיה",
                        icon: "⚡"
                      },
                      {
                        title: "תחזוקה פשוטה",
                        description: "מערכות מודרניות הדורשות פחות תחזוקה",
                        icon: "🔧"
                      }
                    ].map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 bg-green-50 rounded-lg p-4"
                      >
                        <span className="text-2xl">{benefit.icon}</span>
                        <div>
                          <h4 className="font-semibold text-green-900">{benefit.title}</h4>
                          <p className="text-green-700 text-sm">{benefit.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן: חדשנות באינסטלציה */}
      <section id="innovation" className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.span
              variants={itemVariants}
              className="inline-block text-4xl mb-4"
            >
              🔬
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4"
            >
              חדשנות באינסטלציה
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600"
            >
              הטכנולוגיות המתקדמות ביותר בשירות הלקוחות שלנו
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-blue-900 mb-4">טכנולוגיות מתקדמות</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "צילום צנרת דיגיטלי",
                      description: "מצלמות HD לאיתור מדויק של בעיות בצנרת"
                    },
                    {
                      title: "איתור נזילות תרמי",
                      description: "שימוש במצלמות תרמיות לגילוי נזילות נסתרות"
                    },
                    {
                      title: "ניקוי בלחץ מים",
                      description: "מכשור מתקדם לניקוי יסודי של צנרת"
                    },
                    {
                      title: "בדיקות לחץ ממוחשבות",
                      description: "מערכות דיגיטליות לבדיקת תקינות הצנרת"
                    }
                  ].map((tech, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-900">{tech.title}</h4>
                        <p className="text-blue-700 text-sm">{tech.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-blue-900 mb-4">יתרונות הטכנולוגיה</h3>
                <div className="grid gap-4">
                  {[
                    {
                      title: "דיוק מרבי",
                      description: "איתור מדויק של בעיות ללא צורך בהריסה מיותרת",
                      icon: "🎯"
                    },
                    {
                      title: "חיסכון בזמן",
                      description: "פתרון בעיות מהיר יותר בעזרת טכנולוגיה מתקדמת",
                      icon: "⚡"
                    },
                    {
                      title: "פתרונות ארוכי טווח",
                      description: "טיפול שורש בבעיות במקום פתרונות זמניים",
                      icon: "🔄"
                    },
                    {
                      title: "שקיפות מלאה",
                      description: "הצגת הבעיה והפתרון באופן ויזואלי ללקוח",
                      icon: "👁️"
                    }
                  ].map((advantage, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-blue-50 rounded-lg p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{advantage.icon}</span>
                        <div>
                          <h4 className="font-semibold text-blue-900">{advantage.title}</h4>
                          <p className="text-blue-700 text-sm">{advantage.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 2: שירותים מובילים */}
      <section id="main-services" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4"
            >
              השירותים המובילים שלנו בקריות
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600"
            >
              פתרונות אינסטלציה מקצועיים לכל בעיה
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              {
                title: "פתיחת סתימות",
                description: "שירות מקצועי לפתיחת סתימות בכיורים, אסלות וביוב. אנחנו משתמשים בציוד המתקדם ביותר כדי לפתור את הבעיה במהירות וביעילות.",
                icon: "🚰",
                color: "blue"
              },
              {
                title: "תיקון נזילות",
                description: "איתור ותיקון נזילות בצנרת, גג וקירות. אנחנו משתמשים בטכנולוגיה מתקדמת לאיתור מדויק של הנזילה ותיקונה.",
                icon: "💧",
                color: "green"
              },
              {
                title: "החלפת צנרת",
                description: "החלפת צנרת ישנה בחדשה, כולל צנרת ביוב, מים ודלוחין. עבודה מקצועית עם חומרים איכותיים ואחריות מלאה.",
                icon: "🔧",
                color: "purple"
              },
              {
                title: "התקנת דודי שמש",
                description: "התקנה ותיקון של דודי שמש וחשמל. שירות מקצועי עם אחריות יצרן ואחריות על ההתקנה.",
                icon: "☀️",
                color: "yellow"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300`}
              >
                <div className={`w-16 h-16 rounded-full bg-${service.color}-100 flex items-center justify-center mb-4 mx-auto md:mx-0`}>
                  <span className="text-2xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* סקשן 3: אזורי שירות */}
      <section id="service-areas" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות בקריות</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="aspect-[4/3] relative rounded-xl overflow-hidden mb-6">
                  <Image
                    src="/images/krayot-map.jpg"
                    alt="מפת אזורי השירות בקריות"
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="bg-blue-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">זמני הגעה מהירים</h3>
                  <p className="text-blue-700">אנחנו מתחייבים להגיע תוך 30 דקות לכל מקום בקריות, 24/7</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">אזורי השירות שלנו כוללים:</h3>
                  <ul className="grid gap-3">
                    {[
                      { city: "קריית ביאליק", areas: "כל השכונות" },
                      { city: "קריית מוצקין", areas: "כל השכונות" },
                      { city: "קריית ים", areas: "כל השכונות" },
                      { city: "קריית אתא", areas: "כל השכונות" }
                    ].map((city, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-50 rounded-lg p-4"
                      >
                        <h4 className="font-semibold text-gray-900">{city.city}</h4>
                        <p className="text-gray-600 text-sm">{city.areas}</p>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">שירות בכל הקריות</h3>
                  <p className="text-green-700">אנחנו מכסים את כל אזור הקריות ומספקים שירות מהיר ומקצועי בכל מקום</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 4: המלצות לקוחות */}
      <section id="testimonials" className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מה הלקוחות שלנו אומרים</h2>
            <p className="text-xl text-gray-600">ההמלצות הטובות ביותר מגיעות מהלקוחות המרוצים שלנו</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "דני כהן",
                location: "קריית ביאליק",
                rating: 5,
                text: "שירות מעולה! הגיעו תוך 20 דקות ופתרו את הבעיה במהירות וביעילות. ממליץ בחום!",
                image: "/images/testimonial-1.jpg"
              },
              {
                name: "מירי לוי",
                location: "קריית מוצקין",
                rating: 5,
                text: "אינסטלטור מקצועי ואמין. טיפל בנזילה שהייתה לנו במטבח בצורה יסודית. מחיר הוגן ושירות מצוין.",
                image: "/images/testimonial-2.jpg"
              },
              {
                name: "יוסי אברהם",
                location: "קריית ים",
                rating: 5,
                text: "הזמנתי שירות לפתיחת סתימה קשה בביוב. הגיעו מהר, עבדו נקי ומקצועי, והמחיר היה הוגן. ממליץ!",
                image: "/images/testimonial-3.jpg"
              },
              {
                name: "רחל שמעוני",
                location: "קריית אתא",
                rating: 5,
                text: "שירות אדיב ומקצועי. החליפו לנו את כל הצנרת בדירה בצורה מושלמת. עבודה נקייה ומחיר משתלם.",
                image: "/images/testimonial-4.jpg"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden relative">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                  <div className="mr-auto">
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <span key={i} className="text-yellow-400">⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 5: שאלות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור בהקריות?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
            
            <div className="space-y-6">
              {[
                {
                  question: "כמה זמן לוקח לכם להגיע?",
                  answer: "אנחנו מתחייבים להגיע תוך 30 דקות לכל מקום בקריות. במקרים דחופים, נעשה כל מאמץ להגיע אף מהר יותר."
                },
                {
                  question: "האם אתם נותנים אחריות על העבודה?",
                  answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים. משך האחריות משתנה בהתאם לסוג העבודה."
                },
                {
                  question: "האם אתם עובדים בשבת?",
                  answer: "כן, אנחנו מספקים שירות 24/7, כולל שבתות וחגים, למקרים דחופים."
                },
                {
                  question: "איך מתבצע התשלום?",
                  answer: "אנחנו מקבלים תשלום במזומן, כרטיסי אשראי, והעברה בנקאית. המחיר נקבע מראש ואין הפתעות."
                },
                {
                  question: "האם אתם מטפלים בכל סוגי בעיות האינסטלציה?",
                  answer: "כן, אנחנו מטפלים בכל סוגי בעיות האינסטלציה: פתיחת סתימות, תיקון נזילות, החלפת צנרת, התקנת דודים ועוד."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-gray-200 pb-4 last:border-0"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 6: טיפים מקצועיים */}
      <section id="tips" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
            <p className="text-xl text-gray-600">עצות מועילות לשמירה על מערכת אינסטלציה תקינה</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "מניעת סתימות",
                description: "השתמשו במסנן בכיור המטבח, הימנעו מהשלכת שמן ושאריות מזון לכיור, ונקו את המסננים באופן קבוע.",
                icon: "🚰"
              },
              {
                title: "חיסכון במים",
                description: "תקנו נזילות מיד כשהן מתגלות, התקינו חסכמים בברזים, ובדקו את מד המים באופן קבוע.",
                icon: "💧"
              },
              {
                title: "תחזוקת דוד שמש",
                description: "בצעו ניקוי וטיפול תקופתי לדוד השמש, בדקו את תקינות הקולטים ווסתו את הטמפרטורה בהתאם לעונה.",
                icon: "☀️"
              },
              {
                title: "מניעת נזילות",
                description: "בדקו באופן קבוע את הצנרת הגלויה, שימו לב לכתמי רטיבות ולשינויים בלחץ המים.",
                icon: "🔧"
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-2xl">{tip.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{tip.title}</h3>
                </div>
                <p className="text-gray-600">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 7: קריאה לפעולה */}
      <section id="cta" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 md:p-12 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">צריכים אינסטלטור מקצועי בקריות?</h2>
            <p className="text-xl text-blue-100 mb-8">אנחנו כאן בשבילכם 24/7. התקשרו עכשיו וקבלו שירות מקצועי תוך 30 דקות!</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                052-4516082
              </a>
              
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors"
              >
                צור קשר
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 8: מפת הגעה */}
      <section id="map" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="aspect-[16/9] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26772.914916849!2d35.0729!3d32.8275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151dba4c750de845%3A0xc35d23982a81529a!2z16fXqNeZ15nXqiDXkdeZ15DXnNeZ16c!5e0!3m2!1siw!2sil!4v1647856432015!5m2!1siw!2sil"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
            
            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">כתובת</h3>
                  <p className="text-gray-600">שירות בכל רחבי הקריות</p>
                  <p className="text-gray-600">קריית ביאליק, קריית מוצקין, קריית ים, קריית אתא</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">שעות פעילות</h3>
                  <p className="text-gray-600">24/7</p>
                  <p className="text-gray-600">כולל שבתות וחגים</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 9: מדריך לבחירת אינסטלטור */}
      <section id="plumber-guide" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">המדריך המקיף לבחירת אינסטלטור מקצועי</h2>
              <p className="text-xl text-gray-600">כיצד לבחור את האינסטלטור הנכון עבורכם?</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-blue-800 mb-4">שאלות חשובות לשאול</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        question: "האם יש לך רישיון והסמכות?",
                        explanation: "חשוב לוודא שהאינסטלטור מוסמך ומורשה לעבוד"
                      },
                      {
                        question: "כמה שנות ניסיון יש לך?",
                        explanation: "ניסיון מעיד על מקצועיות ואמינות"
                      },
                      {
                        question: "האם אתה נותן אחריות על העבודה?",
                        explanation: "אחריות מעידה על ביטחון באיכות העבודה"
                      },
                      {
                        question: "האם יש המלצות מלקוחות קודמים?",
                        explanation: "המלצות הן המפתח להבנת איכות השירות"
                      },
                      {
                        question: "מה כולל המחיר?",
                        explanation: "חשוב להבין את כל העלויות מראש"
                      }
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col"
                      >
                        <span className="font-semibold text-blue-900">{item.question}</span>
                        <span className="text-blue-700 text-sm">{item.explanation}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-800 mb-4">סימני אזהרה</h3>
                  <ul className="space-y-3">
                    {[
                      "אינסטלטור שמסרב לתת אחריות",
                      "הצעת מחיר נמוכה באופן חשוד",
                      "חוסר שקיפות במחירים",
                      "אי מתן חשבונית",
                      "חוסר מקצועיות בתקשורת"
                    ].map((warning, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 text-red-700"
                      >
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>{warning}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">סימנים לאינסטלטור מקצועי</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: "מקצועיות",
                        description: "ידע מקיף, ניסיון מוכח וגישה מקצועית"
                      },
                      {
                        title: "שקיפות",
                        description: "מחירים ברורים ותקשורת פתוחה"
                      },
                      {
                        title: "זמינות",
                        description: "מגיע בזמן ונותן מענה מהיר"
                      },
                      {
                        title: "אחריות",
                        description: "נותן אחריות על העבודה ועומד מאחוריה"
                      },
                      {
                        title: "המלצות",
                        description: "יכול להציג המלצות מלקוחות מרוצים"
                      }
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-green-900">{item.title}</h4>
                          <p className="text-green-700 text-sm">{item.description}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-purple-800 mb-4">טיפים נוספים</h3>
                  <ul className="space-y-3">
                    {[
                      "בקשו הצעת מחיר מפורטת בכתב",
                      "בדקו המלצות ודירוגים באינטרנט",
                      "וודאו שיש ביטוח מקצועי",
                      "שאלו על שיטות העבודה והציוד",
                      "בקשו הסבר מפורט על הבעיה והפתרון"
                    ].map((tip, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 text-purple-700"
                      >
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{tip}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 10: אחריות ושירות */}
      <section id="warranty" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">אחריות ושירות ללא פשרות</h2>
              <p className="text-xl text-gray-600">המחויבות שלנו לאיכות ומקצועיות</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4">תעודות והסמכות</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: "רישיון משרד העבודה",
                        description: "הסמכה רשמית לעבודות אינסטלציה"
                      },
                      {
                        title: "תעודת מקצוע",
                        description: "הכשרה מקצועית מקיפה"
                      },
                      {
                        title: "אישור בטיחות",
                        description: "עמידה בתקני בטיחות מחמירים"
                      },
                      {
                        title: "ביטוח מקצועי",
                        description: "כיסוי ביטוחי מלא לכל עבודה"
                      }
                    ].map((cert, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold">{cert.title}</h4>
                          <p className="text-blue-100 text-sm">{cert.description}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-yellow-800 mb-4">תנאי האחריות שלנו</h3>
                  <ul className="space-y-3">
                    {[
                      "אחריות מלאה על כל עבודה למשך 12 חודשים",
                      "אחריות יצרן על חלקי חילוף",
                      "תיקון חוזר ללא עלות במקרה הצורך",
                      "שקיפות מלאה בתנאי האחריות",
                      "תיעוד מפורט של העבודה שבוצעה"
                    ].map((warranty, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 text-yellow-800"
                      >
                        <svg className="w-5 h-5 flex-shrink-0 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{warranty}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">התחייבות לשירות מעולה</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "זמינות 24/7",
                        description: "שירות זמין בכל שעה, כולל שבתות וחגים"
                      },
                      {
                        title: "הגעה מהירה",
                        description: "מתחייבים להגיע תוך 30 דקות לכל מקום בקריות"
                      },
                      {
                        title: "צוות מקצועי",
                        description: "אינסטלטורים מוסמכים עם ניסיון רב"
                      },
                      {
                        title: "ציוד מתקדם",
                        description: "שימוש בטכנולוגיה החדישה ביותר"
                      },
                      {
                        title: "שקיפות מלאה",
                        description: "מחירים ותנאים ברורים מראש"
                      }
                    ].map((service, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-lg p-4 shadow-sm"
                      >
                        <h4 className="font-semibold text-green-900 mb-1">{service.title}</h4>
                        <p className="text-green-700 text-sm">{service.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-indigo-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-indigo-800 mb-4">תהליך העבודה שלנו</h3>
                  <ol className="space-y-4">
                    {[
                      {
                        step: "1",
                        title: "אבחון ראשוני",
                        description: "בדיקה מקיפה של הבעיה"
                      },
                      {
                        step: "2",
                        title: "הצעת מחיר",
                        description: "מחיר שקוף וברור מראש"
                      },
                      {
                        step: "3",
                        title: "ביצוע העבודה",
                        description: "עבודה מקצועית ויסודית"
                      },
                      {
                        step: "4",
                        title: "בדיקת איכות",
                        description: "וידוא שהכל תקין"
                      },
                      {
                        step: "5",
                        title: "מתן אחריות",
                        description: "תיעוד ואחריות מלאה"
                      }
                    ].map((process, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-8 h-8 bg-indigo-200 rounded-full flex items-center justify-center flex-shrink-0 text-indigo-800 font-bold">
                          {process.step}
                        </div>
                        <div>
                          <h4 className="font-semibold text-indigo-900">{process.title}</h4>
                          <p className="text-indigo-700 text-sm">{process.description}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* המשך הסקשנים הקיימים */}
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים להקריות</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/haifa" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בחיפה</span>
            </Link>
            <Link href="/plumbing/areas/nesher" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בנשר</span>
            </Link>
            <Link href="/plumbing/areas/akko" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בעכו</span>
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
            <Link href="/blog/plumbing/low-water-pressure" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">זרם חלש בברז או במקלחת? למה יש בעיות בלחץ המים בבית ואיך לפתור</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/no-water-at-home" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">אין מים בבית: מדריך מקיף לאיתור וטיפול בבעיה</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
