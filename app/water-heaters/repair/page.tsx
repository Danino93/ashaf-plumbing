"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function WaterHeaterRepairPage() {
  // SEO Data
  const seoData = {
    title: "תיקון דודים מקצועי 24/7 | שירות מהיר בפריסה ארצית | אשף האינסטלציה",
    description: "שירות תיקון דודים מקצועי ואמין בכל הארץ. מומחים בתיקון דוד שמש, דוד חשמל ודוד סולארי. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה על כל תיקון. ⭐ מחירים הוגנים ⭐ צוות מוסמך",
    keywords: ["תיקון דודים", "תיקון דוד שמש", "תיקון דוד חשמל", "תיקון דוד סולארי", "החלפת גוף חימום לדוד", "תיקון נזילה בדוד", "שירות דודים", "אינסטלטור דודים"],
    ogTitle: "תיקון דודים מקצועי - שירות 24/7 בכל הארץ",
    ogUrl: "https://ashaf-d.com/water-heaters/repair",
    ogDescription: "שירות תיקון דודים מקצועי ואמין. מומחים בתיקון כל סוגי הדודים: שמש, חשמל וסולארי. הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
    ogImage: "/images/water-heater-repair-hero.jpg"
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "תיקון דודים - אשף האינסטלציה",
    description: "שירות תיקון דודים מקצועי הכולל תיקון דוד שמש, דוד חשמל ודוד סולארי. זמינות 24/7, הגעה מהירה ואחריות מלאה.",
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
      name: "שירותי תיקון דודים",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון דוד שמש",
            description: "תיקון מקצועי לכל סוגי דודי השמש כולל החלפת גוף חימום, תיקון נזילות ועוד"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון דוד חשמל",
            description: "תיקון דודי חשמל מכל הסוגים והמותגים כולל החלפת חלקים ותיקון תקלות חשמל"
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
    title: "תיקון דודים מקצועי",
    subtitle: "שירות 24/7 בכל הארץ",
    description: "צוות מומחים מוסמך לתיקון כל סוגי הדודים: שמש, חשמל וסולארי. הגעה תוך 30 דקות, אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: "/images/water-heater-repair-hero.jpg",
      alt: "תיקון דודים מקצועי על ידי אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דודים", href: "/water-heaters" },
      { label: "תיקון דודים", href: "/water-heaters/repair" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לתיקון דודים",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מוסמך ומנוסה בתיקון כל סוגי הדודים. אנו מעניקים שירות מקצועי, אמין ומהיר עם אחריות מלאה.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן דוד"
    },
    stats: [
      { value: "24/7", label: "זמינות", icon: "⏰" },
      { value: "30", label: "דקות הגעה", icon: "🚗" },
      { value: "100%", label: "שביעות רצון", icon: "⭐" }
    ],
    features: [
      {
        title: "צוות מוסמך",
        description: "אנשי מקצוע מוסמכים עם ניסיון רב בתיקון כל סוגי הדודים"
      },
      {
        title: "שירות מהיר",
        description: "הגעה מהירה תוך 30 דקות לכל מקום בארץ"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל תיקון ושימוש בחלקים מקוריים"
      },
      {
        title: "מחירים הוגנים",
        description: "תעריפים תחרותיים ושקיפות מלאה במחירים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "common-issues", label: "תקלות נפוצות", href: "#common-issues" },
    { id: "our-services", label: "השירותים שלנו", href: "#our-services" },
    { id: "heaters-comparison", label: "השוואת דודים", href: "#heaters-comparison" },
    { id: "market-prices", label: "השוואת מחירים", href: "#market-prices" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "seasonal-maintenance", label: "טיפול עונתי", href: "#seasonal-maintenance" },
    { id: "diy-guide", label: "מדריך DIY", href: "#diy-guide" },
    { id: "installation-guide", label: "מדריך התקנה", href: "#installation-guide" },
    { id: "why-us", label: "למה לבחור בנו", href: "#why-us" },
    { id: "work-process", label: "תהליך העבודה", href: "#work-process" },
    { id: "maintenance-tips", label: "טיפים לתחזוקה", href: "#maintenance-tips" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "תיקון דודים מקצועי ואמין",
    subtitle: "מומחים בתיקון כל סוגי הדודים",
    description: "אנו מתמחים בתיקון דודי שמש, דודי חשמל ודודים סולאריים. צוות המומחים שלנו מעניק שירות מקצועי ואמין עם אחריות מלאה על כל תיקון."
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
      {/* תקלות נפוצות בדודים */}
      <section id="common-issues" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תקלות נפוצות בדודים
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "אין מים חמים",
                description: "בעיה בגוף החימום או בתרמוסטט",
                icon: "🌡️"
              },
              {
                title: "נזילות מהדוד",
                description: "דליפות ממיכל האגירה או מהחיבורים",
                icon: "💧"
              },
              {
                title: "לחץ מים חלש",
                description: "הצטברות אבנית או בעיה בווסת",
                icon: "🚰"
              },
              {
                title: "רעשים מהדוד",
                description: "הצטברות אבנית או בעיה בגוף החימום",
                icon: "��"
              },
              {
                title: "דוד מטפטף",
                description: "בעיה באטמים או בשסתום הביטחון",
                icon: "��"
              },
              {
                title: "חשמל קופץ",
                description: "קצר בגוף החימום או בתרמוסטט",
                icon: "⚡"
              }
            ].map((issue, index) => (
              <div key={index} className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-all">
                <div className="text-4xl mb-4">{issue.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{issue.title}</h3>
                <p className="text-gray-600">{issue.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* השירותים שלנו */}
      <section id="our-services" className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            השירותים שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "תיקון דוד שמש",
                features: [
                  "החלפת גוף חימום",
                  "תיקון נזילות",
                  "החלפת קולט שמש",
                  "טיפול באבנית"
                ]
              },
              {
                title: "תיקון דוד חשמל",
                features: [
                  "החלפת גוף חימום",
                  "תיקון תרמוסטט",
                  "טיפול בקצרים",
                  "החלפת חלקים"
                ]
              },
              {
                title: "תיקון דוד סולארי",
                features: [
                  "כיוון מערכת",
                  "תיקון משאבה",
                  "החלפת בקר",
                  "איתור נזילות"
                ]
              },
              {
                title: "שירותים נוספים",
                features: [
                  "התקנת דוד חדש",
                  "שטיפת דוד",
                  "בדיקת תקינות",
                  "טיפול מונע"
                ]
              }
            ].map((service, index) => (
              <div key={index} className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* מדריך השוואת דודים */}
      <section className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך השוואת דודים
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right border-b-2 border-blue-100">סוג דוד</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">יתרונות</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">חסרונות</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">עלות תחזוקה</th>
                  <th className="p-4 text-right border-b-2 border-blue-100">אורך חיים ממוצע</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b border-gray-100 font-bold">דוד שמש</td>
                  <td className="p-4 border-b border-gray-100">
                    <ul className="list-disc list-inside space-y-1">
                      <li>חיסכון בחשמל</li>
                      <li>ידידותי לסביבה</li>
                      <li>עלויות תפעול נמוכות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-100">
                    <ul className="list-disc list-inside space-y-1">
                      <li>תלוי במזג אוויר</li>
                      <li>עלות התקנה גבוהה</li>
                      <li>דורש מקום על הגג</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-100">נמוכה</td>
                  <td className="p-4 border-b border-gray-100">15-20 שנים</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-100 font-bold">דוד חשמל</td>
                  <td className="p-4 border-b border-gray-100">
                    <ul className="list-disc list-inside space-y-1">
                      <li>זמינות מים חמים קבועה</li>
                      <li>התקנה פשוטה</li>
                      <li>עלות ראשונית נמוכה</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-100">
                    <ul className="list-disc list-inside space-y-1">
                      <li>צריכת חשמל גבוהה</li>
                      <li>עלויות תפעול גבוהות</li>
                      <li>פחות ידידותי לסביבה</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-100">בינונית</td>
                  <td className="p-4 border-b border-gray-100">10-15 שנים</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-100 font-bold">דוד סולארי</td>
                  <td className="p-4 border-b border-gray-100">
                    <ul className="list-disc list-inside space-y-1">
                      <li>חיסכון מקסימלי בחשמל</li>
                      <li>ביצועים גבוהים</li>
                      <li>ידידותי מאוד לסביבה</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-100">
                    <ul className="list-disc list-inside space-y-1">
                      <li>עלות התקנה גבוהה מאוד</li>
                      <li>מורכבות טכנית</li>
                      <li>דורש תחזוקה מקצועית</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b border-gray-100">גבוהה</td>
                  <td className="p-4 border-b border-gray-100">20-25 שנים</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* השוואת מחירים בשוק */}
      <section className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת מחירים בשוק
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תיקונים נפוצים</h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center border-b pb-2">
                  <span>החלפת גוף חימום</span>
                  <span className="font-bold">₪400-600</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>תיקון נזילה</span>
                  <span className="font-bold">₪200-400</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>החלפת תרמוסטט</span>
                  <span className="font-bold">₪250-350</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>טיפול באבנית</span>
                  <span className="font-bold">₪300-500</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">החלפת דוד</h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center border-b pb-2">
                  <span>דוד שמש 150 ליטר</span>
                  <span className="font-bold">₪3,500-4,500</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>דוד חשמל 120 ליטר</span>
                  <span className="font-bold">₪2,000-3,000</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>דוד סולארי 200 ליטר</span>
                  <span className="font-bold">₪5,000-7,000</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">שירותים נוספים</h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center border-b pb-2">
                  <span>בדיקת תקינות</span>
                  <span className="font-bold">₪150-250</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>ניקוי קולטים</span>
                  <span className="font-bold">₪200-300</span>
                </li>
                <li className="flex justify-between items-center border-b pb-2">
                  <span>קריאת שירות דחופה</span>
                  <span className="font-bold">₪250-350</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center text-gray-600">
            <p>* המחירים הם להערכה בלבד ועשויים להשתנות בהתאם למצב הדוד ולמורכבות העבודה</p>
          </div>
        </div>
      </section>

      {/* תקנים ותקנות */}
      <section className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תקנים ותקנות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-600 mb-4">תקנים ישראליים</h3>
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-bold mb-2">תקן 69</h4>
                  <p className="text-gray-600">תקן ישראלי רשמי למחממי מים חשמליים - דרישות בטיחות ושיטות בדיקה</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-bold mb-2">תקן 579</h4>
                  <p className="text-gray-600">תקן למערכות סולאריות לחימום מים - דרישות בטיחות ובדיקות</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-bold mb-2">תקן 5452</h4>
                  <p className="text-gray-600">בדיקת מוצרים הבאים במגע עם מי שתייה</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-600 mb-4">דרישות חוק</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold mb-2">התקנה מקצועית</h4>
                  <p className="text-gray-600">חובת התקנה על ידי בעל רישיון חשמלאי מוסמך בלבד</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold mb-2">בדיקות תקופתיות</h4>
                  <p className="text-gray-600">חובת בדיקת תקינות שנתית למערכות בבניינים משותפים</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold mb-2">אחריות יצרן</h4>
                  <p className="text-gray-600">חובת מתן אחריות של שנה לפחות על דודי שמש וחשמל חדשים</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 mt-6">
              <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-200">
                <h3 className="text-xl font-bold text-yellow-800 mb-3">חשוב לדעת!</h3>
                <ul className="space-y-2 text-yellow-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>אי עמידה בתקנים עלולה לגרום לביטול האחריות ולסיכון בטיחותי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>יש לשמור על כל האישורים והתעודות מהתקנת הדוד</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>מומלץ לבצע בדיקת תקינות שנתית גם אם אינה נדרשת בחוק</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* עונתיות בתיקוני דודים */}
      <section className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            טיפול בדוד לפי עונות השנה
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                season: "קיץ",
                icon: "☀️",
                color: "bg-yellow-50",
                borderColor: "border-yellow-200",
                textColor: "text-yellow-800",
                tips: [
                  "ניקוי קולטי שמש מאבק",
                  "בדיקת בידוד צנרת",
                  "כיוון טמפרטורה אופטימלית",
                  "בדיקת אטמים ונזילות"
                ]
              },
              {
                season: "סתיו",
                icon: "🍂",
                color: "bg-orange-50",
                borderColor: "border-orange-200",
                textColor: "text-orange-800",
                tips: [
                  "הכנה לחורף",
                  "בדיקת גוף חימום",
                  "ניקוי מסננים",
                  "בדיקת תרמוסטט"
                ]
              },
              {
                season: "חורף",
                icon: "❄️",
                color: "bg-blue-50",
                borderColor: "border-blue-200",
                textColor: "text-blue-800",
                tips: [
                  "בידוד צנרת מקור",
                  "הגנה מפני קפיאה",
                  "בדיקת לחץ מים",
                  "טיפול בחלודה"
                ]
              },
              {
                season: "אביב",
                icon: "🌸",
                color: "bg-pink-50",
                borderColor: "border-pink-200",
                textColor: "text-pink-800",
                tips: [
                  "ניקוי אבנית",
                  "בדיקת שסתומים",
                  "חידוש אטמים",
                  "בדיקת קולטים"
                ]
              }
            ].map((season, index) => (
              <div key={index} className={`${season.color} rounded-xl p-6 border-2 ${season.borderColor}`}>
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{season.icon}</div>
                  <h3 className={`text-xl font-bold ${season.textColor} mb-4`}>{season.season}</h3>
                </div>
                <ul className="space-y-2">
                  {season.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-center gap-2">
                      <svg className={`w-5 h-5 ${season.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* מדריך DIY */}
      <section className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך תחזוקה עצמית לדוד
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-green-600 mb-4">מה מותר לעשות לבד</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "בדיקת לחץ מים",
                    description: "בדיקה יומית של לחץ המים בדוד",
                    icon: "��"
                  },
                  {
                    title: "ניקוי אבק וחול מקולטי השמש",
                    description: "ניקוי אבק וחול מקולטי השמש",
                    icon: "🧹"
                  },
                  {
                    title: "בדיקת נזילות",
                    description: "בדיקה ויזואלית לאיתור נזילות",
                    icon: "💧"
                  },
                  {
                    title: "כיוון טמפרטורה",
                    description: "התאמת הטמפרטורה לפי הצורך",
                    icon: "🌡️"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 bg-green-50 rounded-lg p-4">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-green-800">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">מה אסור לעשות לבד</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "טיפול בחשמל",
                    description: "כל טיפול במערכת החשמל מחייב חשמלאי מוסמך",
                    icon: "⚡"
                  },
                  {
                    title: "החלפת חלקים",
                    description: "החלפת גוף חימום או חלקים אחרים",
                    icon: "🔧"
                  },
                  {
                    title: "טיפול באבנית",
                    description: "ניקוי אבנית פנימי דורש מקצוען",
                    icon: "🧪"
                  },
                  {
                    title: "תיקוני צנרת",
                    description: "כל תיקון בצנרת המים החמים",
                    icon: "🚰"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 bg-red-50 rounded-lg p-4">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-red-800">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-200">
                <h3 className="text-xl font-bold text-yellow-800 mb-3">⚠️ אזהרה חשובה</h3>
                <p className="text-yellow-700">
                  טיפול לא מקצועי בדוד עלול לגרום לנזקים חמורים ולסכן את בטיחותכם. במקרה של ספק, תמיד עדיף להתייעץ עם איש מקצוע מוסמך.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך התקנה */}
      <section className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך התקנת דוד חדש
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-3">
              <div className="bg-blue-600 text-white rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">שלבי התקנה מקצועית</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    {
                      step: "1",
                      title: "בחירת מיקום",
                      description: "בחירת מיקום אופטימלי עם גישה נוחה לתחזוקה"
                    },
                    {
                      step: "2",
                      title: "הכנת תשתית",
                      description: "התקנת תשתיות חשמל ואינסטלציה מתאימות"
                    },
                    {
                      step: "3",
                      title: "התקנת הדוד",
                      description: "התקנה מקצועית של הדוד וחיבור לתשתיות"
                    },
                    {
                      step: "4",
                      title: "בדיקות",
                      description: "ביצוע בדיקות בטיחות ותקינות מקיפות"
                    }
                  ].map((step, index) => (
                    <div key={index} className="relative bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="absolute -top-3 -right-3 w-6 h-6 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </div>
                      <h4 className="font-bold mb-2">{step.title}</h4>
                      <p className="text-sm text-blue-100">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">דרישות מקדימות</h3>
              <div className="space-y-3">
                {[
                  "אישורי בנייה והיתרים נדרשים",
                  "תשתית חשמל תקנית",
                  "נקודות מים תקניות",
                  "גישה לגג (לדוד שמש)",
                  "מקום מתאים לדוד ולקולטים"
                ].map((req, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white rounded-lg p-3 shadow-sm">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">ציוד נדרש</h3>
              <div className="space-y-3">
                {[
                  "דוד בנפח מתאים",
                  "קולטי שמש (לדוד שמש)",
                  "צנרת ואביזרי אינסטלציה",
                  "ברגים ומחברים",
                  "כלי עבודה מקצועיים",
                  "ציוד בטיחות"
                ].map((tool, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white rounded-lg p-3 shadow-sm">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">אחרי ההתקנה</h3>
              <div className="space-y-3">
                {[
                  "בדיקת לחץ מים",
                  "בדיקת חיבורי חשמל",
                  "בדיקת בטיחות כללית",
                  "הדרכת משתמש",
                  "קבלת תעודת אחריות",
                  "תיעוד ההתקנה"
                ].map((check, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white rounded-lg p-3 shadow-sm">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* למה לבחור בנו */}
      <section id="why-us" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה לבחור בנו
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה",
                icon: "👨‍🔧"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "⏰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל תיקון",
                icon: "��️"
              },
              {
                title: "מחיר הוגן",
                description: "תעריפים תחרותיים ושקיפות מלאה",
                icon: "💰"
              }
            ].map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* תהליך העבודה */}
      <section className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תהליך העבודה שלנו
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "יצירת קשר",
                description: "התקשרו אלינו או השאירו פרטים",
                icon: "📞"
              },
              {
                step: "2",
                title: "אבחון ראשוני",
                description: "נבצע אבחון מקיף של הבעיה",
                icon: "🔍"
              },
              {
                step: "3",
                title: "הצעת מחיר",
                description: "נציע מחיר הוגן וברור",
                icon: "💲"
              },
              {
                step: "4",
                title: "ביצוע התיקון",
                description: "תיקון מקצועי עם אחריות",
                icon: "🔧"
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-6 text-center relative z-10">
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {step.step}
                  </div>
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-blue-200" style={{ transform: 'translateY(-50%)' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* טיפים ומידע */}
      <section className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            טיפים לתחזוקת דוד
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "בדיקה תקופתית",
                description: "מומלץ לבצע בדיקת תקינות כל חצי שנה",
                icon: "📅"
              },
              {
                title: "ניקוי אבנית",
                description: "שטיפת הדוד מאבנית אחת לשנה",
                icon: "🧹"
              },
              {
                title: "בדיקת נזילות",
                description: "בדיקה חודשית לאיתור נזילות",
                icon: "💧"
              },
              {
                title: "כיוון טמפרטורה",
                description: "שמירה על טמפרטורה אופטימלית",
                icon: "🌡️"
              },
              {
                title: "תחזוקת קולטים",
                description: "ניקוי קולטי השמש מאבק",
                icon: "☀️"
              },
              {
                title: "בדיקת לחץ",
                description: "מעקב אחר לחץ המים בדוד",
                icon: "📊"
              }
            ].map((tip, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-all">
                <div className="text-4xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* שאלות נפוצות */}
      <section className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-4">
            {[
              {
                question: "כמה זמן לוקח תיקון דוד?",
                answer: "רוב התיקונים מתבצעים תוך שעה עד שעתיים. במקרים מורכבים יותר, נעדכן מראש על משך הזמן המשוער."
              },
              {
                question: "האם אתם נותנים אחריות על התיקון?",
                answer: "כן, אנחנו מעניקים אחריות מלאה על כל תיקון. משך האחריות משתנה בהתאם לסוג התיקון."
              },
              {
                question: "מה המחיר לתיקון דוד?",
                answer: "המחיר משתנה בהתאם לסוג התקלה והחלקים הנדרשים. אנו מציעים הצעת מחיר מדויקת לאחר אבחון."
              },
              {
                question: "האם אתם עובדים בשבת?",
                answer: "כן, אנחנו מספקים שירות 24/7 כולל שבתות וחגים למקרים דחופים."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* קריאה לפעולה */}
      <section className="py-12 md:py-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            זקוקים לתיקון דוד דחוף?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            צוות המומחים שלנו זמין 24/7 לכל קריאה
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:052-4516082"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold transition-all hover:bg-blue-50 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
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
              className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold transition-all hover:bg-white/10"
            >
              השאירו פרטים
            </button>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
