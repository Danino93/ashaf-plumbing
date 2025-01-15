"use client";

import React from 'react';
import LeakDetectionPageTemplate from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';

// אנימציות בסיסיות
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const staggerChildren = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

const slideFromRight = {
  initial: { opacity: 0, x: 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const slideFromLeft = {
  initial: { opacity: 0, x: -50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function DrippingFaucetPage() {
  // SEO Data
  const seoData = {
    title: "תיקון ברז מטפטף | אשף האינסטלציה - מומחים בתיקון נזילות",
    description: "שירות מקצועי לתיקון ברז מטפטף ✓ זמינות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ אחריות מלאה על כל תיקון ✓ צוות מקצועי ומנוסה",
    keywords: ["ברז מטפטף", "תיקון ברז", "נזילה בברז", "אינסטלטור מומחה", "תיקון נזילות", "החלפת ברז", "שירותי אינסטלציה", "תיקון ברזים"],
    ogTitle: "תיקון ברז מטפטף - שירות מקצועי עם אחריות | אשף האינסטלציה",
    ogDescription: "מתמודדים עם ברז מטפטף? צוות המומחים שלנו יגיע תוך 30 דקות לתיקון מקצועי. שירות 24/7, מחירים הוגנים ואחריות מלאה.",
    ogImage: "/images/dripping-faucet-repair.jpg",
    openGraph: {
      title: "תיקון ברז מטפטף - שירות מקצועי עם אחריות | אשף האינסטלציה",
      description: "מתמודדים עם ברז מטפטף? צוות המומחים שלנו יגיע תוך 30 דקות לתיקון מקצועי. שירות 24/7, מחירים הוגנים ואחריות מלאה.",
      url: "https://ashaf-inst.co.il/plumbing/plumbing-problems/dripping-faucet",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "תיקון ברז מטפטף - אשף האינסטלציה",
    description: "שירות מקצועי לתיקון ברז מטפטף, כולל איתור נזילות, החלפת אטמים, תיקון ושדרוג ברזים. זמינות 24/7 עם הגעה מהירה.",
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
      name: "שירותי תיקון ברז מטפטף",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון נזילות בברז",
            description: "איתור ותיקון נזילות בכל סוגי הברזים"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת אטמים וחלקי חילוף",
            description: "החלפת חלקים פגומים באיכות גבוהה"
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
    title: "תיקון ברז מטפטף",
    subtitle: "שירות מקצועי 24/7",
    description: "סובלים מברז מטפטף? צוות המומחים שלנו יגיע אליכם תוך 30 דקות לתיקון מקצועי ומהיר. אנחנו מציעים פתרונות מקיפים לכל סוגי הנזילות בברזים, עם אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: "/images/dripping-faucet-repair.jpg",
      alt: "תיקון ברז מטפטף על ידי אינסטלטור מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "תיקון ברז מטפטף", href: "/plumbing/plumbing-problems/dripping-faucet" }
    ]
  };

  // Expert Section Data with required stats and features
  const expertData = {
    title: "המומחים לתיקון ברזים",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בתיקון כל סוגי הברזים, עם ניסיון של שנים בענף. אנחנו מציעים פתרונות מותאמים אישית לכל בעיה, תוך שימוש בחלקי חילוף איכותיים ומתן אחריות מלאה.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן ברז"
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
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "מומחיות מקצועית",
        description: "צוות מיומן עם הכשרה מקיפה בתיקון כל סוגי הברזים"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל מקום בחיפה והקריות"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "symptoms", label: "סימני ברז מטפטף", href: "#symptoms" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "prevention", label: "מניעת נזילות", href: "#prevention" },
    { id: "faucet-types", label: "סוגי ברזים", href: "#faucet-types" },
    { id: "faucet-comparison", label: "השוואת ברזים", href: "#faucet-comparison" },
    { id: "diy-maintenance", label: "תחזוקה עצמית", href: "#diy-maintenance" },
    { id: "new-faucet-guide", label: "בחירת ברז חדש", href: "#new-faucet-guide" },
    { id: "water-saving", label: "חיסכון במים", href: "#water-saving" },
    { id: "benefits", label: "יתרונות השירות", href: "#benefits" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "testimonials", label: "המלצות לקוחות", href: "#testimonials" },
    { id: "regulations", label: "תקנים ורגולציה", href: "#regulations" },
    { id: "safety", label: "מדריך בטיחות", href: "#safety" },
    { id: "seasonal-maintenance", label: "תחזוקה עונתית", href: "#seasonal-maintenance" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתרון מקצועי לברז מטפטף",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי לתיקון ברזים מטפטפים בכל אזור חיפה והקריות. הצוות שלנו מצויד בכל הכלים והידע הנדרשים לטפל בכל סוגי הנזילות, מהקלות ועד המורכבות ביותר."
  };

  return (
    <LeakDetectionPageTemplate
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <div className="space-y-12">
        {/* סקשן 1: סימני ברז מטפטף */}
        <motion.section 
          id="symptoms" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
              {...scaleIn}
            >
              סימני ברז מטפטף - איך לזהות את הבעיה?
            </motion.h2>
            <motion.div 
              className="grid md:grid-cols-2 gap-8"
              variants={staggerChildren}
            >
              {/* סימנים נראים לעין */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">סימנים נראים לעין</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">טפטוף מתמשך</h4>
                      <p className="text-gray-600">טיפות מים שנופלות גם כשהברז סגור לחלוטין. בזבוז של עד 20 ליטר מים ביום!</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">סימני רטיבות וקורוזיה</h4>
                      <p className="text-gray-600">כתמי מים, חלודה או עובש סביב בסיס הברז או מתחת לכיור</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">שינויים במראה הברז</h4>
                      <p className="text-gray-600">הצטברות אבנית, שינוי צבע או סדקים בברז עצמו</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* סימנים נוספים */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">סימנים מדאיגים במיוחד</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 bg-red-50 p-4 rounded-xl">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">רעשים חריגים</h4>
                      <p className="text-gray-600">צלילי נקישות, שריקות או רעשי זרימה כשהברז סגור - סימן לבעיה פנימית</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-red-50 p-4 rounded-xl">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">עלייה בחשבון המים</h4>
                      <p className="text-gray-600">גידול של 10% ומעלה בחשבון ללא שינוי בהרגלי הצריכה</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-red-50 p-4 rounded-xl">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">שינויים בלחץ המים</h4>
                      <p className="text-gray-600">תנודות פתאומיות בלחץ המים או ירידה הדרגתית בעוצמת הזרימה</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* תיבת מידע חשוב */}
              <div className="md:col-span-2 bg-yellow-50 border-r-4 border-yellow-400 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  חשוב לדעת!
                </h3>
                <ul className="space-y-2 text-gray-800">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">•</span>
                    <span>ברז מטפטף יכול לבזבז עד 7,000 ליטר מים בשנה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">•</span>
                    <span>התעלמות מהבעיה עלולה להוביל לנזקים משמעותיים ויקרים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600">•</span>
                    <span>מומלץ לטפל בבעיה מיד עם זיהויה למניעת החמרה</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן 2: פתרונות מקצועיים */}
        <motion.section 
          id="solutions" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8"
              {...scaleIn}
            >
              הפתרונות המקצועיים שלנו לברז מטפטף
            </motion.h2>
            
            {/* תהליך העבודה */}
            <motion.div 
              className="mb-12"
              variants={staggerChildren}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">תהליך העבודה שלנו</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="p-3 bg-blue-100 rounded-lg w-14 h-14 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                  <h4 className="font-bold text-lg mb-3">אבחון מקצועי</h4>
                  <ul className="text-gray-600 space-y-2 text-sm">
                    <li>• בדיקה מקיפה של הברז</li>
                    <li>• איתור מקור הנזילה</li>
                    <li>• הערכת מצב כללית</li>
                  </ul>
              </div>

                <div className="bg-white p-6 rounded-xl shadow-md relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="p-3 bg-blue-100 rounded-lg w-14 h-14 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-lg mb-3">הצעת פתרונות</h4>
                  <ul className="text-gray-600 space-y-2 text-sm">
                    <li>• ניתוח הבעיה</li>
                    <li>• הצגת אפשרויות תיקון</li>
                    <li>• הצעת מחיר שקופה</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="p-3 bg-blue-100 rounded-lg w-14 h-14 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                  </svg>
                </div>
                  <h4 className="font-bold text-lg mb-3">ביצוע התיקון</h4>
                  <ul className="text-gray-600 space-y-2 text-sm">
                    <li>• שימוש בחלקים איכותיים</li>
                    <li>• עבודה מקצועית</li>
                    <li>• ניקיון בסיום העבודה</li>
                  </ul>
              </div>

                <div className="bg-white p-6 rounded-xl shadow-md relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div className="p-3 bg-blue-100 rounded-lg w-14 h-14 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                  <h4 className="font-bold text-lg mb-3">בדיקה ואחריות</h4>
                  <ul className="text-gray-600 space-y-2 text-sm">
                    <li>• בדיקת איכות התיקון</li>
                    <li>• מתן אחריות</li>
                    <li>• מעקב שביעות רצון</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* סוגי תיקונים */}
            <motion.div 
              className="grid md:grid-cols-2 gap-8"
              variants={staggerChildren}
            >
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">סוגי תיקונים נפוצים</h3>
                <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">החלפת אטמים</h4>
                      <p className="text-sm text-gray-600">פתרון מהיר ויעיל לרוב בעיות הטפטוף</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">החלפת קרטרידג'</h4>
                      <p className="text-sm text-gray-600">פתרון כולל לבעיות במנגנון הפנימי</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">תיקון/החלפת ידית</h4>
                      <p className="text-sm text-gray-600">שיפור השליטה והמראה החיצוני</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">יתרונות השירות שלנו</h3>
                <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">זמינות מיידית</h4>
                      <p className="text-sm text-gray-600">הגעה תוך 30 דקות בכל שעות היממה</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">מחירים הוגנים</h4>
                      <p className="text-sm text-gray-600">תמחור שקוף ללא הפתעות</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">אחריות מלאה</h4>
                      <p className="text-sm text-gray-600">12 חודשי אחריות על כל תיקון</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* תיבת מידע נוסף */}
            <motion.div 
              className="mt-8 bg-blue-50 p-6 rounded-xl border-r-4 border-blue-500"
              {...fadeIn}
            >
              <h3 className="font-bold text-xl mb-4 text-blue-800 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                חשוב לדעת!
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>כל החלקים שלנו מקוריים ועומדים בתקן הישראלי</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>אנחנו מספקים ייעוץ מקצועי חינם לפני כל תיקון</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>במקרים מסוימים ניתן לתקן את הברז ללא החלפת חלקים</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן 3: מניעת נזילות */}
        <motion.section 
          id="prevention" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
              {...scaleIn}
            >
              איך למנוע נזילות בברז?
            </motion.h2>
            <motion.div 
              className="grid md:grid-cols-2 gap-8"
              variants={staggerChildren}
            >
              <motion.div variants={slideFromLeft} className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <h3 className="font-bold text-xl mb-3 text-blue-800">תחזוקה שוטפת</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקה תקופתית של אטמים וחלקים נעים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוי קבוע של אבנית ומשקעים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>הימנעות משימוש בכוח מופרז בהפעלת הברז</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
              <motion.div variants={slideFromRight} className="space-y-6">
                <div className="bg-green-50 p-4 rounded-xl">
                  <h3 className="font-bold text-xl mb-3 text-green-800">טיפים מקצועיים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>התקנת מסנן מים למניעת הצטברות אבנית</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שימוש בחלקי חילוף מקוריים בלבד</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת לחץ המים באופן קבוע</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן 4: סוגי ברזים ובעיות נפוצות */}
        <section id="faucet-types" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">סוגי ברזים ובעיות נפוצות</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-xl shadow-md">
                <h3 className="font-bold text-xl mb-4 text-blue-800">ברזי מטבח</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>נזילות מסביב לבסיס הברז</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>לחץ מים חלש או לא אחיד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>בעיות במנגנון הפתיחה והסגירה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md">
                <h3 className="font-bold text-xl mb-4 text-blue-800">ברזי אמבטיה</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>טפטוף מראש המקלחת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>קושי בוויסות טמפרטורה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    <span>רעשים בזמן הפעלת הברז</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת סוגי ברזים */}
        <section id="faucet-comparison" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך השוואת סוגי ברזים</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right border-b-2 border-blue-200">סוג הברז</th>
                    <th className="p-4 text-right border-b-2 border-blue-200">יתרונות</th>
                    <th className="p-4 text-right border-b-2 border-blue-200">חסרונות</th>
                    <th className="p-4 text-right border-b-2 border-blue-200">מחיר ממוצע</th>
                    <th className="p-4 text-right border-b-2 border-blue-200">אורך חיים צפוי</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">ברז כדורי</td>
                    <td className="p-4 border-b border-gray-200">
                      <ul className="list-disc list-inside text-sm">
                        <li>אמינות גבוהה</li>
                        <li>קל לתפעול</li>
                        <li>עמידות לאורך זמן</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b border-gray-200">
                      <ul className="list-disc list-inside text-sm">
                        <li>מחיר גבוה יחסית</li>
                        <li>התקנה מורכבת</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b border-gray-200">₪200-500</td>
                    <td className="p-4 border-b border-gray-200">10-15 שנים</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">ברז קרמי</td>
                    <td className="p-4 border-b border-gray-200">
                      <ul className="list-disc list-inside text-sm">
                        <li>חסכוני במים</li>
                        <li>תנועה חלקה</li>
                        <li>מגוון עיצובים</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b border-gray-200">
                      <ul className="list-disc list-inside text-sm">
                        <li>רגיש לאבנית</li>
                        <li>תחזוקה יקרה</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b border-gray-200">₪300-800</td>
                    <td className="p-4 border-b border-gray-200">8-12 שנים</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-semibold">ברז אלקטרוני</td>
                    <td className="p-4 border-b border-gray-200">
                      <ul className="list-disc list-inside text-sm">
                        <li>היגייני במיוחד</li>
                        <li>חסכוני במים</li>
                        <li>נוח לשימוש</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b border-gray-200">
                      <ul className="list-disc list-inside text-sm">
                        <li>תלוי בסוללה/חשמל</li>
                        <li>מחיר גבוה</li>
                        <li>תחזוקה מורכבת</li>
                      </ul>
                    </td>
                    <td className="p-4 border-b border-gray-200">₪600-1500</td>
                    <td className="p-4 border-b border-gray-200">5-8 שנים</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-8 bg-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">טיפ מקצועי</h3>
              <p className="text-gray-700">בחירת הברז המתאים תלויה בשימוש המיועד, תקציב ותנאי השטח. מומלץ להתייעץ עם איש מקצוע לפני ההחלטה.</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך DIY לתחזוקה */}
        <section id="diy-maintenance" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך תחזוקה עצמית לברזים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="font-bold text-xl mb-4 text-blue-800 flex items-center gap-2">
                    <span className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                    </span>
                    פעולות תחזוקה שבועיות
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוי משקעי אבנית עם חומץ או מסיר אבנית</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת לחץ המים בכל הברזים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוי פיית הברז ומסנן המים</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="font-bold text-xl mb-4 text-blue-800 flex items-center gap-2">
                    <span className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    בדיקות תקופתיות
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת אטמים וגומיות אחת לחודש</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חיזוק ברגים ואומים כל שלושה חודשים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת חיבורי צנרת אחת לחצי שנה</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-red-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-red-800 flex items-center gap-2">
                    <span className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </span>
                    מתי לקרוא לאיש מקצוע
                  </h3>
                  <ul className="space-y-3 text-red-700">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>נזילה שלא נפסקת לאחר סגירת הברז</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>רעשים חזקים בצנרת</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>שינויים פתאומיים בלחץ המים</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-green-800 flex items-center gap-2">
                    <span className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </span>
                    טיפים לחיסכון
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>התקנת חסכמים בכל הברזים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>כיוון נכון של לחץ המים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>טיפול מיידי בנזילות קטנות</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירת ברז חדש */}
        <section id="new-faucet-guide" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">המדריך המקיף לבחירת ברז חדש</h2>
            
            {/* שלבי בחירת הברז */}
            <div className="space-y-8">
              <div className="relative">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* שלב 1 */}
                  <div className="bg-blue-50 p-6 rounded-xl relative">
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                    <h3 className="font-bold text-xl mb-4 text-blue-800">הגדרת צרכים</h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>מיקום התקנה (מטבח/אמבטיה)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>תדירות שימוש</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>מספר משתמשים</span>
                      </li>
                    </ul>
                  </div>

                  {/* שלב 2 */}
                  <div className="bg-green-50 p-6 rounded-xl relative">
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
                    <h3 className="font-bold text-xl mb-4 text-green-800">שיקולים טכניים</h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>לחץ המים במבנה</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>סוג הצנרת הקיימת</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>מידות התקנה נדרשות</span>
                      </li>
                    </ul>
                  </div>

                  {/* שלב 3 */}
                  <div className="bg-purple-50 p-6 rounded-xl relative">
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                    <h3 className="font-bold text-xl mb-4 text-purple-800">בחירת מאפיינים</h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>סגנון עיצובי</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>חומרי גמר</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-purple-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>תכונות מיוחדות</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* טיפים חשובים */}
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4 text-gray-900">טיפים חשובים לבחירת ברז</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">בדקו את האחריות</h4>
                        <p className="text-sm text-gray-600">ודאו שהברז מגיע עם אחריות יצרן מקיפה</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">השוו מחירים</h4>
                        <p className="text-sm text-gray-600">בדקו מספר ספקים והשוו מחירים ותנאים</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">בחרו מותג מוכר</h4>
                        <p className="text-sm text-gray-600">העדיפו מותגים מוכרים עם מוניטין מוכח</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">התייעצו עם מומחה</h4>
                        <p className="text-sm text-gray-600">קבלו ייעוץ מקצועי לפני הרכישה</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך חיסכון במים */}
        <section id="water-saving" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך לחיסכון במים וצמצום נזילות</h2>
            
            {/* כרטיסי חיסכון */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-xl">פתרונות טכנולוגיים</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold block">חסכמים חכמים</span>
                      <p className="text-sm text-gray-600">התקנת חסכמים מודרניים המפחיתים צריכת מים ב-30%</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold block">ברזים אוטומטיים</span>
                      <p className="text-sm text-gray-600">שימוש בברזים עם חיישנים המונעים בזבוז מים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold block">מערכות ניטור</span>
                      <p className="text-sm text-gray-600">התקנת מערכות לזיהוי נזילות בזמן אמת</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-xl">הרגלי שימוש נכונים</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold block">סגירה נכונה</span>
                      <p className="text-sm text-gray-600">הקפדה על סגירה מלאה של הברזים לאחר השימוש</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold block">תחזוקה מונעת</span>
                      <p className="text-sm text-gray-600">בדיקה תקופתית של אטמים וחלקים מתכלים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold block">שימוש מושכל</span>
                      <p className="text-sm text-gray-600">הפעלת הברז בעוצמה מתאימה לצורך</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* מידע על חיסכון */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="font-bold text-xl mb-4 text-blue-800">ידעתם? חיסכון במספרים</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">30%</div>
                  <p className="text-sm text-gray-600">חיסכון ממוצע בצריכת המים עם התקנת חסכמים</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">100,000₪</div>
                  <p className="text-sm text-gray-600">חיסכון שנתי פוטנציאלי בבניין מגורים</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                  <p className="text-sm text-gray-600">ניטור רציף למניעת נזילות ובזבוז</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: יתרונות השירות שלנו */}
        <section id="benefits" className="bg-blue-600 text-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10" />
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl font-bold text-center text-white mb-8">למה לבחור בשירות שלנו?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <div className="p-2 bg-white/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">זמינות מיידית</h3>
                <p className="text-blue-100">הגעה תוך 30 דקות לכל מקום בחיפה והקריות</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <div className="p-2 bg-white/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">אחריות מלאה</h3>
                <p className="text-blue-100">אחריות על כל עבודה שאנחנו מבצעים</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <div className="p-2 bg-white/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">מחירים הוגנים</h3>
                <p className="text-blue-100">תמחור שקוף ללא הפתעות</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">שאלות נפוצות</h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-lg mb-2">כמה זמן לוקח לתקן ברז מטפטף?</h3>
                <p className="text-gray-600">ברוב המקרים, תיקון ברז מטפטף אורך בין 30-60 דקות, תלוי בסוג הבעיה ומורכבותה.</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-lg mb-2">האם צריך להחליף את כל הברז?</h3>
                <p className="text-gray-600">לא תמיד. במקרים רבים ניתן לתקן את הבעיה על ידי החלפת חלקים פגומים בלבד.</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-lg mb-2">מה העלות של תיקון ברז מטפטף?</h3>
                <p className="text-gray-600">העלות משתנה בהתאם לסוג הבעיה והחלקים הנדרשים. אנחנו מספקים הערכת מחיר מדויקת לפני תחילת העבודה.</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section id="testimonials" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מה הלקוחות שלנו אומרים</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">ר.כ</span>
                  </div>
                  <div>
                    <h3 className="font-bold">רונית כהן</h3>
                    <div className="flex text-yellow-400">
                      <span>⭐⭐⭐⭐⭐</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">"הגיעו מהר, תיקנו את הברז המטפטף במקצועיות ובמחיר הוגן. ממליצה בחום!"</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">י.ל</span>
                  </div>
                  <div>
                    <h3 className="font-bold">יוסי לוי</h3>
                    <div className="flex text-yellow-400">
                      <span>⭐⭐⭐⭐⭐</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">"שירות מקצועי ואדיב. טיפלו בבעיית הנזילה ביסודיות ונתנו טיפים למניעת בעיות בעתיד."</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <motion.section 
          id="cta" 
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white text-center"
          {...fadeInUp}
        >
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              className="text-3xl font-bold text-center text-white mb-4"
              {...scaleIn}
            >
              סובלים מברז מטפטף?
            </motion.h2>
            <motion.p 
              className="text-xl mb-8"
              {...fadeIn}
            >
              צוות המומחים שלנו כאן בשבילכם 24/7
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={staggerChildren}
            >
              <motion.a 
                href="tel:052-4516082" 
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                התקשרו עכשיו
              </motion.a>
              <motion.button 
                className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                צ'אט עם נציג
              </motion.button>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן חדש: תקנים ורגולציה */}
        <section id="regulations" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך תקנים ורגולציה בתחום הברזים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-gray-900">תקנים ישראליים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg mt-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold block">ת"י 1205</span>
                        <p className="text-sm text-gray-600">תקן התקנת מערכות שרברבות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg mt-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold block">ת"י 5452</span>
                        <p className="text-sm text-gray-600">תקן בדיקת מוצרים הבאים במגע עם מי שתייה</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-gray-900">דרישות חוקיות</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg mt-1">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold block">רישיון קבלן רשום</span>
                        <p className="text-sm text-gray-600">נדרש לביצוע עבודות אינסטלציה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg mt-1">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold block">אחריות מוצר</span>
                        <p className="text-sm text-gray-600">חובת מתן אחריות על עבודה וחלקים</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך בטיחות בעבודה עם מערכות מים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-xl mb-4 text-red-800">כללי בטיחות בסיסיים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 rounded-lg mt-1">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold block">סגירת מים ראשית</span>
                      <p className="text-sm text-gray-600">לפני כל טיפול בברזים או צנרת</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 rounded-lg mt-1">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold block">שימוש בכלים תקניים</span>
                      <p className="text-sm text-gray-600">הימנעות מאלתורים מסוכנים</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-4 text-red-800">מצבי חירום</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 rounded-lg mt-1">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold block">הצפה</span>
                      <p className="text-sm text-gray-600">איתור ברז ראשי וסגירה מיידית</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 rounded-lg mt-1">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold block">פיצוץ צינור</span>
                      <p className="text-sm text-gray-600">התקשרות מיידית לשירותי חירום</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה עונתי */}
        <section id="seasonal-maintenance" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך תחזוקה עונתי לברזים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-blue-800">חורף</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת בידוד צנרת למניעת קפיאה</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוז מים מברזי גינה חיצוניים</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-yellow-800">אביב</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוי יסודי של אבנית</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת אטמים וחיבורים</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-orange-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-orange-800">קיץ</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-orange-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>כיול לחץ מים אופטימלי</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-orange-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת מערכת השקיה</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-4 text-green-800">סתיו</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>הכנה לחורף</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת מערכת חימום</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionPageTemplate>
  );
}
