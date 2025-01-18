"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function FlangeReplacementPage() {
  // SEO Data
  const seoData = {
    title: "החלפת פלאנץ' דוד שמש | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות החלפת פלאנץ' מקצועי לכל סוגי דודי השמש. מומחים בהחלפת פלאנץ' עם אחריות מלאה ✓ זמינות 24/7 ✓ שירות מהיר ✓ מחירים הוגנים ✓ התקשרו עכשיו!",
    keywords: ["החלפת פלאנץ'", "תיקון פלאנץ' דוד שמש", "החלפת אטם פלאנץ'", "החלפת פלנג' דוד", "תיקון נזילה מפלאנץ'", "מחיר החלפת פלאנץ'", "שירות החלפת פלאנץ' מקצועי"],
    openGraph: {
      title: "החלפת פלאנץ' דוד שמש | שירות מקצועי 24/7",
      description: "שירות החלפת פלאנץ' מקצועי לכל סוגי דודי השמש. צוות מומחים, אחריות מלאה ומחירים הוגנים. התקשרו עכשיו!",
      url: "https://ashaf-inst.co.il/water-heaters/flange-replacement",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "החלפת פלאנץ' דוד שמש",
    description: "שירות מקצועי להחלפת פלאנץ' בדודי שמש. כולל אבחון, החלפה ואחריות מלאה על העבודה.",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "https://ashaf-inst.co.il/images/logo.png",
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
        sameAs: "https://www.google.com/maps/place/חיפה"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.google.com/maps/place/קריות"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי החלפת פלאנץ'",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת פלאנץ' סטנדרטי",
            description: "החלפת פלאנץ' לדוד שמש כולל אטם חדש ואחריות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת פלאנץ' דוד חשמל",
            description: "החלפת פלאנץ' לדוד חשמל כולל גוף חימום חדש לפי הצורך"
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
    title: "החלפת פלאנץ' מקצועית",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מתמחה בהחלפת פלאנץ' לכל סוגי הדודים. עם ניסיון של שנים, ציוד מתקדם ואחריות מלאה על כל עבודה.",
    mainImage: {
      src: "/images/flange-replacement-hero.jpg",
      alt: "החלפת פלאנץ' מקצועית לדוד שמש"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דודי שמש", href: "/water-heaters" },
      { label: "החלפת פלאנץ'", href: "/water-heaters/flange-replacement" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "מומחים בהחלפת פלאנץ'",
    subtitle: "שירות מקצועי ואמין",
    description: "הצוות שלנו מתמחה בהחלפת פלאנץ' לכל סוגי הדודים, עם דגש על איכות, מקצועיות ושירות מעולה.",
    image: {
      src: "/images/expert-flange-replacement.jpg",
      alt: "צוות מומחה בהחלפת פלאנץ'"
    },
    stats: [
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "1000+",
        label: "פלאנצ'ים הוחלפו",
        icon: "⚡"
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
        description: "צוות מוסמך עם ניסיון רב בהחלפת פלאנצ'ים לכל סוגי הדודים"
      },
      {
        title: "זמינות מיידית",
        description: "שירות זמין 24/7 כולל שבתות וחגים לכל מקרה חירום"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל עבודה והחלקים למשך שנה"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "about", label: "מהו פלאנץ'?", href: "#about" },
    { id: "types", label: "סוגי פלאנצ'ים", href: "#types" },
    { id: "calculator", label: "מחשבון עלויות", href: "#calculator" },
    { id: "maintenance", label: "טיפים לתחזוקה", href: "#maintenance" },
    { id: "myths", label: "מיתוסים ועובדות", href: "#myths" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "symptoms", label: "סימני תקלה", href: "#symptoms" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "advantages", label: "למה אנחנו?", href: "#advantages" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" },
    { id: "reviews", label: "המלצות", href: "#reviews" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "החלפת פלאנץ' מקצועית לדוד שמש",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות החלפת פלאנץ' מקצועי לכל סוגי הדודים. השירות כולל אבחון מקיף, החלפה מקצועית ואחריות מלאה על העבודה."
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
      {/* תוכן עיקרי */}
      <div className="space-y-12">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מהו פלאנץ' ולמה חשוב להחליף אותו?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                פלאנץ' (או בשמו הטכני: אוגן) הוא רכיב קריטי במערכת דוד השמש, המשמש כנקודת חיבור בין גוף החימום לדוד. הפלאנץ' מורכב משלושה חלקים עיקריים: בסיס מתכתי, אטם גומי מיוחד, וסט ברגים לחיבור. תפקידו העיקרי הוא לאטום את המערכת ולמנוע דליפות מים.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2">מפרט טכני:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>קוטר סטנדרטי: 110 מ"מ עד 160 מ"מ</li>
                  <li>עובי האטם: 2-3 מ"מ</li>
                  <li>חומרי ייצור: נירוסטה/פליז/טיטניום</li>
                  <li>עמידות בטמפרטורה: עד 95 מעלות צלזיוס</li>
                  <li>לחץ עבודה מקסימלי: 10 בר</li>
                </ul>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2">חשיבות האטם:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>מניעת דליפות ואובדן לחץ</li>
                  <li>הגנה מפני קורוזיה וחלודה</li>
                  <li>שמירה על יעילות אנרגטית</li>
                  <li>הארכת חיי הדוד</li>
                  <li>מניעת נזקי רטיבות למבנה</li>
                </ul>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                <img
                  src="/images/flange-parts.jpg"
                  alt="חלקי פלאנץ' דוד שמש"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2">סימנים להחלפת פלאנץ':</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>גיל הפלאנץ' מעל 5 שנים</li>
                  <li>סימני קורוזיה או חלודה</li>
                  <li>טפטוף או נזילה מאזור החיבור</li>
                  <li>ירידה בלחץ המים החמים</li>
                  <li>הופעת כתמי רטיבות בקירות</li>
                  <li>ריח לא נעים מהדוד</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מחשבון עלויות */}
        <section id="calculator" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מחשבון עלויות החלפת פלאנץ'</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4">מרכיבי העלות המלאים:</h3>
                <div className="space-y-4">
                  <div className="border-b pb-2">
                    <h4 className="font-bold text-blue-800">סוג הפלאנץ':</h4>
                    <ul className="mt-2 space-y-1 text-gray-600">
                      <li className="flex justify-between">
                        <span>פלאנץ' נירוסטה סטנדרטי:</span>
                        <span>₪150-250</span>
                      </li>
                      <li className="flex justify-between">
                        <span>פלאנץ' טיטניום פרימיום:</span>
                        <span>₪350-450</span>
                      </li>
                      <li className="flex justify-between">
                        <span>פלאנץ' משולב גוף חימום:</span>
                        <span>₪400-600</span>
                      </li>
                    </ul>
                  </div>
                  <div className="border-b pb-2">
                    <h4 className="font-bold text-blue-800">אטם וחלקי חיבור:</h4>
                    <ul className="mt-2 space-y-1 text-gray-600">
                      <li className="flex justify-between">
                        <span>אטם סיליקון איכותי:</span>
                        <span>₪50-80</span>
                      </li>
                      <li className="flex justify-between">
                        <span>ברגים ואומים מנירוסטה:</span>
                        <span>₪30-50</span>
                      </li>
                    </ul>
                  </div>
                  <div className="border-b pb-2">
                    <h4 className="font-bold text-blue-800">עלות התקנה:</h4>
                    <ul className="mt-2 space-y-1 text-gray-600">
                      <li className="flex justify-between">
                        <span>התקנה בסיסית:</span>
                        <span>₪200-300</span>
                      </li>
                      <li className="flex justify-between">
                        <span>התקנה מורכבת:</span>
                        <span>₪350-450</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4">טווח מחירים כולל לפי סוג התקנה:</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="font-bold">התקנה בסיסית:</span>
                    <span className="text-xl font-bold text-green-700">₪400-650</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="font-bold">התקנה מורכבת:</span>
                    <span className="text-xl font-bold text-green-700">₪650-900</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="font-bold">התקנה פרימיום:</span>
                    <span className="text-xl font-bold text-green-700">₪900-1,150</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">* המחירים כוללים אחריות לשנה על העבודה והחלקים</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4">גורמים המשפיעים על המחיר:</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "סוג וגיל הדוד",
                      description: "דוד ישן או מסוג מיוחד עשוי לדרוש עבודה מורכבת יותר",
                      points: [
                        "דוד שמש רגיל: מחיר בסיסי",
                        "דוד חשמל: תוספת 10-20%",
                        "דוד משולב: תוספת 20-30%"
                      ]
                    },
                    {
                      title: "מיקום ונגישות",
                      description: "מיקום הדוד משפיע על מורכבות העבודה",
                      points: [
                        "גג נגיש: מחיר בסיסי",
                        "גג משופע: תוספת 15-25%",
                        "מיקום מאתגר: תוספת 30-50%"
                      ]
                    },
                    {
                      title: "עבודות נלוות",
                      description: "תיקונים או החלפות נוספות שעשויות להידרש",
                      points: [
                        "החלפת גוף חימום: ₪200-400",
                        "תיקון צנרת: ₪100-300",
                        "החלפת ברזים: ₪150-250"
                      ]
                    },
                    {
                      title: "דחיפות הקריאה",
                      description: "תוספת עלות לקריאות דחופות",
                      points: [
                        "שעות עבודה רגילות: מחיר בסיסי",
                        "קריאת חירום: תוספת 25-50%",
                        "שבתות וחגים: תוספת 50-100%"
                      ]
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                      <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                      <ul className="space-y-1 text-sm">
                        {item.points.map((point, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-700">
                            <span className="text-blue-500">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: טיפים לתחזוקה */}
        <section id="maintenance" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">המדריך המקיף לתחזוקת פלאנץ' - לפי סוגי דודים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-xl mb-4 text-blue-700">לוח זמנים מומלץ לבדיקות:</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "דוד שמש",
                      checks: [
                        { time: "כל חודש", task: "בדיקת נזילות ולחץ מים" },
                        { time: "כל 3 חודשים", task: "בדיקת הידוק ברגים" },
                        { time: "כל 6 חודשים", task: "בדיקת אטם וחיבורים" },
                        { time: "כל שנה", task: "החלפת אטם מונעת" }
                      ]
                    },
                    {
                      title: "דוד חשמל",
                      checks: [
                        { time: "כל חודש", task: "בדיקת תקינות גוף חימום" },
                        { time: "כל 3 חודשים", task: "ניקוי אבנית" },
                        { time: "כל 6 חודשים", task: "בדיקת חיבורי חשמל" },
                        { time: "כל שנה", task: "בדיקת מערכת כללית" }
                      ]
                    }
                  ].map((type, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-bold text-lg text-blue-800 mb-3">{type.title}</h4>
                      <div className="space-y-2">
                        {type.checks.map((check, i) => (
                          <div key={i} className="flex items-start gap-2 text-gray-700">
                            <span className="font-bold text-blue-600 min-w-[100px]">{check.time}:</span>
                            <span>{check.task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4 text-yellow-800">סימני אזהרה לפי דחיפות:</h3>
                <div className="space-y-4">
                  {[
                    {
                      urgency: "דחוף מאוד - טיפול מיידי",
                      signs: [
                        "נזילה פעילה מהפלאנץ'",
                        "רעשים חריגים מהדוד",
                        "מים חמים בצבע חום/חלוד",
                        "ריח רע מהמים החמים"
                      ]
                    },
                    {
                      urgency: "דחוף - טיפול תוך 24-48 שעות",
                      signs: [
                        "טפטוף לא רציף",
                        "סימני חלודה על הברגים",
                        "ירידה בלחץ המים החמים",
                        "התחממות איטית של המים"
                      ]
                    },
                    {
                      urgency: "מעקב - טיפול בשבוע הקרוב",
                      signs: [
                        "סימני אבנית סביב הפלאנץ'",
                        "שינוי קל בלחץ המים",
                        "רטיבות קלה סביב החיבור",
                        "גיל הפלאנץ' מעל 4 שנים"
                      ]
                    }
                  ].map((level, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg">
                      <h4 className="font-bold text-lg mb-2">{level.urgency}</h4>
                      <ul className="space-y-2">
                        {level.signs.map((sign, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-red-500">⚠️</span>
                            <span className="text-gray-700">{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4 text-green-800">טיפים מקצועיים לפי סוג התקנה:</h3>
                <div className="space-y-4">
                  {[
                    {
                      type: "התקנה אופקית (על הגג)",
                      tips: [
                        "שימוש באטם עמיד UV",
                        "הגנה נוספת מפני קרינת שמש",
                        "בדיקות תכופות יותר בקיץ",
                        "שימוש בברגים מצופי אבץ"
                      ]
                    },
                    {
                      type: "התקנה אנכית (בתוך הבית)",
                      tips: [
                        "בדיקת אוורור מתאים",
                        "מניעת רטיבות מהסביבה",
                        "התקנת מגש איסוף",
                        "בידוד צנרת מתאים"
                      ]
                    },
                    {
                      type: "התקנה במרפסת שירות",
                      tips: [
                        "הגנה מפני גשם ורוח",
                        "איטום מוגבר בחיבורים",
                        "בדיקת ניקוז תקין",
                        "הגנה מפני קורוזיה"
                      ]
                    }
                  ].map((install, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg">
                      <h4 className="font-bold text-lg text-green-700 mb-2">{install.type}</h4>
                      <ul className="space-y-2">
                        {install.tips.map((tip, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span className="text-gray-700">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4 text-blue-800">כלים וחומרים מומלצים לתחזוקה:</h3>
                <div className="grid gap-4">
                  {[
                    {
                      category: "כלי עבודה בסיסיים",
                      items: [
                        "מפתח צינורות מתכוונן",
                        "מברגים שטוחים ופיליפס",
                        "פלאייר ארוך",
                        "מד לחץ מים"
                      ]
                    },
                    {
                      category: "חומרי ניקוי ותחזוקה",
                      items: [
                        "חומר להסרת אבנית",
                        "משחת אטימה מקצועית",
                        "ספריי סיליקון",
                        "מטליות ניקוי מיקרופייבר"
                      ]
                    },
                    {
                      category: "ציוד בטיחות",
                      items: [
                        "כפפות עבודה",
                        "משקפי מגן",
                        "נעלי עבודה סגורות",
                        "פנס עבודה"
                      ]
                    }
                  ].map((cat, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg">
                      <h4 className="font-bold text-lg text-blue-700 mb-2">{cat.category}</h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {cat.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-blue-500">•</span>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מיתוסים ועובדות */}
        <section id="myths" className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מיתוסים ועובדות על החלפת פלאנץ'</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                myth: "אפשר לתקן פלאנץ' דולף עם סיליקון",
                fact: "סיליקון הוא פתרון זמני בלבד שעלול לגרום לנזק גדול יותר בטווח הארוך. החלפת פלאנץ' היא הפתרון היחיד לטווח ארוך.",
                icon: "🚫"
              },
              {
                myth: "כל הפלאנצ'ים זהים",
                fact: "ישנם סוגים שונים של פלאנצ'ים המותאמים לסוגי דודים שונים. שימוש בפלאנץ' לא מתאים עלול לגרום לנזילות.",
                icon: "⚙️"
              },
              {
                myth: "החלפת פלאנץ' היא עבודה פשוטה שכל אחד יכול לבצע",
                fact: "החלפת פלאנץ' דורשת ידע מקצועי, כלים מיוחדים וניסיון. טעות בהתקנה עלולה לגרום לנזקים משמעותיים.",
                icon: "🔧"
              },
              {
                myth: "אפשר לחכות עם החלפת פלאנץ' דולף",
                fact: "דחיית הטיפול בפלאנץ' דולף עלולה להוביל לנזקי רטיבות, עובש ובזבוז מים. מומלץ לטפל בבעיה מיד עם זיהויה.",
                icon: "⏰"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-red-600 mb-2">המיתוס: {item.myth}</h3>
                    <div className="flex items-center gap-2 text-green-600 font-bold mb-2">
                      <span>✓</span>
                      <span>העובדה:</span>
                    </div>
                    <p className="text-gray-700">{item.fact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך חירום - מה עושים במקרה של נזילה מהפלאנץ'?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-red-600 mb-4">צעדים מיידיים:</h3>
                <ol className="space-y-4">
                  {[
                    {
                      title: "סגירת ברז המים הראשי",
                      description: "מיקום הברז בדרך כלל בכניסה לדירה או בארון המים"
                    },
                    {
                      title: "ניתוק החשמל לדוד",
                      description: "חשוב במיוחד בדודי חשמל למניעת נזק לגוף החימום"
                    },
                    {
                      title: "איסוף מים",
                      description: "הנחת דליים או מגבות לאיסוף המים הדולפים"
                    },
                    {
                      title: "תיעוד",
                      description: "צילום הנזילה והנזק לצורך תביעת ביטוח אם נדרש"
                    }
                  ].map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-yellow-50 p-5 rounded-xl">
                <h3 className="text-xl font-bold text-yellow-800 mb-4">⚠️ אזהרות חשובות:</h3>
                <ul className="space-y-2">
                  {[
                    "אל תנסו לתקן את הנזילה באופן עצמאי",
                    "הימנעו משימוש בכלים מאולתרים",
                    "אל תשאירו מים על הרצפה - סכנת החלקה",
                    "במקרה של נזילה חמורה, פנו את האזור"
                  ].map((warning, index) => (
                    <li key={index} className="flex items-center gap-2 text-yellow-900">
                      <span className="text-yellow-600">•</span>
                      {warning}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 p-5 rounded-xl">
                <h3 className="text-xl font-bold text-blue-800 mb-4">מספרי חירום חשובים:</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white p-3 rounded-lg">
                    <div className="text-2xl">📞</div>
                    <div>
                      <div className="font-bold">מוקד חירום 24/7</div>
                      <a href="tel:052-4516082" className="text-blue-600 hover:underline">052-4516082</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-3 rounded-lg">
                    <div className="text-2xl">💬</div>
                    <div>
                      <div className="font-bold">WhatsApp לתמיכה מיידית</div>
                      <a href="https://wa.me/972524516082" className="text-green-600 hover:underline">לחץ כאן</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-5 rounded-xl">
                <h3 className="text-xl font-bold text-green-800 mb-4">טיפים למניעת החמרת הנזק:</h3>
                <div className="space-y-3">
                  {[
                    {
                      tip: "אוורור האזור",
                      description: "פתחו חלונות למניעת הצטברות עובש"
                    },
                    {
                      tip: "ייבוש מהיר",
                      description: "השתמשו במאווררים לייבוש מהיר של האזור הרטוב"
                    },
                    {
                      tip: "בידוד אזור הנזילה",
                      description: "הרחיקו חפצים יקרי ערך מאזור הנזילה"
                    },
                    {
                      tip: "תיעוד מונע",
                      description: "צלמו את כל הנזקים לצורך תביעת ביטוח עתידית"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white p-3 rounded-lg">
                      <h4 className="font-bold text-green-700">{item.tip}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: סימנים לתקלה */}
        <section id="symptoms" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">סימנים שמעידים שצריך להחליף פלאנץ'</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "נזילות מהדוד",
                description: "טפטוף או נזילה מאזור החיבור של הפלאנץ'",
                icon: "💧"
              },
              {
                title: "חשבון מים גבוה",
                description: "עלייה פתאומית בצריכת המים החודשית",
                icon: "📊"
              },
              {
                title: "רטיבות בקיר",
                description: "סימני רטיבות או עובש באזור הדוד",
                icon: "🏠"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">תהליך החלפת פלאנץ' מקצועי</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                step: "1",
                title: "אבחון",
                description: "בדיקה מקיפה של מצב הפלאנץ' והאטם"
              },
              {
                step: "2",
                title: "פירוק",
                description: "פירוק זהיר של הפלאנץ' הישן"
              },
              {
                step: "3",
                title: "החלפה",
                description: "התקנת פלאנץ' ואטם חדשים"
              },
              {
                step: "4",
                title: "בדיקה",
                description: "בדיקת אטימות ותקינות"
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2 mt-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
          <h2 className="text-center text-4xl md:text-5xl font-bold mb-6">למה לבחור בנו להחלפת פלאנץ'?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך עם ניסיון רב",
                icon: "🏆"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "⏰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "✅"
              },
              {
                title: "מחיר הוגן",
                description: "תמחור שקוף ללא הפתעות",
                icon: "💰"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-blue-100">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שאלות ותשובות מקצועיות</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                category: "שאלות טכניות",
                questions: [
                  {
                    q: "מהו אורך החיים הממוצע של פלאנץ'?",
                    a: "אורך החיים הממוצע של פלאנץ' איכותי הוא 5-7 שנים, אך זה תלוי בגורמים רבים כמו איכות המים, תחזוקה שוטפת, ותנאי הסביבה. בדוד שמש על הגג, החשיפה לשמש מקצרת את אורך החיים ל-4-5 שנים."
                  },
                  {
                    q: "האם ניתן להחליף רק את האטם בלי להחליף את כל הפלאנץ'?",
                    a: "טכנית אפשרי, אך לא מומלץ. החלפת אטם בלבד עלולה לגרום לבעיות אטימה חוזרות בגלל שחיקה של המשטח המתכתי. כדאי להחליף את כל היחידה לקבלת אטימה מושלמת ואורך חיים מקסימלי."
                  },
                  {
                    q: "מה ההבדל בין פלאנץ' נירוסטה לפלאנץ' טיטניום?",
                    a: "פלאנץ' נירוסטה הוא הסטנדרט בשוק, עמיד לקורוזיה ומחירו סביר. פלאנץ' טיטניום יקר יותר אך עמיד יותר לקורוזיה, קל יותר ובעל אורך חיים ארוך יותר. מומלץ במיוחד באזורים עם מים קשים או בקרבת הים."
                  }
                ]
              },
              {
                category: "שאלות על תהליך ההחלפה",
                questions: [
                  {
                    q: "כמה זמן לוקחת החלפת פלאנץ' מקצועית?",
                    a: "החלפה סטנדרטית אורכת בין 60-90 דקות. במקרים מורכבים (כמו פלאנץ' תקוע או גישה מוגבלת) התהליך עשוי להימשך עד 3 שעות. הזמן כולל ריקון הדוד, החלפה, ובדיקת אטימות."
                  },
                  {
                    q: "האם צריך לרוקן את כל הדוד לצורך החלפת פלאנץ'?",
                    a: "כן, חובה לרוקן את הדוד לחלוטין. ריקון חלקי עלול לגרום לנזילות ובעיות באטימה. תהליך הריקון לוקח כ-15-20 דקות בדוד ממוצע."
                  },
                  {
                    q: "מה כולל שירות החלפת פלאנץ' מקצועי?",
                    a: "השירות כולל: אבחון מקדים, ריקון הדוד, פירוק הפלאנץ' הישן, ניקוי יסודי של משטח האטימה, התקנת פלאנץ' חדש עם אטם איכותי, בדיקת אטימות, ואחריות לשנה. כולל גם בדיקת תקינות כללית של הדוד."
                  }
                ]
              },
              {
                category: "שאלות על עלויות ואחריות",
                questions: [
                  {
                    q: "איזו אחריות מקבלים על פלאנץ' חדש?",
                    a: "אנו מספקים אחריות מלאה לשנה על העבודה והחלקים. האחריות מכסה נזילות, בעיות אטימה, וכשלים בפלאנץ' או באטם. במקרה של בעיה, הטיפול הוא ללא עלות במסגרת האחריות."
                  },
                  {
                    q: "האם יש הבדל במחיר בין סוגי דודים שונים?",
                    a: "כן, המחיר משתנה לפי סוג הדוד. דוד שמש סטנדרטי הוא הפשוט ביותר. דוד חשמל או דוד משולב עשויים להיות יקרים יותר בגלל מורכבות ההחלפה והצורך בטיפול במערכת החשמל."
                  },
                  {
                    q: "האם כדאי לבצע החלפה מונעת של פלאנץ'?",
                    a: "כן, החלפה מונעת אחרי 5 שנים מומלצת מאוד. היא חוסכת כסף בטווח הארוך (מניעת נזקי רטיבות), מונעת תקלות פתאומיות, ומאפשרת לתכנן את ההחלפה בזמן נוח."
                  }
                ]
              },
              {
                category: "שאלות על תחזוקה ומניעה",
                questions: [
                  {
                    q: "איך אפשר להאריך את חיי הפלאנץ'?",
                    a: "ניתן להאריך את חיי הפלאנץ' על ידי: בדיקות תקופתיות, טיפול באבנית, שמירה על לחץ מים תקין, התקנת מרכך מים, והימנעות מחימום יתר של הדוד. תחזוקה נכונה יכולה להאריך את חיי הפלאנץ' ב-50%."
                  },
                  {
                    q: "מה הסימנים המוקדמים לבעיה בפלאנץ'?",
                    a: "הסימנים כוללים: טפטוף קל, כתמי חלודה על הברגים, ירידה בלחץ המים החמים, זמן חימום ארוך יותר, ריח לא נעים מהמים, וסימני אבנית מוגברים סביב החיבור."
                  },
                  {
                    q: "האם מומלץ להתקין מערכת התראה על נזילות?",
                    a: "כן, מומלץ מאוד. מערכת התראה על נזילות יכולה לזהות בעיות בשלב מוקדם ולמנוע נזקים משמעותיים. המערכת כוללת חיישני רטיבות והתראה לטלפון הנייד."
                  }
                ]
              }
            ].map((category, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-800">{category.category}</h3>
                <div className="space-y-4">
                  {category.questions.map((qa, i) => (
                    <div key={i} className="bg-gray-50 p-4 rounded-xl">
                      <h4 className="font-bold text-lg mb-2">{qa.q}</h4>
                      <p className="text-gray-700">{qa.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 6: אזורי שירות */}
        <section id="service-areas" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אזורי שירות החלפת פלאנץ'</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              "חיפה", "קריות", "נשר",
              "טירת כרמל", "עכו", "נהריה"
            ].map((city, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-lg">{city}</h3>
                <p className="text-gray-600">שירות מהיר תוך 30 דקות</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section id="reviews" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-center text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מה הלקוחות אומרים עלינו</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                name: "יוסי כהן",
                rating: 5,
                text: "שירות מעולה ומקצועי. הגיעו תוך 30 דקות והחליפו את הפלאנץ' במהירות ובמקצועיות."
              },
              {
                name: "מירי לוי",
                rating: 5,
                text: "מחיר הוגן ושירות אדיב. ממליצה בחום!"
              },
              {
                name: "דוד ישראלי",
                rating: 5,
                text: "עבודה נקייה ומקצועית. האינסטלטור הסביר כל שלב בתהליך."
              }
            ].map((review, index) => (
              <div key={index} className="bg-blue-50 p-4 rounded-xl">
                <div className="flex items-center mb-2">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-2">{review.text}</p>
                <p className="font-bold">{review.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
          <h2 className="text-center text-4xl md:text-5xl font-bold mb-6">צריכים החלפת פלאנץ'? צרו קשר עכשיו!</h2>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-lg mb-4">
                צוות המומחים שלנו זמין 24/7 לכל שירות החלפת פלאנץ'. התקשרו עכשיו לקבלת שירות מקצועי ומהיר!
              </p>
              <div className="flex flex-col space-y-4">
                <a href="tel:052-4516082" className="inline-flex items-center gap-2 bg-white text-blue-800 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                  <span className="text-xl">📞</span>
                  052-4516082
                </a>
                <a href="https://wa.me/972524516082" className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors">
                  <span className="text-xl">💬</span>
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <img
                src="/images/contact-plumber.jpg"
                alt="צור קשר עם אשף האינסטלציה"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
