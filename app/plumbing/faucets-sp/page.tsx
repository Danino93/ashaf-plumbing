"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

const staggerChildren = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

const slideInFromRight = {
  initial: { opacity: 0, x: 100 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

export default function SPPipePage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "sp-pipes",
    name: "החלפת צנרת SP",
    description: "שירות מקצועי להחלפת וחידוש צנרת בשיטת SP המתקדמת. כולל אחריות מלאה ומחירים הוגנים.",
    shortDescription: "החלפת צנרת בשיטת SP המתקדמת",
    features: [
      "התקנה ללא הרס קירות",
      "שימוש בטכנולוגיה מתקדמת",
      "אחריות ל-10 שנים",
      "צוות מקצועי ומוסמך",
      "שירות מהיר ואמין"
    ],
    benefits: [
      "חיסכון משמעותי בעלויות",
      "מניעת נזקי רטיבות עתידיים",
      "העלאת ערך הנכס",
      "שקט נפשי לטווח ארוך",
      "תוצאות מיידיות"
    ],
    images: [
      {
        url: "/images/sp-pipe-replacement.jpg",
        width: 800,
        height: 600,
        alt: "החלפת צנרת SP מקצועית"
      }
    ],
    priceRange: "₪₪₪"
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
      siteName?: string;
      images?: {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }[];
    };
  } = {
    title: "החלפת צנרת SP | שיטת SP המתקדמת לחידוש צנרת | אשף האינסטלציה",
    description: "מומחים בהחלפת צנרת בשיטת SP המתקדמת. שירות מקצועי, אחריות מלאה ומחירים הוגנים. התקשרו עכשיו לייעוץ חינם ✓ זמינות 24/7 ✓ שירות מהיר ✓ צוות מוסמך",
    keywords: ["החלפת צנרת SP", "חידוש צנרת SP", "תיקון צנרת SP", "שיטת SP", "שרוול צנרת", "חידוש צנרת בניין", "החלפת צנרת מים", "שיקום צנרת"],
    openGraph: {
      title: "החלפת צנרת SP | המומחים לחידוש צנרת בשיטת SP",
      description: "שירות מקצועי להחלפת וחידוש צנרת בשיטת SP המתקדמת. מחירים הוגנים, אחריות מלאה וצוות מוסמך. התקשרו עכשיו!",
      url: "https://ashaf-d.com/plumbing/faucets-sp",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/sp-pipe-replacement.jpg",
          width: 800,
          height: 600,
          alt: "החלפת צנרת SP מקצועית"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "החלפת צנרת SP - אשף האינסטלציה",
    description: "שירות מקצועי להחלפת וחידוש צנרת בשיטת SP המתקדמת. כולל אחריות מלאה ומחירים הוגנים.",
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
        sameAs: "https://he.wikipedia.org/wiki/חיפה"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://he.wikipedia.org/wiki/הקריות"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי החלפת צנרת SP",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת צנרת SP בבניינים",
            description: "שירות מקצועי להחלפת צנרת בבנייני מגורים בשיטת SP המתקדמת"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "חידוש צנרת מים",
            description: "חידוש והחלפת צנרת מים בשיטת SP עם אחריות מלאה"
          }
        }
      ]
    }
  };

  // Hero Section Data
  const heroData: HeroData = {
    title: "החלפת צנרת SP",
    subtitle: "הפתרון המתקדם לחידוש צנרת",
    description: "שירות מקצועי להחלפת וחידוש צנרת בשיטת SP המתקדמת. אחריות מלאה, מחירים הוגנים וצוות מוסמך.",
    mainImage: {
      src: "/images/sp-pipe-replacement.jpg",
      alt: "החלפת צנרת SP מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "החלפת צנרת SP", href: "/plumbing/faucets-sp" }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים להחלפת צנרת SP",
    subtitle: "הצוות המקצועי שלנו",
    description: "צוות המומחים שלנו מוסמך ומנוסה בהחלפת צנרת בשיטת SP המתקדמת",
    image: {
      src: "/images/sp-expert-team.jpg",
      alt: "צוות המומחים שלנו בפעולה"
    },
    features: [
      "מומחיות בכל סוגי הצנרת",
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
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "comparison", label: "השוואת שיטות", href: "#comparison" },
    { id: "building-committee", label: "מדריך לוועדי בתים", href: "#building-committee" },
    { id: "safety", label: "בטיחות", href: "#safety" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "news", label: "חדשות ועדכונים", href: "#news" },
    { id: "certifications", label: "אישורים ותקנים", href: "#certifications" },
    { id: "warranty", label: "אחריות", href: "#warranty" },
    { id: "price-comparison", label: "השוואת מחירים", href: "#price-comparison" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "החלפת צנרת SP - הפתרון המושלם לבעיות צנרת",
    subtitle: "שירות מקצועי ואמין",
    description: "אנו מתמחים בהחלפת צנרת בשיטת SP המתקדמת, המבטיחה פתרון יעיל וארוך טווח לבעיות צנרת. השירות כולל אחריות מלאה ומחירים תחרותיים."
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
      <div className="space-y-12 md:space-y-16">
        {/* סקשן 1: מידע על שיטת SP */}
        <motion.section 
          {...fadeInUp}
          id="about" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              שיטת SP - המהפכה בעולם חידוש הצנרת
            </motion.h2>
            <motion.div variants={fadeIn} className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                שיטת SP היא טכנולוגיה מתקדמת לחידוש והחלפת צנרת ללא הרס. השיטה מאפשרת חידוש צנרת קיימת באמצעות שרוול פנימי מיוחד, המונע נזילות ומאריך את חיי הצנרת.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">יתרונות השיטה</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ללא צורך בהרס קירות</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חיסכון משמעותי בזמן ועלויות</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>אחריות לטווח ארוך</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">למה לבחור בשיטת SP?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>פתרון מהיר ויעיל</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>תוצאות מוכחות בשטח</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חומרים באיכות גבוהה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 2: תהליך העבודה */}
        <motion.section 
          {...fadeInUp}
          id="process" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            תהליך העבודה המקצועי שלנו
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: "בדיקה ואבחון",
                description: "סקירה מקיפה של מצב הצנרת וזיהוי הבעיות",
                icon: "🔍"
              },
              {
                title: "תכנון מפורט",
                description: "בניית תכנית עבודה מותאמת אישית",
                icon: "📋"
              },
              {
                title: "ביצוע מקצועי",
                description: "יישום השיטה על ידי צוות מוסמך",
                icon: "🛠️"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 3: יתרונות נוספים */}
        <motion.section 
          {...fadeInUp}
          id="benefits" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            היתרונות של שיטת SP
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                title: "חיסכון בזמן",
                description: "התקנה מהירה ויעילה ללא צורך בשיפוץ נרחב",
                icon: "⏱️"
              },
              {
                title: "חיסכון בעלויות",
                description: "עלות נמוכה משמעותית מהחלפת צנרת מסורתית",
                icon: "💰"
              },
              {
                title: "אחריות מקיפה",
                description: "אחריות ארוכת טווח על העבודה והחומרים",
                icon: "✅"
              },
              {
                title: "שמירה על הסביבה",
                description: "שיטה ידידותית לסביבה ללא פסולת מיותרת",
                icon: "🌱"
              },
              {
                title: "מניעת נזקים",
                description: "מניעת נזקי רטיבות ועובש בטווח הארוך",
                icon: "🏠"
              },
              {
                title: "תמיכה מתמשכת",
                description: "ליווי מקצועי לאורך כל הדרך",
                icon: "📞"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, scale: 0.8 },
                  whileInView: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.05, backgroundColor: '#EBF5FF' }}
                transition={{ duration: 0.3 }}
                className="bg-blue-50 rounded-xl p-6 transition-colors"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן חדש: השוואת שיטות */}
        <motion.section 
          {...fadeInUp}
          id="comparison" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            השוואה: SP מול שיטות מסורתיות
          </motion.h2>
          <motion.div 
            variants={scaleIn}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[768px]">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">קריטריון</th>
                  <th className="p-4 text-center font-bold text-blue-900 border-b">שיטת SP</th>
                  <th className="p-4 text-center font-bold text-gray-700 border-b">החלפת צנרת מסורתית</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  {
                    criterion: "משך ביצוע",
                    sp: "1-3 ימים",
                    traditional: "שבועות עד חודשים",
                    highlight: true
                  },
                  {
                    criterion: "הרס מבני",
                    sp: "ללא הרס כלל",
                    traditional: "הרס קירות ורצפות נרחב",
                    highlight: true
                  },
                  {
                    criterion: "עלות כוללת",
                    sp: "חסכון של 40%-60%",
                    traditional: "עלות גבוהה משמעותית",
                    highlight: true
                  },
                  {
                    criterion: "אורך חיים",
                    sp: "50+ שנה",
                    traditional: "30-40 שנה",
                    highlight: false
                  },
                  {
                    criterion: "זמן התארגנות",
                    sp: "מיידי",
                    traditional: "דורש תכנון מקדים ממושך",
                    highlight: false
                  },
                  {
                    criterion: "הפרעה לשגרה",
                    sp: "מינימלית",
                    traditional: "משמעותית מאוד",
                    highlight: true
                  }
                ].map((row, index) => (
                  <tr key={index} className={row.highlight ? "bg-blue-50/50" : ""}>
                    <td className="p-4 text-right font-medium">{row.criterion}</td>
                    <td className="p-4 text-center text-blue-900">
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-medium">{row.sp}</span>
                        {row.highlight && (
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center text-gray-600">{row.traditional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">למה שיטת SP עדיפה?</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>חיסכון משמעותי בזמן ועלויות</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>ללא צורך בשיפוץ מחדש</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>תוצאות מיידיות וארוכות טווח</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>אחריות מקיפה על העבודה</span>
              </li>
            </ul>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך לוועדי בתים */}
        <motion.section 
          {...fadeInUp}
          id="building-committee" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">תהליך קבלת החלטות</h3>
              <div className="space-y-6">
                {[
                  {
                    title: "איסוף מידע",
                    content: "קבלת חוות דעת מקצועית על מצב הצנרת בבניין",
                    icon: "📊",
                    step: 1
                  },
                  {
                    title: "כינוס דיירים",
                    content: "הצגת הממצאים והאפשרויות העומדות בפני הדיירים",
                    icon: "👥",
                    step: 2
                  },
                  {
                    title: "הצעת מחיר",
                    content: "קבלת הצעת מחיר מפורטת כולל לוחות זמנים",
                    icon: "💰",
                    step: 3
                  },
                  {
                    title: "החלטה משותפת",
                    content: "קבלת הסכמת רוב הדיירים והתקדמות לביצוע",
                    icon: "✍️",
                    step: 4
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md relative">
                    <div className="absolute top-4 left-4 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      {item.step}
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{item.icon}</div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-100 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">מסמכים נדרשים</h3>
                <ul className="space-y-3">
                  {[
                    "פרוטוקול אסיפת דיירים",
                    "הסכמת רוב דיירי הבניין",
                    "דו״ח מצב הצנרת הקיים",
                    "תכנית עבודה מפורטת",
                    "הצעת מחיר מאושרת"
                  ].map((doc, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-100 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-green-900 mb-4">יתרונות לבניין</h3>
                <ul className="space-y-3">
                  {[
                    "העלאת ערך הדירות",
                    "חיסכון בעלויות תחזוקה",
                    "מניעת נזקי רטיבות עתידיים",
                    "שיפור איכות החיים בבניין"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-yellow-900 mb-4">טיפים חשובים</h3>
                <ul className="space-y-3">
                  {[
                    "תעדו את כל התהליך בצורה מסודרת",
                    "שתפו את כל הדיירים במידע",
                    "בדקו אפשרויות מימון שונות",
                    "הקפידו על קבלת אחריות בכתב"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: בטיחות */}
        <motion.section 
          {...fadeInUp}
          id="safety" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">אמצעי בטיחות</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "ציוד מגן אישי",
                    content: "שימוש בציוד מגן תקני לכל העובדים",
                    icon: "🦺"
                  },
                  {
                    title: "בדיקות מקדימות",
                    content: "סריקת תשתיות וזיהוי מפגעים",
                    icon: "🔍"
                  },
                  {
                    title: "אבטחת אתר",
                    content: "גידור ושילוט אזורי העבודה",
                    icon: "🚧"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">תקני בטיחות</h3>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6">
                <ul className="space-y-4">
                  {[
                    {
                      title: "תקן ישראלי 1205",
                      description: "עמידה בדרישות הבטיחות של מערכות שרברבות"
                    },
                    {
                      title: "תקן ISO 45001",
                      description: "ניהול בטיחות ובריאות תעסוקתית"
                    },
                    {
                      title: "תקנות הבטיחות בעבודה",
                      description: "עמידה בכל דרישות משרד העבודה"
                    }
                  ].map((standard, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <div>
                        <h4 className="font-semibold">{standard.title}</h4>
                        <p className="text-sm text-gray-600">{standard.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">נהלי חירום</h3>
              <div className="bg-red-50 rounded-xl p-6">
                <div className="space-y-4">
                  {[
                    {
                      title: "מספרי חירום",
                      content: "צוות כונן 24/7 לטיפול במקרי חירום",
                      icon: "📞"
                    },
                    {
                      title: "תכנית חירום",
                      content: "נהלים ברורים למקרי חירום ותקלות",
                      icon: "📋"
                    },
                    {
                      title: "ציוד חירום",
                      content: "ציוד מקצועי זמין לטיפול מיידי",
                      icon: "🛠️"
                    }
                  ].map((emergency, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="text-2xl">{emergency.icon}</div>
                      <div>
                        <h4 className="font-semibold">{emergency.title}</h4>
                        <p className="text-sm text-gray-600">{emergency.content}</p>
                      </div>
                    </div>
                  ))}
                  <div className="mt-4 p-4 bg-red-100 rounded-lg">
                    <h4 className="text-lg font-semibold text-red-900 mb-2">במקרה חירום</h4>
                    <p className="text-red-800 text-sm">
                      התקשרו מיד למוקד החירום שלנו: 052-4516082
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן 4: שאלות נפוצות */}
        <motion.section 
          {...fadeInUp}
          id="faq" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-6"
          >
            {[
              {
                question: "כמה זמן לוקח תהליך החלפת צנרת SP?",
                answer: "התהליך אורך בין יום לשלושה ימים, תלוי בהיקף העבודה. זה מהיר משמעותית מהחלפת צנרת מסורתית."
              },
              {
                question: "האם השיטה מתאימה לכל סוגי הצנרת?",
                answer: "שיטת SP מתאימה לרוב סוגי הצנרת, כולל צנרת מים, ביוב וניקוז. נבצע בדיקה מקדימה לוודא התאמה."
              },
              {
                question: "מה אורך החיים של צנרת SP?",
                answer: "צנרת SP מחזיקה מעמד למשך 50 שנה ויותר, עם אחריות מקיפה על העבודה והחומרים."
              },
              {
                question: "האם יש צורך לפנות את הדירה במהלך העבודה?",
                answer: "לא, אין צורך לפנות את הדירה. העבודה מתבצעת באופן נקי ומסודר עם הפרעה מינימלית."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, x: -50 },
                  whileInView: { opacity: 1, x: 0 }
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 5: קריאה לפעולה */}
        <motion.section 
          {...scaleIn}
          className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 shadow-lg text-white"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              מוכנים להתחיל? צרו קשר עכשיו!
            </h2>
            <p className="text-xl mb-8">
              קבלו ייעוץ חינם והצעת מחיר מותאמת אישית
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                התקשרו עכשיו
              </a>
              <button
                onClick={() => {
                  // פתיחת הצ'אט
                }}
                className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                צ'אט עם מומחה
              </button>
            </div>
          </div>
        </motion.section>

        {/* סקשן 6: סרטון הסבר */}
        <motion.section 
          {...fadeInUp}
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            איך עובדת שיטת SP?
          </motion.h2>
          <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
            {/* כאן יש להוסיף את הסרטון */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">סרטון הסבר על שיטת SP</span>
            </div>
          </div>
        </motion.section>

        {/* סקשן 7: המלצות לקוחות */}
        <motion.section 
          {...fadeInUp}
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            מה הלקוחות שלנו אומרים?
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                name: "דני כהן",
                role: "בעל בניין בחיפה",
                content: "שירות מעולה ומקצועי. חסכו לי המון כסף וזמן עם שיטת SP.",
                rating: 5
              },
              {
                name: "מירי לוי",
                role: "דיירת בקריות",
                content: "עבודה נקייה ומהירה. ממליצה בחום על השירות שלהם.",
                rating: 5
              },
              {
                name: "אבי שמעוני",
                role: "ועד בית בנשר",
                content: "פתרון מצוין לבעיות צנרת ישנות. צוות אדיב ומקצועי.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, scale: 0.8 },
                  whileInView: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">{testimonial.content}</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן 8: אזורי שירות */}
        <motion.section 
          {...fadeInUp}
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            אזורי שירות
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              "חיפה",
              "קריות",
              "נשר",
              "טירת הכרמל",
              "עכו",
              "קריית ביאליק",
              "קריית מוצקין",
              "קריית ים"
            ].map((area, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, scale: 0.8 },
                  whileInView: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.05, backgroundColor: '#EBF5FF' }}
                transition={{ duration: 0.3 }}
                className="bg-blue-50 rounded-xl p-6 text-center transition-colors"
              >
                <h3 className="text-xl font-semibold">{area}</h3>
                <p className="text-gray-600 mt-2">שירות מהיר ומקצועי</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן חדש: חדשות ועדכונים */}
        <motion.section 
          {...fadeInUp}
          id="news" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            חדשות ועדכונים בתחום צנרת SP
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                title: "טכנולוגיה חדשה להתקנת SP",
                date: "15.03.2024",
                content: "פיתוח חדשני המאפשר התקנה מהירה יותר של צנרת SP עם דיוק מירבי",
                tag: "חדשנות",
                icon: "🔬"
              },
              {
                title: "תקן ישראלי חדש",
                date: "01.03.2024",
                content: "אושר תקן ישראלי חדש לשיטת SP, המבטיח איכות ובטיחות מירבית",
                tag: "תקינה",
                icon: "📜"
              },
              {
                title: "סיפור הצלחה",
                date: "20.02.2024",
                content: "פרויקט מורכב של החלפת צנרת בבניין רב קומות הושלם בהצלחה",
                tag: "פרויקטים",
                icon: "🏢"
              }
            ].map((news, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, scale: 0.8 },
                  whileInView: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{news.icon}</span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {news.tag}
                  </span>
                </div>
                <time className="text-sm text-gray-500 mb-2 block">{news.date}</time>
                <h3 className="text-xl font-semibold mb-2">{news.title}</h3>
                <p className="text-gray-600">{news.content}</p>
                <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium inline-flex items-center">
                  קרא עוד
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-8 bg-blue-100 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">הישארו מעודכנים!</h3>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="הזינו את כתובת המייל שלכם"
                className="flex-1 rounded-lg px-4 py-2 border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                הרשמה לעדכונים
              </button>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: אישורים ותקנים */}
        <motion.section 
          {...fadeInUp}
          id="certifications" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            אישורים, תקנים והסמכות
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">תקנים ואישורים</h3>
              <div className="grid gap-4">
                {[
                  {
                    name: "תקן ישראלי 1205",
                    description: "תקן רשמי למערכות שרברבות ותברואה",
                    icon: "🏅"
                  },
                  {
                    name: "אישור מכון התקנים",
                    description: "אישור לשימוש בחומרים ושיטות העבודה",
                    icon: "✅"
                  },
                  {
                    name: "ISO 9001",
                    description: "תקן בינלאומי לניהול איכות",
                    icon: "🌐"
                  },
                  {
                    name: "רישיון משרד העבודה",
                    description: "רישיון קבלן רשום לעבודות אינסטלציה",
                    icon: "📋"
                  }
                ].map((cert, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      initial: { opacity: 0, scale: 0.8 },
                      whileInView: { opacity: 1, scale: 1 }
                    }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gray-50 rounded-xl p-4 flex items-start gap-4"
                  >
                    <div className="text-3xl">{cert.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{cert.name}</h4>
                      <p className="text-gray-600 text-sm">{cert.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">הסמכות והכשרות</h3>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-3xl">👨‍🔧</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">צוות מוסמך ומקצועי</h4>
                      <p className="text-gray-600 text-sm">כל אנשי הצוות שלנו עברו הכשרה מקיפה והסמכה מקצועית</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-3xl">📚</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">הכשרות מתמשכות</h4>
                      <p className="text-gray-600 text-sm">השתלמויות וקורסים מקצועיים באופן קבוע</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-3xl">🛠️</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">ציוד מאושר</h4>
                      <p className="text-gray-600 text-sm">שימוש בציוד וחומרים העומדים בתקנים המחמירים ביותר</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-blue-100 rounded-lg">
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">מחויבות לאיכות</h4>
                  <p className="text-blue-800 text-sm">
                    אנו מחויבים לעמידה בסטנדרטים הגבוהים ביותר ומתעדכנים באופן שוטף בחידושים ובתקנים בתחום.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך אחריות */}
        <motion.section 
          {...fadeInUp}
          id="warranty" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            אחריות מקיפה לשקט נפשי מלא
          </motion.h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-blue-900 mb-6">תנאי האחריות שלנו</h3>
              <div className="space-y-6">
                {[
                  {
                    title: "אחריות ל-10 שנים",
                    content: "אחריות מקיפה על כל עבודות החלפת צנרת SP",
                    icon: "📅"
                  },
                  {
                    title: "כיסוי מלא",
                    content: "אחריות על חומרים, עבודה ונזקים עקיפים",
                    icon: "🛡️"
                  },
                  {
                    title: "שירות חירום",
                    content: "מענה מיידי 24/7 במקרה של תקלה",
                    icon: "⚡"
                  },
                  {
                    title: "תיעוד מלא",
                    content: "תיעוד מפורט של העבודה ותעודת אחריות",
                    icon: "📝"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      initial: { opacity: 0, scale: 0.8 },
                      whileInView: { opacity: 1, scale: 1 }
                    }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-xl p-6 shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{item.icon}</div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.content}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-green-900 mb-4">מה כלול באחריות?</h3>
                <ul className="space-y-3">
                  {[
                    "תיקון כל תקלה בצנרת SP",
                    "החלפת חלקים פגומים",
                    "טיפול בנזילות",
                    "בדיקות תקופתיות",
                    "שירות תמיכה טכנית"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <h4 className="text-lg font-semibold text-green-900 mb-2">תעודת אחריות דיגיטלית</h4>
                  <p className="text-green-800 text-sm">
                    כל לקוח מקבל תעודת אחריות דיגיטלית עם פירוט מלא של העבודה והכיסוי
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">איך לממש את האחריות?</h3>
                <ol className="space-y-4">
                  {[
                    "התקשרו למוקד השירות 24/7",
                    "ציינו את מספר תעודת האחריות",
                    "תאמו ביקור טכנאי",
                    "קבלו שירות מהיר ומקצועי"
                  ].map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold shrink-0">
                        {index + 1}
                      </div>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: השוואת מחירים */}
        <motion.section 
          {...fadeInUp}
          id="price-comparison" 
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            השוואת עלויות וחיסכון
          </motion.h2>
          <motion.div 
            variants={scaleIn}
            className="space-y-8"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "שיטת SP",
                  price: "₪8,000 - ₪15,000",
                  duration: "1-3 ימים",
                  features: [
                    "ללא הרס קירות",
                    "עבודה מהירה",
                    "אחריות ל-10 שנים",
                    "חיסכון בעלויות נלוות",
                    "תוצאות מיידיות"
                  ],
                  recommended: true,
                  color: "blue"
                },
                {
                  title: "החלפת צנרת מסורתית",
                  price: "₪20,000 - ₪40,000",
                  duration: "שבועיים עד חודש",
                  features: [
                    "הרס קירות נרחב",
                    "עבודה ממושכת",
                    "אחריות סטנדרטית",
                    "עלויות שיפוץ נוספות",
                    "זמן התאוששות ארוך"
                  ],
                  recommended: false,
                  color: "gray"
                },
                {
                  title: "תיקונים נקודתיים",
                  price: "₪1,000 - ₪3,000",
                  duration: "יום עבודה",
                  features: [
                    "פתרון זמני",
                    "חזרה על תיקונים",
                    "אחריות מוגבלת",
                    "עלויות מצטברות",
                    "בעיות חוזרות"
                  ],
                  recommended: false,
                  color: "red"
                }
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  variants={{
                    initial: { opacity: 0, scale: 0.8 },
                    whileInView: { opacity: 1, scale: 1 }
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl p-6 bg-gray-50"
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 right-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
                      מומלץ ביותר
                    </div>
                  )}
                  <h3 className="text-xl font-semibold mb-4">{plan.title}</h3>
                  <div className="text-2xl font-bold mb-2">{plan.price}</div>
                  <div className="text-sm text-gray-600 mb-4">משך ביצוע: {plan.duration}</div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className={`w-5 h-5 mt-1 text-${plan.color}-500`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            <div className="bg-blue-100 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">חישוב עלות-תועלת</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">חיסכון ישיר</h4>
                  <ul className="space-y-2">
                    {[
                      "חיסכון של 40%-60% מעלות החלפה מסורתית",
                      "אין צורך בשיפוץ מחדש",
                      "חיסכון בעלויות תחזוקה שוטפת",
                      "מניעת נזקי רטיבות עתידיים"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">ערך מוסף</h4>
                  <ul className="space-y-2">
                    {[
                      "העלאת ערך הנכס",
                      "שקט נפשי לטווח ארוך",
                      "חיסכון בזמן ואי נוחות",
                      "אחריות מקיפה וארוכת טווח"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
