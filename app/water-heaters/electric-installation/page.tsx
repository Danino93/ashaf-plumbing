"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function ElectricWaterHeaterInstallation() {
  // SEO Data
  const seoData = {
    title: "התקנת דוד חשמל מקצועית | שירות 24/7 | אשף האינסטלציה",
    description: "התקנת דודי חשמל מקצועית על ידי אינסטלטור מוסמך ✓ התקנה מהירה תוך שעה ✓ אחריות מלאה ✓ מחירים הוגנים ✓ שירות 24/7 ✓ התקשרו עכשיו 052-4516082",
    keywords: ["התקנת דוד חשמל", "התקנת דודי חשמל", "החלפת דוד חשמל", "התקנת דוד", "מתקין דודי חשמל", "התקנת דוד חשמלי", "התקנת בוילר חשמלי", "החלפת בוילר"],
    openGraph: {
      title: "התקנת דוד חשמל מקצועית | מחיר משתלם | אשף האינסטלציה",
      description: "התקנת דודי חשמל מקצועית על ידי אינסטלטור מוסמך. התקנה מהירה, אחריות מלאה ומחירים הוגנים. זמינים 24/7 בכל הארץ.",
      url: "https://ashaf-inst.co.il/water-heaters/electric-installation",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת דודי חשמל - אשף האינסטלציה",
    description: "שירות התקנת דודי חשמל מקצועי הכולל אחריות מלאה, זמינות 24/7 ומחירים הוגנים",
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
        name: "חיפה"
      },
      {
        "@type": "City",
        name: "קריות"
      },
      {
        "@type": "City",
        name: "נשר"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי התקנת דודי חשמל",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת דוד חשמל חדש",
            description: "התקנה מקצועית של דוד חשמל חדש כולל אחריות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת דוד חשמל ישן",
            description: "החלפת דוד חשמל ישן בחדש כולל פירוק והתקנה"
          }
        }
      ]
    }
  };

  // Hero Section Data
  const heroData = {
    title: "התקנת דודי חשמל מקצועית",
    subtitle: "שירות מקצועי 24/7",
    description: "התקנה מהירה ומקצועית של דודי חשמל על ידי אינסטלטור מוסמך. כולל אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: "/images/electric-heater-installation.jpg",
      alt: "התקנת דוד חשמל מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דודי מים", href: "/water-heaters" },
      { label: "התקנת דוד חשמל", href: "/water-heaters/electric-installation" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "מומחים בהתקנת דודי חשמל",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנת דודי חשמל מכל הסוגים והגדלים",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה בהתקנת דודי חשמל"
    },
    stats: [
      {
        value: "1000+",
        label: "התקנות מוצלחות",
        icon: "🔧"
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
        title: "מקצועיות",
        description: "צוות מוסמך עם ניסיון רב בהתקנת דודי חשמל"
      },
      {
        title: "אמינות",
        description: "עמידה בזמנים ואחריות מלאה על כל עבודה"
      },
      {
        title: "שירות",
        description: "ליווי מקצועי ותמיכה לאורך כל הדרך"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "about", label: "אודות השירות", href: "#about" },
    { id: "benefits", label: "יתרונות", href: "#benefits" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "types", label: "סוגי דודים", href: "#types" },
    { id: "pricing", label: "מחירים", href: "#pricing" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "התקנת דודי חשמל מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "אנו מספקים שירות התקנת דודי חשמל מקצועי, מהיר ואמין. הצוות שלנו מוסמך ומנוסה בהתקנת כל סוגי דודי החשמל."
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
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">שירות התקנת דודי חשמל מקצועי</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                אנו מתמחים בהתקנת דודי חשמל מכל הסוגים והגדלים. הצוות המקצועי שלנו מוסמך ובעל ניסיון רב בתחום, ומספק שירות מהיר, אמין ומקצועי.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                כל התקנה מתבצעת תוך הקפדה על תקני הבטיחות והאיכות הגבוהים ביותר, וכוללת אחריות מלאה על העבודה.
              </p>
            </div>
          </div>
        </section>

        {/* סקשן 2: יתרונות */}
        <section id="benefits" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">זמינות 24/7</h3>
              <p className="text-gray-600">זמינים עבורכם בכל שעה, כולל שבתות וחגים</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">אחריות מלאה</h3>
              <p className="text-gray-600">אחריות על כל עבודה שאנחנו מבצעים</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">מחירים הוגנים</h3>
              <p className="text-gray-600">תמחור שקוף והוגן ללא הפתעות</p>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">תהליך העבודה שלנו</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="font-bold mb-2">יצירת קשר</h3>
              <p className="text-gray-600 text-sm">התקשרו אלינו לתיאום התקנה</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="font-bold mb-2">הערכת מצב</h3>
              <p className="text-gray-600 text-sm">בדיקת המיקום והתשתיות</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3</span>
              </div>
              <h3 className="font-bold mb-2">התקנה</h3>
              <p className="text-gray-600 text-sm">התקנה מקצועית של הדוד</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4</span>
              </div>
              <h3 className="font-bold mb-2">בדיקה סופית</h3>
              <p className="text-gray-600 text-sm">וידוא תקינות ומתן אחריות</p>
            </div>
          </div>
        </section>

        {/* סקשן 4: סוגי דודים */}
        <section id="types" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">סוגי דודי חשמל</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">דוד חשמל קטן (40-60 ליטר)</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>מתאים לדירות קטנות</li>
                <li>חסכוני בחשמל</li>
                <li>התקנה מהירה</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">דוד חשמל בינוני (80-120 ליטר)</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>מתאים למשפחות קטנות</li>
                <li>יעילות אנרגטית גבוהה</li>
                <li>חימום מהיר</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">דוד חשמל גדול (150 ליטר ומעלה)</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>מתאים למשפחות גדולות</li>
                <li>קיבולת מים גדולה</li>
                <li>בידוד מתקדם</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">דוד חשמל חכם</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>שליטה מרחוק</li>
                <li>חיסכון מקסימלי בחשמל</li>
                <li>תכנות מראש</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירי דודים */}
        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">השוואת מחירי דודי חשמל</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right border-b">דגם</th>
                  <th className="p-4 text-right border-b">נפח</th>
                  <th className="p-4 text-right border-b">מחיר ממוצע</th>
                  <th className="p-4 text-right border-b">יתרונות</th>
                  <th className="p-4 text-right border-b">חיסכון בחשמל</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">כרומגן פרימיום</td>
                  <td className="p-4 border-b">120 ליטר</td>
                  <td className="p-4 border-b">2,000-2,500 ₪</td>
                  <td className="p-4 border-b">בידוד מתקדם, אחריות ל-5 שנים</td>
                  <td className="p-4 border-b">A דירוג אנרגטי</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">יונקרס חכם</td>
                  <td className="p-4 border-b">150 ליטר</td>
                  <td className="p-4 border-b">3,000-3,500 ₪</td>
                  <td className="p-4 border-b">שליטה מרחוק, תכנות מתקדם</td>
                  <td className="p-4 border-b">A+ דירוג אנרגטי</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">אריסטון אקו</td>
                  <td className="p-4 border-b">80 ליטר</td>
                  <td className="p-4 border-b">1,500-2,000 ₪</td>
                  <td className="p-4 border-b">קומפקטי, התקנה קלה</td>
                  <td className="p-4 border-b">B דירוג אנרגטי</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">* המחירים משוערים ועשויים להשתנות בהתאם למבצעים והתקנה</p>
        </section>

        {/* סקשן חדש: מדריך בחירת דוד חשמל */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">המדריך המקיף לבחירת דוד חשמל</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">שיקולים עיקריים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span>גודל המשפחה ותדירות השימוש במים חמים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span>מיקום ההתקנה וגודל המרחב הזמין</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span>תקציב כולל (מחיר הדוד + התקנה)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span>דירוג אנרגטי וחיסכון בחשמל</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">המלצות לפי גודל משפחה</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">👤</span>
                    <span>יחיד/זוג: 40-60 ליטר</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">👥</span>
                    <span>משפחה קטנה (3-4 נפשות): 80-120 ליטר</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">👨‍👩‍👧‍👦</span>
                    <span>משפחה גדולה (5+ נפשות): 150 ליטר ומעלה</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">מאפיינים טכניים חשובים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">🔧</span>
                    <span>חומר הדוד (נירוסטה/אמייל)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">🌡️</span>
                    <span>איכות הבידוד התרמי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">⚡</span>
                    <span>הספק חשמלי (קילוואט)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📱</span>
                    <span>אפשרויות שליטה ובקרה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-800">טיפים לחיסכון</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">💡</span>
                    <span>בחרו דוד עם דירוג אנרגטי A ומעלה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">⏰</span>
                    <span>התקינו טיימר לחימום בשעות הלילה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">🌡️</span>
                    <span>כוונו טמפרטורה אופטימלית (55-60 מעלות)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חיסכון באנרגיה */}
        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">מדריך לחיסכון באנרגיה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl shadow-md">
              <div className="text-green-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">טיפים יומיומיים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>כיבוי הדוד לאחר השימוש</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>שימוש במים חמים בשעות השפל</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>תחזוקה שוטפת למניעת אבנית</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">חיסכון כספי</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>חיסכון של עד 30% בחשבון החשמל</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>החזר השקעה תוך 12-18 חודשים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>הפחתת עלויות תחזוקה</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl shadow-md">
              <div className="text-purple-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">טכנולוגיות חכמות</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>בקרת טמפרטורה חכמה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>תכנות שעות הפעלה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>ניטור צריכה בזמן אמת</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: בטיחות בשימוש */}
        <section className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">בטיחות בשימוש בדוד חשמל</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border-r-4 border-red-500">
                <h3 className="text-xl font-bold mb-4 text-red-800 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  אזהרות חשובות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span>אין לבצע תיקונים עצמאיים בדוד החשמל</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span>חובה לנתק את החשמל לפני כל טיפול</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span>יש להימנע ממגע עם צינורות חמים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border-r-4 border-yellow-500">
                <h3 className="text-xl font-bold mb-4 text-yellow-800 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  בדיקות תקופתיות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">🔍</span>
                    <span>בדיקת תקינות ברז הביטחון מדי חודש</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">🔍</span>
                    <span>בדיקת נזילות וחיבורי צנרת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">🔍</span>
                    <span>בדיקת תקינות החיווט החשמלי</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border-r-4 border-green-500">
                <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  המלצות בטיחות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>התקנת גלאי הצפה בסמוך לדוד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>כיוון טמפרטורה בטוחה (עד 60 מעלות)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>שמירה על אוורור תקין באזור הדוד</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border-r-4 border-blue-500">
                <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  רשימת תיוג יומית
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📋</span>
                    <span>בדיקת לחץ מים תקין</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📋</span>
                    <span>וידוא פעולת תרמוסטט</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">📋</span>
                    <span>בדיקת רעשים חריגים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואה בין סוגי דודים */}
        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">השוואה: דוד חשמל מול דוד שמש</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right border">קריטריון</th>
                  <th className="p-4 text-right border">דוד חשמל</th>
                  <th className="p-4 text-right border">דוד שמש</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border font-bold">עלות התקנה</td>
                  <td className="p-4 border">נמוכה יחסית (1,500-3,500 ₪)</td>
                  <td className="p-4 border">גבוהה יותר (4,000-7,000 ₪)</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border font-bold">חיסכון בחשמל</td>
                  <td className="p-4 border">צריכת חשמל גבוהה</td>
                  <td className="p-4 border">חיסכון משמעותי בחשמל</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border font-bold">תחזוקה</td>
                  <td className="p-4 border">פשוטה יחסית</td>
                  <td className="p-4 border">דורש תחזוקה תקופתית</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border font-bold">זמינות מים חמים</td>
                  <td className="p-4 border">24/7, ללא תלות במזג אוויר</td>
                  <td className="p-4 border">תלוי בשמש ומזג אוויר</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border font-bold">אורך חיים</td>
                  <td className="p-4 border">8-12 שנים</td>
                  <td className="p-4 border">15-20 שנים</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">יתרונות דוד חשמל</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>התקנה מהירה ופשוטה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>שליטה מלאה על טמפרטורה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>מתאים לכל מבנה</span>
                </li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">יתרונות דוד שמש</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>חיסכון בחשבון החשמל</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>ידידותי לסביבה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>אורך חיים ארוך יותר</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנות ותקנים */}
        <section className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">תקנות ותקנים בהתקנת דודי חשמל</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">תקנים ישראליים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>תקן ישראלי 69 - דרישות בטיחות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>תקן 1296 - התקנת מערכות שרברבות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>תקן 579 - בטיחות מכשירי חשמל ביתיים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-green-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">דרישות התקנה</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>מרחק מינימלי מנקודות חשמל</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>גובה התקנה תקני</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>מיקום ברז ביטחון תקני</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-purple-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">אישורים נדרשים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>אישור חשמלאי מוסמך</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>אישור מכון התקנים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>תעודת אחריות יצרן</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 p-6 bg-yellow-50 rounded-xl">
            <h3 className="text-xl font-bold mb-4 text-yellow-800">חשוב לדעת!</h3>
            <p className="text-gray-700">
              כל התקנה של דוד חשמל חייבת להתבצע על ידי אינסטלטור מוסמך בעל רישיון בתוקף. אי עמידה בתקנים עלולה לגרום לסכנה בטיחותית ולביטול האחריות.
            </p>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h3 className="text-xl font-bold mb-2">כמה זמן לוקחת התקנת דוד חשמל?</h3>
              <p className="text-gray-600">התקנה סטנדרטית אורכת בין שעה לשעתיים, תלוי בסוג הדוד ומורכבות ההתקנה.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="text-xl font-bold mb-2">האם אתם נותנים אחריות על ההתקנה?</h3>
              <p className="text-gray-600">כן, אנחנו מספקים אחריות מלאה על כל התקנה למשך שנה.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="text-xl font-bold mb-2">איזה גודל דוד מומלץ למשפחה?</h3>
              <p className="text-gray-600">למשפחה של 4-5 נפשות מומלץ דוד בנפח 120-150 ליטר.</p>
            </div>
          </div>
        </section>

        {/* סקשן 6: טיפים מקצועיים */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">טיפים מקצועיים</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">תחזוקה שוטפת</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>בדיקת ברז הביטחון אחת לחודש</li>
                <li>ניקוי אבנית תקופתי</li>
                <li>בדיקת נזילות</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">חיסכון בחשמל</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>כיוון טיימר לשעות הלילה</li>
                <li>בידוד צנרת</li>
                <li>כיוון טמפרטורה אופטימלית</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 7: אזורי שירות */}
        <section id="service-areas" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">אזורי שירות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="font-bold mb-2">חיפה והקריות</h3>
              <p className="text-gray-600">שירות מהיר תוך שעה</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold mb-2">נשר</h3>
              <p className="text-gray-600">כיסוי מלא לכל השכונות</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold mb-2">טירת הכרמל</h3>
              <p className="text-gray-600">שירות מקצועי ואמין</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה שנתי */}
        <section className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">מדריך תחזוקה שנתי לדוד חשמל</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {/* רבעון ראשון */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl font-bold">Q1</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-center">ינואר - מרץ</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">✓</span>
                  <span>בדיקת תקינות גוף החימום</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">✓</span>
                  <span>ניקוי אבנית בסיסי</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">✓</span>
                  <span>בדיקת חיבורי חשמל</span>
                </li>
              </ul>
            </div>
            {/* רבעון שני */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-green-600 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl font-bold">Q2</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-center">אפריל - יוני</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת ברז הביטחון</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת בידוד צנרת</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>כיול טרמוסטט</span>
                </li>
              </ul>
            </div>
            {/* רבעון שלישי */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-purple-600 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl font-bold">Q3</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-center">יולי - ספטמבר</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">✓</span>
                  <span>בדיקת נזילות מקיפה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">✓</span>
                  <span>ניקוי מסנני מים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">✓</span>
                  <span>בדיקת לחץ מים</span>
                </li>
              </ul>
            </div>
            {/* רבעון רביעי */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-red-600 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xl font-bold">Q4</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-center">אוקטובר - דצמבר</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✓</span>
                  <span>טיפול אבנית מקיף</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✓</span>
                  <span>בדיקת בטיחות כללית</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">✓</span>
                  <span>הכנה לחורף</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-bold mb-4">טיפים לתחזוקה יעילה</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-bold text-blue-800">תחזוקה מונעת</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• בדיקה חודשית של ברז הביטחון</li>
                  <li>• ניקוי אבנית כל 6 חודשים</li>
                  <li>• בדיקת נזילות שבועית</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-blue-800">חיסכון באנרגיה</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• כיוון טמפרטורה אופטימלית</li>
                  <li>• בדיקת בידוד תקופתית</li>
                  <li>• תזמון חימום חכם</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-blue-800">בטיחות</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• בדיקת חיבורי חשמל</li>
                  <li>• וידוא תקינות הארקה</li>
                  <li>• בדיקת מפסק פחת</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: קהילת משתמשים */}
        <section className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">קהילת משתמשי דודי חשמל</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* פורום שאלות ותשובות */}
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">שאלות נפוצות מהקהילה</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">ש:</span>
                      <p className="text-gray-800">איך אני יודע מתי צריך להחליף את גוף החימום?</p>
                    </div>
                    <div className="flex items-start gap-3 mt-2">
                      <span className="text-green-600 font-bold">ת:</span>
                      <p className="text-gray-600">כאשר המים לא מתחממים כראוי או כשיש ירידה משמעותית ביעילות החימום</p>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">ש:</span>
                      <p className="text-gray-800">כמה זמן אמור דוד חשמל להחזיק מעמד?</p>
                    </div>
                    <div className="flex items-start gap-3 mt-2">
                      <span className="text-green-600 font-bold">ת:</span>
                      <p className="text-gray-600">עם תחזוקה נכונה, דוד חשמל איכותי יכול להחזיק 8-12 שנים</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">טיפים מחברי הקהילה</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">💡</span>
                    <p className="text-gray-700">"מומלץ להתקין טיימר דיגיטלי לחיסכון בחשמל" - רון, חיפה</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">💡</span>
                    <p className="text-gray-700">"בדיקת ברז הביטחון פעם בחודש מאריכה את חיי הדוד" - דנה, קריות</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">💡</span>
                    <p className="text-gray-700">"כדאי להתקין מרכך מים למניעת אבנית" - משה, נשר</p>
                  </div>
                </div>
              </div>
            </div>
            {/* סטטיסטיקות וחוויות משתמשים */}
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">סטטיסטיקות מהשטח</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
                    <p className="text-gray-600">שביעות רצון מהתקנה</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                    <p className="text-gray-600">חיסכון בחשמל</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
                    <p className="text-gray-600">אמינות המערכת</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">88%</div>
                    <p className="text-gray-600">המלצות חוזרות</p>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">חוויות משתמשים</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">"ההתקנה הייתה מהירה ומקצועית, והדוד עובד מצוין כבר שנתיים"</p>
                    <p className="text-sm text-gray-500">- משפחת כהן, חיפה</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">"החיסכון בחשמל משמעותי מאוד מאז ההתקנה של הדוד החדש"</p>
                    <p className="text-sm text-gray-500">- משפחת לוי, קריות</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="#contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
              הצטרפו לקהילה שלנו
            </a>
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 shadow-lg text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">צרו קשר עכשיו</h2>
          <div className="text-center">
            <p className="text-xl mb-4">זמינים 24/7 לכל קריאה</p>
            <a href="tel:052-4516082" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-xl hover:bg-blue-50 transition-colors">
              התקשרו עכשיו: 052-4516082
            </a>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
