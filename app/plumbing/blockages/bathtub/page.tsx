"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function BathtubBlockagePage() {
  // נתוני SEO
  const seoData = {
    title: "פתיחת סתימה באמבטיה | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות באמבטיה 24/7. צוות מיומן, ציוד מתקדם, הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ אחריות מלאה ✓ שירות מקצועי",
    keywords: ["פתיחת סתימה באמבטיה", "שחרור סתימה באמבטיה", "אינסטלטור מקצועי", "פתיחת סתימות", "שירות 24/7", "אינסטלטור בחיפה והקריות"],
    openGraph: {
      title: "פתיחת סתימה באמבטיה - שירות מקצועי 24/7",
      description: "שירות מקצועי לפתיחת סתימות באמבטיה. צוות מיומן, ציוד מתקדם, הגעה תוך 30 דקות",
      url: "https://ashaf-inst.co.il/plumbing/blockages/bathtub",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // נתוני Schema.org
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "פתיחת סתימה באמבטיה",
    description: "שירות מקצועי לפתיחת סתימות באמבטיה 24/7 באזור חיפה והקריות",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪",
      address: {
        "@type": "PostalAddress",
        addressLocality: "חיפה",
        addressRegion: "חיפה",
        addressCountry: "IL"
      }
    },
    areaServed: [
      {
        "@type": "City",
        name: "חיפה",
        sameAs: "https://www.google.com/maps/place/Haifa"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.google.com/maps/place/Krayot"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי פתיחת סתימות באמבטיה",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "פתיחת סתימה באמבטיה",
            description: "שירות מקצועי לפתיחת סתימות באמבטיה כולל אחריות"
          }
        }
      ]
    }
  };

  // נתוני Hero Section
  const heroData = {
    title: "פתיחת סתימה באמבטיה",
    subtitle: "שירות מקצועי 24/7 בחיפה והקריות",
    description: "צוות מקצועי, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה",
    mainImage: {
      src: "/images/bathtub-blockage.jpg",
      alt: "פתיחת סתימה באמבטיה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "פתיחת סתימות", href: "/plumbing/blockages" },
      { label: "פתיחת סתימה באמבטיה", href: "/plumbing/blockages/bathtub" }
    ]
  };

  // נתוני מומחיות
  const expertData = {
    title: "המומחים לפתיחת סתימות באמבטיה",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בידע וניסיון רב בטיפול בכל סוגי הסתימות באמבטיה",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה"
    },
    stats: [
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "clock"
      },
      {
        value: "1000+",
        label: "לקוחות מרוצים",
        icon: "users"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "star"
      }
    ],
    features: [
      {
        title: "מקצועיות",
        description: "צוות מיומן ומוסמך"
      },
      {
        title: "זמינות",
        description: "שירות 24/7 כולל שבתות וחגים"
      },
      {
        title: "אמינות",
        description: "אחריות מלאה על כל עבודה"
      }
    ]
  };

  // נתוני ניווט
  const navigationData = [
    { id: "symptoms", label: "סימנים לסתימה", href: "#symptoms" },
    { id: "causes", label: "סיבות נפוצות", href: "#causes" },
    { id: "solutions", label: "פתרונות מקצועיים", href: "#solutions" },
    { id: "comparison", label: "השוואת שיטות", href: "#comparison" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "safety", label: "מדריך בטיחות", href: "#safety" },
    { id: "prevention", label: "מניעת סתימות", href: "#prevention" },
    { id: "advantages", label: "למה לבחור בנו", href: "#advantages" },
    { id: "reviews", label: "סקירות לקוחות", href: "#reviews" },
    { id: "technical", label: "מידע טכני", href: "#technical" },
    { id: "tips", label: "טיפים מקצועיים", href: "#tips" }
  ];

  // נתוני כותרת ראשית
  const mainTitleData = {
    title: "פתיחת סתימה באמבטיה - שירות מקצועי 24/7",
    subtitle: "מומחים בפתיחת סתימות",
    description: "סובלים מסתימה באמבטיה? צוות המומחים שלנו יגיע תוך 30 דקות עם הציוד המתקדם ביותר לפתיחת הסתימה. אנחנו מציעים שירות מקצועי, אמין ומהיר עם אחריות מלאה."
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
        {/* סקשן 1: סימנים לסתימה */}
        <section id="symptoms" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">סימנים לסתימה באמבטיה</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">ניקוז איטי של המים</h3>
                  <p className="text-gray-600">המים נשארים באמבטיה זמן רב לאחר המקלחת ומתנקזים באיטיות</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">מים עומדים</h3>
                  <p className="text-gray-600">הצטברות של מים עומדים בתחתית האמבטיה שלא מתנקזים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">ריחות רעים</h3>
                  <p className="text-gray-600">ריחות לא נעימים שעולים מהניקוז של האמבטיה</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">רעשים מוזרים</h3>
                  <p className="text-gray-600">קולות בעבוע או גרגור בזמן ניקוז המים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">הצפות קטנות</h3>
                  <p className="text-gray-600">מים שעולים חזרה מהניקוז בזמן השימוש באמבטיה</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: סיבות נפוצות */}
        <section id="causes" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סיבות נפוצות לסתימות באמבטיה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">הצטברות שיער</h3>
              </div>
              <p className="text-gray-600">שיער שנתפס בניקוז הוא אחת הסיבות הנפוצות ביותר לסתימות באמבטיה. השיער מצטבר ויוצר פקק שמונע מהמים לזרום</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">סבון ושמנים</h3>
              </div>
              <p className="text-gray-600">שאריות של סבון, שמפו ומוצרי טיפוח מצטברים בצנרת ויוצרים שכבה דביקה שתופסת לכלוך</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">אבנית</h3>
              </div>
              <p className="text-gray-600">הצטברות של אבנית בצנרת מצמצמת את קוטר הצינור ומקשה על זרימת המים</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">חפצים זרים</h3>
              </div>
              <p className="text-gray-600">חפצים קטנים שנופלים לניקוז כמו צעצועים, מברשות שיניים או תכשיטים</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">צנרת ישנה</h3>
              </div>
              <p className="text-gray-600">צנרת ישנה עלולה להתפורר או להיסדק, מה שמוביל להצטברות משקעים וסתימות</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">בעיות מבניות</h3>
              </div>
              <p className="text-gray-600">בעיות בשיפוע הצנרת או חיבורים לקויים שמקשים על זרימת המים</p>
            </div>
          </div>
        </section>

        {/* סקשן 3: פתרונות מקצועיים */}
        <section id="solutions" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">פתרונות מקצועיים לסתימות באמבטיה</h2>
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <div className="absolute -inset-1">
                  <div className="w-full h-full mx-auto opacity-30 blur-lg filter bg-gradient-to-r from-blue-400 to-blue-600"></div>
                </div>
                <div className="relative bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-blue-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">פתיחת סתימות מקצועית</h3>
                  </div>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שימוש בציוד מתקדם לאיתור מיקום הסתימה</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>קפיץ מקצועי לפתיחת סתימות עמוקות</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>משאבת לחץ מים חזקה לשטיפת הצנרת</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-1">
                  <div className="w-full h-full mx-auto opacity-30 blur-lg filter bg-gradient-to-r from-green-400 to-green-600"></div>
                </div>
                <div className="relative bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-green-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">בדיקה מקיפה</h3>
                  </div>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>צילום וידאו של הצנרת לאיתור בעיות נסתרות</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת תקינות כל מערכת הניקוז</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור נזילות או בעיות נוספות</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">למה חשוב לטפל בסתימה באופן מקצועי?</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">מניעת נזק לצנרת</h4>
                    <p className="text-sm text-gray-600">טיפול לא מקצועי עלול לגרום נזק לצנרת ולהחמיר את הבעיה</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">חיסכון בזמן</h4>
                    <p className="text-sm text-gray-600">טיפול מקצועי מהיר ויעיל יותר מניסיונות עצמאיים</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">פתרון ארוך טווח</h4>
                    <p className="text-sm text-gray-600">טיפול שורש בבעיה ומניעת הישנות הסתימה</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת שיטות לפתיחת סתימות באמבטיה */}
        <section id="comparison" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת שיטות לפתיחת סתימות באמבטיה</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-6 py-4 text-right font-bold text-gray-800">שיטת טיפול</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-800">יתרונות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-800">חסרונות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-800">מתי מומלץ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-800">פומפה ידנית</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="list-disc list-inside">
                      <li>זול</li>
                      <li>זמין</li>
                      <li>קל לשימוש</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="list-disc list-inside">
                      <li>יעיל רק לסתימות קלות</li>
                      <li>עלול לגרום נזק לצנרת</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">סתימות קלות בלבד</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-800">קפיץ אינסטלציה</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="list-disc list-inside">
                      <li>יעיל לסתימות עמוקות</li>
                      <li>מגיע למקומות רחוקים</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="list-disc list-inside">
                      <li>דורש מיומנות</li>
                      <li>עלול לשרוט את הצנרת</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">סתימות עמוקות ועקשניות</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-800">לחץ מים מקצועי</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="list-disc list-inside">
                      <li>יעיל מאוד</li>
                      <li>מנקה את כל הצנרת</li>
                      <li>לא פוגע בצנרת</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="list-disc list-inside">
                      <li>יקר יותר</li>
                      <li>דורש מקצוען</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">כל סוגי הסתימות</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך חירום: מה לעשות עד הגעת האינסטלטור</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-800 mb-4">פעולות מיידיות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="p-1 bg-red-100 rounded-full">
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">הפסקת שימוש</h4>
                      <p className="text-gray-600">הימנעו משימוש באמבטיה עד לפתרון הבעיה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="p-1 bg-red-100 rounded-full">
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">סגירת ברזים</h4>
                      <p className="text-gray-600">סגרו את ברז המים הראשי במקרה של הצפה</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-yellow-800 mb-4">פעולות בסיסיות מותרות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="p-1 bg-yellow-100 rounded-full">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">ניקוי שטחי</h4>
                      <p className="text-gray-600">הסרת שיער או לכלוך נראה לעין מהניקוז</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-red-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-red-800 mb-4">אזהרות חשובות</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-1 bg-red-100 rounded-full">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">אין להשתמש בחומרים כימיים חריפים</h4>
                    <p className="text-gray-600">חומרים אלה עלולים לגרום נזק לצנרת ולסביבה</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1 bg-red-100 rounded-full">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">אין לנסות לפרק את הצנרת</h4>
                    <p className="text-gray-600">פירוק לא מקצועי עלול להחמיר את הבעיה</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך בטיחות לטיפול בסתימות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-green-800 mb-4">ציוד מגן נדרש</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">כפפות גומי</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">משקפי מגן</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">נעליים סגורות</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-800 mb-4">כללי בטיחות בסיסיים</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-600">אוורור מתאים של החדר</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-600">הרחקת ילדים מאזור העבודה</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-600">שמירה על היגיינה אישית</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-yellow-800 mb-4">טיפול בחומרים כימיים</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span className="text-gray-600">קריאת הוראות השימוש בקפידה</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span className="text-gray-600">אין לערבב חומרים שונים</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span className="text-gray-600">שמירה על מרחק בטוח מהפנים</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 4: מניעת סתימות */}
        <section id="prevention" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">כיצד למנוע סתימות באמבטיה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">טיפים למניעת סתימות</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">התקנת מסנן שיער</h4>
                    <p className="text-gray-600">שימוש במסנן שיער איכותי בניקוז האמבטיה יכול למנוע את רוב הסתימות</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">ניקוי תקופתי</h4>
                    <p className="text-gray-600">ניקוי קבוע של הניקוז והמסנן לפחות פעם בשבוע</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">שימוש נכון</h4>
                    <p className="text-gray-600">הימנעות מהשלכת חפצים או חומרים שעלולים לגרום לסתימות</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">תחזוקה מונעת מקצועית</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-500 rounded-lg text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">בדיקה תקופתית</h4>
                    <p className="text-gray-600">בדיקה מקצועית של מערכת הניקוז כל 6 חודשים</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-500 rounded-lg text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">טיפול מונע</h4>
                    <p className="text-gray-600">שטיפה מקצועית של הצנרת למניעת הצטברות משקעים</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-500 rounded-lg text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">שדרוג תשתיות</h4>
                    <p className="text-gray-600">החלפת חלקים בלויים ושדרוג מערכת הניקוז בעת הצורך</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: יתרונות השירות שלנו */}
        <section id="advantages" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:bg-blue-100 transition-all transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">זמינות 24/7</h3>
              </div>
              <p className="text-gray-600">זמינים עבורכם 24 שעות ביממה, 7 ימים בשבוע, כולל שבתות וחגים</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:bg-blue-100 transition-all transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">הגעה מהירה</h3>
              </div>
              <p className="text-gray-600">הגעה תוך 30 דקות לכל מקום בחיפה והקריות</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:bg-blue-100 transition-all transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">אחריות מלאה</h3>
              </div>
              <p className="text-gray-600">אחריות על כל עבודה שמבוצעת, כולל חלקי חילוף</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:bg-blue-100 transition-all transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">צוות מקצועי</h3>
              </div>
              <p className="text-gray-600">אינסטלטורים מוסמכים עם ניסיון רב בפתיחת סתימות</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:bg-blue-100 transition-all transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">מחירים הוגנים</h3>
              </div>
              <p className="text-gray-600">תמחור שקוף והוגן, ללא הפתעות או תוספות נסתרות</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:bg-blue-100 transition-all transform hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg">ציוד מתקדם</h3>
              </div>
              <p className="text-gray-600">שימוש בטכנולוגיה מתקדמת וציוד חדיש לפתיחת סתימות</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: סקירות לקוחות */}
        <section id="reviews" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות שלנו אומרים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600">לפני שבוע</span>
              </div>
              <p className="text-gray-600 mb-4">"הגיעו מהר, עבדו מקצועי ונקי, ופתרו את הבעיה תוך זמן קצר. ממליץ בחום!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  רמ
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">רון מזרחי</h4>
                  <p className="text-sm text-gray-600">חיפה</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600">לפני חודש</span>
              </div>
              <p className="text-gray-600 mb-4">"שירות אדיב ומקצועי. הגיעו בזמן שקבענו, הסבירו את הבעיה ופתרו אותה במהירות."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  דכ
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">דנה כהן</h4>
                  <p className="text-sm text-gray-600">קרית מוצקין</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600">לפני חודשיים</span>
              </div>
              <p className="text-gray-600 mb-4">"מחיר הוגן ושירות מעולה. טיפלו בסתימה ביסודיות ונתנו טיפים למניעת הישנות הבעיה."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  אל
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">אבי לוי</h4>
                  <p className="text-sm text-gray-600">קרית ביאליק</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מידע טכני */}
        <section id="technical" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מידע טכני על מערכת הניקוז באמבטיה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">מבנה מערכת הניקוז</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">מלכודת ריח (סיפון)</h4>
                    <p className="text-gray-600">חלק חיוני המונע חדירת ריחות רעים מהביוב</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">צנרת ניקוז</h4>
                    <p className="text-gray-600">צינורות בקוטר 2-4 אינץ' המובילים את המים למערכת הביוב</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">אוורור</h4>
                    <p className="text-gray-600">מערכת אוורור המאפשרת זרימה תקינה ומונעת ואקום</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">נתונים חשובים</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">קוטר צנרת</h4>
                  <p className="text-gray-600">2-4 אינץ'</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">שיפוע מומלץ</h4>
                  <p className="text-gray-600">1/4 אינץ' לרגל</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">קצב זרימה</h4>
                  <p className="text-gray-600">20-30 ליטר/דקה</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">אורך חיים</h4>
                  <p className="text-gray-600">20-30 שנה</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: טיפים מקצועיים */}
        <section id="tips" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים מקצועיים לתחזוקת האמבטיה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">ניקוי שוטף</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">ניקוי שבועי של מסנן השיער</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">שטיפה במים חמים אחת לשבוע</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">הסרת שיער ולכלוך נראה לעין</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">תחזוקה מונעת</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">בדיקת תקינות הסיפון כל חודש</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">ניקוי מקצועי כל חצי שנה</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">בדיקת אטימות חיבורים</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">מה להימנע ממנו</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-gray-600">שימוש בחומרים כימיים חריפים</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-gray-600">השלכת חפצים לניקוז</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-gray-600">התעלמות מבעיות קטנות</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}