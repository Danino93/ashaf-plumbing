"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';

// אנימציות בסיסיות
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const staggerChildren = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

const scaleIn = {
  initial: { scale: 0.8, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function ToiletInstallationPage() {
  // SEO Data
  const seoData = {
    title: "התקנת אסלה מקצועית | שירות 24/7 | אשף האינסטלציה",
    description: "שירות התקנת אסלות מקצועי בפריסה ארצית. מומחים בהתקנת כל סוגי האסלות: תלויות, מונובלוק ומיכל סמוי. זמינות 24/7, אחריות מלאה ומחירים הוגנים. ⭐ צור קשר עכשיו!",
    keywords: ["התקנת אסלה", "החלפת אסלה", "שירותי אינסטלציה", "אינסטלטור מקצועי", "תיקון אסלה", "אסלה תלויה", "מיכל הדחה", "שירותי אינסטלציה 24/7"],
    openGraph: {
      title: "התקנת אסלה מקצועית | מומחים בכל סוגי האסלות",
      description: "שירות התקנת אסלות מקצועי עם אחריות מלאה. מגיעים תוך 30 דקות לכל מקום בארץ. התקנה מקצועית של אסלות תלויות, מונובלוק ומיכל סמוי.",
      url: "https://ashaf-inst.co.il/plumbing/toilet",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת אסלה מקצועית",
    description: "שירות התקנת אסלות מקצועי הכולל התקנת כל סוגי האסלות, החלפת אסלות ישנות, תיקון נזילות ומתן פתרונות מותאמים אישית.",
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
      name: "שירותי התקנת אסלות",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת אסלה תלויה",
            description: "התקנה מקצועית של אסלות תלויות כולל מיכל סמוי"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת אסלת מונובלוק",
            description: "התקנה והחלפה של אסלות מונובלוק"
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
    title: "התקנת אסלה מקצועית",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מתמחה בהתקנת כל סוגי האסלות, עם דגש על איכות, מקצועיות ושירות מעולה. אנחנו מגיעים אליכם תוך 30 דקות עם כל הציוד הנדרש.",
    mainImage: {
      src: "/images/toilet-installation-hero.jpg",
      alt: "התקנת אסלה מקצועית על ידי אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "התקנת אסלה", href: "/plumbing/toilet" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים להתקנת אסלות",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו עבר הכשרה מקיפה בהתקנת כל סוגי האסלות. אנחנו מביאים איתנו ניסיון של שנים בענף.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקין אסלה"
    },
    stats: [
      {
        value: "1000+",
        label: "התקנות מוצלחות",
        icon: "🏆"
      },
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
      },
      {
        value: "30",
        label: "דקות הגעה",
        icon: "🚗"
      }
    ],
    features: [
      {
        title: "מומחיות מקצועית",
        description: "צוות מיומן עם ניסיון רב בהתקנת כל סוגי האסלות"
      },
      {
        title: "שירות מהיר",
        description: "הגעה מהירה לכל מקום עם כל הציוד הנדרש"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל עבודה שאנחנו מבצעים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "toilet-types", label: "סוגי אסלות", href: "#toilet-types" },
    { id: "toilet-selector", label: "מדריך בחירה", href: "#toilet-selector" },
    { id: "benefits", label: "יתרונות השירות", href: "#benefits" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "troubleshooting", label: "פתרון בעיות", href: "#troubleshooting" },
    { id: "maintenance", label: "מדריך תחזוקה", href: "#maintenance" },
    { id: "safety-guide", label: "מדריך בטיחות", href: "#safety-guide" },
    { id: "tips", label: "טיפים מקצועיים", href: "#tips" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" },
    { id: "testimonials", label: "המלצות לקוחות", href: "#testimonials" },
  ];

  // Main Title Data
  const mainTitleData = {
    title: "התקנת אסלה מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות התקנת אסלות מקצועי עם אחריות מלאה. הצוות שלנו מגיע מצויד בכל הכלים והחלקים הנדרשים להתקנה מושלמת."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן הדף */}
      <div className="space-y-12">
        {/* סקשן 1: סוגי אסלות */}
        <motion.section 
          id="toilet-types" 
          className="bg-white rounded-2xl p-6 shadow-lg"
          {...fadeInUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סוגי אסלות והתקנה מקצועית</h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            {[
              {
                icon: "🚽",
                title: "אסלה תלויה",
                description: "התקנה מקצועית של אסלות תלויות כולל מיכל סמוי. פתרון מודרני ואסתטי לחדר האמבטיה שלכם."
              },
              {
                icon: "🛁",
                title: "אסלת מונובלוק",
                description: "התקנה של אסלות מונובלוק סטנדרטיות. פתרון קלאסי ואמין עם מגוון אפשרויות עיצוב."
              },
              {
                icon: "🔧",
                title: "מיכל סמוי",
                description: "התקנת מיכלים סמויים מכל הסוגים. פתרון חסכוני במים ובמקום עם מראה נקי ומודרני."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
                variants={{
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div 
                  className="text-blue-600 text-4xl mb-4"
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך וידאו */}
        <motion.section 
          id="video-guide" 
          className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-6 text-white"
          {...fadeInUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך וידאו - התקנת אסלה מקצועית</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            {[
              {
                title: "התקנת אסלה תלויה",
                description: "מדריך מקיף להתקנת אסלה תלויה ומיכל סמוי",
                videoId: "your-video-id"
              },
              {
                title: "התקנת אסלת מונובלוק",
                description: "מדריך שלב אחר שלב להתקנת אסלת מונובלוק",
                videoId: "your-video-id-2"
              }
            ].map((video, index) => (
              <motion.div
                key={index}
                className="bg-black/20 rounded-xl p-6"
                variants={{
                  initial: { opacity: 0, scale: 0.8 },
                  whileInView: { opacity: 1, scale: 1 }
                }}
                transition={{ duration: 0.5, delay: index * 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="aspect-video relative rounded-lg overflow-hidden">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <motion.h3 
                  className="text-xl font-bold mt-4"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {video.title}
                </motion.h3>
                <p className="text-blue-100 mt-2">{video.description}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div 
            className="mt-8 text-center"
            variants={fadeInUp}
          >
            <p className="text-lg text-blue-100">צפו במדריכים שלנו ותלמדו על תהליך ההתקנה המקצועי</p>
            <motion.button 
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              לכל סרטוני ההדרכה
            </motion.button>
          </motion.div>
        </motion.section>

        {/* סקשן חדש: מדריך בחירת אסלה */}
        <section id="toilet-selector" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">המדריך המקיף לבחירת אסלה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600">שלב 1: מדידות וגודל</h3>
              <div className="bg-blue-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📏</span>
                    <span>מדידת שטח חדר האמבטיה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📐</span>
                    <span>בדיקת מרחק מהקיר לצנרת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📊</span>
                    <span>חישוב מרווחי תנועה</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600">שלב 2: סגנון ועיצוב</h3>
              <div className="bg-blue-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">🎨</span>
                    <span>התאמה לעיצוב הקיים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">💡</span>
                    <span>בחירת סוג האסלה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">🔍</span>
                    <span>בחינת אפשרויות גימור</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600">שלב 3: תקציב ואיכות</h3>
              <div className="bg-blue-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">💰</span>
                    <span>הגדרת תקציב כולל</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">⭐</span>
                    <span>בדיקת דירוגי איכות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">🌿</span>
                    <span>שיקולי חיסכון במים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors">
              קבל ייעוץ אישי חינם
            </button>
          </div>
        </section>

        {/* סקשן 2: יתרונות השירות */}
        <section id="benefits" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בנו להתקנת אסלה?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">זמינות מיידית</h3>
              <p>הגעה תוך 30 דקות לכל מקום</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="text-xl font-bold mb-2">מקצועיות</h3>
              <p>צוות מוסמך עם ניסיון רב</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-2">אחריות</h3>
              <p>אחריות מלאה על כל עבודה</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">מחיר הוגן</h3>
              <p>תמחור שקוף ללא הפתעות</p>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך התקנת אסלה מקצועי</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl mb-4">1</div>
              <h3 className="text-xl font-bold mb-2">יצירת קשר</h3>
              <p className="text-gray-600">התקשרו אלינו ונגיע אליכם תוך 30 דקות</p>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl mb-4">2</div>
              <h3 className="text-xl font-bold mb-2">בדיקה והערכה</h3>
              <p className="text-gray-600">נבדוק את המצב ונציע את הפתרון המתאים</p>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl mb-4">3</div>
              <h3 className="text-xl font-bold mb-2">התקנה מקצועית</h3>
              <p className="text-gray-600">נבצע את ההתקנה במקצועיות ובזהירות</p>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl mb-4">4</div>
              <h3 className="text-xl font-bold mb-2">בדיקה סופית</h3>
              <p className="text-gray-600">נוודא שהכל עובד כמו שצריך</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חדשנות וטכנולוגיה */}
        <section id="innovation" className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">חדשנות וטכנולוגיה בעולם האסלות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🌟</span>
                  אסלות חכמות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>מערכת שטיפה אוטומטית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>חימום מושב מתכוונן</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>תאורת לילה מובנית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>בקרת טמפרטורה חכמה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">💧</span>
                  חיסכון במים
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>מערכת הדחה דו-כמותית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>טכנולוגיית זרימה מתקדמת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>חיסכון של עד 40% במים</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🦠</span>
                  היגיינה מתקדמת
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>ציפוי אנטי-בקטריאלי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>מערכת ניקוי עצמי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>פילטר אוויר מובנה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🎯</span>
                  התקנה חכמה
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>מערכת איזון אוטומטית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>חיבור מהיר לחשמל ומים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-300">✓</span>
                    <span>בקרת התקנה דיגיטלית</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקנים ותקנות בהתקנת אסלות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                  <span className="p-2 bg-blue-100 rounded-lg">📜</span>
                  תקנים ישראליים
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm font-bold">1</div>
                    <div>
                      <span className="font-bold block text-gray-900">ת"י 1205</span>
                      <p className="text-gray-600">התקנת מערכות שרברבות ובדיקתן</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm font-bold">2</div>
                    <div>
                      <span className="font-bold block text-gray-900">ת"י 1385</span>
                      <p className="text-gray-600">אסלות ישיבה - דרישות ושיטות בדיקה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm font-bold">3</div>
                    <div>
                      <span className="font-bold block text-gray-900">ת"י 146</span>
                      <p className="text-gray-600">מיכלי הדחה למים</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                  <span className="p-2 bg-green-100 rounded-lg">♻️</span>
                  תקני איכות סביבה
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>תקן צריכת מים מופחתת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>תקן חומרים ידידותיים לסביבה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>תקן מיחזור מים אפורים</span>
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <div className="bg-yellow-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
                  <span className="p-2 bg-yellow-100 rounded-lg">⚠️</span>
                  דרישות בטיחות
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-yellow-100 text-yellow-600 rounded-full text-sm font-bold">1</div>
                    <div>
                      <span className="font-bold block text-gray-900">עומס מקסימלי</span>
                      <p className="text-gray-600">עמידה בתקני עומס של 400 ק"ג לאסלות תלויות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-yellow-100 text-yellow-600 rounded-full text-sm font-bold">2</div>
                    <div>
                      <span className="font-bold block text-gray-900">חיבורי צנרת</span>
                      <p className="text-gray-600">תקני אטימות ובטיחות בחיבורי המים והביוב</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-yellow-100 text-yellow-600 rounded-full text-sm font-bold">3</div>
                    <div>
                      <span className="font-bold block text-gray-900">חומרי התקנה</span>
                      <p className="text-gray-600">שימוש בחומרים מאושרים בלבד</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                  <span className="p-2 bg-red-100 rounded-lg">🚫</span>
                  אזהרות חשובות
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>אין לבצע התקנה ללא רישיון מתאים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>חובה לעמוד בכל דרישות הבטיחות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    <span>יש לוודא אישורי תקינה לכל המוצרים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך פתרון בעיות */}
        <section id="troubleshooting" className="bg-gradient-to-br from-gray-800 to-blue-900 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך מקיף לפתרון בעיות באסלה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">💧</span>
                  נזילות ודליפות
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-blue-300">סימנים לבעיה:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• מים על הרצפה סביב האסלה</li>
                      <li>• רטיבות בבסיס האסלה</li>
                      <li>• רעשי טפטוף</li>
                    </ul>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-green-300">פתרונות מומלצים:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• בדיקת אטמים וגומיות</li>
                      <li>• הידוק חיבורי צנרת</li>
                      <li>• החלפת חלקים פגומים</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🚰</span>
                  בעיות הדחה
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-blue-300">סימנים לבעיה:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• הדחה חלשה</li>
                      <li>• מילוי מיכל איטי</li>
                      <li>• רעשים חריגים</li>
                    </ul>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-green-300">פתרונות מומלצים:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• ניקוי חורי ההדחה</li>
                      <li>• כיוון מצוף</li>
                      <li>• בדיקת לחץ מים</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🔧</span>
                  בעיות מכניות
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-blue-300">סימנים לבעיה:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• מושב רופף</li>
                      <li>• תזוזה באסלה</li>
                      <li>• חיבורים רופפים</li>
                    </ul>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-green-300">פתרונות מומלצים:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• הידוק ברגים</li>
                      <li>• בדיקת עיגון לרצפה</li>
                      <li>• החלפת חלקים שחוקים</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">⚡</span>
                  מתי לקרוא למקצוען?
                </h3>
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>נזילות שלא נפתרות בפתרונות פשוטים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>בעיות בצנרת הראשית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>החלפת אטמים פנימיים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>התקנת אסלה חדשה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה שנתי */}
        <section id="maintenance" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך תחזוקה שנתי לאסלה</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-3xl mb-4">🌸</div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">אביב</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>ניקוי יסודי של האסלה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>בדיקת אטמים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>ניקוי חורי הדחה</span>
                </li>
              </ul>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6">
              <div className="text-3xl mb-4">☀️</div>
              <h3 className="text-xl font-bold text-yellow-800 mb-4">קיץ</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500">✓</span>
                  <span>בדיקת לחץ מים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500">✓</span>
                  <span>טיפול באבנית</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-500">✓</span>
                  <span>בדיקת מצוף</span>
                </li>
              </ul>
            </div>
            <div className="bg-orange-50 rounded-xl p-6">
              <div className="text-3xl mb-4">🍂</div>
              <h3 className="text-xl font-bold text-orange-800 mb-4">סתיו</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>בדיקת חיבורים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>הידוק ברגים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>בדיקת איטום</span>
                </li>
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-3xl mb-4">❄️</div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">חורף</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>בדיקת נזילות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>טיפול מונע</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>בדיקת בידוד</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 p-6 bg-gray-50 rounded-xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לתחזוקה שוטפת</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-blue-600 mb-2">ניקיון יומי</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• ניקוי האסלה עם חומר חיטוי</li>
                  <li>• ניגוב חיצוני</li>
                  <li>• בדיקת נזילות נראות לעין</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-blue-600 mb-2">טיפול שבועי</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• ניקוי יסודי של האסלה</li>
                  <li>• בדיקת תקינות ההדחה</li>
                  <li>• ניקוי סביב הבסיס</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-blue-600 mb-2">טיפול חודשי</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• בדיקת חיבורים וברגים</li>
                  <li>• ניקוי אבנית</li>
                  <li>• בדיקת אטמים</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך DIY */}
        <section id="diy-guide" className="bg-gradient-to-br from-green-600 to-blue-600 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך DIY לתיקונים קלים באסלה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🔧</span>
                  החלפת מושב אסלה
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-yellow-300">כלים נדרשים:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• מברג פיליפס</li>
                      <li>• מפתח ברגים מתכוונן</li>
                      <li>• מושב אסלה חדש</li>
                    </ul>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-green-300">שלבי ביצוע:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>1. הסרת המושב הישן</li>
                      <li>2. ניקוי משטח ההתקנה</li>
                      <li>3. התקנת המושב החדש</li>
                      <li>4. הידוק הברגים</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🚰</span>
                  כיוון מצוף המים
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-yellow-300">כלים נדרשים:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• מברג שטוח</li>
                      <li>• פלייר</li>
                    </ul>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-green-300">שלבי ביצוע:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>1. סגירת ברז המים</li>
                      <li>2. פתיחת מכסה המיכל</li>
                      <li>3. כיוון גובה המצוף</li>
                      <li>4. בדיקת תקינות</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">🔎</span>
                  איתור נזילות פשוטות
                </h3>
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-yellow-300">כלים נדרשים:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>• צבע מאכל</li>
                      <li>• נייר טואלט</li>
                      <li>• פנס</li>
                    </ul>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <h4 className="font-bold text-green-300">שלבי בדיקה:</h4>
                    <ul className="mt-2 space-y-2 text-gray-200">
                      <li>1. הוספת צבע למיכל</li>
                      <li>2. המתנה של 30 דקות</li>
                      <li>3. בדיקת סימני דליפה</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-red-500/30 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-3xl">⚠️</span>
                  אזהרה חשובה
                </h3>
                <ul className="space-y-3 text-gray-200">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>אין לבצע תיקונים מורכבים ללא ידע מקצועי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>במקרה של ספק - התייעצו עם מקצוען</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">⚠️</span>
                    <span>שימו לב להוראות היצרן</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety-guide" className="bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך בטיחות להתקנת וטיפול באסלה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">🛡️</span>
                ציוד מגן אישי
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>כפפות גומי עמידות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>משקפי מגן</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>נעלי עבודה סגורות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>מסכת פנים (בעת שימוש בחומרים כימיים)</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">⚡</span>
                בטיחות בעבודה
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>ניתוק מים לפני תחילת העבודה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>אוורור מתאים בחדר</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>שימוש בכלים תקינים בלבד</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>הרחקת ילדים מאזור העבודה</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">🧪</span>
                טיפול בחומרים
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>קריאת הוראות השימוש</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>אחסון בטוח של חומרים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>הימנעות מערבוב חומרים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">✓</span>
                  <span>שמירה על היגיינה אישית</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-red-500/30 backdrop-blur-sm rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4">מצבי חירום - מה עושים?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-yellow-300 mb-2">הצפה</h4>
                <ul className="space-y-2 text-gray-200">
                  <li>1. סגירת ברז מים ראשי</li>
                  <li>2. ניתוק חשמל מהאזור</li>
                  <li>3. פינוי מים עומדים</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-yellow-300 mb-2">חשיפה לחומרים</h4>
                <ul className="space-y-2 text-gray-200">
                  <li>1. שטיפה במים נקיים</li>
                  <li>2. פינוי לאוויר נקי</li>
                  <li>3. פנייה לעזרה רפואית</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-yellow-300 mb-2">נזילה חמורה</h4>
                <ul className="space-y-2 text-gray-200">
                  <li>1. סגירת מים מיידית</li>
                  <li>2. תיעוד הנזק</li>
                  <li>3. הזמנת איש מקצוע</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: שאלות נפוצות */}
        <section id="faq" className="bg-gray-50 rounded-2xl p-6">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות על התקנת אסלה</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2">כמה זמן לוקחת התקנת אסלה?</h3>
              <p className="text-gray-600">התקנת אסלה רגילה אורכת בין שעה לשעתיים. התקנת אסלה תלויה עם מיכל סמוי עשויה לקחת בין 3-4 שעות.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2">האם אתם מספקים את האסלה?</h3>
              <p className="text-gray-600">אנחנו יכולים לספק את האסלה או להתקין אסלה שרכשתם. נוכל גם לייעץ לכם בבחירת האסלה המתאימה.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2">מה כלול באחריות?</h3>
              <p className="text-gray-600">האחריות שלנו כוללת את טיב העבודה ואת כל החלקים שסופקו על ידינו למשך שנה מיום ההתקנה.</p>
            </div>
          </div>
        </section>

        {/* סקשן 5: טיפים מקצועיים */}
        <section id="tips" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים מקצועיים לבחירת אסלה</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">שיקולים בבחירת אסלה</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• גודל חדר האמבטיה</li>
                <li>• תקציב כולל</li>
                <li>• סגנון עיצובי</li>
                <li>• צריכת מים</li>
                <li>• קלות ניקוי</li>
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">תחזוקה נכונה</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• ניקוי שוטף</li>
                <li>• בדיקת נזילות</li>
                <li>• טיפול מונע</li>
                <li>• החלפת חלקים בזמן</li>
                <li>• שימוש בחומרים מתאימים</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 6: אזורי שירות */}
        <section id="service-areas" className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות - התקנת אסלות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">חיפה והקריות</h3>
              <ul className="space-y-2">
                <li>חיפה</li>
                <li>קרית ביאליק</li>
                <li>קרית מוצקין</li>
                <li>קרית ים</li>
                <li>קרית אתא</li>
              </ul>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">קריות והסביבה</h3>
              <ul className="space-y-2">
                <li>נשר</li>
                <li>טירת הכרמל</li>
                <li>עכו</li>
                <li>נהריה</li>
                <li>קרית טבעון</li>
              </ul>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">צפון</h3>
              <ul className="space-y-2">
                <li>כרמיאל</li>
                <li>מעלות</li>
                <li>נוף הגליל</li>
                <li>שלומי</li>
                <li>מגדל העמק</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section id="testimonials" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות אומרים עלינו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-4">"שירות מעולה ומקצועי. הגיעו בזמן והתקינו את האסלה במהירות ובמקצועיות."</p>
              <div className="font-bold">- דני כהן, חיפה</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-4">"מחיר הוגן ושירות אדיב. ממליץ בחום על השירות המקצועי."</p>
              <div className="font-bold">- רונית לוי, קרית ביאליק</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-4">"התקינו לי אסלה תלויה עם מיכל סמוי. עבודה מקצועית ונקייה."</p>
              <div className="font-bold">- משה אברהם, קרית מוצקין</div>
            </div>
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-blue-600 rounded-2xl p-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">צור קשר עכשיו</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <span className="text-2xl">📞</span>
                  <span>052-4516082</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">🕒</span>
                  <span>זמינות 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">📍</span>
                  <span>שירות בכל אזור חיפה והקריות</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">שירותים נוספים</h3>
              <ul className="space-y-2">
                <li>• פתיחת סתימות</li>
                <li>• איתור נזילות</li>
                <li>• תיקון צנרת</li>
                <li>• שיפוץ אמבטיה</li>
                <li>• התקנת דוד שמש</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
