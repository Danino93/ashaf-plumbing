"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function RoofSealing() {
  // SEO Data
  const seoData = {
    title: "איטום גגות ומרפסות בחיפה והקריות | מומחי איטום מקצועיים",
    description: "שירותי איטום גגות ומרפסות מקצועי בחיפה והקריות. מומחים בתיקון נזילות, איטום יריעות ביטומניות, זפת קר ורובה. הצעת מחיר חינם ✓ אחריות מלאה ✓ שירות 24/7",
    keywords: ["איטום גגות", "איטום מרפסות", "תיקון נזילות בגג", "איטום גגות בחיפה", "איטום יריעות ביטומניות", "חברת איטום גגות", "מחיר איטום גג", "איטום גגות מחיר"],
    openGraph: {
      title: "איטום גגות ומרפסות מקצועי | מומחי איטום בחיפה והקריות",
      description: "שירותי איטום גגות ומרפסות איכותי עם אחריות. מומחים בתיקון נזילות ואיטום מקצועי. התקשרו עכשיו לייעוץ חינם!",
      url: "https://ashaf-plumbing.co.il/plumbing/roof-sealing",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "איטום גגות ומרפסות בחיפה והקריות",
    description: "שירותי איטום גגות ומרפסות מקצועיים כולל תיקון נזילות, איטום יריעות ביטומניות ועבודות זפת. שירות מקצועי עם אחריות מלאה.",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪₪",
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
      name: "שירותי איטום גגות",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "איטום גגות",
            description: "איטום מקצועי לכל סוגי הגגות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "איטום מרפסות",
            description: "איטום מרפסות ומניעת נזילות"
          }
        }
      ]
    }
  };

  // Hero Section Data
  const heroData = {
    title: "איטום גגות ומרפסות מקצועי",
    subtitle: "פתרונות איטום מתקדמים",
    description: "מומחים באיטום גגות ומרפסות עם ניסיון של שנים. אנחנו מספקים פתרונות איטום מתקדמים לכל סוגי הגגות והמרפסות, כולל איטום יריעות ביטומניות, זפת קר ורובה. עם אחריות מלאה על כל עבודה.",
    mainImage: {
      src: "/images/roof-sealing-hero.jpg",
      alt: "איטום גגות מקצועי"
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
        label: "איטום גגות ומרפסות",
        href: "/plumbing/roof-sealing"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לאיטום גגות",
    subtitle: "הניסיון שלנו העוצמה שלכם",
    description: "צוות המומחים שלנו מתמחה באיטום גגות ומרפסות עם ניסיון של שנים בתחום. אנחנו משתמשים בחומרים האיכותיים ביותר ובטכנולוגיות המתקדמות ביותר כדי להבטיח איטום מושלם ועמיד לאורך זמן.",
    image: {
      src: "/images/roof-sealing-expert.jpg",
      alt: "מומחה איטום גגות בעבודה"
    },
    stats: [
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "1000+",
        label: "לקוחות מרוצים",
        icon: "👥"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "מומחיות באיטום גגות",
        description: "צוות מקצועי עם ניסיון רב בכל סוגי האיטום"
      },
      {
        title: "חומרים איכותיים",
        description: "שימוש בחומרי איטום מהמובילים בשוק"
      },
      {
        title: "אחריות מקיפה",
        description: "אחריות ארוכת טווח על כל עבודות האיטום"
      },
      {
        title: "זמינות גבוהה",
        description: "שירות מהיר ומקצועי 24/7"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "למה לבחור בנו",
      href: "#about"
    },
    {
      id: "services",
      label: "סוגי איטום",
      href: "#services"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "advantages",
      label: "יתרונות",
      href: "#advantages"
    },
    {
      id: "standards",
      label: "תקנים ואישורים",
      href: "#standards"
    },
    {
      id: "maintenance",
      label: "מדריך תחזוקה",
      href: "#maintenance"
    },
    {
      id: "safety",
      label: "בטיחות",
      href: "#safety"
    },
    {
      id: "comparison",
      label: "השוואת שיטות",
      href: "#comparison"
    },
    {
      id: "seasonal",
      label: "לוח זמנים עונתי",
      href: "#seasonal"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "testimonials",
      label: "חוות דעת",
      href: "#testimonials"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "איטום גגות ומרפסות מקצועי",
    subtitle: "פתרונות איטום מתקדמים",
    description: "אנחנו מספקים שירותי איטום מקצועיים לגגות ומרפסות, עם דגש על איכות, אמינות ושירות מעולה. הצוות שלנו מומחה בכל סוגי האיטום, כולל איטום ביטומני, איטום אקרילי, ואיטום פוליאוריטני."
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
        {/* סקשן 1: למה לבחור בנו */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">למה לבחור באשף האינסטלציה לאיטום הגג שלכם?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">מומחיות מוכחת</h3>
                    <p className="text-gray-600">15+ שנות ניסיון באיטום גגות ומרפסות עם אלפי פרויקטים מוצלחים</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">אחריות מלאה</h3>
                    <p className="text-gray-600">אחריות על כל עבודת איטום למשך שנים עם תעודת אחריות בכתב</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">זמינות מיידית</h3>
                    <p className="text-gray-600">שירות 24/7 לכל בעיית איטום דחופה עם הגעה מהירה לשטח</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">מחירים הוגנים</h3>
                    <p className="text-gray-600">תמחור שקוף והוגן עם אפשרות לתשלומים נוחים</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: סוגי איטום */}
        <section id="services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">סוגי איטום מקצועיים</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🏠</div>
                <h3 className="text-xl font-semibold mb-3">איטום גגות</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• איטום יריעות ביטומניות</li>
                  <li>• איטום אקרילי</li>
                  <li>• איטום פוליאוריטני</li>
                  <li>• תיקון נזילות</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🏗️</div>
                <h3 className="text-xl font-semibold mb-3">איטום מרפסות</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• איטום רצפתי</li>
                  <li>• איטום קירות</li>
                  <li>• איטום מעקות</li>
                  <li>• טיפול ברטיבות</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🛠️</div>
                <h3 className="text-xl font-semibold mb-3">שירותים נוספים</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• בדיקות הצפה</li>
                  <li>• איתור נזילות</li>
                  <li>• שיפועי ניקוז</li>
                  <li>• תחזוקה שוטפת</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תהליך העבודה שלנו</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">בדיקה ראשונית</h3>
                <p className="text-gray-600">סיור מקצועי בשטח ואבחון מקור הבעיה</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">הצעת מחיר</h3>
                <p className="text-gray-600">הצעת מחיר מפורטת ושקופה</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">ביצוע העבודה</h3>
                <p className="text-gray-600">עבודה מקצועית עם חומרים איכותיים</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">4</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">בדיקה ואחריות</h3>
                <p className="text-gray-600">בדיקת איכות ומתן תעודת אחריות</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">היתרונות של איטום מקצועי</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  מניעת נזקים עתידיים
                </h3>
                <p className="text-gray-600">איטום מקצועי מונע נזקי רטיבות, עובש ופגיעה במבנה. חיסכון משמעותי בעלויות תיקון עתידיות.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🌡️</span>
                  בידוד תרמי משופר
                </h3>
                <p className="text-gray-600">איטום איכותי משפר את הבידוד התרמי של המבנה, מוביל לחיסכון בחשמל ונוחות מרבית.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  שמירה על ערך הנכס
                </h3>
                <p className="text-gray-600">איטום מקצועי שומר על ערך הנכס ומונע ירידת ערך עקב נזקי רטיבות.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🏠</span>
                  הגנה על המבנה
                </h3>
                <p className="text-gray-600">הגנה מקסימלית על המבנה מפני פגעי מזג האוויר ונזקי מים.</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אישורים ותקנים */}
        <section id="standards" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תקנים ואישורים מקצועיים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">תקן ישראלי 1752</h3>
                </div>
                <p className="text-gray-600">תקן רשמי לאיטום גגות שטוחים. אנו עומדים בכל דרישות התקן ומשתמשים בחומרים מאושרים בלבד.</p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">תקן 6422</h3>
                </div>
                <p className="text-gray-600">תקן לבדיקת איטום מעטפת הבניין. אנו מבצעים בדיקות הצפה ובדיקות המטרה בהתאם לדרישות התקן.</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">רישיון קבלן רשום</h3>
                </div>
                <p className="text-gray-600">בעלי רישיון קבלן רשום בענף איטום מבנים (134) מטעם רשם הקבלנים.</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">אישור מכון התקנים</h3>
                </div>
                <p className="text-gray-600">עבודה עם חומרים בעלי תו תקן ישראלי ואישור מכון התקנים הישראלי.</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה שנתי */}
        <section id="maintenance" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך תחזוקה שנתי</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-2xl mb-4">🌸</div>
                <h3 className="text-lg font-semibold mb-3">אביב (מרץ-מאי)</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• בדיקת מרזבים ומזחלות</li>
                  <li>• ניקוי פסולת מהגג</li>
                  <li>• בדיקת סדקים</li>
                  <li>• תיקונים קלים</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-2xl mb-4">☀️</div>
                <h3 className="text-lg font-semibold mb-3">קיץ (יוני-אוגוסט)</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• טיפול בסדקים</li>
                  <li>• חידוש ציפוי הגנה</li>
                  <li>• בדיקת אטימות</li>
                  <li>• תיקוני UV</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-2xl mb-4">🍂</div>
                <h3 className="text-lg font-semibold mb-3">סתיו (ספטמבר-נובמבר)</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• הכנה לחורף</li>
                  <li>• ניקוי מרזבים</li>
                  <li>• בדיקת איטום</li>
                  <li>• תיקונים מונעים</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-2xl mb-4">❄️</div>
                <h3 className="text-lg font-semibold mb-3">חורף (דצמבר-פברואר)</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• בדיקת נזילות</li>
                  <li>• ניקוז מים</li>
                  <li>• טיפול בבעיות</li>
                  <li>• תחזוקה שוטפת</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-xl">
              <h3 className="text-xl font-semibold mb-4 text-center">טיפים לתחזוקה שוטפת</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      בדיקה חודשית של מרזבים וניקוזים
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      ניקוי שוטף של עלים ופסולת
                    </li>
                  </ul>
                </div>
                <div>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      בדיקת סדקים ונזקים באופן קבוע
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      תיקון מיידי של בעיות קטנות
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך בטיחות באיטום גגות</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  אמצעי בטיחות חובה
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    ציוד מגן אישי (קסדה, נעלי בטיחות, רתמת בטיחות)
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    מעקות בטיחות זמניים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    נקודות עיגון תקניות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    סולמות תקניים ומאובטחים
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-yellow-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  הנחיות עבודה בטוחה
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    בדיקת מזג אוויר לפני תחילת העבודה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    עבודה בצוות של לפחות שני אנשים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    הימנעות מעבודה בתנאי רוח חזקה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    שימוש בציוד תקני בלבד
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-green-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  תקנים ואישורים
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    עמידה בתקן 1139 לפיגומים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אישור עבודה בגובה בתוקף
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    ביטוח עבודות קבלניות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אישור מהנדס בטיחות
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  נהלי חירום
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    ערכת עזרה ראשונה זמינה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    נוהל חילוץ מגובה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    מספרי חירום זמינים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    תכנית פינוי חירום
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת שיטות איטום */}
        <section id="comparison" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השוואת שיטות איטום</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    <th className="p-4 text-right">שיטת איטום</th>
                    <th className="p-4 text-center">עלות</th>
                    <th className="p-4 text-center">אורך חיים</th>
                    <th className="p-4 text-center">יתרונות</th>
                    <th className="p-4 text-center">חסרונות</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="p-4 font-semibold border">איטום ביטומני</td>
                    <td className="p-4 text-center border">₪₪₪</td>
                    <td className="p-4 text-center border">10-15 שנים</td>
                    <td className="p-4 border">
                      <ul className="text-sm">
                        <li>• עמידות גבוהה</li>
                        <li>• מתאים לכל סוגי הגגות</li>
                        <li>• עמיד בתנאי מזג אוויר קשים</li>
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="text-sm">
                        <li>• תהליך התקנה ארוך</li>
                        <li>• ריח חזק בזמן היישום</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-4 font-semibold border">איטום אקרילי</td>
                    <td className="p-4 text-center border">₪₪</td>
                    <td className="p-4 text-center border">5-8 שנים</td>
                    <td className="p-4 border">
                      <ul className="text-sm">
                        <li>• קל ליישום</li>
                        <li>• ידידותי לסביבה</li>
                        <li>• מחיר נוח</li>
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="text-sm">
                        <li>• עמידות נמוכה יותר</li>
                        <li>• דורש חידוש תכוף יותר</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-4 font-semibold border">איטום פוליאוריטני</td>
                    <td className="p-4 text-center border">₪₪₪₪</td>
                    <td className="p-4 text-center border">15-20 שנים</td>
                    <td className="p-4 border">
                      <ul className="text-sm">
                        <li>• עמידות מקסימלית</li>
                        <li>• גמישות גבוהה</li>
                        <li>• אורך חיים ארוך</li>
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="text-sm">
                        <li>• עלות גבוהה</li>
                        <li>• דורש מומחיות ביישום</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* סקשן חדש: לוח זמנים עונתי */}
        <section id="seasonal" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">לוח זמנים עונתי לאיטום</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4">מתי הזמן האידיאלי לאיטום?</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
                    <div className="text-2xl">🌞</div>
                    <div>
                      <h4 className="font-semibold">קיץ - העונה המועדפת</h4>
                      <p className="text-gray-600 text-sm">תנאים אופטימליים ליישום, ייבוש מהיר</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
                    <div className="text-2xl">🍂</div>
                    <div>
                      <h4 className="font-semibold">סתיו - אפשרי בתנאים מסוימים</h4>
                      <p className="text-gray-600 text-sm">מומלץ לפני עונת הגשמים</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
                    <div className="text-2xl">❄️</div>
                    <div>
                      <h4 className="font-semibold">חורף - לא מומלץ</h4>
                      <p className="text-gray-600 text-sm">רק במקרי חירום עם חומרים מיוחדים</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
                    <div className="text-2xl">🌸</div>
                    <div>
                      <h4 className="font-semibold">אביב - מצוין לאיטום</h4>
                      <p className="text-gray-600 text-sm">תנאי מזג אוויר נוחים לעבודה</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">גורמים משפיעים על תזמון</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>טמפרטורה (אידיאלי: 15-30 מעלות)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>לחות (מתחת ל-70%)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>משקעים (ימים יבשים)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>רוח (מתחת ל-20 קמ"ש)</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">טיפים לתזמון נכון</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>תכנון מראש של 3-5 ימי עבודה רצופים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת תחזית מזג אוויר לשבוע מראש</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>תיאום עם דיירי הבניין</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 7: אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזורי שירות</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">חיפה</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>הדר</li>
                  <li>כרמל</li>
                  <li>נווה שאנן</li>
                  <li>קריית חיים</li>
                </ul>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">קריות</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>קריית ביאליק</li>
                  <li>קריית מוצקין</li>
                  <li>קריית ים</li>
                  <li>קריית אתא</li>
                </ul>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">אזורים נוספים</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>נשר</li>
                  <li>טירת כרמל</li>
                  <li>עכו</li>
                  <li>רכסים</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: חוות דעת לקוחות */}
        <section id="testimonials" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מה הלקוחות אומרים</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {"★".repeat(5)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"עבודה מקצועית ומהירה. הגיעו בזמן, עבדו נקי ופתרו את בעיית הנזילות שהייתה לנו במרפסת."</p>
                <div className="font-semibold">- משה, חיפה</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {"★".repeat(5)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"שירות אדיב ומקצועי. המחיר היה הוגן והתוצאה מעולה. ממליץ בחום!"</p>
                <div className="font-semibold">- דוד, קריית ביאליק</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {"★".repeat(5)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"טיפלו בבעיית האיטום במרפסת שלנו. עבודה מקצועית ונקייה. מרוצים מאוד!"</p>
                <div className="font-semibold">- רחל, נשר</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
