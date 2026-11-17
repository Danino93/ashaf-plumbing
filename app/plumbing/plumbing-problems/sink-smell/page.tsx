"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

// Animation variants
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

const containerVariants = {
  initial: { opacity: 1 },
  animate: { 
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants = {
  initial: { opacity: 1, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export default function SinkSmellPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "sink-smell",
    name: "טיפול בריח רע מהכיור",
    description: "שירות מקצועי לטיפול בריחות רעים מהכיור, כולל איתור מקור הריח, ניקוי מקצועי ופתרונות מונעים",
    shortDescription: "שירות מקצועי 24/7 לטיפול בריח רע מהכיור",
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
    priceRange: "₪₪",
    images: [
      {
        url: "/images/sink-smell.jpg",
        alt: "טיפול בריח רע מהכיור",
        width: 800,
        height: 600
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "טיפול בריח רע מהכיור | אשף האינסטלציה - מומחים לפתרון ריחות",
    description: "מומחים לטיפול בריח רע מהכיור ✓ שירות מקצועי 24/7 ✓ פתרון מהיר לריחות רעים ✓ צוות מיומן ✓ אחריות מלאה ✓ מחירים הוגנים",
    keywords: ["ריח רע מהכיור", "ריח ביוב מהכיור", "איך להעלים ריח רע מהכיור", "סתימה בכיור עם ריח", "אינסטלטור מומחה לריחות", "תיקון ריח רע בכיור"],
    openGraph: {
      title: "פתרון מקצועי לריח רע מהכיור | אשף האינסטלציה",
      description: "סובלים מריח רע בכיור? המומחים שלנו יטפלו בבעיה באופן מקצועי עם אחריות מלאה. זמינים 24/7 לכל סוגי הריחות הרעים במטבח ובאמבטיה",
      url: "https://ashaf-d.com/plumbing/plumbing-problems/sink-smell",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/sink-smell.jpg",
          width: 800,
          height: 600,
          alt: "טיפול בריח רע מהכיור"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Hero Section Data
  const heroData: HeroData = {
    title: "טיפול מקצועי בריח רע מהכיור",
    subtitle: "פתרון מהיר ויעיל לכל סוגי הריחות",
    description: "סובלים מריח רע שעולה מהכיור? צוות המומחים שלנו יאתר את מקור הבעיה ויטפל בה באופן מקצועי. זמינים 24/7 עם שירות מהיר ואחריות מלאה.",
    mainImage: {
      src: "/images/sink-smell-hero.jpg",
      alt: "טיפול בריח רע מהכיור"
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
        label: "בעיות אינסטלציה",
        href: "/plumbing/plumbing-problems"
      },
      {
        label: "ריח רע מהכיור",
        href: "/plumbing/plumbing-problems/sink-smell"
      }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים לטיפול בריחות רעים",
    subtitle: "שירות מקצועי עם אחריות",
    description: "צוות המומחים שלנו מצויד בידע וניסיון רב בטיפול בכל סוגי הריחות הרעים מהכיור. אנו משתמשים בטכנולוגיה מתקדמת ושיטות עבודה מקצועיות.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מטפל בריח רע מהכיור"
    },
    features: [
      "איתור מדויק של מקור הריח",
      "שימוש בטכנולוגיה מתקדמת",
      "פתרון שורש הבעיה",
      "שירות מקצועי ואדיב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה מהירה",
      "אחריות מלאה",
      "מחירים הוגנים"
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    {
      id: "main-content",
      label: "מידע כללי",
      href: "#main-content"
    },
    {
      id: "causes",
      label: "גורמים לריח",
      href: "#causes"
    },
    {
      id: "solutions",
      label: "פתרונות מקצועיים",
      href: "#solutions"
    },
    {
      id: "comparison",
      label: "השוואת פתרונות",
      href: "#comparison"
    },
    {
      id: "cleaning-guide",
      label: "מדריך חומרי ניקוי",
      href: "#cleaning-guide"
    },
    {
      id: "prevention",
      label: "טיפים למניעה",
      href: "#prevention"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "success-stories",
      label: "סיפורי הצלחה",
      href: "#success-stories"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    },
    {
      id: "safety-guide",
      label: "מדריך בטיחות",
      href: "#safety-guide"
    },
    {
      id: "diy-guide",
      label: "מדריך DIY",
      href: "#diy-guide"
    },
    {
      id: "standards",
      label: "תקנים ותקנות",
      href: "#standards"
    }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "פתרון מקצועי לריח רע מהכיור",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו באשף האינסטלציה מתמחים בטיפול בריחות רעים מהכיור. עם ניסיון של שנים וצוות מקצועי, נספק לכם פתרון מהיר ויעיל לבעיית הריח."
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
      <motion.div 
        className="space-y-12"
        initial="initial"
        animate="animate"
        variants={containerVariants}
      >
        {/* סקשן 1: מידע כללי */}
        <motion.section 
          id="main-content" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה מופיע ריח רע מהכיור?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 leading-relaxed">
              ריח רע שעולה מהכיור הוא בעיה נפוצה שיכולה להפוך את השהייה במטבח או באמבטיה לחוויה לא נעימה. 
              הריח יכול לנבוע ממספר גורמים, כאשר הנפוצים ביותר הם הצטברות של שאריות מזון, שומנים או שיער בצנרת.
              חשוב לטפל בבעיה במהירות כדי למנוע החמרה והשלכות בריאותיות.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-3">סימנים לבעיה</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>ריח ביוב חזק מהכיור</li>
                  <li>ריח מתגבר בשעות הערב</li>
                  <li>ריח שמופיע אחרי שימוש במים</li>
                  <li>ניקוז איטי של המים</li>
                  <li>בועות אוויר בכיור</li>
                  <li>רעשים מוזרים מהצנרת</li>
                </ul>
              </div>
              <div className="bg-red-50 p-4 rounded-xl">
                <h3 className="text-xl font-semibold text-red-800 mb-3">השלכות בריאותיות</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>בחילות וכאבי ראש</li>
                  <li>גירוי בעיניים ובדרכי הנשימה</li>
                  <li>תגובות אלרגיות</li>
                  <li>סיכון לזיהומים נשימתיים</li>
                  <li>החמרה של אסטמה</li>
                  <li>חשיפה לחיידקים מזיקים</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <h3 className="text-xl font-semibold text-green-800 mb-3">סוגי ריחות ומשמעותם</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>ריח ביוב - בעיה במערכת האוורור</li>
                  <li>ריח עובש - הצטברות לחות ועובש</li>
                  <li>ריח כימי - שאריות חומרי ניקוי</li>
                  <li>ריח תסיסה - שאריות מזון רקובות</li>
                  <li>ריח גופרית - בעיה במלכודת אוויר</li>
                  <li>ריח עומד - סתימה בצנרת</li>
                </ul>
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-xl mt-6">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">⚠️ מתי לפנות למקצוען?</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>כאשר הריח נמשך יותר מ-24 שעות</li>
                <li>אם יש סימנים נוספים כמו רעשים או בועות</li>
                <li>כשניקוי ביתי לא פותר את הבעיה</li>
                <li>אם מופיעים סימפטומים בריאותיים</li>
                <li>במקרה של ריחות חריפים במיוחד</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* סקשן 2: גורמים נפוצים */}
        <motion.section 
          id="causes" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הגורמים הנפוצים לריח רע מהכיור</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            {[
              {
                title: "סתימה בסיפון",
                description: "הצטברות של לכלוך, שומנים ושאריות מזון בסיפון הכיור",
                icon: "🔧",
                details: [
                  "שאריות מזון שהצטברו",
                  "משקעי שומן שהתקשו",
                  "שיער וחלקיקים",
                  "אבנית ומשקעים"
                ]
              },
              {
                title: "אוורור לקוי",
                description: "בעיות במערכת האוורור של הצנרת גורמות לריחות",
                icon: "💨",
                details: [
                  "צינור אוורור סתום",
                  "חיבור אוורור פגום",
                  "תכנון לקוי של האוורור",
                  "נזק לצנרת האוורור"
                ]
              },
              {
                title: "בעיות בביוב",
                description: "בעיות במערכת הביוב הראשית משפיעות על כל הכיורים",
                icon: "🚰",
                details: [
                  "סתימה בקו הראשי",
                  "שבר בצנרת הביוב",
                  "שורשי עצים חודרניים",
                  "בעיות בשיפוע הצנרת"
                ]
              },
              {
                title: "בעיות אטימה",
                description: "אטמים פגומים או חיבורים רופפים מאפשרים חדירת ריחות",
                icon: "🔒",
                details: [
                  "אטם סיליקון שחוק",
                  "חיבורים לא תקינים",
                  "סדקים בצנרת",
                  "אטמים ישנים שהתבלו"
                ]
              },
              {
                title: "הצטברות חיידקים",
                description: "התפתחות חיידקים וביופילם בצנרת גורמת לריחות רעים",
                icon: "🦠",
                details: [
                  "משקעים אורגניים",
                  "לחות קבועה",
                  "טמפרטורה מתאימה",
                  "חוסר בניקוי תקופתי"
                ]
              },
              {
                title: "בעיות תחזוקה",
                description: "חוסר בתחזוקה שוטפת מוביל להצטברות בעיות",
                icon: "🔨",
                details: [
                  "ניקוי לא סדיר",
                  "הזנחת תיקונים קטנים",
                  "שימוש בחומרים לא מתאימים",
                  "חוסר בבדיקות תקופתיות"
                ]
              }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              >
                <motion.div 
                  className="text-3xl mb-3"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <ul className="space-y-2">
                  {item.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-8 bg-yellow-50 p-4 rounded-xl">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">💡 טיפ מקצועי</h3>
            <p className="text-gray-700">
              זיהוי מדויק של הגורם לריח הוא קריטי לטיפול יעיל. לעיתים קרובות, הריח נובע משילוב של מספר גורמים, ולכן חשוב לבצע בדיקה מקיפה על ידי איש מקצוע.
            </p>
          </div>
        </motion.section>

        {/* סקשן 3: פתרונות מקצועיים */}
        <motion.section 
          id="solutions" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הפתרונות המקצועיים שלנו</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">תהליך העבודה המקצועי שלנו</h3>
                {[
                  {
                    icon: "🔍",
                    title: "אבחון מתקדם",
                    description: "שימוש במצלמת אינפרא-אדום ומערכת סריקה תרמית לאיתור מדויק של מקור הריח",
                    details: [
                      "בדיקת טמפרטורה של הצנרת",
                      "זיהוי נקודות חמות",
                      "איתור דליפות נסתרות",
                      "מיפוי מדויק של הבעיה"
                    ]
                  },
                  {
                    icon: "🦠",
                    title: "טיפול אנטי-בקטריאלי",
                    description: "שימוש בטכנולוגיית UV וחומרים מתקדמים להשמדת חיידקים",
                    details: [
                      "חיטוי UV עמוק",
                      "ציפוי אנטי-בקטריאלי",
                      "טיפול בביופילם",
                      "מניעת התפתחות עובש"
                    ]
                  },
                  {
                    icon: "🌪️",
                    title: "ניקוי בלחץ גבוה",
                    description: "מערכת שטיפה בלחץ של 4000PSI עם ראשים מתחלפים",
                    details: [
                      "הסרת משקעים קשים",
                      "ניקוי עמוק של הצנרת",
                      "שטיפת קווים ראשיים",
                      "פתיחת סתימות עמוקות"
                    ]
                  },
                  {
                    icon: "🛡️",
                    title: "טיפול מונע מתקדם",
                    description: "התקנת מערכות הגנה חכמות למניעת הישנות הבעיה",
                    details: [
                      "מסנני ריח מתקדמים",
                      "מערכת ניטור חכמה",
                      "ציפוי הגנה לצנרת",
                      "בקרת אוורור אוטומטית"
                    ]
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="bg-white p-4 rounded-xl shadow-sm mb-4"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div 
                        className="bg-blue-100 p-3 rounded-lg"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <span className="text-2xl">{item.icon}</span>
                      </motion.div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                        <ul className="grid grid-cols-2 gap-2">
                          {item.details.map((detail, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                              <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">היתרונות שלנו</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: "⚡",
                      title: "זמינות מיידית",
                      description: "הגעה תוך 30 דקות בממוצע",
                      highlight: "24/7 זמינים"
                    },
                    {
                      icon: "🛠️",
                      title: "ציוד מתקדם",
                      description: "שימוש בטכנולוגיות החדישות ביותר",
                      highlight: "מיכשור מתקדם"
                    },
                    {
                      icon: "👨‍🔧",
                      title: "צוות מומחים",
                      description: "אנשי מקצוע מוסמכים עם ניסיון רב",
                      highlight: "15+ שנות ניסיון"
                    },
                    {
                      icon: "🏆",
                      title: "אחריות מקיפה",
                      description: "אחריות מלאה על כל העבודות",
                      highlight: "100% שביעות רצון"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm"
                      variants={itemVariants}
                      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    >
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.description}</p>
                        <span className="inline-block mt-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {item.highlight}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-yellow-800 mb-3">💡 למה חשוב טיפול מקצועי?</h3>
                <ul className="space-y-3">
                  {[
                    "איתור וטיפול בשורש הבעיה ולא רק בסימפטומים",
                    "שימוש בציוד מקצועי שלא זמין לטיפול ביתי",
                    "מניעת נזק לצנרת מטיפול לא מקצועי",
                    "חיסכון בזמן וכסף בטווח הארוך",
                    "קבלת אחריות מלאה על הטיפול"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-yellow-600 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: השוואת פתרונות */}
        <motion.section 
          id="comparison" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת פתרונות לטיפול בריח רע מהכיור</h2>
          <motion.div 
            className="overflow-x-auto"
            variants={fadeInUp}
          >
            <table className="w-full border-collapse">
              <thead>
                <motion.tr 
                  className="bg-blue-600 text-white"
                  initial={{ opacity: 1, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <th className="p-4 text-right border">קריטריון</th>
                  <th className="p-4 text-center border">פתרון ביתי</th>
                  <th className="p-4 text-center border">טיפול מקצועי</th>
                </motion.tr>
              </thead>
              <tbody>
                <motion.tr 
                  className="bg-white"
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <td className="p-4 border font-semibold">יעילות הפתרון</td>
                  <td className="p-4 border text-center">פתרון זמני לרוב</td>
                  <td className="p-4 border text-center text-green-600">פתרון קבוע ומקיף</td>
                </motion.tr>
                <motion.tr 
                  className="bg-gray-50"
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <td className="p-4 border font-semibold">משך הטיפול</td>
                  <td className="p-4 border text-center">30-60 דקות</td>
                  <td className="p-4 border text-center">1-2 שעות כולל אבחון מקיף</td>
                </motion.tr>
                <motion.tr 
                  className="bg-white"
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <td className="p-4 border font-semibold">עלות</td>
                  <td className="p-4 border text-center">₪50-200</td>
                  <td className="p-4 border text-center">₪300-800</td>
                </motion.tr>
                <motion.tr 
                  className="bg-gray-50"
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <td className="p-4 border font-semibold">אחריות</td>
                  <td className="p-4 border text-center text-red-600">ללא אחריות</td>
                  <td className="p-4 border text-center text-green-600">אחריות מלאה</td>
                </motion.tr>
                <motion.tr 
                  className="bg-white"
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <td className="p-4 border font-semibold">זיהוי מקור הבעיה</td>
                  <td className="p-4 border text-center">חלקי</td>
                  <td className="p-4 border text-center text-green-600">מלא ומקצועי</td>
                </motion.tr>
              </tbody>
            </table>
          </motion.div>
          <div className="mt-6 bg-yellow-50 p-4 rounded-xl">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">💡 טיפ מקצועי</h3>
            <p className="text-gray-700">
              למרות שפתרונות ביתיים יכולים לעזור באופן זמני, מומלץ לשקול טיפול מקצועי אם הבעיה חוזרת על עצמה או אם הריח חזק במיוחד.
            </p>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך חומרי ניקוי */}
        <motion.section 
          id="cleaning-guide" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך מקיף לחומרי ניקוי לכיור</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold text-green-800">✅ חומרים מומלצים</h3>
              <div className="space-y-4">
                {[
                  {
                    name: "סודה לשתייה + חומץ",
                    description: "תערובת טבעית ויעילה לניקוי ראשוני",
                    usage: "פיזור סודה לשתייה ולאחר מכן חומץ, המתנה של 15 דקות ושטיפה במים חמים"
                  },
                  {
                    name: "חומר ניקוי אנזימטי",
                    description: "מפרק שומנים ושאריות אורגניות",
                    usage: "שימוש לפי הוראות היצרן, בדרך כלל השהייה של שעה"
                  },
                  {
                    name: "תכשיר מקצועי לניקוי סיפונים",
                    description: "חומר ייעודי לפתיחת סתימות קלות",
                    usage: "מזיגה ישירה לכיור, המתנה והזרמת מים חמים"
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="bg-green-50 p-4 rounded-xl"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <h4 className="font-semibold text-green-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <p className="text-sm text-gray-500"><strong>אופן השימוש:</strong> {item.usage}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold text-red-800">❌ חומרים מהם יש להימנע</h3>
              <div className="space-y-4">
                {[
                  {
                    name: "אקונומיקה טהורה",
                    reason: "עלולה לפגוע בצנרת ולייצר אדים מסוכנים",
                    alternative: "שימוש בתכשירים מדוללים ייעודיים לכיור"
                  },
                  {
                    name: "חומצות חזקות",
                    reason: "גורמות לשיתוך (קורוזיה) בצנרת",
                    alternative: "שימוש בחומרי ניקוי ביתיים עדינים"
                  },
                  {
                    name: "תערובות כימיות ביתיות",
                    reason: "עלולות ליצור תגובות מסוכנות",
                    alternative: "שימוש במוצרים מוכנים בלבד"
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="bg-red-50 p-4 rounded-xl"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <h4 className="font-semibold text-red-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600 mb-2"><strong>הסיבה להימנעות:</strong> {item.reason}</p>
                    <p className="text-sm text-gray-500"><strong>חלופה מומלצת:</strong> {item.alternative}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          <div className="mt-8 bg-blue-50 p-4 rounded-xl">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">⚠️ הערות בטיחות חשובות</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>יש לאוורר היטב את החדר בזמן השימוש בחומרי ניקוי</li>
              <li>אין לערבב חומרי ניקוי שונים</li>
              <li>יש להשתמש בכפפות ומשקפי מגן</li>
              <li>יש לשמור את החומרים הרחק מהישג ידם של ילדים</li>
            </ul>
          </div>
        </motion.section>

        {/* סקשן 4: טיפים למניעה */}
        <motion.section 
          id="prevention" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים למניעת ריחות רעים</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              {[
                {
                  title: "ניקוי קבוע",
                  description: "ניקוי שבועי של הכיור והסיפון",
                  icon: "🧹"
                },
                {
                  title: "שימוש נכון",
                  description: "הימנעות מהשלכת שאריות מזון לכיור",
                  icon: "🚫"
                },
                {
                  title: "תחזוקה שוטפת",
                  description: "בדיקה תקופתית של מערכת האינסטלציה",
                  icon: "🔧"
                }
              ].map((tip, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm"
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <div className="text-2xl">{tip.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{tip.title}</h3>
                    <p className="text-gray-600">{tip.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold mb-4">המלצות נוספות</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>שימוש במסנן כיור</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>הזרמת מים חמים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>שימוש בחומרי ניקוי מתאימים</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 5: שאלות נפוצות */}
        <motion.section 
          id="faq" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <motion.div 
            className="space-y-4"
            variants={staggerChildren}
          >
            {[
              {
                question: "כמה זמן לוקח הטיפול בריח רע מהכיור?",
                answer: "משך הטיפול תלוי בחומרת הבעיה, אך ברוב המקרים הטיפול אורך בין שעה לשעתיים."
              },
              {
                question: "האם הטיפול מבטיח פתרון קבוע?",
                answer: "אנו מספקים פתרון מקיף שכולל גם המלצות למניעת הישנות הבעיה. עם תחזוקה נכונה, הפתרון יכול להיות ארוך טווח."
              },
              {
                question: "מה העלות של הטיפול?",
                answer: "העלות משתנה בהתאם לסוג הבעיה והטיפול הנדרש. אנו מספקים הצעת מחיר מדויקת לאחר בדיקה ראשונית."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index} 
                className="bg-gray-50 p-4 rounded-xl"
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 6: סיפורי הצלחה */}
        <motion.section 
          id="success-stories" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סיפורי הצלחה</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            {[
              {
                title: "דירה בחיפה",
                description: "טיפלנו בריח חריף שעלה מכיור המטבח. הבעיה נפתרה תוך שעתיים.",
                rating: 5
              },
              {
                title: "בית בקריות",
                description: "איתרנו וטיפלנו בבעיית אוורור שגרמה לריחות. הלקוח מרוצה מאוד.",
                rating: 5
              },
              {
                title: "מסעדה בעכו",
                description: "פתרנו בעיה מורכבת של ריחות מהמטבח המסחרי. שירות מהיר ומקצועי.",
                rating: 5
              }
            ].map((story, index) => (
              <motion.div 
                key={index} 
                className="bg-white p-4 rounded-xl shadow-md"
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
                <p className="text-gray-600 mb-3">{story.description}</p>
                <div className="flex gap-1">
                  {Array.from({ length: story.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 7: קריאה לפעולה */}
        <motion.section 
          id="contact" 
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white"
          variants={itemVariants}
        >
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">סובלים מריח רע בכיור?</h2>
            <p className="text-xl mb-8">צוות המומחים שלנו כאן בשבילכם 24/7. התקשרו עכשיו לפתרון מהיר ומקצועי!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+972524516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                התקשרו עכשיו
              </a>
              <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors" target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </motion.section>

        {/* סקשן 8: מידע נוסף */}
        <motion.section 
          className="bg-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מידע נוסף</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">שעות פעילות</h3>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>ימים א-ה</span>
                  <span>24/7</span>
                </li>
                <li className="flex justify-between">
                  <span>יום ו</span>
                  <span>24/7</span>
                </li>
                <li className="flex justify-between">
                  <span>שבת</span>
                  <span>24/7</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">אזורי שירות</h3>
              <ul className="space-y-2">
                <li>חיפה והסביבה</li>
                <li>קריות</li>
                <li>עכו</li>
                <li>נשר</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך בטיחות */}
        <motion.section 
          id="safety-guide" 
          className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            <span className="text-red-600">⚠️</span> מדריך בטיחות מקיף
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-red-800 mb-4">סכנות בריאותיות</h3>
                <ul className="space-y-3">
                  {[
                    {
                      title: "חשיפה לגזים רעילים",
                      description: "גזי ביוב עלולים להכיל מימן גופרי ומתאן המסוכנים לבריאות"
                    },
                    {
                      title: "זיהום אוויר",
                      description: "ריחות רעים מהכיור עלולים להכיל חיידקים ופתוגנים מזיקים"
                    },
                    {
                      title: "בעיות נשימה",
                      description: "חשיפה ממושכת לריחות רעים עלולה לגרום לבעיות נשימה"
                    }
                  ].map((item, index) => (
                    <li key={index} className="bg-red-50 p-3 rounded-lg">
                      <h4 className="font-semibold text-red-700">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-red-800 mb-4">הנחיות בטיחות חיוניות</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: "🧤",
                      title: "ציוד מגן",
                      items: ["כפפות גומי", "משקפי מגן", "מסיכת פנים", "בגדי עבודה"]
                    },
                    {
                      icon: "🪟",
                      title: "אוורור",
                      items: ["פתיחת חלונות", "הפעלת מאוורר", "אוורור מתמשך", "בדיקת איכות אוויר"]
                    },
                    {
                      icon: "⚡",
                      title: "חשמל",
                      items: ["ניתוק מכשירי חשמל", "הרחקת מים מנקודות חשמל", "שימוש בציוד מוגן מים"]
                    }
                  ].map((category, index) => (
                    <div key={index} className="bg-orange-50 p-4 rounded-xl">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{category.icon}</span>
                        <h4 className="font-semibold text-orange-800">{category.title}</h4>
                      </div>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {category.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl">
                <h4 className="font-semibold text-yellow-800 mb-2">💡 חשוב לדעת</h4>
                <p className="text-sm text-gray-600">
                  כל העבודות שלנו מבוצעות בהתאם לתקנים הישראליים ותחת פיקוח מקצועי. אנו מקפידים על עמידה בכל הדרישות החוקיות והמקצועיות.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 bg-red-100 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-red-800 mb-4">⚠️ מצבי חירום - מה עושים?</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "ריח חריף במיוחד",
                  action: "פינוי מיידי של האזור ויצירת קשר עם אנשי מקצוע"
                },
                {
                  title: "הצפה או נזילה",
                  action: "סגירת ברז המים הראשי ופינוי חפצים רגישים"
                },
                {
                  title: "תגובה לחומרים כימיים",
                  action: "שטיפה במים נקיים ופנייה לעזרה רפואית במידת הצורך"
                }
              ].map((emergency, index) => (
                <div key={index} className="bg-white p-4 rounded-xl shadow-sm">
                  <h4 className="font-semibold text-red-700 mb-2">{emergency.title}</h4>
                  <p className="text-sm text-gray-600">{emergency.action}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך DIY */}
        <motion.section 
          id="diy-guide" 
          className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            <span className="text-green-600">🛠️</span> מדריך DIY לטיפול ראשוני
          </h2>
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-green-800 mb-4">שלבי טיפול ראשוני</h3>
              <div className="space-y-4">
                {[
                  {
                    step: 1,
                    title: "זיהוי הבעיה",
                    description: "בדיקת מקור הריח ועוצמתו",
                    tools: ["כפפות", "פנס", "מברג"],
                    warning: "אין לפרק חלקים ללא ידע מקצועי"
                  },
                  {
                    step: 2,
                    title: "ניקוי בסיסי",
                    description: "הסרת לכלוך נראה לעין מהכיור והסיפון",
                    tools: ["מברשת", "חומר ניקוי עדין", "מים חמים"],
                    warning: "להימנע משימוש בחומרים חריפים"
                  },
                  {
                    step: 3,
                    title: "שטיפה יסודית",
                    description: "הזרמת מים חמים למשך 5 דקות",
                    tools: ["דלי", "מים חמים"],
                    warning: "להיזהר ממים חמים מדי"
                  }
                ].map((step, index) => (
                  <div key={index} className="bg-green-50 p-4 rounded-xl">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                        {step.step}
                      </div>
                      <h4 className="text-lg font-semibold text-green-800">{step.title}</h4>
                    </div>
                    <p className="text-gray-600 mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {step.tools.map((tool, i) => (
                        <span key={i} className="bg-white px-3 py-1 rounded-full text-sm text-green-600">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-red-600">⚠️ {step.warning}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-yellow-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-yellow-800 mb-4">
                <span className="text-2xl">⚠️</span> מתי לקרוא לאיש מקצוע?
              </h3>
              <ul className="space-y-3">
                {[
                  "הריח נמשך למרות הטיפול הראשוני",
                  "יש סתימה שלא משתחררת",
                  "נשמעים רעשים מוזרים מהצנרת",
                  "יש נזילות או רטיבות",
                  "הריח חזק במיוחד או מלווה בתופעות נוספות"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: סקירת תקנים */}
        <motion.section 
          id="standards" 
          className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            <span className="text-purple-600">📋</span> תקנים ותקנות באינסטלציה
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">תקנים ישראליים רלוונטיים</h3>
                <div className="space-y-4">
                  {[
                    {
                      code: "ת״י 1205",
                      title: "התקנת מתקני תברואה",
                      description: "תקן המגדיר את אופן התקנת מערכות אינסטלציה בבניינים"
                    },
                    {
                      code: "ת״י 349",
                      title: "צנרת פלסטיק",
                      description: "דרישות לצנרת פלסטיק לשימוש במערכות מים וביוב"
                    },
                    {
                      code: "ת״י 958",
                      title: "מחסומי רצפה",
                      description: "תקן למחסומי רצפה ומערכות ניקוז"
                    }
                  ].map((standard, index) => (
                    <div key={index} className="bg-purple-50 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm">{standard.code}</span>
                        <h4 className="font-semibold text-purple-800">{standard.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600">{standard.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">דרישות חוקיות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "רישוי והסמכה",
                      items: [
                        "רישיון אינסטלטור מורשה",
                        "הסמכה לעבודות ביוב",
                        "אישור משרד הבריאות"
                      ]
                    },
                    {
                      title: "בטיחות וביטוח",
                      items: [
                        "ביטוח אחריות מקצועית",
                        "ביטוח צד ג׳",
                        "אישורי בטיחות"
                      ]
                    },
                    {
                      title: "אחריות ושירות",
                      items: [
                        "תקופת אחריות מינימלית",
                        "זמני תגובה מחייבים",
                        "סטנדרט שירות"
                      ]
                    }
                  ].map((category, index) => (
                    <div key={index} className="bg-blue-50 p-4 rounded-xl">
                      <h4 className="font-semibold text-blue-800 mb-2">{category.title}</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {category.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl">
                <h4 className="font-semibold text-yellow-800 mb-2">💡 חשוב לדעת</h4>
                <p className="text-sm text-gray-600">
                  כל העבודות שלנו מבוצעות בהתאם לתקנים הישראליים ותחת פיקוח מקצועי. אנו מקפידים על עמידה בכל הדרישות החוקיות והמקצועיות.
                </p>
              </div>
            </div>
          </div>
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
