"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function ToiletBlockagePage() {
  // SEO Data
  const seoData = {
    title: "פתיחת סתימה באסלה | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות באסלה ✓ זמינות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ צוות מקצועי ומנוסה ✓ ציוד מתקדם ✓ אחריות מלאה",
    keywords: ["פתיחת סתימה באסלה", "שחרור סתימה בשירותים", "אינסטלטור מקצועי", "פתיחת סתימות", "תיקון אסלה סתומה", "שירותי אינסטלציה", "אינסטלטור 24/7"],
    ogTitle: "פתיחת סתימה באסלה - שירות מקצועי 24/7",
    ogDescription: "שירות מקצועי לפתיחת סתימות באסלה. הגעה מהירה, מחיר הוגן ואחריות מלאה על העבודה. התקשרו עכשיו!",
    ogImage: "/images/toilet-blockage-service.jpg",
    openGraph: {
      title: "פתיחת סתימה באסלה - שירות מקצועי 24/7",
      description: "שירות מקצועי לפתיחת סתימות באסלה. הגעה מהירה, מחיר הוגן ואחריות מלאה על העבודה. התקשרו עכשיו!",
      url: "https://ashaf-inst.co.il/plumbing/blockages/toilet",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "פתיחת סתימה באסלה",
    description: "שירות מקצועי לפתיחת סתימות באסלה הכולל אבחון מהיר, טיפול יסודי ומתן פתרונות מונעים",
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
      name: "שירותי פתיחת סתימות באסלה",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "פתיחת סתימה באסלה - שירות בסיסי",
            description: "טיפול מהיר בסתימות קלות באסלה כולל שימוש בציוד מקצועי"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "טיפול בסתימות קשות",
            description: "פתיחת סתימות עמוקות וקשות באסלה באמצעות ציוד מתקדם"
          }
        }
      ]
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "195",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "פתיחת סתימה באסלה",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות מקצועי ומיומן עם ניסיון רב בפתיחת סתימות באסלה. אנחנו מגיעים אליכם תוך 30 דקות עם כל הציוד הנדרש לפתרון מהיר ויסודי של הבעיה.",
    mainImage: {
      src: "/images/toilet-blockage-hero.jpg",
      alt: "שירות פתיחת סתימות באסלה מקצועי"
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
        label: "פתיחת סתימות",
        href: "/plumbing/blockages"
      },
      {
        label: "פתיחת סתימה באסלה",
        href: "/plumbing/blockages/toilet"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לפתיחת סתימות באסלה",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בידע, בניסיון ובטכנולוגיה המתקדמת ביותר לטיפול בכל סוגי הסתימות באסלה",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה בפתיחת סתימות"
    },
    stats: [
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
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
        title: "אבחון מקצועי",
        description: "זיהוי מדויק של מקור הסתימה"
      },
      {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיה חדישה"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "symptoms",
      label: "סימנים לסתימה",
      href: "#symptoms"
    },
    {
      id: "blockage-types",
      label: "סוגי סתימות",
      href: "#blockage-types"
    },
    {
      id: "treatment-comparison",
      label: "השוואת שיטות טיפול",
      href: "#treatment-comparison"
    },
    {
      id: "myths-facts",
      label: "מיתוסים ועובדות",
      href: "#myths-facts"
    },
    {
      id: "solutions",
      label: "פתרונות מקצועיים",
      href: "#solutions"
    },
    {
      id: "prevention",
      label: "מניעת סתימות",
      href: "#prevention"
    },
    {
      id: "emergency-guide",
      label: "מדריך חירום",
      href: "#emergency-guide"
    },
    {
      id: "plumber-selection",
      label: "בחירת אינסטלטור",
      href: "#plumber-selection"
    },
    {
      id: "pricing-comparison",
      label: "השוואת מחירים",
      href: "#pricing-comparison"
    },
    {
      id: "toilet-types",
      label: "סוגי אסלות",
      href: "#toilet-types"
    },
    {
      id: "business-guide",
      label: "מדריך עסקי",
      href: "#business-guide"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירות מקצועי לפתיחת סתימות באסלה",
    subtitle: "פתרון מהיר ויסודי לכל סוגי הסתימות",
    description: "אנחנו מספקים שירות מקצועי ומהיר לפתיחת סתימות באסלה, תוך שימוש בציוד המתקדם ביותר ובשיטות העבודה היעילות ביותר. הצוות שלנו מגיע אליכם תוך 30 דקות עם כל הציוד הנדרש לפתרון הבעיה."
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
      {/* Main Content Sections */}
      <div className="space-y-12 md:space-y-16">
        {/* סימנים לסתימה באסלה */}
        <section id="symptoms" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">סימנים לסתימה באסלה</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">מים עולים לאט</h3>
                  <p className="text-gray-600">המים באסלה עולים לאט או לא יורדים בכלל בזמן ההדחה</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">בעיות בהדחה</h3>
                  <p className="text-gray-600">ההדחה לא מתבצעת כראוי או נדרשות מספר הדחות</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">רעשים מוזרים</h3>
                  <p className="text-gray-600">קולות בולבול או גרגור בזמן השימוש באסלה</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">ריחות רעים</h3>
                  <p className="text-gray-600">ריחות ביוב או ריחות לא נעימים מהאסלה</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סוגי סתימות נפוצות באסלה */}
        <section id="blockage-types" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            סוגי סתימות נפוצות באסלה
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">סתימה שטחית</h3>
              </div>
              <p className="text-gray-600 mb-4">סתימה הנגרמת מהצטברות נייר טואלט או חפצים קטנים. קלה יחסית לטיפול.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>זמן טיפול: 15-30 דקות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>דורש: ציוד בסיסי</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-yellow-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">סתימה עמוקה</h3>
              </div>
              <p className="text-gray-600 mb-4">סתימה בצנרת העמוקה, לרוב נגרמת מהצטברות משקעים לאורך זמן.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-yellow-500">•</span>
                  <span>זמן טיפול: 30-60 דקות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-yellow-500">•</span>
                  <span>דורש: ציוד מקצועי</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">סתימה מורכבת</h3>
              </div>
              <p className="text-gray-600 mb-4">סתימה הכוללת חפצים זרים או בעיות מבניות בצנרת.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-red-500">•</span>
                  <span>זמן טיפול: 60+ דקות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">•</span>
                  <span>דורש: ציוד מתקדם</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* השוואת שיטות טיפול */}
        <section id="treatment-comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות טיפול
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right font-bold text-gray-900 border-b">שיטת טיפול</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">יעילות</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">זמן טיפול</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">מתאים במיוחד ל</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">
                    <div className="font-bold text-blue-600">קפיץ אינסטלציה</div>
                    <div className="text-sm text-gray-600">פתיחה מכנית של הסתימה</div>
                  </td>
                  <td className="p-4 border-b">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-gray-300">★</span>
                    </div>
                  </td>
                  <td className="p-4 border-b">30-45 דקות</td>
                  <td className="p-4 border-b">סתימות עמוקות ועקשניות</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">
                    <div className="font-bold text-blue-600">לחץ מים מקצועי</div>
                    <div className="text-sm text-gray-600">שטיפה בלחץ גבוה</div>
                  </td>
                  <td className="p-4 border-b">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                  <td className="p-4 border-b">15-30 דקות</td>
                  <td className="p-4 border-b">סתימות שומן ומשקעים</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">
                    <div className="font-bold text-blue-600">טיפול כימי מקצועי</div>
                    <div className="text-sm text-gray-600">חומרים מיוחדים להמסה</div>
                  </td>
                  <td className="p-4 border-b">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-gray-300">★</span>
                      <span className="text-gray-300">★</span>
                    </div>
                  </td>
                  <td className="p-4 border-b">45-60 דקות</td>
                  <td className="p-4 border-b">סתימות אורגניות</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* מיתוסים ועובדות */}
        <section id="myths-facts" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מיתוסים ועובדות
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-red-600 mb-4">מיתוסים נפוצים</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-100 rounded-lg text-red-600 mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">״חומרים כימיים תמיד יפתרו את הבעיה״</h4>
                    <p className="text-gray-600">חומרים כימיים עלולים לגרום נזק לצנרת ולא תמיד יעילים בטיפול בסתימות עמוקות.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-100 rounded-lg text-red-600 mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">״מים רותחים יפתרו כל סתימה״</h4>
                    <p className="text-gray-600">מים רותחים עלולים לגרום נזק לאטמים ולא יעילים נגד רוב סוגי הסתימות.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-green-600 mb-4">עובדות מוכחות</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600 mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">״טיפול מקצועי חוסך כסף לטווח ארוך״</h4>
                    <p className="text-gray-600">טיפול מקצועי מונע נזקים עתידיים ומטפל בשורש הבעיה.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600 mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">״תחזוקה מונעת חיונית״</h4>
                    <p className="text-gray-600">בדיקות תקופתיות וטיפול מונע מפחיתים משמעותית את הסיכוי לסתימות.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* פתרונות מקצועיים */}
        <section id="solutions" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">הפתרונות המקצועיים שלנו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div className="mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">קפיץ מקצועי</h3>
              <p className="text-blue-100">שימוש בקפיץ מקצועי לפתיחת סתימות עמוקות ועקשניות</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div className="mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">לחץ מים</h3>
              <p className="text-green-100">שימוש במכשיר לחץ מים מתקדם לפתיחת סתימות קשות</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">מצלמה טרמית</h3>
              <p className="text-purple-100">איתור מדויק של מיקום הסתימה באמצעות מצלמה טרמית</p>
            </div>
          </div>
        </section>

        {/* מניעת סתימות */}
        <section id="prevention" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">טיפים למניעת סתימות באסלה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 text-green-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>הימנעו מהשלכת מוצרי היגיינה לאסלה</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 text-green-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>השתמשו בנייר טואלט באיכות טובה</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 text-green-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>בצעו תחזוקה שוטפת של האסלה</span>
                </li>
              </ul>
            </div>
            <div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 text-green-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>הדיחו כמות מספקת של מים</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 text-green-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>טפלו בבעיות קטנות לפני שהן מחמירות</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 text-green-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>בצעו ביקורת תקופתית על ידי אינסטלטור מוסמך</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* מדריך חירום לטיפול עצמי זמני */}
        <section id="emergency-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום לטיפול עצמי זמני
          </h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-red-500 rounded-lg text-white">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">מדריך חירום לטיפול עצמי זמני</h2>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-100 rounded-lg text-red-600 mt-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-red-800 mb-1">אזהרה חשובה</h4>
                <p className="text-red-700">הפעולות הבאות הן זמניות בלבד ומיועדות למקרי חירום. במקרה של סתימה חמורה או חוזרת, יש להזמין איש מקצוע.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">צעדים ראשונים</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">הפסיקו את זרימת המים</h4>
                    <p className="text-gray-600">סגרו את ברז המים הראשי של האסלה למניעת הצפה</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">נסו פומפת גומי (שטיפון)</h4>
                    <p className="text-gray-600">השתמשו בתנועות איטיות ומבוקרות</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">המתינו מספר דקות</h4>
                    <p className="text-gray-600">תנו לסתימה להתרכך אם אפשר</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מה לא לעשות</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-100 rounded-lg text-red-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">אין להשתמש בחומרים כימיים חזקים</h4>
                    <p className="text-gray-600">עלולים לגרום נזק לצנרת ולסביבה</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-100 rounded-lg text-red-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">אין להשתמש בכוח רב</h4>
                    <p className="text-gray-600">עלול לגרום נזק לאסלה או לצנרת</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-100 rounded-lg text-red-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">אין להמשיך בהדחות חוזרות</h4>
                    <p className="text-gray-600">עלול לגרום להצפה</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-yellow-800">אם הבעיה נמשכת או חוזרת על עצמה, מומלץ להזמין איש מקצוע מוסמך לטיפול יסודי בבעיה.</p>
            </div>
          </div>
        </section>

        {/* מדריך לבחירת אינסטלטור */}
        <section id="plumber-selection" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איך לבחור אינסטלטור מקצועי?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">הסמכות ורישיונות</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>רישיון משרד העבודה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>תעודות הסמכה מקצועיות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>ביטוח מקצועי</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-green-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">ניסיון והמלצות</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  <span>ותק בתחום</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  <span>המלצות מלקוחות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  <span>דירוג ברשת</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-purple-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">שירות ומקצועיות</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>זמינות 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>מחירים שקופים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">•</span>
                  <span>אחריות על העבודה</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">שאלות חשובות לשאול</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-medium">מה כולל המחיר?</p>
                  <p className="text-gray-600 text-sm">וודאו שאין עלויות נסתרות</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-medium">האם יש אחריות?</p>
                  <p className="text-gray-600 text-sm">בקשו פרטים על תקופת האחריות</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-medium">מה זמן ההגעה?</p>
                  <p className="text-gray-600 text-sm">חשוב במיוחד במקרי חירום</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-medium">איזה ציוד משתמשים?</p>
                  <p className="text-gray-600 text-sm">ודאו שיש ציוד מקצועי ומתקדם</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* השוואת מחירים בשוק */}
        <section id="pricing-comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת מחירים בשוק
          </h2>
          
          <div className="mb-8">
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-blue-800">המחירים המוצגים הם הערכה כללית ועשויים להשתנות בהתאם למורכבות העבודה ומיקום הנכס.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-blue-500 transition-colors">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4">
                  <h3 className="text-xl font-bold text-white text-center">טיפול בסיסי</h3>
                  <div className="text-center mt-2">
                    <span className="text-3xl font-bold text-white">₪200-300</span>
                  </div>
                </div>
                <div className="p-4">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>פתיחת סתימה קלה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שימוש בציוד בסיסי</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>זמן עבודה: עד 30 דקות</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl border-2 border-blue-500 overflow-hidden relative">
                <div className="absolute top-4 right-4">
                  <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">הכי נפוץ</span>
                </div>
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4">
                  <h3 className="text-xl font-bold text-white text-center">טיפול מקצועי</h3>
                  <div className="text-center mt-2">
                    <span className="text-3xl font-bold text-white">₪300-500</span>
                  </div>
                </div>
                <div className="p-4">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>פתיחת סתימה מורכבת</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שימוש בציוד מתקדם</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>זמן עבודה: 30-60 דקות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>כולל צילום וידאו</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-blue-500 transition-colors">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4">
                  <h3 className="text-xl font-bold text-white text-center">טיפול מורכב</h3>
                  <div className="text-center mt-2">
                    <span className="text-3xl font-bold text-white">₪500-800</span>
                  </div>
                </div>
                <div className="p-4">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>פתיחת סתימה עמוקה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שימוש בציוד מיוחד</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>זמן עבודה: 60+ דקות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>כולל צילום וידאו</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">מה כולל המחיר?</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">קריאת שירות</p>
                  <p className="text-sm text-gray-600">כולל הגעה לכל מקום</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">אבחון מקצועי</p>
                  <p className="text-sm text-gray-600">איתור מדויק של הבעיה</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">טיפול מקצועי</p>
                  <p className="text-sm text-gray-600">שימוש בציוד מתקדם</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">אחריות מלאה</p>
                  <p className="text-sm text-gray-600">על העבודה והחלקים</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* מדריך לסוגי אסלות */}
        <section id="toilet-types" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך לסוגי אסלות
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                <img src="/images/toilet-types/standard.jpg" alt="אסלה רגילה" className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">אסלה רגילה</h3>
                <div className="space-y-2 text-gray-600">
                  <p>האסלה הנפוצה ביותר בישראל</p>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מחיר משתלם</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>קלה לתחזוקה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                <img src="/images/toilet-types/wall-mounted.jpg" alt="אסלה תלויה" className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">אסלה תלויה</h3>
                <div className="space-y-2 text-gray-600">
                  <p>עיצוב מודרני וחסכוני במקום</p>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>קלה לניקוי</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מראה יוקרתי</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                <img src="/images/toilet-types/smart.jpg" alt="אסלה חכמה" className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">אסלה חכמה</h3>
                <div className="space-y-2 text-gray-600">
                  <p>טכנולוגיה מתקדמת ונוחות מרבית</p>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שטיפה אוטומטית</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חיסכון במים</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לבחירת אסלה</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-blue-100 rounded-full text-blue-600 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600">התאמה לגודל החדר ולעיצוב הכללי</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-blue-100 rounded-full text-blue-600 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600">בדיקת איכות החומרים והאחריות</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-blue-100 rounded-full text-blue-600 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600">התחשבות בצריכת המים וחיסכון</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">תחזוקה נכונה</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-green-100 rounded-full text-green-600 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600">ניקוי שבועי עם חומרים מתאימים</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-green-100 rounded-full text-green-600 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600">בדיקת אטמים ומנגנונים תקופתית</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 bg-green-100 rounded-full text-green-600 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600">טיפול מיידי בבעיות קטנות</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* מדריך לבעלי עסקים */}
        <section id="business-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך מיוחד לבעלי עסקים
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">אתגרים ייחודיים לעסקים</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">עומס גבוה</h4>
                    <p className="text-gray-600">שימוש אינטנסיבי במערכת האינסטלציה</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">תקנות מחמירות</h4>
                    <p className="text-gray-600">עמידה בתקני בריאות ובטיחות</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">השבתת פעילות</h4>
                    <p className="text-gray-600">הפסד כספי בזמן תקלות</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">פתרונות מותאמים</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">חוזה תחזוקה שנתי</h4>
                    <p className="text-gray-600">ביקורות תקופתיות וטיפול מונע</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">שירות חירום 24/7</h4>
                    <p className="text-gray-600">זמינות מיידית לתקלות דחופות</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">ציוד מתקדם</h4>
                    <p className="text-gray-600">טיפול מהיר ויעיל בתקלות</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות לתחזוקה שוטפת</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900">בדיקות יומיות</h4>
                </div>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• בדיקת תקינות ההדחה</li>
                  <li>• ניקיון כללי</li>
                  <li>• בדיקת נזילות</li>
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900">בדיקות שבועיות</h4>
                </div>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• ניקוי יסודי</li>
                  <li>• בדיקת אטמים</li>
                  <li>• טיפול מונע</li>
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900">בדיקות חודשיות</h4>
                </div>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• ביקורת מקצועית</li>
                  <li>• בדיקת מערכת ההדחה</li>
                  <li>• טיפול מקיף</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-yellow-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות התוכנית העסקית שלנו</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">חיסכון כספי</h4>
                  <p className="text-gray-600">הפחתת עלויות תיקונים דחופים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">זמינות מיידית</h4>
                  <p className="text-gray-600">קדימות בטיפול בתקלות</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">שקט נפשי</h4>
                  <p className="text-gray-600">תחזוקה שוטפת ומניעת תקלות</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">מענה מקצועי</h4>
                  <p className="text-gray-600">צוות מיומן עם ניסיון בעסקים</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">כמה זמן לוקח לפתוח סתימה באסלה?</h3>
              <p className="text-gray-600">ברוב המקרים, פתיחת סתימה באסלה אורכת בין 30-60 דקות, תלוי בחומרת הסתימה ומיקומה.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">האם יש אחריות על העבודה?</h3>
              <p className="text-gray-600">כן, אנחנו מעניקים אחריות מלאה על כל עבודה שאנחנו מבצעים.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">מה העלות של פתיחת סתימה באסלה?</h3>
              <p className="text-gray-600">העלות משתנה בהתאם לסוג הסתימה וחומרתה. אנחנו מציעים מחירים הוגנים ושקופים.</p>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
