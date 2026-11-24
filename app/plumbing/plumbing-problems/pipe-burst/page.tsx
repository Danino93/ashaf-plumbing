"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

export default function PipeBurstPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "pipe-burst",
    name: "תיקון פיצוץ בצינור",
    description: "שירות חירום מקצועי לתיקון פיצוץ בצינור 24/7. צוות מומחים מיומן, הגעה מהירה, ומחירים הוגנים.",
    shortDescription: "שירות חירום 24/7 לתיקון פיצוץ בצינור",
    features: [
      "איתור מדויק של הפיצוץ",
      "תיקון מקצועי ומהיר",
      "שימוש בציוד מתקדם",
      "אחריות מלאה על העבודה"
    ],
    benefits: [
      "הגעה תוך 30 דקות",
      "מניעת נזקי מים נוספים",
      "חיסכון בעלויות ארוכות טווח",
      "שקט נפשי מלא"
    ],
    priceRange: "₪₪₪",
    images: [
      {
        url: "/images/pipe-burst-emergency.jpg",
        alt: "תיקון פיצוץ בצינור",
        width: 800,
        height: 600
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "פיצוץ בצינור | שירות תיקון מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות חירום 24/7 לתיקון פיצוץ בצינור. מומחים בטיפול בפיצוצי צנרת, איתור נזילות ותיקון מיידי. הגעה תוך 30 דקות בכל אזור חיפה והקריות. התקשרו עכשיו!",
    keywords: ["פיצוץ בצינור", "תיקון פיצוץ בצינור", "נזילת מים", "תיקון צנרת", "אינסטלטור מקצועי", "שירות 24/7", "תיקון נזילות", "החלפת צנרת"],
    openGraph: {
      title: "✅ פיצוץ בצינור - שירות חירום מקצועי 24/7",
      description: "שירות מקצועי לתיקון פיצוץ בצינור עם אחריות מלאה. צוות מומחים מיומן, הגעה מהירה, ומחירים הוגנים. התקשרו עכשיו לפתרון מיידי!",
      url: "https://ashaf-d.com/plumbing/plumbing-problems/pipe-burst",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/pipe-burst-emergency.jpg",
          width: 800,
          height: 600,
          alt: "תיקון פיצוץ בצינור"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Hero Section Data
  const heroData: HeroData = {
    title: "תיקון פיצוץ בצינור",
    subtitle: "שירות חירום 24/7",
    description: "צוות המומחים שלנו מגיע תוך 30 דקות לתיקון מקצועי של פיצוץ בצינור. עם ציוד מתקדם ושנים של ניסיון, אנחנו מבטיחים פתרון מהיר ואיכותי.",
    mainImage: {
      src: "/images/pipe-burst-hero.jpg",
      alt: "תיקון פיצוץ בצינור מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "פיצוץ בצינור", href: "/plumbing/plumbing-problems/pipe-burst" }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים לתיקון פיצוץ בצינור",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר לאיתור ותיקון פיצוצי צנרת",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן פיצוץ בצינור"
    },
    features: [
      "איתור מדויק של הפיצוץ",
      "שימוש בטכנולוגיה מתקדמת",
      "צוות מקצועי ומיומן",
      "זמינות 24/7"
    ],
    benefits: [
      "הגעה תוך 30 דקות",
      "אחריות מלאה על העבודה",
      "מחירים הוגנים",
      "שירות אדיב ומקצועי"
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    { id: "symptoms", label: "סימנים לפיצוץ", href: "#symptoms" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "emergency", label: "שירות חירום", href: "#emergency" },
    { id: "advantages", label: "למה לבחור בנו", href: "#advantages" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "testimonials", label: "המלצות", href: "#testimonials" },
    { id: "myths", label: "מיתוסים נפוצים", href: "#myths" },
    { id: "emergency-guide", label: "מדריך חירום", href: "#emergency-guide" },
    { id: "regulations", label: "תקנים ותקנות", href: "#regulations" },
    { id: "insurance", label: "מדריך ביטוח", href: "#insurance" }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "שירות מקצועי לתיקון פיצוץ בצינור",
    subtitle: "פתרון מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי לתיקון פיצוץ בצינור 24/7. צוות המומחים שלנו מגיע אליכם תוך 30 דקות עם כל הציוד הנדרש לפתרון מהיר ויעיל."
  };

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 1, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const slideIn = {
    initial: { opacity: 1, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5 }
  };

  const scaleIn = {
    initial: { opacity: 1, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 }
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן עיקרי */}
      <motion.div 
        className="space-y-12"
        variants={staggerChildren}
        initial="initial"
        animate="animate"
      >
        {/* סקשן 1: סימנים לפיצוץ בצינור */}
        <motion.section 
          id="symptoms" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={scaleIn}
          >
            סימנים לפיצוץ בצינור - איך לזהות?
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={staggerChildren}
          >
            <motion.div className="space-y-4" variants={slideIn}>
              {/* סימנים דחופים - דורשים טיפול מיידי */}
              <div className="bg-red-50 p-4 rounded-xl border-2 border-red-200 mb-6">
                <h3 className="text-red-600 font-bold text-xl mb-3">סימנים דחופים - נדרש טיפול מיידי:</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-red-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">זרימת מים חזקה</h4>
                      <p className="text-gray-600">מים פורצים מהקיר או מהרצפה - סכנה מיידית למבנה</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-red-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">ירידת לחץ משמעותית</h4>
                      <p className="text-gray-600">אין כמעט מים בברזים - מצביע על פיצוץ גדול בצנרת הראשית</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* סימנים מוקדמים - דורשים בדיקה */}
              <div className="bg-yellow-50 p-4 rounded-xl border-2 border-yellow-200">
                <h3 className="text-yellow-600 font-bold text-xl mb-3">סימנים מוקדמים - נדרשת בדיקה:</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">רעשים חריגים בצנרת</h4>
                      <p className="text-gray-600">צלילי נקישות, שריקות או טפטוף כשאין שימוש במים</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">סימני רטיבות</h4>
                      <p className="text-gray-600">כתמי רטיבות, עובש או התקלפות צבע בקירות ובתקרה</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="space-y-6" variants={slideIn}>
              {/* סימנים נוספים */}
              <div className="bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                <h3 className="text-blue-600 font-bold text-xl mb-3">סימנים נוספים לשים לב אליהם:</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">חשבון מים גבוה</h4>
                      <p className="text-gray-600">עלייה פתאומית בצריכת המים ללא שינוי בהרגלי השימוש</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2M6 7l-3-1m3 1l3 9a5.002 5.002 0 006.001 0M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">שינויים בקרקע</h4>
                      <p className="text-gray-600">שקיעות בגינה או בריצוף, צמיחה חריגה של צמחייה</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* טיפ מקצועי */}
              <div className="bg-green-50 p-4 rounded-xl border-2 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-green-600 font-bold text-xl">טיפ מקצועי</h3>
                </div>
                <p className="text-gray-600">
                  מומלץ לבצע בדיקה תקופתית של מד המים בשעות הלילה כשאין שימוש במים. 
                  אם המד מסתובב, זה סימן לנזילה או פיצוץ שדורש בדיקה מקצועית.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 2: פתרונות מקצועיים */}
        <motion.section 
          id="solutions" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={scaleIn}
          >
            הפתרונות המקצועיים שלנו
          </motion.h2>
          <motion.div 
            className="space-y-8"
            variants={staggerChildren}
          >
            {/* קטגוריות פתרונות */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "איתור מתקדם",
                  desc: "שימוש במצלמות תרמיות ומערכות סונאר לאיתור מדויק של הפיצוץ",
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  ),
                  features: ["מצלמות תרמיות", "מערכות סונאר", "איתור ללא הרס"]
                },
                {
                  title: "תיקון מקצועי",
                  desc: "פתרונות תיקון מותאמים אישית לכל סוג של פיצוץ בצנרת",
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  ),
                  features: ["החלפת צנרת", "תיקון נקודתי", "שרוול פנימי"]
                },
                {
                  title: "מניעה והגנה",
                  desc: "פתרונות מתקדמים למניעת פיצוצים עתידיים והגנה על הצנרת",
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  ),
                  features: ["ווסתי לחץ", "מערכות ניטור", "ציפוי מגן"]
                }
              ].map((solution, index) => (
                <motion.div 
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md"
                  variants={fadeInUp}
                  whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-blue-500 text-white p-3 rounded-lg w-fit mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {solution.icon}
                    </svg>
                  </div>
                  <h3 className="font-bold text-xl mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-4">{solution.desc}</p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* טכנולוגיות מתקדמות */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-2xl font-bold text-center mb-6">הטכנולוגיות המתקדמות שלנו</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-lg">מצלמת אינפרא-אדום</h4>
                  </div>
                  <p className="text-gray-600">מאפשרת לנו לזהות נזילות ופיצוצים מוסתרים בקירות ובתקרות, ללא צורך בהרס מיותר.</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-lg">מערכת סונאר מתקדמת</h4>
                  </div>
                  <p className="text-gray-600">מאתרת סדקים ופגמים בצנרת תת-קרקעית ומאפשרת טיפול ממוקד ויעיל.</p>
                </div>
              </div>
            </div>

            {/* יתרונות הפתרונות שלנו */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-center mb-6">היתרונות של הפתרונות שלנו</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "חיסכון בזמן",
                    desc: "איתור מהיר ומדויק מקצר משמעותית את זמן התיקון",
                    icon: "⚡"
                  },
                  {
                    title: "חיסכון בעלויות",
                    desc: "טיפול ממוקד מונע נזק מיותר וחוסך בעלויות תיקון",
                    icon: "💰"
                  },
                  {
                    title: "פתרון ארוך טווח",
                    desc: "שימוש בחומרים איכותיים ושיטות מתקדמות מבטיח עמידות לאורך זמן",
                    icon: "🎯"
                  }
                ].map((advantage, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl mb-3">{advantage.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{advantage.title}</h4>
                    <p className="text-gray-600">{advantage.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 3: שירות חירום */}
        <motion.section 
          id="emergency" 
          className="bg-red-50 rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex flex-col md:flex-row gap-8 items-center"
            variants={staggerChildren}
          >
            <motion.div 
              className="flex-1 text-center"
              variants={slideIn}
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">שירות חירום 24/7</h2>
              <p className="text-gray-600 mb-6">פיצוץ בצינור יכול לקרות בכל רגע. אנחנו זמינים 24/7 לתת מענה מהיר ומקצועי.</p>
              <div className="flex gap-4">
                <a href="tel:+972524516082" className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
                  חייגו עכשיו
                </a>
                <a href="#contact" className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold border-2 border-red-600 hover:bg-red-50 transition-colors">
                  צור קשר
                </a>
              </div>
            </motion.div>
            <motion.div 
              className="flex-1 relative h-64 rounded-xl overflow-hidden"
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/images/emergency-service.jpg"
                alt="שירות חירום לתיקון פיצוץ בצינור"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 4: יתרונות השירות */}
        <motion.section 
          className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-8 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-8 text-center"
            variants={scaleIn}
          >
            למה לבחור בנו?
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            {[1, 2, 3, 4].map((_, index) => (
              <motion.div 
                key={index}
                className="text-center"
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  y: -5 
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2">הגעה מהירה</h3>
                <p className="text-blue-100">תוך 30 דקות מרגע הקריאה</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 5: תהליך העבודה */}
        <motion.section 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={scaleIn}
          >
            תהליך העבודה שלנו
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            {[1, 2, 3, 4].map((_, index) => (
              <motion.div 
                key={index}
                className="relative"
                variants={fadeInUp}
              >
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="font-bold text-xl mb-2">יצירת קשר</h3>
                <p className="text-gray-600">התקשרו אלינו ונגיע אליכם תוך 30 דקות</p>
                {/* קו מחבר */}
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-blue-100"></div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 6: שאלות נפוצות */}
        <motion.section 
          id="faq" 
          className="bg-gray-50 rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={scaleIn}
          >
            שאלות נפוצות
          </motion.h2>
          <motion.div 
            className="space-y-4"
            variants={staggerChildren}
          >
            {[
              {
                question: "כמה זמן לוקח לתקן פיצוץ בצינור?",
                answer: "זמן התיקון משתנה בהתאם למיקום וחומרת הפיצוץ. פיצוץ פשוט יכול להיות מתוקן תוך שעה-שעתיים, בעוד שפיצוץ מורכב בצנרת תת-קרקעית עשוי לקחת 4-6 שעות. בכל מקרה, אנחנו מגיעים תוך 30 דקות ומתחילים בטיפול מיידי.",
                category: "זמנים"
              },
              {
                question: "כמה עולה תיקון פיצוץ בצינור?",
                answer: "העלות תלויה בגורמים רבים כמו מיקום הפיצוץ, סוג הצינור, והיקף הנזק. תיקון פשוט יכול לעלות החל מ-500 ש״ח, בעוד שתיקון מורכב הדורש חפירה או החלפת קטע צנרת יכול להגיע ל-2000-3000 ש״ח. אנחנו מספקים הערכת מחיר מדויקת לאחר בדיקה במקום.",
                category: "עלויות"
              },
              {
                question: "האם הביטוח מכסה נזקי פיצוץ בצינור?",
                answer: "ברוב המקרים, ביטוח דירה מקיף מכסה נזקי צנרת. הכיסוי כולל בדרך כלל את תיקון הפיצוץ עצמו ואת הנזקים המשניים שנגרמו לרכוש. חשוב לתעד את הנזק ולדווח מיידית לחברת הביטוח. אנחנו עובדים עם כל חברות הביטוח ויכולים לסייע בתהליך התביעה.",
                category: "ביטוח"
              },
              {
                question: "איך אפשר למנוע פיצוץ בצינור?",
                answer: "ישנן מספר דרכים למניעת פיצוצי צנרת: 1) ביצוע בדיקה תקופתית של מערכת האינסטלציה 2) התקנת ווסת לחץ מים 3) טיפול מיידי בנזילות קטנות 4) בידוד צנרת חיצונית בחורף 5) שימוש בשירותי אינסטלטור מוסמך לכל עבודות האינסטלציה.",
                category: "מניעה"
              },
              {
                question: "האם צריך להחליף את כל הצנרת אחרי פיצוץ?",
                answer: "לא תמיד. ההחלטה תלויה בגיל הצנרת, מצבה הכללי, וסוג הפיצוץ. במקרים של צנרת ישנה (מעל 30 שנה) או כשיש פיצוצים חוזרים, מומלץ לשקול החלפה של קטעים נרחבים או של כל המערכת. אנחנו נבצע בדיקה מקיפה ונמליץ על הפתרון המתאים ביותר.",
                category: "פתרונות"
              },
              {
                question: "איך מזהים פיצוץ בצינור בקיר?",
                answer: "הסימנים העיקריים כוללים: 1) כתמי רטיבות או עובש על הקיר 2) התנפחות או התקלפות של צבע/טפט 3) ירידה בלחץ המים 4) רעשים חריגים בקירות 5) עלייה חריגה בחשבון המים. במקרה של חשד, אנחנו משתמשים במצלמה תרמית לאיתור מדויק של הפיצוץ.",
                category: "איתור"
              }
            ].map((item, index) => (
              <motion.details 
                key={index}
                className="bg-white p-6 rounded-lg group"
                variants={fadeInUp}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <summary className="font-bold text-lg cursor-pointer flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600 text-sm">
                      {item.category}
                    </div>
                    <span>{item.question}</span>
                  </div>
                  <svg 
                    className="w-6 h-6 transform group-open:rotate-180 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4">
                  <p className="text-gray-600 whitespace-pre-line">{item.answer}</p>
                  {item.category === "עלויות" && (
                    <div className="mt-4 bg-blue-50 p-4 rounded-lg">
                      <div className="font-bold text-blue-600 mb-2">טווח מחירים משוער:</div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="font-semibold">תיקון פשוט:</div>
                          <div className="text-gray-600">500-1000 ש״ח</div>
                        </div>
                        <div>
                          <div className="font-semibold">תיקון מורכב:</div>
                          <div className="text-gray-600">2000-3000 ש״ח</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.details>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 7: המלצות לקוחות */}
        <motion.section 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={scaleIn}
          >
            מה הלקוחות אומרים
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            {[1, 2, 3].map((_, index) => (
              <motion.div 
                key={index}
                className="bg-gray-50 p-6 rounded-xl"
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  y: -5 
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-bold">י</span>
                  </div>
                  <div>
                    <h3 className="font-bold">יוסי כהן</h3>
                    <div className="flex text-yellow-400">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {/* ... עוד כוכבים */}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">הגיעו תוך 20 דקות, איתרו את הפיצוץ במהירות ותיקנו באופן מקצועי. ממליץ בחום!</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 8: צור קשר */}
        <motion.section 
          id="contact" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex flex-col md:flex-row gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="flex-1 text-center md:text-right"
              variants={slideIn}
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">צרו איתנו קשר</h2>
              <p className="text-gray-600 mb-6">אנחנו כאן 24/7 לכל שאלה או בעיה. צוות המומחים שלנו ישמח לעזור.</p>
              <div className="space-y-4">
                <a href="tel:+972524516082" className="flex items-center gap-3 text-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  052-4516082
                </a>
                {/* ... פרטי קשר נוספים */}
              </div>
            </motion.div>
            <motion.div 
              className="flex-1"
              variants={fadeInUp}
            >
              <motion.form 
                onSubmit={handleInlineLeadSubmit}
                className="space-y-4"
                variants={staggerChildren}
              >
                <div>
                  <label className="block text-gray-700 mb-2">שם מלא</label>
                  <input type="text" className="w-full p-3 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">טלפון</label>
                  <input type="tel" className="w-full p-3 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">הודעה</label>
                  <textarea className="w-full p-3 border rounded-lg" rows={4}></textarea>
                </div>
                <motion.button 
                  type="submit" 
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  שליחה
                </motion.button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </motion.form>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מיתוסים נפוצים */}
        <motion.section 
          id="myths" 
          className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={scaleIn}
          >
            מיתוסים נפוצים על פיצוץ בצינור
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            {[
              {
                myth: "פיצוץ בצינור תמיד מלווה ברעש חזק",
                truth: "לא כל פיצוץ מלווה ברעש. לעיתים קרובות, פיצוץ קטן יכול להתרחש בשקט ולגרום לנזק משמעותי לאורך זמן.",
                icon: "🔊"
              },
              {
                myth: "אפשר לתקן פיצוץ בצינור באופן זמני עם סרט הדבקה",
                truth: "תיקונים זמניים עלולים להחמיר את הבעיה ולגרום לנזק גדול יותר. חשוב לטפל בבעיה באופן מקצועי ומיידי.",
                icon: ""
              },
              {
                myth: "פיצוץ בצינור הוא תמיד בעיה גדולה ויקרה",
                truth: "כשמאתרים ומטפלים בבעיה בזמן, התיקון יכול להיות פשוט וחסכוני. העלות גדלה ככל שדוחים את הטיפול.",
                icon: "💰"
              },
              {
                myth: "צנרת חדשה לא יכולה לסבול מפיצוץ",
                truth: "גם צנרת חדשה יכולה להיפגע מלחץ מים גבוה, התקנה לא נכונה או פגיעה חיצונית.",
                icon: "🏠"
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                variants={fadeInUp}
              >
                <div className="flex gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-xl mb-3 text-red-600">המיתוס: {item.myth}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-green-600">האמת:</h4>
                    </div>
                    <p className="text-gray-600">{item.truth}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך חירום */}
        <motion.section 
          id="emergency-guide" 
          className="bg-red-50 rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={scaleIn}
          >
            מדריך חירום - מה עושים כשמתגלה פיצוץ?
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="space-y-6"
              variants={fadeInUp}
            >
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-md"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-red-600 mb-4">צעדים מיידיים</h3>
                <ol className="space-y-4">
                  {[
                    {
                      title: "סגירת ברז המים הראשי",
                      desc: "מיקום הברז בדרך כלל בכניסה לבית או בארון המים",
                      icon: "🚰"
                    },
                    {
                      title: "ניתוק החשמל באזור הרטוב",
                      desc: "למניעת סכנת התחשמלות",
                      icon: "⚡"
                    },
                    {
                      title: "פינוי חפצים יקרי ערך",
                      desc: "הרחקת חפצים וריהוט מהאזור הנפגע",
                      icon: "📦"
                    },
                    {
                      title: "תיעוד הנזק",
                      desc: "צילום הנזק לצורך תביעת ביטוח",
                      icon: "📸"
                    }
                  ].map((step, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-red-100 rounded-full flex-shrink-0">
                        <span className="text-xl">{step.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{step.title}</h4>
                        <p className="text-gray-600">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>

              <motion.div 
                className="bg-yellow-50 p-6 rounded-xl border-2 border-yellow-200"
                variants={fadeInUp}
              >
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-bold">חשוב לזכור!</h3>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">•</span>
                    אל תנסו לתקן את הפיצוץ בעצמכם
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">•</span>
                    הימנעו משימוש בחשמל באזורים רטובים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">•</span>
                    שמרו על מספרי חירום זמינים
                  </li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div 
              className="space-y-6"
              variants={fadeInUp}
            >
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-md"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-blue-600 mb-4">מספרי חירום חשובים</h3>
                <div className="space-y-4">
                  <a href="tel:+972524516082" className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold">אשף האינסטלציה - שירות 24/7</div>
                      <div className="text-blue-600 text-lg">052-4516082</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-red-50 rounded-lg">
                    <div className="bg-red-100 p-3 rounded-full">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold">מוקד חירום עירוני</div>
                      <div className="text-red-600 text-lg">106 / 107</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="relative h-64 rounded-xl overflow-hidden"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/images/emergency-plumbing.jpg"
                  alt="שירות חירום אינסטלציה"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl font-bold mb-2">זמינים 24/7 לכל קריאת חירום</h3>
                    <p>הגעה תוך 30 דקות לכל מקום</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: תקנים ותקנות */}
        <motion.section 
          id="regulations" 
          className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={scaleIn}
          >
            תקנים ותקנות בתחום הצנרת
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="space-y-6"
              variants={fadeInUp}
            >
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-md"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-indigo-600 mb-4">תקנים ישראליים רלוונטיים</h3>
                <ul className="space-y-4">
                  {[
                    {
                      code: "ת״י 1205",
                      title: "התקנת מתקני תברואה",
                      desc: "תקן המגדיר את אופן התקנת מערכות אינסטלציה בבניינים"
                    },
                    {
                      code: "ת״י 5452",
                      title: "בדיקת מוצרים הבאים במגע עם מי שתייה",
                      desc: "תקן המגדיר את איכות חומרי הצנרת למי שתייה"
                    },
                    {
                      code: "ת״י 4476",
                      title: "מערכות שרברבות",
                      desc: "תקן למערכות שרברבות: בדיקות, התקנה ותחזוקה"
                    }
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4 bg-indigo-50 p-4 rounded-lg">
                      <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600 font-bold text-sm">
                        {item.code}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div 
                className="bg-yellow-50 p-6 rounded-xl border-2 border-yellow-200"
                variants={fadeInUp}
              >
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-bold">חשוב לדעת!</h3>
                </div>
                <p className="text-gray-700">
                  כל עבודות האינסטלציה שלנו מתבצעות בהתאם לתקנים הישראליים ותחת פיקוח מקצועי. אנו מקפידים על שימוש בחומרים העומדים בתקן ומספקים אחריות מלאה על העבודה.
                </p>
              </motion.div>
            </motion.div>

            <motion.div 
              className="space-y-6"
              variants={fadeInUp}
            >
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-md"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-indigo-600 mb-4">דרישות חוק ורגולציה</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "רישוי קבלני",
                      desc: "חובת רישיון קבלן רשום בענף האינסטלציה",
                      icon: "📜"
                    },
                    {
                      title: "היתרי בנייה",
                      desc: "עבודות צנרת מסוימות מחייבות היתר בנייה",
                      icon: "🏗️"
                    },
                    {
                      title: "אישורי בטיחות",
                      desc: "עמידה בדרישות בטיחות וביטוח מקצועי",
                      icon: "✅"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-r from-indigo-50 to-transparent rounded-lg">
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                        <p className="text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-xl text-white"
                variants={fadeInUp}
              >
                <h3 className="text-xl font-bold mb-4">הסמכות והרשאות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>רישיון קבלן רשום מטעם משרד העבודה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>היתר עבודה בגובה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>ביטוח אחריות מקצועית</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך ביטוח */}
        <motion.section 
          id="insurance" 
          className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 shadow-lg"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={scaleIn}
          >
            מדריך ביטוח לנזקי צנרת
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="space-y-6"
              variants={fadeInUp}
            >
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-md"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-emerald-600 mb-4">כיסוי ביטוחי</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "ביטוח דירה",
                      desc: "מכסה נזקי צנרת ונזקי מים הנגרמים לדירה ולתכולתה",
                      coverage: ["נזק לקירות", "נזק לריהוט", "נזק למערכות חשמל"]
                    },
                    {
                      title: "ביטוח מבנה",
                      desc: "מכסה נזקים למבנה הדירה כתוצאה מפיצוץ בצינור",
                      coverage: ["תיקון צנרת", "שיקום קירות", "תיקון תשתיות"]
                    },
                    {
                      title: "הרחבות ביטוח",
                      desc: "כיסויים נוספים שניתן לרכוש",
                      coverage: ["איתור נזילות", "שירותי חירום", "נזק לצד ג׳"]
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-emerald-50 p-4 rounded-lg">
                      <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-600 mb-3">{item.desc}</p>
                      <ul className="space-y-2">
                        {item.coverage.map((cov, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {cov}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              className="space-y-6"
              variants={fadeInUp}
            >
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-md"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-bold text-emerald-600 mb-4">תהליך הגשת תביעה</h3>
                <ol className="space-y-4">
                  {[
                    {
                      step: "תיעוד הנזק",
                      desc: "צלמו את כל הנזקים שנגרמו כתוצאה מהפיצוץ",
                      icon: "📸"
                    },
                    {
                      step: "דיווח לחברת הביטוח",
                      desc: "פנו מיידית לחברת הביטוח ודווחו על האירוע",
                      icon: "📞"
                    },
                    {
                      step: "הערכת שמאי",
                      desc: "שמאי מטעם חברת הביטוח יגיע להעריך את הנזק",
                      icon: "📋"
                    },
                    {
                      step: "ביצוע תיקונים",
                      desc: "תיקון הנזקים על ידי אנשי מקצוע מורשים",
                      icon: "🔧"
                    },
                    {
                      step: "הגשת קבלות",
                      desc: "העברת כל המסמכים והקבלות לחברת הביטוח",
                      icon: "📑"
                    }
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4 bg-emerald-50 p-4 rounded-lg">
                      <div className="flex items-center justify-center w-8 h-8 bg-emerald-100 rounded-full flex-shrink-0">
                        <span className="text-xl">{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{item.step}</h4>
                        <p className="text-gray-600">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>

              <motion.div 
                className="bg-yellow-50 p-6 rounded-xl border-2 border-yellow-200"
                variants={fadeInUp}
              >
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-bold">טיפים חשובים</h3>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">•</span>
                    שמרו על כל המסמכים והקבלות
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">•</span>
                    צלמו את הנזק לפני תחילת התיקונים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">•</span>
                    בדקו את תנאי הפוליסה שלכם
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>
      </motion.div>
    
      <MidPageCTA
        title="צריכים אינסטלטור מקצועי?"
        subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
        variant="dark"
      />
</PlumberLayout>
  );
}
