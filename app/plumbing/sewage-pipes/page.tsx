"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function SewagePipesPage() {
  // SEO Data
  const seoData = {
    title: "תיקון צנרת ביוב | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לתיקון צנרת ביוב, פתיחת סתימות, החלפת צנרת ביוב ופתרונות מתקדמים. זמינות 24/7, מחירים הוגנים ושירות מהיר באזור חיפה והקריות. התקשרו עכשיו!",
    keywords: "תיקון צנרת ביוב, החלפת צנרת ביוב, שירותי ביוב, פתיחת סתימות ביוב, תיקון צנרת ביוב, החלפת צנרת ביוב, שירותי ביוב, פתיחת סתימות ביוב, תיקון נזילות ביוב, שיקום צנרת ביוב, צנרת ביוב בחיפה, צנרת ביוב בקריות, צנרת ביוב בנהריה, צנרת ביוב בעכו, צנרת ביוב ביוקנעם, צנרת ביוב בנשר, צנרת ביוב בטבעון, צנרת ביוב ברמת ישי, צנרת ביוב בכרמיאל, צנרת ביוב בטירת הכרמל, צנרת ביוב במעלות, צנרת ביוב בשלומי, צנרת ביוב בנוף הגליל, צנרת ביוב בעתלית, תיקון נזילות ביוב, שיקום צנרת ביוב",
    ogTitle: "תיקון צנרת ביוב - שירות מקצועי ואמין 24/7",
    ogUrl: "https://ashaf-d.com/plumbing/sewage-pipes",
    ogDescription: "שירות מקצועי לתיקון צנרת ביוב עם אחריות מלאה. צוות מיומן, ציוד מתקדם ומחירים הוגנים. זמינים 24/7 לכל קריאה.",
    ogImage: "/images/sewage-repair-hero.jpg"
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "תיקון צנרת ביוב",
    "description": "שירות מקצועי לתיקון צנרת ביוב, כולל פתיחת סתימות, החלפת צנרת ופתרונות מתקדמים",
    "provider": {
      "@type": "LocalBusiness",
      "name": "אשף האינסטלציה",
      "image": "/images/logo.png",
      "telephone": "052-4516082",
      "priceRange": "₪₪₪",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "חיפה",
        "addressRegion": "חיפה",
        "addressCountry": "IL"
      }
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "חיפה",
        "sameAs": "https://www.google.com/maps/place/חיפה"
      },
      {
        "@type": "City",
        "name": "קריות",
        "sameAs": "https://www.google.com/maps/place/קריות"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי תיקון צנרת ביוב",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "תיקון צנרת ביוב",
            "description": "שירות מקצועי לתיקון כל סוגי צנרת הביוב"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "פתיחת סתימות ביוב",
            "description": "טיפול מהיר ויעיל בסתימות ביוב קשות"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "180",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "תיקון צנרת ביוב מקצועי",
    subtitle: "שירות 24/7 בפריסה ארצית",
    description: "צוות המומחים שלנו מספק פתרונות מקצועיים לכל בעיות צנרת הביוב, כולל תיקונים, החלפות ושדרוגים. עם ציוד מתקדם וניסיון רב, אנחנו מבטיחים פתרון מהיר ואיכותי.",
    mainImage: {
      src: "/images/sewage-repair-hero.jpg",
      alt: "תיקון צנרת ביוב מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "תיקון צנרת ביוב", href: "/plumbing/sewage-pipes" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לתיקון צנרת ביוב",
    subtitle: "שירות מקצועי ואמין",
    description: "הצוות שלנו מצויד בטכנולוגיה המתקדמת ביותר לאיתור ותיקון בעיות בצנרת הביוב",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן צנרת ביוב"
    },
    stats: [
      { value: "15+", label: "שנות ניסיון", icon: "🏆" },
      { value: "24/7", label: "זמינות", icon: "⏰" },
      { value: "100%", label: "שביעות רצון", icon: "⭐" }
    ],
    features: [
      { title: "ציוד מתקדם", description: "שימוש בטכנולוגיה חדישה" },
      { title: "צוות מקצועי", description: "אנשי מקצוע מוסמכים" }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "about", label: "אודות השירות", href: "#about" },
    { id: "troubleshooting", label: "זיהוי בעיות", href: "#troubleshooting" },
    { id: "technologies", label: "טכנולוגיות חדשניות", href: "#technologies" },
    { id: "materials", label: "השוואת חומרים", href: "#materials" },
    { id: "seasonal-maintenance", label: "תחזוקה עונתית", href: "#seasonal-maintenance" },
    { id: "services", label: "השירותים שלנו", href: "#services" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "pricing", label: "מחירים", href: "#pricing" },
    { id: "gallery", label: "גלריה", href: "#gallery" },
    { id: "testimonials", label: "המלצות", href: "#testimonials" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "safety", label: "הנחיות בטיחות", href: "#safety" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתרונות מקצועיים לצנרת ביוב",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים פתרונות מקיפים לכל בעיות צנרת הביוב, מתיקונים קטנים ועד החלפת מערכות שלמות. הצוות המקצועי שלנו מצויד בידע, בניסיון ובטכנולוגיה המתקדמת ביותר כדי להבטיח תוצאות מושלמות."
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
      <div className="space-y-12 md:space-y-24">
        {/* סקשן 1: מידע כללי על שירותי תיקון צנרת ביוב */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שירותי תיקון צנרת ביוב מקצועיים</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                אנו מתמחים בתיקון כל סוגי צנרת הביוב, החל מצינורות ביתיים ועד מערכות ביוב מורכבות. הצוות המקצועי שלנו מצויד בכלים המתקדמים ביותר ובידע הנדרש כדי לטפל בכל בעיה באופן יסודי ומקצועי.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">יתרונות השירות שלנו</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="text-blue-600">✓</span>
                      <span>זמינות 24/7 לקריאות חירום</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-600">✓</span>
                      <span>צוות מקצועי ומנוסה</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-600">✓</span>
                      <span>ציוד מתקדם לאיתור ותיקון</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-600">✓</span>
                      <span>אחריות מלאה על כל עבודה</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">למה לבחור בנו?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="text-green-600">✓</span>
                      <span>15+ שנות ניסיון בענף</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-600">✓</span>
                      <span>מחירים הוגנים ושקופים</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-600">✓</span>
                      <span>שירות מהיר ומקצועי</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-600">✓</span>
                      <span>המלצות מלקוחות מרוצים</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך לזיהוי בעיות בצנרת ביוב */}
        <section id="troubleshooting" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך לזיהוי בעיות בצנרת ביוב</h2>
            <div className="space-y-8">
              <p className="text-gray-700 leading-relaxed">
                זיהוי מוקדם של בעיות בצנרת הביוב יכול לחסוך זמן, כסף ונזקים מיותרים. להלן המדריך המקיף שלנו לזיהוי הסימנים המעידים על בעיות בצנרת הביוב:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "ריחות רעים",
                    description: "ריח ביוב חזק שעולה מהכיורים, האסלות או נקודות הניקוז",
                    signs: [
                      "ריח מתמשך שלא נעלם",
                      "ריח שמתחזק בשעות מסוימות",
                      "ריח שמגיע ממספר נקודות במקביל"
                    ],
                    solution: "בדיקת אטימות ותקינות של צנרת הביוב"
                  },
                  {
                    title: "ניקוז איטי",
                    description: "מים שמתנקזים לאט או נשארים עומדים בכיור",
                    signs: [
                      "בועות אוויר בזמן הניקוז",
                      "רעשי גרגור מהצנרת",
                      "מים שחוזרים לכיור"
                    ],
                    solution: "פתיחת סתימות ובדיקת תקינות הצנרת"
                  },
                  {
                    title: "רטיבות וסימני נזילה",
                    description: "סימני רטיבות על הקירות או הרצפה",
                    signs: [
                      "כתמי רטיבות על הקירות",
                      "התקלפות צבע או טיח",
                      "עובש או פטריות"
                    ],
                    solution: "איתור נזילות ותיקון מיידי"
                  },
                  {
                    title: "רעשים חריגים",
                    description: "קולות גרגור או בעבוע מהצנרת",
                    signs: [
                      "רעשי גרגור בזמן הורדת מים",
                      "רעשי פיצוץ או נקישות",
                      "רעשי זרימה חזקים"
                    ],
                    solution: "בדיקת אוורור ותקינות הצנרת"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                    <div className="flex items-start gap-4">
                      <div className="bg-red-100 p-3 rounded-lg">
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-600 mb-4">{item.description}</p>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900">סימנים לזיהוי:</h4>
                          <ul className="list-disc list-inside text-gray-600 space-y-1">
                            {item.signs.map((sign, i) => (
                              <li key={i}>{sign}</li>
                            ))}
                          </ul>
                          <div className="mt-4">
                            <span className="font-semibold text-gray-900">הפתרון המומלץ: </span>
                            <span className="text-gray-600">{item.solution}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-50 rounded-xl p-6 mt-8">
                <h3 className="text-xl font-semibold mb-4 text-yellow-800">טיפ חשוב!</h3>
                <p className="text-yellow-800">
                  אם זיהיתם אחד או יותר מהסימנים הללו, מומלץ ליצור קשר עם איש מקצוע בהקדם. טיפול מוקדם יכול למנוע נזקים חמורים יותר ועלויות גבוהות בעתיד.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: טכנולוגיות חדשניות בתחום תיקון צנרת ביוב */}
        <section id="technologies" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">טכנולוגיות חדשניות בתיקון צנרת ביוב</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              אנו משתמשים בטכנולוגיות המתקדמות ביותר בתחום תיקון צנרת הביוב, המאפשרות לנו לספק פתרונות יעילים ומדויקים יותר:
            </p>

            <div className="grid gap-8">
              {[
                {
                  title: "מצלמת וידאו לצנרת",
                  description: "טכנולוגיה מתקדמת המאפשרת צילום פנים הצנרת בזמן אמת",
                  features: [
                    "איתור מדויק של בעיות בצנרת",
                    "תיעוד מצב הצנרת לפני ואחרי הטיפול",
                    "זיהוי סדקים, שברים וחסימות"
                  ],
                  icon: "📹"
                },
                {
                  title: "שרוול צנרת חכם",
                  description: "שיטה חדשנית לתיקון צנרת ללא חפירה וללא הרס",
                  features: [
                    "תיקון צנרת ללא צורך בפתיחת קירות",
                    "חיסכון משמעותי בזמן ובעלויות",
                    "אורך חיים של עשרות שנים"
                  ],
                  icon: "🔧"
                },
                {
                  title: "ציוד רובוטי מתקדם",
                  description: "רובוטים מיוחדים לניקוי וטיפול בצנרת",
                  features: [
                    "ניקוי יסודי של הצנרת",
                    "הגעה למקומות קשים לגישה",
                    "טיפול מדויק ויעיל"
                  ],
                  icon: "🤖"
                },
                {
                  title: "מערכת איתור דיגיטלית",
                  description: "מערכת ממוחשבת לאיתור מדויק של בעיות בצנרת",
                  features: [
                    "מיפוי תלת-ממדי של מערכת הביוב",
                    "איתור מדויק של נזילות ובעיות",
                    "תכנון מדויק של עבודות התיקון"
                  ],
                  icon: "🔍"
                }
              ].map((tech, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="flex items-start gap-6">
                    <div className="text-4xl">{tech.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{tech.title}</h3>
                      <p className="text-gray-600 mb-4">{tech.description}</p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-900">יתרונות עיקריים:</h4>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                          {tech.features.map((feature, i) => (
                            <li key={i}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 rounded-xl p-6 mt-8">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">למה חשוב להשתמש בטכנולוגיה מתקדמת?</h3>
              <ul className="space-y-3 text-blue-800">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור מדויק יותר של הבעיה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיסכון בזמן ובעלויות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>פתרונות ארוכי טווח</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת חומרים */}
        <section id="materials" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך השוואת חומרים בצנרת ביוב</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              בחירת החומר הנכון לצנרת הביוב היא קריטית להבטחת עמידות ואורך חיים מקסימלי. להלן השוואה מקיפה של החומרים הנפוצים:
            </p>

            <div className="space-y-8">
              {/* טבלת השוואה */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-lg">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-right">סוג החומר</th>
                      <th className="px-6 py-4 text-right">יתרונות</th>
                      <th className="px-6 py-4 text-right">חסרונות</th>
                      <th className="px-6 py-4 text-right">אורך חיים משוער</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      {
                        material: "PVC",
                        advantages: ["מחיר נוח", "קל להתקנה", "עמיד לכימיקלים"],
                        disadvantages: ["רגיש לקרינת UV", "פחות גמיש"],
                        lifespan: "30-40 שנים"
                      },
                      {
                        material: "HDPE",
                        advantages: ["גמיש ועמיד", "עמיד לטמפרטורות קיצוניות", "חזק במיוחד"],
                        disadvantages: ["יקר יותר", "דורש ציוד התקנה מיוחד"],
                        lifespan: "50-100 שנים"
                      },
                      {
                        material: "יציקת ברזל",
                        advantages: ["חזק מאוד", "עמיד לאש", "אורך חיים ארוך"],
                        disadvantages: ["כבד", "יקר", "מועד לקורוזיה"],
                        lifespan: "75-100 שנים"
                      },
                      {
                        material: "PP (פוליפרופילן)",
                        advantages: ["עמיד לחום גבוה", "ידידותי לסביבה", "קל משקל"],
                        disadvantages: ["רגיש לקרינת UV", "פחות נפוץ"],
                        lifespan: "40-50 שנים"
                      }
                    ].map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <span className="font-semibold">{item.material}</span>
                        </td>
                        <td className="px-6 py-4">
                          <ul className="list-disc list-inside">
                            {item.advantages.map((adv, i) => (
                              <li key={i} className="text-gray-600">{adv}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="px-6 py-4">
                          <ul className="list-disc list-inside">
                            {item.disadvantages.map((dis, i) => (
                              <li key={i} className="text-gray-600">{dis}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="font-medium text-blue-600">{item.lifespan}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* מידע נוסף על בחירת חומרים */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">גורמים לבחירת החומר המתאים</h3>
                  <ul className="space-y-3">
                    {[
                      "תנאי הסביבה והאקלים",
                      "סוג הקרקע ותנאי התקנה",
                      "תקציב הפרויקט",
                      "דרישות תחזוקה",
                      "תקנים ודרישות חוק"
                    ].map((factor, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">המלצות מקצועיות</h3>
                  <ul className="space-y-3">
                    {[
                      "התייעצות עם איש מקצוע מוסמך",
                      "בדיקת תקינה ואישורים",
                      "התחשבות בתנאי השטח",
                      "תכנון לטווח ארוך",
                      "שקלול עלות מול תועלת"
                    ].map((tip, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* טיפ חשוב */}
              <div className="bg-yellow-50 rounded-xl p-6 mt-8">
                <h3 className="text-xl font-semibold mb-4 text-yellow-800">טיפ מקצועי!</h3>
                <p className="text-yellow-800">
                  חשוב לזכור שבחירת החומר המתאים היא רק חלק מהפתרון. התקנה מקצועית ותחזוקה נכונה הן קריטיות להבטחת אורך חיים מקסימלי של מערכת הביוב.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה עונתי */}
        <section id="seasonal-maintenance" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך תחזוקה עונתי לצנרת ביוב</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              תחזוקה נכונה של מערכת הביוב משתנה בהתאם לעונות השנה. להלן המדריך המקיף שלנו לטיפול בצנרת הביוב בכל עונה:
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  season: "חורף",
                  icon: "❄️",
                  color: "blue",
                  tasks: [
                    "בדיקת אטימות הצנרת לפני הגשמים",
                    "ניקוי מרזבים ותעלות ניקוז",
                    "בידוד צנרת חיצונית מפני קור",
                    "בדיקת תקינות מכסי ביוב"
                  ],
                  tips: [
                    "הימנעו משפיכת שמן חם לכיור - הוא מתקשה בקור",
                    "בדקו את שיפועי הניקוז סביב הבית",
                    "הכינו מספר טלפון של אינסטלטור לחירום"
                  ]
                },
                {
                  season: "אביב",
                  icon: "🌸",
                  color: "pink",
                  tasks: [
                    "ניקוי יסודי של כל מערכת הביוב",
                    "בדיקת נזקי חורף אפשריים",
                    "טיפול בצמחייה שחודרת לצנרת",
                    "שטיפת קווים מונעת"
                  ],
                  tips: [
                    "שימו לב לריחות חריגים אחרי החורף",
                    "בדקו סימני רטיבות או עובש",
                    "נקו מסננים בכיורים"
                  ]
                },
                {
                  season: "קיץ",
                  icon: "☀️",
                  color: "yellow",
                  tasks: [
                    "בדיקת התפשטות צנרת בחום",
                    "טיפול במזיקים ומכרסמים",
                    "ניקוי וחיטוי צנרת",
                    "בדיקת אוורור מערכת הביוב"
                  ],
                  tips: [
                    "הימנעו מהשלכת שאריות מזון לכיור",
                    "שימו לב לשינויים בלחץ המים",
                    "בדקו תקינות מזגנים וניקוזם"
                  ]
                },
                {
                  season: "סתיו",
                  icon: "🍂",
                  color: "orange",
                  tasks: [
                    "הכנת המערכת לחורף",
                    "ניקוי מעלים ולכלוך",
                    "בדיקת שיפועי ניקוז",
                    "איטום וחיזוק חיבורים"
                  ],
                  tips: [
                    "נקו תעלות ניקוז מעלים",
                    "בדקו את מצב האיטום",
                    "הכינו ציוד לחירום לחורף"
                  ]
                }
              ].map((season) => (
                <div key={season.season} className={`bg-${season.color}-50 rounded-xl p-6 shadow-md`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{season.icon}</span>
                    <h3 className="text-2xl font-semibold">{season.season}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">משימות תחזוקה:</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {season.tasks.map((task, index) => (
                          <li key={index}>{task}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">טיפים חשובים:</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {season.tips.map((tip, index) => (
                          <li key={index}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* מידע נוסף */}
            <div className="mt-8 space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4">ציוד מומלץ לתחזוקה ביתית</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    {
                      category: "כלי עבודה בסיסיים",
                      items: ["פומפה ידנית", "מברג ארוך", "מפתח צינורות", "כפפות עבודה"]
                    },
                    {
                      category: "חומרי ניקוי",
                      items: ["חומר לפתיחת סתימות", "חומר חיטוי", "מנקה מסננים", "סודה קאוסטית"]
                    },
                    {
                      category: "ציוד חירום",
                      items: ["פנס", "דלי", "סרט איטום", "מגבים"]
                    }
                  ].map((category, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-900 mb-2">{category.category}</h4>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {category.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4 text-yellow-800">טיפים כלליים לתחזוקה שוטפת</h3>
                <ul className="space-y-3 text-yellow-800">
                  {[
                    "בצעו בדיקה ויזואלית של הצנרת אחת לחודש",
                    "אל תתעלמו מרעשים או ריחות חריגים",
                    "תעדו את כל הטיפולים והתיקונים שבוצעו",
                    "שמרו על קשר עם אנשי מקצוע אמינים",
                    "הקפידו על ניקיון מסננים באופן קבוע"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים מובילים */}
        <section id="services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">השירותים שלנו</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "תיקון צנרת ביוב",
                  description: "תיקון מקצועי של כל סוגי צנרת הביוב, כולל איתור נזילות ותיקון סדקים",
                  icon: "🔧"
                },
                {
                  title: "החלפת צנרת ביוב",
                  description: "החלפה מלאה של צנרת ביוב ישנה או פגומה בצנרת חדשה ואיכותית",
                  icon: "🛠️"
                },
                {
                  title: "פתיחת סתימות",
                  description: "טיפול מהיר ויעיל בסתימות ביוב קשות באמצעות ציוד מתקדם",
                  icon: "💧"
                },
                {
                  title: "שטיפת קווים",
                  description: "ניקוי מקיף של מערכת הביוב למניעת סתימות עתידיות",
                  icon: "🚿"
                }
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">תהליך העבודה שלנו</h2>
            <div className="space-y-8">
              {[
                {
                  step: 1,
                  title: "אבחון ראשוני",
                  description: "ביצוע בדיקה מקיפה של מערכת הביוב לאיתור הבעיה המדויקת"
                },
                {
                  step: 2,
                  title: "הצעת פתרון",
                  description: "מתן הצעת מחיר מפורטת והסבר על הפתרון המומלץ"
                },
                {
                  step: 3,
                  title: "ביצוע העבודה",
                  description: "תיקון מקצועי תוך שימוש בציוד מתקדם וחומרים איכותיים"
                },
                {
                  step: 4,
                  title: "בדיקה סופית",
                  description: "ביצוע בדיקות איכות ומתן אחריות על העבודה"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 4: מחירון */}
        <section id="pricing" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מחירון שירותים</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  service: "פתיחת סתימה בסיסית",
                  price: "החל מ-250 ₪",
                  details: "כולל פתיחת סתימות קלות בכיורים ואסלות"
                },
                {
                  service: "טיפול בסתימה מורכבת",
                  price: "החל מ-450 ₪",
                  details: "כולל שימוש בציוד מתקדם לפתיחת סתימות קשות"
                },
                {
                  service: "החלפת צנרת ביוב",
                  price: "לפי הערכה",
                  details: "המחיר נקבע לאחר בדיקה בשטח"
                },
                {
                  service: "שטיפת קווים",
                  price: "החל מ-350 ₪",
                  details: "ניקוי מקיף של מערכת הביוב"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-semibold mb-2">{item.service}</h3>
                  <div className="text-2xl text-blue-600 font-bold mb-2">{item.price}</div>
                  <p className="text-gray-600">{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 5: גלריית עבודות */}
        <section id="gallery" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">גלריית עבודות</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="aspect-square relative rounded-lg overflow-hidden">
                  <img
                    src={`/images/gallery-${item}.jpg`}
                    alt={`תמונה ${item} של עבודות תיקון צנרת ביוב`}
                    className="object-cover w-full h-full hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 6: המלצות לקוחות */}
        <section id="testimonials" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מה הלקוחות אומרים עלינו</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  name: "יוסי כהן",
                  rating: 5,
                  text: "שירות מעולה ומקצועי. הגיעו מהר וטיפלו בבעיה ביסודיות."
                },
                {
                  name: "רחל לוי",
                  rating: 5,
                  text: "מחיר הוגן ושירות אדיב. ממליצה בחום!"
                },
                {
                  name: "דוד שמעוני",
                  rating: 5,
                  text: "עבודה נקייה ומקצועית. פתרו את הבעיה במהירות."
                },
                {
                  name: "מירי אברהם",
                  rating: 5,
                  text: "שירות אמין ומקצועי. תענוג לעבוד איתם."
                }
              ].map((review, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">{review.text}</p>
                  <div className="font-semibold">{review.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 7: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שאלות נפוצות</h2>
            <div className="space-y-6">
              {[
                {
                  question: "כמה זמן לוקח תיקון צנרת ביוב?",
                  answer: "משך העבודה תלוי בסוג הבעיה. תיקונים פשוטים יכולים להימשך שעה-שעתיים, בעוד שהחלפת צנרת מלאה עשויה להימשך מספר ימים."
                },
                {
                  question: "האם אתם נותנים אחריות על העבודה?",
                  answer: "כן, אנחנו מעניקים אחריות מלאה על כל עבודה שאנחנו מבצעים."
                },
                {
                  question: "מה עושים במקרה של סתימת ביוב דחופה?",
                  answer: "אנחנו זמינים 24/7 לקריאות חירום. התקשרו אלינו ונגיע במהירות לטפל בבעיה."
                },
                {
                  question: "האם אתם משתמשים בחומרים ידידותיים לסביבה?",
                  answer: "כן, אנחנו משתמשים בחומרים איכותיים וידידותיים לסביבה בכל העבודות שלנו."
                }
              ].map((item, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h3 className="text-xl font-semibold mb-2">{item.question}</h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן חדש: הנחיות בטיחות */}
        <section id="safety" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">הנחיות בטיחות בטיפול בצנרת ביוב</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              בטיחות היא הערך העליון בכל הקשור לטיפול בצנרת ביוב. להלן מדריך מקיף להתנהלות בטוחה במצבי חירום ובשגרה:
            </p>

            {/* מצבי חירום */}
            <div className="bg-red-100 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-red-800 mb-4">מצבי חירום - פעולות מיידיות</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "הצפת ביוב",
                    steps: [
                      "סגרו מיד את ברז המים הראשי",
                      "הרחיקו ילדים ובעלי חיים מהאזור",
                      "אווררו את המקום",
                      "התקשרו לשירות חירום 24/7"
                    ]
                  },
                  {
                    title: "ריח ביוב חזק",
                    steps: [
                      "פנו את המקום מאנשים",
                      "פתחו חלונות לאוורור",
                      "אל תדליקו אש או מתגים חשמליים",
                      "הזמינו איש מקצוע בדחיפות"
                    ]
                  }
                ].map((emergency, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-md">
                    <h4 className="text-lg font-semibold text-red-700 mb-3">{emergency.title}</h4>
                    <ul className="space-y-2">
                      {emergency.steps.map((step, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-700">
                          <span className="text-red-600 font-bold">⚠️</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* ציוד מגן */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-8">
              <h3 className="text-xl font-semibold mb-4">ציוד מגן חובה</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    category: "הגנה אישית",
                    items: [
                      "כפפות גומי עמידות",
                      "משקפי מגן",
                      "מסכת נשימה",
                      "נעלי עבודה סגורות"
                    ],
                    icon: "👷‍♂️"
                  },
                  {
                    category: "ציוד בטיחות",
                    items: [
                      "פנס חירום",
                      "ערכת עזרה ראשונה",
                      "מטף כיבוי אש",
                      "חומר חיטוי"
                    ],
                    icon: "🔦"
                  },
                  {
                    category: "כלי עבודה בטיחותיים",
                    items: [
                      "כלים מבודדים",
                      "סרטי סימון",
                      "שלטי אזהרה",
                      "ציוד איוורור"
                    ],
                    icon: "🛠️"
                  }
                ].map((category, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{category.icon}</span>
                      <h4 className="font-semibold">{category.category}</h4>
                    </div>
                    <ul className="space-y-2">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600">
                          <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* כללי בטיחות */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-4">כללי בטיחות חשובים</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "לפני תחילת העבודה",
                    rules: [
                      "בדקו שיש אוורור מספק",
                      "ודאו שכל ציוד המגן זמין",
                      "סמנו את אזור העבודה",
                      "הכינו ציוד חירום בהישג יד"
                    ]
                  },
                  {
                    title: "במהלך העבודה",
                    rules: [
                      "אל תעבדו לבד",
                      "הימנעו ממגע ישיר עם שפכים",
                      "שמרו על היגיינה קפדנית",
                      "דווחו מיד על כל תקלה"
                    ]
                  },
                  {
                    title: "בעבודה עם כימיקלים",
                    rules: [
                      "קראו את הוראות היצרן",
                      "אל תערבבו חומרים",
                      "השתמשו בכפפות מתאימות",
                      "שמרו על אוורור מתאים"
                    ]
                  },
                  {
                    title: "אחרי העבודה",
                    rules: [
                      "נקו וחטאו את כל הציוד",
                      "רחצו ידיים ביסודיות",
                      "פנו פסולת באופן בטוח",
                      "תעדו את העבודה שבוצעה"
                    ]
                  }
                ].map((section, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">{section.title}</h4>
                    <ul className="space-y-2">
                      {section.rules.map((rule, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* אזהרה חשובה */}
            <div className="bg-yellow-50 rounded-xl p-6 mt-8">
              <h3 className="text-xl font-semibold mb-4 text-yellow-800">⚠️ אזהרה חשובה</h3>
              <p className="text-yellow-800">
                במקרה של ספק או חוסר ביטחון, אל תסתכנו! צרו קשר עם אנשי מקצוע מוסמכים. בטיחות היא תמיד השיקול הראשון במעלה.
              </p>
            </div>
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">צור קשר</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">פרטי התקשרות</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:052-4516082" className="hover:text-blue-600">052-4516082</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:info@plumber.co.il" className="hover:text-blue-600">info@plumber.co.il</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>חיפה והקריות</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">שעות פעילות</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>ימים א'-ה'</span>
                    <span>08:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>יום ו'</span>
                    <span>08:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between text-blue-600 font-semibold">
                    <span>שירות חירום</span>
                    <span>24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
