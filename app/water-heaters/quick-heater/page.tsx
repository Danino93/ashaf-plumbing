"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function QuickHeaterPage() {
  // SEO Data
  const seoData = {
    title: "חמם מהיר לדוד | התקנה ותיקון מקצועי - אשף האינסטלציה",
    description: "שירות מקצועי להתקנה והחלפת חמם מהיר לדוד חשמל. מומחים בהתקנת חממים מהירים לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה ומחירים הוגנים.",
    keywords: ["חמם מהיר לדוד", "התקנת חמם מהיר", "החלפת חמם מהיר", "תיקון חמם מהיר", "חמם מהיר לדוד חשמל", "שירות חמם מהיר"],
    ogTitle: "חמם מהיר לדוד - התקנה מקצועית עם אחריות",
    ogUrl: "https://ashaf-d.com/water-heaters/quick-heater",
    ogDescription: "שירות מקצועי להתקנה והחלפת חמם מהיר לדוד. צוות מומחים, זמינות 24/7, הגעה מהירה ואחריות מלאה על העבודה.",
    ogImage: "/images/quick-heater-service.jpg"
  };

  // Schema Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת חמם מהיר לדוד",
    description: "שירות מקצועי להתקנה והחלפת חמם מהיר לדוד חשמל. מומחים בהתקנת חממים מהירים לכל סוגי הדודים.",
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
      name: "שירותי התקנת חמם מהיר",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת חמם מהיר חדש",
            description: "התקנה מקצועית של חמם מהיר חדש לדוד חשמל"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת חמם מהיר",
            description: "החלפת חמם מהיר תקול בחדש עם אחריות מלאה"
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
    title: "התקנת חמם מהיר לדוד",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מתמחה בהתקנה והחלפה של חממים מהירים לכל סוגי הדודים. עם ניסיון של שנים, ציוד מתקדם ושירות מקצועי, אנחנו כאן בשבילכם 24/7.",
    mainImage: {
      src: "/images/quick-heater-hero.jpg",
      alt: "התקנת חמם מהיר לדוד חשמל"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "דודי שמש וחשמל",
        href: "/water-heaters"
      },
      {
        label: "חמם מהיר לדוד",
        href: "/water-heaters/quick-heater"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים להתקנת חמם מהיר",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנה, החלפה ותיקון של חממים מהירים לכל סוגי הדודים",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה בהתקנת חמם מהיר"
    },
    stats: [
      {
        value: "24/7",
        label: "זמינות",
        icon: "⚡"
      },
      {
        value: "30",
        label: "דקות הגעה",
        icon: "🚗"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "👍"
      }
    ],
    features: [
      {
        title: "מומחיות מקצועית",
        description: "צוות מוסמך עם ניסיון רב בהתקנת חממים מהירים"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל קריאת שירות"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל העבודות והחלקים"
      },
      {
        title: "מחירים הוגנים",
        description: "תמחור שקוף וללא הפתעות"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "אודות השירות",
      href: "#about"
    },
    {
      id: "technical-guide",
      label: "מדריך טכני",
      href: "#technical-guide"
    },
    {
      id: "safety",
      label: "בטיחות והנחיות",
      href: "#safety"
    },
    {
      id: "maintenance",
      label: "מדריך תחזוקה",
      href: "#maintenance"
    },
    {
      id: "costs",
      label: "עלויות וחיסכון",
      href: "#costs"
    },
    {
      id: "diy",
      label: "התקנה עצמית",
      href: "#diy"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "testimonials",
      label: "המלצות",
      href: "#testimonials"
    },
    {
      id: "service-areas",
      label: "אזורי שירות",
      href: "#service-areas"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "חמם מהיר לדוד - שירות מקצועי ואמין",
    subtitle: "התקנה והחלפה מקצועית",
    description: "אנחנו מספקים שירות מקצועי להתקנה והחלפה של חממים מהירים לכל סוגי הדודים. הצוות שלנו מגיע עם כל הציוד הנדרש ומבצע את העבודה במקצועיות ובמהירות."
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
      {/* סקשן 1: אודות השירות */}
      <section id="about" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              חמם מהיר לדוד - הפתרון המושלם למים חמים
            </h2>
            <div className="prose prose-lg max-w-none text-right">
              <p className="mb-4">
                חמם מהיר לדוד הוא פתרון מתקדם ויעיל לחימום מים בדוד החשמל שלכם. הטכנולוגיה המתקדמת מאפשרת חימום מהיר של המים, חיסכון בחשמל ונוחות מקסימלית בשימוש.
              </p>
              <p className="mb-4">
                אצלנו באשף האינסטלציה, אנו מתמחים בהתקנה והחלפה של חממים מהירים מכל הסוגים והמותגים המובילים. הצוות המקצועי שלנו מביא איתו ניסיון של שנים בתחום, ומבטיח התקנה מושלמת ובטוחה.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">יתרונות החמם המהיר</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ חימום מים מהיר ויעיל</li>
                    <li>✓ חיסכון משמעותי בחשמל</li>
                    <li>✓ אורך חיים ארוך</li>
                    <li>✓ תחזוקה מינימלית</li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-900 mb-4">למה לבחור בנו?</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ מומחים מוסמכים</li>
                    <li>✓ שירות 24/7</li>
                    <li>✓ אחריות מלאה</li>
                    <li>✓ מחירים הוגנים</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מדריך טכני */}
      <section id="technical-guide" className="py-12">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              המדריך הטכני המקיף לחממים מהירים
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* מותגים מובילים */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-900 mb-4">מותגים מובילים</h3>
                <div className="grid gap-4">
                  {[
                    {
                      brand: "Chromagen",
                      features: ["איכות גבוהה", "אמינות מוכחת", "אחריות ל-3 שנים"],
                      rating: 4.8,
                      price: "גבוה"
                    },
                    {
                      brand: "Amcor",
                      features: ["תמורה טובה למחיר", "התקנה פשוטה", "אחריות לשנתיים"],
                      rating: 4.5,
                      price: "בינוני"
                    },
                    {
                      brand: "Electra",
                      features: ["טכנולוגיה מתקדמת", "חיסכון באנרגיה", "אחריות לשנתיים"],
                      rating: 4.6,
                      price: "בינוני-גבוה"
                    }
                  ].map((brand, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-900">{brand.brand}</h4>
                        <div className="flex items-center gap-1">
                          <span className="text-sm text-yellow-500">⭐</span>
                          <span className="text-sm text-gray-600">{brand.rating}</span>
                        </div>
                      </div>
                      <ul className="space-y-1 mb-2">
                        {brand.features.map((feature, i) => (
                          <li key={i} className="text-gray-600 text-sm flex items-center gap-1">
                            <span className="text-blue-500">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="text-sm text-gray-500">
                        רמת מחיר: {brand.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* השוואת דגמים */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-900 mb-4">השוואת דגמים</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-right py-2">מאפיין</th>
                        <th className="text-center py-2">דגם בסיסי</th>
                        <th className="text-center py-2">דגם משופר</th>
                        <th className="text-center py-2">דגם פרימיום</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          feature: "הספק",
                          basic: "2000W",
                          improved: "3000W",
                          premium: "4500W"
                        },
                        {
                          feature: "זמן חימום",
                          basic: "3-4 דקות",
                          improved: "2-3 דקות",
                          premium: "1-2 דקות"
                        },
                        {
                          feature: "אחריות",
                          basic: "שנה",
                          improved: "שנתיים",
                          premium: "3 שנים"
                        },
                        {
                          feature: "חיסכון בחשמל",
                          basic: "20-30%",
                          improved: "30-40%",
                          premium: "40-50%"
                        }
                      ].map((row, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-2 font-medium">{row.feature}</td>
                          <td className="text-center py-2">{row.basic}</td>
                          <td className="text-center py-2">{row.improved}</td>
                          <td className="text-center py-2">{row.premium}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* מפרט טכני */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">מפרט טכני מורחב</h3>
                <div className="space-y-4">
                  {[
                    {
                      category: "מערכת חשמל",
                      specs: [
                        "מתח עבודה: 230V AC",
                        "תדר: 50Hz",
                        "הגנת חימום יתר",
                        "מערכת בקרת טמפרטורה דיגיטלית"
                      ]
                    },
                    {
                      category: "מערכת מים",
                      specs: [
                        "לחץ עבודה: עד 8 בר",
                        "ספיקה: 8-12 ליטר/דקה",
                        "טמפרטורת מקסימום: 75°C",
                        "חיישן זרימה מובנה"
                      ]
                    },
                    {
                      category: "מבנה ומידות",
                      specs: [
                        "גוף נירוסטה 316",
                        "בידוד כפול",
                        "הגנה מפני קורוזיה",
                        "IP54 עמידות למים"
                      ]
                    },
                    {
                      category: "בטיחות ותקנים",
                      specs: [
                        "תקן ישראלי 900",
                        "הגנת חוסר מים",
                        "שסתום בטחון מובנה",
                        "בקרת טמפרטורה כפולה"
                      ]
                    }
                  ].map((section, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg">
                      <h4 className="font-bold text-gray-900 mb-2">{section.category}</h4>
                      <ul className="space-y-1">
                        {section.specs.map((spec, i) => (
                          <li key={i} className="text-gray-600 text-sm flex items-center gap-1">
                            <span className="text-blue-500">•</span>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: בטיחות והנחיות */}
      <section id="safety" className="py-12">
        <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              בטיחות והנחיות חשובות
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">⚠️</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">הוראות בטיחות</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>יש לוודא שההתקנה מבוצעת על ידי חשמלאי מוסמך בלבד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>חובה להתקין מפסק פחת תקני</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>יש לנתק את החשמל לפני כל טיפול</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>אין לפתוח את מכסה החמם ללא הסמכה מתאימה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">📋</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">הנחיות שימוש</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">•</span>
                    <span>יש להפעיל את החמם רק כשיש מים בדוד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">•</span>
                    <span>מומלץ לכוון את הטרמוסטט ל-45 מעלות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">•</span>
                    <span>יש לבדוק את תקינות שסתום הביטחון אחת לחודש</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">•</span>
                    <span>מומלץ לנקות אבנית אחת לשנה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">🛡️</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">מערכות הגנה</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>הגנת חוסר מים אוטומטית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>הגנת חימום יתר</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>מערכת ניתוק אוטומטית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>בקרת טמפרטורה דיגיטלית</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מדריך תחזוקה */}
      <section id="maintenance" className="py-12">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              מדריך תחזוקה מקיף
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-green-900 mb-4">תחזוקה שוטפת</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">🔍</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">בדיקה חודשית</h4>
                        <ul className="text-gray-600 space-y-2">
                          <li>• בדיקת תקינות שסתום הביטחון</li>
                          <li>• בדיקת נזילות</li>
                          <li>• בדיקת רעשים חריגים</li>
                        </ul>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">🧹</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">ניקוי תקופתי</h4>
                        <ul className="text-gray-600 space-y-2">
                          <li>• ניקוי אבנית כל 6 חודשים</li>
                          <li>• ניקוי פילטרים</li>
                          <li>• בדיקת חיבורי חשמל</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-green-900 mb-4">טיפים לשמירה על החמם</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="text-green-500 text-xl">✓</span>
                      <span className="text-gray-700">הימנעו מהפעלת החמם ללא מים</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-500 text-xl">✓</span>
                      <span className="text-gray-700">שמרו על טמפרטורה מומלצת של 45-50 מעלות</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-500 text-xl">✓</span>
                      <span className="text-gray-700">טפלו מיד בכל נזילה או תקלה</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-500 text-xl">✓</span>
                      <span className="text-gray-700">בצעו טיפול מונע אחת לשנה</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-green-900 mb-4">זיהוי תקלות נפוצות</h3>
                  <div className="space-y-4">
                    {[
                      {
                        problem: "אין מים חמים",
                        solutions: [
                          "בדיקת חיבור חשמל",
                          "בדיקת הטרמוסטט",
                          "בדיקת גוף החימום"
                        ]
                      },
                      {
                        problem: "רעשים חריגים",
                        solutions: [
                          "בדיקת אבנית",
                          "בדיקת חיבורים רופפים",
                          "בדיקת לחץ מים"
                        ]
                      },
                      {
                        problem: "נזילות",
                        solutions: [
                          "בדיקת אטמים",
                          "בדיקת חיבורי צנרת",
                          "בדיקת שסתום ביטחון"
                        ]
                      }
                    ].map((item, index) => (
                      <div key={index} className="bg-green-50 rounded-lg p-4">
                        <h4 className="font-bold text-gray-900 mb-2">{item.problem}</h4>
                        <ul className="text-gray-600 space-y-1">
                          {item.solutions.map((solution, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="text-green-500">•</span>
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-900 mb-4">מתי לקרוא למקצוען?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">⚠️</span>
                      <span className="text-gray-700">כאשר יש נזילה משמעותית</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">⚠️</span>
                      <span className="text-gray-700">כאשר החמם לא מחמם כלל</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">⚠️</span>
                      <span className="text-gray-700">בעת רעשים חזקים או ריחות חריגים</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-xl mt-1">⚠️</span>
                      <span className="text-gray-700">כאשר נדרש טיפול שנתי</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: השוואת עלויות */}
      <section id="costs" className="py-12">
        <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              השוואת עלויות וחיסכון
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* מבצעים מיוחדים */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-purple-900 mb-6">מבצעים מיוחדים</h3>
                <div className="grid gap-4">
                  {[
                    {
                      title: "חבילת פרימיום",
                      originalPrice: "₪2,400",
                      salePrice: "₪1,999",
                      includes: [
                        "חמם מהיר איכותי",
                        "התקנה מקצועית",
                        "אחריות מורחבת ל-3 שנים",
                        "בדיקה שנתית חינם",
                        "טיימר חכם במתנה"
                      ],
                      validUntil: "31.12.2024"
                    },
                    {
                      title: "חבילה משפחתית",
                      originalPrice: "₪1,800",
                      salePrice: "₪1,499",
                      includes: [
                        "חמם מהיר סטנדרטי",
                        "התקנה מקצועית",
                        "אחריות לשנתיים",
                        "שירות חירום 24/7"
                      ],
                      validUntil: "31.12.2024"
                    }
                  ].map((deal, index) => (
                    <div key={index} className="bg-purple-50 p-6 rounded-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 bg-purple-500 text-white px-4 py-1 rounded-bl-lg text-sm">
                        מבצע מיוחד
                      </div>
                      <h4 className="text-lg font-bold text-purple-900 mb-2">{deal.title}</h4>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-gray-500 line-through text-sm">{deal.originalPrice}</span>
                        <span className="text-2xl font-bold text-purple-600">{deal.salePrice}</span>
                      </div>
                      <ul className="space-y-2 mb-4">
                        {deal.includes.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-700">
                            <span className="text-purple-500">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="text-sm text-gray-500">
                        בתוקף עד: {deal.validUntil}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* חישוב חיסכון */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-purple-900 mb-6">חישוב חיסכון מפורט</h3>
                  <div className="space-y-6">
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-bold text-gray-900 mb-4">חיסכון חודשי ממוצע</h4>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-gray-700">דוד חשמל רגיל</span>
                            <span className="text-red-500 font-bold">₪280-350</span>
                          </div>
                          <div className="bg-gray-200 h-2 rounded-full">
                            <div className="bg-red-500 h-full w-full rounded-full"></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-gray-700">חמם מהיר</span>
                            <span className="text-green-500 font-bold">₪90-140</span>
                          </div>
                          <div className="bg-gray-200 h-2 rounded-full">
                            <div className="bg-green-500 h-full w-[40%] rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-green-100 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-700">חיסכון שנתי פוטנציאלי:</span>
                          <span className="text-green-600 font-bold">₪2,280-2,520</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-purple-50 rounded-lg p-4">
                        <h4 className="font-bold text-gray-900 mb-3">גורמים המשפיעים על החיסכון</h4>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            <span className="text-gray-600">מספר הנפשות במשפחה</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            <span className="text-gray-600">דפוסי צריכת המים החמים</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            <span className="text-gray-600">עונות השנה ומזג האוויר</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            <span className="text-gray-600">תעריפי החשמל באזור</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-purple-50 rounded-lg p-4">
                        <h4 className="font-bold text-gray-900 mb-3">טיפים להגדלת החיסכון</h4>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span className="text-gray-600">התקנת טיימר חכם לשליטה בשעות ההפעלה</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span className="text-gray-600">כיוון טמפרטורה אופטימלית של 45 מעלות</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span className="text-gray-600">תחזוקה שוטפת למניעת אבנית</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span className="text-gray-600">שימוש בשעות השפל של צריכת החשמל</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מדריך התקנה עצמית */}
      <section id="diy" className="py-12">
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="max-w-4xl mx-auto">
              <div className="bg-red-100 rounded-xl p-6 mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
                  מדריך התקנה עצמית - חמם מהיר
                </h2>
                <div className="flex items-center gap-3 justify-center text-red-700">
                  <span className="text-2xl">⚠️</span>
                  <p className="font-bold">
                    אזהרה: התקנת חמם מהיר דורשת ידע מקצועי וחייבת להתבצע על ידי חשמלאי מוסמך
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">לפני הההתקנה - בדיקות הכרחיות</h3>
                    <ul className="space-y-3">
                      {[
                        "וידוא התאמת החמם לגודל הדוד",
                        "בדיקת תקינות מערכת החשמל",
                        "בדיקת לחץ המים בדוד",
                        "הכנת כלים וציוד נדרש"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="text-yellow-500">1️⃣</span>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">ציוד נדרש</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "מברגים", icon: "🔧" },
                        { name: "מפתח צינורות", icon: "🔨" },
                        { name: "טפלון", icon: "📏" },
                        { name: "כלי בדיקה", icon: "⚡" },
                        { name: "כפפות עבודה", icon: "🧤" },
                        { name: "משחת הולכה", icon: "🧪" }
                      ].map((tool, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                          <span>{tool.icon}</span>
                          <span className="text-gray-700">{tool.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">שלבי ההתקנה</h3>
                    <div className="space-y-4">
                      {[
                        {
                          step: "ניתוק החשמל",
                          details: "חובה לנתק את החשמל מהלוח הראשי לפני תחילת העבודה"
                        },
                        {
                          step: "פירוק החמם הישן",
                          details: "ניתוק זהיר של החיבורים החשמליים והצנרת"
                        },
                        {
                          step: "התקנת החמם החדש",
                          details: "חיבור לצנרת עם אטימה מושלמת וחיבור חשמלי תקני"
                        },
                        {
                          step: "בדיקות סופיות",
                          details: "בדיקת אטימות, הפעלה ראשונית ובדיקת תקינות"
                        }
                      ].map((phase, index) => (
                        <div key={index} className="bg-yellow-50 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-yellow-200 rounded-full flex items-center justify-center flex-shrink-0">
                              {index + 1}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900">{phase.step}</h4>
                              <p className="text-gray-600">{phase.details}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-red-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-red-900 mb-4">אזהרות חשובות</h3>
                    <ul className="space-y-3">
                      {[
                        "אין לבצע התקנה ללא הסמכה מתאימה",
                        "חובה להשתמש בחלקים מקוריים בלבד",
                        "יש לוודא התאמה לתקנים הישראליים",
                        "במקרה של ספק - התייעצו עם מקצוען"
                      ].map((warning, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="text-red-500">⚠️</span>
                          <span className="text-gray-700">{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-blue-50 rounded-xl p-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-blue-900 mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
                    צריכים עזרה עם חמם מהיר?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    אנחנו כאן בשבילכם עם צוות מקצועי ומנוסה שישמח לעזור בהתקנה בטוחה ומקצועית
                  </p>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="tel:052-4516082"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
                  >
                    <span>📞</span>
                    התקשרו עכשיו
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 5: שאלות נפוצות */}
      <section id="faq" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              שאלות נפוצות
            </h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: "כמה זמן לוקחת התקנת חמם מהיר?",
                  answer: "התקנת חמם מהיר אורכת בין שעה לשעתיים, תלוי בסוג הדוד ומורכבות ההתקנה. הצוות המקצועי שלנו מבצע את העבודה במהירות וביעילות."
                },
                {
                  question: "האם החמם המהיר חסכוני בחשמל?",
                  answer: "כן, חמם מהיר צורך חשמל רק בזמן החימום בפועל, מה שמוביל לחיסכון משמעותי בחשבון החשמל לעומת חימום מים רגיל."
                },
                {
                  question: "מה אורך החיים של חמם מהיר?",
                  answer: "חמם מהיר איכותי יכול להחזיק מעמד בין 8-12 שנים בממוצע, תלוי באיכות המוצר, תדירות השימוש ותחזוקה נכונה."
                },
                {
                  question: "מה כוללת האחריות על ההתקנה?",
                  answer: "האחריות שלנו כוללת: אחריות מלאה על העבודה למשך שנה, אחריות יצרן על החלקים (2-3 שנים), שירות תיקונים 24/7, וביקורת שנתית חינם בשנה הראשונה."
                },
                {
                  question: "האם יש תשלומים נוספים מעבר למחיר ההתקנה?",
                  answer: "המחיר כולל הכל - התקנה, חלקים, ביקורת ראשונית ואחריות. יתכן תשלום נוסף רק במקרה של נסיעה לאזורים מרוחקים או עבודה בשעות חריגות."
                },
                {
                  question: "כמה זמן לוקח לקבל מים חמים?",
                  answer: "עם חמם מהיר, תוכלו ליהנות ממים חמים תוך 1-2 דקות מרגע ההפעלה."
                },
                {
                  question: "האם החמם המהיר מתאים לכל סוגי הדודים?",
                  answer: "כן, אנחנו מתקינים חממים מהירים המותאמים לכל סוגי הדודים - דודי שמש, דודי חשמל ודודים משולבים. נבצע בדיקת התאמה לפני ההתקנה."
                },
                {
                  question: "מה קורה במקרה של תקלה?",
                  answer: "במקרה של תקלה, צוות השירות שלנו זמין 24/7. אנחנו מתחייבים להגיע תוך 2 שעות במקרי חירום, ולתקן כל תקלה במסגרת האחריות ללא עלות נוספת."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 6: המלצות */}
      <section id="testimonials" className="py-12">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              מה הלקוחות שלנו אומרים
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "דני כהן",
                  location: "חיפה",
                  rating: 5,
                  text: "שירות מעולה! הגיעו תוך חצי שעה, התקינו חמם מהיר חדש במקצועיות ובמהירות. ממליץ בחום!"
                },
                {
                  name: "מירי לוי",
                  location: "קריית ביאליק",
                  rating: 5,
                  text: "אנשי מקצוע אמיתיים. עשו עבודה נקייה, הסבירו הכל בסבלנות ונתנו שירות מצוין."
                },
                {
                  name: "יוסי אברהם",
                  location: "קריית מוצקין",
                  rating: 5,
                  text: "מחירים הוגנים, שירות מקצועי ואדיב. החמם המהיר החדש עובד מצוין וחוסך המון בחשבון החשמל."
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {testimonial.name[0]}
                    </div>
                    <div className="mr-4">
                      <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex text-yellow-400 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600">{testimonial.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 7: אזורי שירות */}
      <section id="service-areas" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              אזורי שירות
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  city: "חיפה",
                  areas: ["הדר", "כרמל", "נווה שאנן", "קריית אליעזר"],
                  icon: "🏢"
                },
                {
                  city: "קריות",
                  areas: ["קריית ביאליק", "קריית ים", "קריית מוצקין", "קריית אתא"],
                  icon: "🏘️"
                },
                {
                  city: "סביבה",
                  areas: ["טירת כרמל", "נשר", "רכסים", "קריית טבעון"],
                  icon: "🌳"
                }
              ].map((region, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-blue-50 rounded-xl p-6"
                >
                  <div className="text-4xl mb-4">{region.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{region.city}</h3>
                  <ul className="space-y-2">
                    {region.areas.map((area, i) => (
                      <li key={i} className="text-gray-600">✓ {area}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 8: צור קשר */}
      <section id="contact" className="py-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              צריכים עזרה עם חמם מהיר?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              צוות המומחים שלנו זמין 24/7 לכל שאלה או בעיה
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:052-4516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              >
                <span>📞</span>
                052-4516082
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/972524516082"
                className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors inline-flex items-center gap-2"
              >
                <span>💬</span>
                WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PlumberLayout>
  );
}
