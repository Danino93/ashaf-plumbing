"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function SolarCollectorPage() {
  // SEO Data
  const seoData = {
    title: "תיקון והחלפת קולט שמש | מומחים בהתקנת קולטי שמש | אשף האינסטלציה",
    description: "שירות מקצועי לתיקון והחלפת קולטי שמש בכל הארץ. מומחים בהתקנה, תחזוקה ותיקון של כל סוגי קולטי השמש. זמינות 24/7, אחריות מלאה ומחירים הוגנים.",
    keywords: ["קולט שמש", "תיקון קולט שמש", "החלפת קולט שמש", "התקנת קולט שמש", "שירות לקולטי שמש", "תחזוקת קולט שמש", "מחיר קולט שמש"],
    ogTitle: "שירות מקצועי לקולטי שמש | התקנה, תיקון והחלפה",
    ogDescription: "מומחים בתיקון והחלפת קולטי שמש. שירות מקצועי 24/7 בפריסה ארצית. קבל הצעת מחיר עכשיו!",
    ogImage: "/images/solar-collector-main.jpg",
    openGraph: {
      title: "תיקון והחלפת קולט שמש | שירות מקצועי 24/7",
      description: "שירות מקצועי לתיקון והחלפת קולטי שמש. מומחים בכל סוגי הקולטים, אחריות מלאה ומחירים הוגנים.",
      url: "https://ashaf-inst.co.il/water-heaters/solar-collector",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "תיקון והחלפת קולט שמש",
    description: "שירות מקצועי לתיקון והחלפת קולטי שמש בכל הארץ. מומחים בהתקנה, תחזוקה ותיקון של כל סוגי קולטי השמש.",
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
      name: "שירותי קולט שמש",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון קולט שמש",
            description: "שירות תיקון מקצועי לכל סוגי קולטי השמש"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת קולט שמש",
            description: "החלפת קולט שמש ישן בחדש כולל אחריות"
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
    title: "תיקון והחלפת קולט שמש",
    subtitle: "שירות מקצועי 24/7",
    description: "מומחים בתיקון והחלפת קולטי שמש מכל הסוגים. שירות מהיר, אמין ומקצועי בפריסה ארצית.",
    mainImage: {
      src: "/images/solar-collector-hero.jpg",
      alt: "תיקון קולט שמש מקצועי"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "דוד שמש וחשמל",
        href: "/water-heaters"
      },
      {
        label: "קולט שמש",
        href: "/water-heaters/solar-collector"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לקולטי שמש",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בתיקון והחלפת קולטי שמש מכל הסוגים. אנו מעניקים שירות מקצועי, אמין ומהיר.",
    image: {
      src: "/images/solar-expert.jpg",
      alt: "מומחה קולטי שמש"
    },
    stats: [
      {
        value: "24/7",
        label: "זמינות",
        icon: "⚡"
      },
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "🛠️"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "👍"
      }
    ],
    features: [
      {
        title: "תיקון מהיר",
        description: "תיקון מקצועי תוך שעה מקריאה"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל העבודות והחלקים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "למה קולט שמש?",
      href: "#about"
    },
    {
      id: "technical-guide",
      label: "מדריך טכני",
      href: "#technical-guide"
    },
    {
      id: "pricing",
      label: "מחירון",
      href: "#pricing"
    },
    {
      id: "maintenance",
      label: "תחזוקה",
      href: "#maintenance"
    },
    {
      id: "services",
      label: "השירותים שלנו",
      href: "#services"
    },
    {
      id: "common-issues",
      label: "תקלות נפוצות",
      href: "#common-issues"
    },
    {
      id: "why-us",
      label: "למה אנחנו?",
      href: "#why-us"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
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
      id: "selection-guide",
      label: "מדריך בחירה",
      href: "#selection-guide"
    },
    {
      id: "myths",
      label: "מיתוסים ועובדות",
      href: "#myths"
    },
    {
      id: "installation",
      label: "מדריך התקנה",
      href: "#installation"
    },
    {
      id: "warranty",
      label: "אחריות ושירות",
      href: "#warranty"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירות מקצועי לקולטי שמש",
    subtitle: "מומחים בתיקון והחלפה",
    description: "אנו מספקים שירות מקצועי ומקיף לכל סוגי קולטי השמש. הצוות שלנו מוסמך ומנוסה בטיפול בכל סוגי התקלות."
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
      <div className="space-y-12 md:space-y-16">
        {/* סקשן 1: מידע כללי */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בקולט שמש?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">חיסכון משמעותי בהוצאות</h3>
                <p className="text-gray-600 mb-4">
                  קולט שמש הוא השקעה חכמה שמחזירה את עצמה תוך 3-4 שנים בממוצע. עם חיסכון של עד 80% בחשבון החשמל החודשי, 
                  משפחה ממוצעת יכולה לחסוך אלפי שקלים בשנה על חימום מים.
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-4">
                <h3 className="text-xl font-bold text-green-800 mb-3">ידידותי לסביבה</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>הפחתה של כ-2.5 טון פליטות CO2 בשנה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>שימוש באנרגיה מתחדשת ונקייה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>תורם למאבק בהתחממות הגלובלית</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="text-xl font-bold text-blue-900 mb-3">יתרונות נוספים</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>אורך חיים של 15-20 שנה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>תחזוקה מינימלית ופשוטה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>עצמאות אנרגטית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">✓</span>
                    <span>עמידות גבוהה לתנאי מזג אוויר</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative h-64 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="/images/solar-benefits.jpg"
                  alt="יתרונות קולט שמש"
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">נתונים מספריים</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-1">80%</div>
                    <div className="text-sm text-gray-600">חיסכון בחשבון החשמל</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
                    <div className="text-sm text-gray-600">שנות אורך חיים</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-1">3-4</div>
                    <div className="text-sm text-gray-600">שנות החזר השקעה</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-1">95%</div>
                    <div className="text-sm text-gray-600">יעילות אנרגטית</div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-4">
                <h3 className="text-lg font-bold text-yellow-800 mb-2">💡 כדאי לדעת</h3>
                <p className="text-gray-700">
                  בישראל, בזכות מיקומה הגיאוגרפי והאקלים השמשי, קולט שמש יעיל במיוחד ומספק מים חמים כמעט בכל ימות השנה, 
                  גם בימי החורף המעוננים.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך טכני */}
        <section id="technical-guide" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">המדריך המקיף לקולטי שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">קולט שמש שטוח</h3>
                <p className="text-gray-600 mb-4">הסוג הנפוץ ביותר בישראל. מורכב מלוח זכוכית מחוסמת ומשטח קולט שחור.</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>יעילות גבוהה בתנאי שמש ישירה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>עמידות גבוהה לתנאי מזג אוויר</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>תחזוקה פשוטה יחסית</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">קולט שמש ואקום</h3>
                <p className="text-gray-600 mb-4">טכנולוגיה מתקדמת המבוססת על צינורות ואקום. יעיל במיוחד בימים מעוננים.</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>יעילות גבוהה גם בתנאי אור מפוזר</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>בידוד תרמי מעולה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>אורך חיים ממושך במיוחד</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">טכנולוגיות חדשניות</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-blue-600">ציפוי סלקטיבי</h4>
                    <p className="text-gray-600">שיפור קליטת האנרגיה והפחתת איבודי חום</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">מערכות היברידיות</h4>
                    <p className="text-gray-600">שילוב עם משאבות חום לייעול מקסימלי</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">בקרה חכמה</h4>
                    <p className="text-gray-600">ניטור ושליטה מרחוק דרך אפליקציה</p>
                  </div>
                </div>
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <img 
                  src="/images/solar-tech.jpg"
                  alt="טכנולוגיות קולטי שמש מתקדמות"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: מחירון */}
        <section id="pricing" className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מחירון שירותי קולט שמש</h2>
          
          <div className="space-y-8">
            {/* טבלת מחירים */}
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-md">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th className="py-4 px-6 text-right">שירות</th>
                    <th className="py-4 px-6 text-right">מחיר התחלתי</th>
                    <th className="py-4 px-6 text-right hidden md:table-cell">משך זמן ממוצע</th>
                    <th className="py-4 px-6 text-right">הערות</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 font-semibold">התקנת קולט שמש חדש</td>
                    <td className="py-4 px-6">₪4,500</td>
                    <td className="py-4 px-6 hidden md:table-cell">4-6 שעות</td>
                    <td className="py-4 px-6">כולל דוד 150 ליטר וקולט שטוח</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <td className="py-4 px-6 font-semibold">החלפת קולט שמש</td>
                    <td className="py-4 px-6">₪2,800</td>
                    <td className="py-4 px-6 hidden md:table-cell">3-4 שעות</td>
                    <td className="py-4 px-6">כולל פירוק והתקנה מחדש</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 font-semibold">החלפת דוד שמש</td>
                    <td className="py-4 px-6">₪2,500</td>
                    <td className="py-4 px-6 hidden md:table-cell">2-3 שעות</td>
                    <td className="py-4 px-6">כולל דוד חדש 150 ליטר</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <td className="py-4 px-6 font-semibold">תיקון נזילות</td>
                    <td className="py-4 px-6">₪350</td>
                    <td className="py-4 px-6 hidden md:table-cell">1-2 שעות</td>
                    <td className="py-4 px-6">לא כולל חלקי חילוף</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-6 font-semibold">טיפול שנתי</td>
                    <td className="py-4 px-6">₪450</td>
                    <td className="py-4 px-6 hidden md:table-cell">2 שעות</td>
                    <td className="py-4 px-6">כולל ניקוי וטיפול מונע</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="py-4 px-6 font-semibold">קריאת שירות דחופה</td>
                    <td className="py-4 px-6">₪250</td>
                    <td className="py-4 px-6 hidden md:table-cell">1 שעה</td>
                    <td className="py-4 px-6">תוספת למחיר התיקון הרגיל</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* מידע נוסף */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-bold mb-3 text-blue-900">אפשרויות תשלום</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ מזומן</li>
                  <li>✓ כרטיס אשראי עד 12 תשלומים</li>
                  <li>✓ העברה בנקאית</li>
                  <li>✓ צ'קים עד 3 תשלומים</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-bold mb-3 text-blue-900">מבצעים מיוחדים</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>🎁 10% הנחה בהזמנת טיפול שנתי מראש</li>
                  <li>🎁 אחריות כפולה בהתקנת מערכת חדשה</li>
                  <li>🎁 שירות חינם בחודש הראשון</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-bold mb-3 text-blue-900">כלול במחיר</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ בדיקת מערכת מקיפה</li>
                  <li>✓ אחריות על העבודה</li>
                  <li>✓ ייעוץ מקצועי</li>
                  <li>✓ שירות אדיב ומקצועי</li>
                </ul>
              </div>
            </div>

            {/* הערות */}
            <div className="bg-blue-50 p-4 rounded-lg text-sm text-gray-600">
              <p className="mb-2">* המחירים אינם כוללים מע"מ</p>
              <p className="mb-2">* המחירים עשויים להשתנות בהתאם למורכבות העבודה ומיקום ההתקנה</p>
              <p>* בהזמנת שירות מעל ₪2,000 - משלוח והתקנה חינם</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: טיפים לתחזוקה */}
        <section id="maintenance" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">המדריך לתחזוקת קולט שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">תחזוקה שוטפת</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <div>
                      <span className="font-bold">ניקוי תקופתי</span>
                      <p className="text-gray-600">ניקוי הזכוכית מאבק ולכלוך אחת ל-6 חודשים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <div>
                      <span className="font-bold">בדיקת נזילות</span>
                      <p className="text-gray-600">בדיקה חודשית של חיבורי הצנרת</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <div>
                      <span className="font-bold">בדיקת בידוד</span>
                      <p className="text-gray-600">בדיקת תקינות הבידוד בצנרת אחת לשנה</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">סימני אזהרה</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    <span>ירידה פתאומית בטמפרטורת המים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    <span>רעשים חריגים ממערכת הקולט</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    <span>סימני קורוזיה או חלודה</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">טיפים למניעת תקלות</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-blue-600">מיקום נכון</h4>
                    <p className="text-gray-600">הקפידו על מיקום מוצל חלקית למניעת התחממות יתר</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">איזון מים</h4>
                    <p className="text-gray-600">שמירה על מפלס מים תקין במערכת</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">טיפול מונע</h4>
                    <p className="text-gray-600">ביצוע טיפול שנתי על ידי איש מקצוע</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">לוח זמנים מומלץ לתחזוקה</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>ניקוי קולט</span>
                    <span className="text-blue-600">כל 6 חודשים</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>בדיקת נזילות</span>
                    <span className="text-blue-600">חודשי</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>טיפול מקיף</span>
                    <span className="text-blue-600">שנתי</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים */}
        <section id="services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השירותים שלנו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-2">תיקון קולט שמש</h3>
              <p className="text-gray-600">תיקון מקצועי של כל סוגי התקלות בקולט השמש</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="text-xl font-bold mb-2">החלפת קולט שמש</h3>
              <p className="text-gray-600">החלפת קולט שמש ישן בחדש כולל אחריות מלאה</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">התקנת קולט שמש</h3>
              <p className="text-gray-600">התקנה מקצועית של קולטי שמש חדשים</p>
            </div>
          </div>
        </section>

        {/* סקשן 3: תקלות נפוצות */}
        <section id="common-issues" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקלות נפוצות בקולט שמש</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-blue-900">נזילות מהדוד או הצנרת</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="font-semibold">סימפטומים:</span> טפטוף מהצנרת, כתמי רטיבות בתקרה, ירידה בלחץ המים</li>
                <li><span className="font-semibold">פתרון מומלץ:</span> החלפת אטמים או צנרת פגומה, במקרים חמורים - החלפת דוד</li>
                <li><span className="font-semibold">זמן תיקון משוער:</span> 1-3 שעות</li>
                <li><span className="font-semibold">עלות משוערת:</span> ₪200-1,500</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-blue-900">מים לא מתחממים מספיק</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="font-semibold">סימפטומים:</span> מים פושרים או קרים, חימום איטי מהרגיל</li>
                <li><span className="font-semibold">פתרון מומלץ:</span> ניקוי הקולט, בדיקת גיבוי חשמלי, כיוון זווית הקולט</li>
                <li><span className="font-semibold">זמן תיקון משוער:</span> 2-4 שעות</li>
                <li><span className="font-semibold">עלות משוערת:</span> ₪300-800</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-blue-900">פיצוץ בצנרת בחורף</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="font-semibold">סימפטומים:</span> נזילה פתאומית, רעשים חזקים, אין מים חמים</li>
                <li><span className="font-semibold">פתרון מומלץ:</span> החלפת צנרת פגומה, התקנת מערכת הגנה מקפיאה</li>
                <li><span className="font-semibold">זמן תיקון משוער:</span> 3-5 שעות</li>
                <li><span className="font-semibold">עלות משוערת:</span> ₪500-2,000</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-blue-900">הצטברות אבנית</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="font-semibold">סימפטומים:</span> ירידה ביעילות החימום, רעשים בזמן חימום</li>
                <li><span className="font-semibold">פתרון מומלץ:</span> ניקוי אבנית מקצועי, התקנת מערכת למניעת אבנית</li>
                <li><span className="font-semibold">זמן תיקון משוער:</span> 2-3 שעות</li>
                <li><span className="font-semibold">עלות משוערת:</span> ₪400-1,200</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-blue-900">תקלות בגיבוי החשמלי</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="font-semibold">סימפטומים:</span> אין חימום בימים מעוננים, נורת חיווי לא דולקת</li>
                <li><span className="font-semibold">פתרון מומלץ:</span> החלפת גוף חימום, תיקון מערכת החשמל</li>
                <li><span className="font-semibold">זמן תיקון משוער:</span> 1-2 שעות</li>
                <li><span className="font-semibold">עלות משוערת:</span> ₪300-700</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-blue-900">בעיות בווסת הלחץ</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="font-semibold">סימפטומים:</span> לחץ מים חלש, טפטוף מברז הביטחון</li>
                <li><span className="font-semibold">פתרון מומלץ:</span> כיוון או החלפת ווסת הלחץ</li>
                <li><span className="font-semibold">זמן תיקון משוער:</span> 1 שעה</li>
                <li><span className="font-semibold">עלות משוערת:</span> ₪200-500</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-center text-gray-700">
              <span className="font-bold">חשוב לדעת:</span> רוב התקלות ניתנות למניעה על ידי טיפול שנתי מונע. מומלץ לבצע בדיקה תקופתית אחת לשנה.
            </p>
          </div>
        </section>

        {/* סקשן 4: יתרונות השירות */}
        <section id="why-us" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-bold mb-2">זמינות 24/7</h3>
              <p className="text-blue-100">זמינים לקריאות חירום בכל שעה</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="font-bold mb-2">ניסיון רב</h3>
              <p className="text-blue-100">מעל 15 שנות ניסיון בתחום</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="font-bold mb-2">אחריות מלאה</h3>
              <p className="text-blue-100">אחריות על כל העבודות</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-bold mb-2">מחיר הוגן</h3>
              <p className="text-blue-100">מחירים תחרותיים ושקיפות מלאה</p>
            </div>
          </div>
        </section>

        {/* סקשן 5: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך העבודה שלנו</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="font-bold mb-2">יצירת קשר</h3>
              <p className="text-gray-600">התקשרו אלינו או השאירו פרטים</p>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h3 className="font-bold mb-2">אבחון</h3>
              <p className="text-gray-600">נבצע בדיקה מקיפה של המערכת</p>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <h3 className="font-bold mb-2">הצעת מחיר</h3>
              <p className="text-gray-600">נציע פתרון מותאם ומחיר הוגן</p>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">4</span>
              </div>
              <h3 className="font-bold mb-2">ביצוע העבודה</h3>
              <p className="text-gray-600">נבצע את העבודה במקצועיות</p>
            </div>
          </div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        <section id="faq" className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">מתי צריך להחליף קולט שמש?</h3>
              <p className="text-gray-600">קולט שמש איכותי מחזיק בממוצע 15-20 שנה. סימנים להחלפה כוללים: ירידה משמעותית ביעילות החימום, נזילות חוזרות, חלודה נרחבת, או כאשר עלויות התיקון מתקרבות למחיר קולט חדש.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">כמה זמן לוקח להתקין קולט שמש חדש?</h3>
              <p className="text-gray-600">התקנה סטנדרטית אורכת בין 4-6 שעות, כולל החלפת דוד במידת הצורך. במקרים מורכבים או בבתים גבוהים במיוחד, העבודה עשויה להימשך יום שלם. אנו מתחייבים לסיים את ההתקנה ביום אחד.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">איזה גודל של דוד וקולט מתאים למשפחה שלי?</h3>
              <p className="text-gray-600">ההמלצה היא 50 ליטר לאדם. למשפחה של 4 נפשות מומלץ דוד 200 ליטר עם קולט בגודל מתאים. גורמים נוספים כמו צריכת מים, מיקום גיאוגרפי ותנאי מזג אוויר משפיעים גם הם על הבחירה.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">מה כוללת האחריות על קולט שמש?</h3>
              <p className="text-gray-600">האחריות שלנו כוללת: 10 שנים על הקולט והדוד, שנתיים על עבודת ההתקנה, ושנה על חלקי חילוף. האחריות מכסה נזילות, בעיות חימום, ותקלות מכניות. שימו לב שהאחריות מותנית בביצוע טיפול שנתי.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">האם כדאי לעבור לקולט שמש מדוד חשמל?</h3>
              <p className="text-gray-600">המעבר לקולט שמש חוסך בממוצע 70-80% מהוצאות החשמל על חימום מים. ההשקעה הראשונית מחזירה את עצמה תוך 3-4 שנים בממוצע. בנוסף, זהו פתרון ירוק וידידותי לסביבה.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">איך מתבצע הטיפול השנתי בקולט שמש?</h3>
              <p className="text-gray-600">הטיפול השנתי כולל: ניקוי הקולט מאבק ולכלוך, בדיקת אטימות, בדיקת תקינות הבידוד, ניקוי אבנית מהדוד, בדיקת ברז הביטחון ווסת הלחץ. הטיפול אורך כשעתיים ומבטיח פעולה תקינה לאורך זמן.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">האם קולט שמש יעיל גם בחורף?</h3>
              <p className="text-gray-600">כן, קולט שמש מודרני יעיל גם בחורף ובימים מעוננים. הקולט מנצל את קרינת השמש גם כשהיא מפוזרת. בימים קרים במיוחד, גיבוי החשמל נכנס לפעולה אוטומטית לשמירה על טמפרטורה נוחה.</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-2">מה ההבדל בין קולט שטוח לקולט ואקום?</h3>
              <p className="text-gray-600">קולט שטוח הוא הנפוץ והכלכלי ביותר, מתאים לאקלים הישראלי ופשוט לתחזוקה. קולט ואקום יקר יותר אך יעיל יותר בימים קרים ומעוננים, בעל אורך חיים ארוך יותר ומתאים במיוחד לאזורים עם פחות שמש.</p>
            </div>
          </div>
        </section>

        {/* סקשן: אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות</h2>

          <div className="space-y-8">
            {/* מפת אזורים */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">אזור המרכז</h3>
                  <ul className="grid grid-cols-2 gap-3 text-gray-700">
                    <li>✓ תל אביב</li>
                    <li>✓ רמת גן</li>
                    <li>✓ גבעתיים</li>
                    <li>✓ פתח תקווה</li>
                    <li>✓ הרצליה</li>
                    <li>✓ רעננה</li>
                    <li>✓ כפר סבא</li>
                    <li>✓ הוד השרון</li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600">זמן הגעה ממוצע: 30-60 דקות</p>
                    <p className="text-sm text-gray-600">שירות זמין: 7:00-22:00</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">אזור השרון</h3>
                  <ul className="grid grid-cols-2 gap-3 text-gray-700">
                    <li>✓ נתניה</li>
                    <li>✓ חדרה</li>
                    <li>✓ אבן יהודה</li>
                    <li>✓ תל מונד</li>
                    <li>✓ קדימה</li>
                    <li>✓ צורן</li>
                    <li>✓ פרדסיה</li>
                    <li>✓ כפר יונה</li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600">זמן הגעה ממוצע: 45-90 דקות</p>
                    <p className="text-sm text-gray-600">שירות זמין: 8:00-20:00</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">אזור השפלה</h3>
                  <ul className="grid grid-cols-2 gap-3 text-gray-700">
                    <li>✓ ראשון לציון</li>
                    <li>✓ רחובות</li>
                    <li>✓ נס ציונה</li>
                    <li>✓ יבנה</li>
                    <li>✓ גדרה</li>
                    <li>✓ אשדוד</li>
                    <li>✓ אשקלון</li>
                    <li>✓ קרית מלאכי</li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600">זמן הגעה ממוצע: 60-120 דקות</p>
                    <p className="text-sm text-gray-600">שירות זמין: 8:00-19:00</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">אזור ירושלים והסביבה</h3>
                  <ul className="grid grid-cols-2 gap-3 text-gray-700">
                    <li>✓ ירושלים</li>
                    <li>✓ מבשרת ציון</li>
                    <li>✓ מעלה אדומים</li>
                    <li>✓ בית שמש</li>
                    <li>✓ מודיעין</li>
                    <li>✓ בית"ר עילית</li>
                    <li>✓ גבעת זאב</li>
                    <li>✓ אפרת</li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600">זמן הגעה ממוצע: 60-120 דקות</p>
                    <p className="text-sm text-gray-600">שירות זמין: 8:00-19:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* מידע נוסף */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-3 text-blue-900">שירות חירום 24/7</h3>
                <p className="text-gray-700">זמין בכל אזורי השירות</p>
                <p className="text-sm text-gray-600 mt-2">תוספת של ₪250 לקריאות חירום</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-3 text-blue-900">דמי נסיעה</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>✓ עד 30 ק"מ - חינם</li>
                  <li>✓ מעל 30 ק"מ - ₪3 לק"מ</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-3 text-blue-900">זמני פעילות</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>א'-ה': 7:00-22:00</li>
                  <li>ו': 7:00-15:00</li>
                  <li>שבת: סגור</li>
                </ul>
              </div>
            </div>

            {/* הערה */}
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-center text-gray-700">
                <span className="font-bold">שימו לב:</span> זמני ההגעה עשויים להשתנות בהתאם לעומס ותנאי הדרך. במקרה של עיכוב, נעדכן אתכם מראש.
              </p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירה */}
        <section id="selection-guide" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איך לבחור קולט שמש מתאים?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">שיקולים מרכזיים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">1</span>
                    <div>
                      <h4 className="font-bold">גודל המשפחה</h4>
                      <p className="text-gray-600">התאמת נפח הדוד למספר הנפשות בבית</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">2</span>
                    <div>
                      <h4 className="font-bold">מיקום גיאוגרפי</h4>
                      <p className="text-gray-600">התאמה לתנאי האקלים והשמש באזור</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 text-xl">3</span>
                    <div>
                      <h4 className="font-bold">מבנה הגג</h4>
                      <p className="text-gray-600">בדיקת התאמה למבנה ושיפוע הגג</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">המלצות לפי גודל משפחה</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>2-3 נפשות</span>
                    <span className="text-blue-600">120 ליטר</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>4-5 נפשות</span>
                    <span className="text-blue-600">150 ליטר</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>6+ נפשות</span>
                    <span className="text-blue-600">200 ליטר</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">מפרט טכני מומלץ</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-blue-600">ציפוי סלקטיבי</h4>
                    <p className="text-gray-600">מומלץ לאזורים עם קרינת שמש בינונית</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">בידוד כפול</h4>
                    <p className="text-gray-600">חיוני לשמירה על חום המים לאורך זמן</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">מערכת אל-חוזר</h4>
                    <p className="text-gray-600">למניעת איבוד חום בלילה</p>
                  </div>
                </div>
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <img 
                  src="/images/solar-selection.jpg"
                  alt="בחירת קולט שמש מתאים"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מיתוסים ועובדות */}
        <section id="myths" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מיתוסים ועובדות על קולטי שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-600 mb-4">מיתוסים נפוצים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500">✗</span>
                    <div>
                      <h4 className="font-bold">״קולט שמש לא יעיל בחורף״</h4>
                      <p className="text-gray-600">קולט שמש איכותי יעיל גם בימים מעוננים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500">✗</span>
                    <div>
                      <h4 className="font-bold">״תחזוקה יקרה ומסובכת״</h4>
                      <p className="text-gray-600">תחזוקה פשוטה יחסית ועלות נמוכה לטווח ארוך</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500">✗</span>
                    <div>
                      <h4 className="font-bold">״לא מתאים לכל בית״</h4>
                      <p className="text-gray-600">קיימים פתרונות מותאמים לכל סוגי המבנים</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-green-600 mb-4">עובדות מוכחות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500">✓</span>
                    <div>
                      <h4 className="font-bold">חיסכון משמעותי</h4>
                      <p className="text-gray-600">חיסכון של עד 80% בהוצאות החשמל על חימום מים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500">✓</span>
                    <div>
                      <h4 className="font-bold">אורך חיים</h4>
                      <p className="text-gray-600">קולט שמש איכותי מחזיק מעמד 15-20 שנה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500">✓</span>
                    <div>
                      <h4 className="font-bold">ידידותי לסביבה</h4>
                      <p className="text-gray-600">הפחתה משמעותית בפליטת גזי חממה</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך התקנה */}
        <section id="installation" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך התקנת קולט שמש</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">📋</div>
              <h3 className="text-xl font-bold mb-4">שלב התכנון</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>בדיקת מבנה הגג</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>בחירת מיקום אופטימלי</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>תכנון תשתיות</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold mb-4">שלב ההתקנה</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>התקנת קונסטרוקציה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>חיבור צנרת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>התקנת דוד ובקרים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-4">בדיקות ואישורים</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>בדיקת אטימות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>כיול מערכת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <span>אישור בטיחות</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">דגשים חשובים להתקנה</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>התקנה על ידי מתקין מוסמך בלבד</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>שימוש בחומרים תקניים</span>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>הקפדה על תקני בטיחות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>קבלת אחריות יצרן</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אחריות ושירות */}
        <section id="warranty" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אחריות ושירות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">תנאי האחריות שלנו</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500">✓</span>
                    <div>
                      <h4 className="font-bold">אחריות יצרן</h4>
                      <p className="text-gray-600">10 שנים על הקולט והדוד</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500">✓</span>
                    <div>
                      <h4 className="font-bold">אחריות התקנה</h4>
                      <p className="text-gray-600">שנתיים על עבודת ההתקנה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500">✓</span>
                    <div>
                      <h4 className="font-bold">אחריות חלקים</h4>
                      <p className="text-gray-600">שנה על חלקי חילוף</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">שירות לקוחות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>מוקד שירות 24/7</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>זמן תגובה מהיר לקריאות שירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>טכנאים מוסמכים ומקצועיים</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">מה כולל השירות?</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-blue-600">ביקורת תקופתית</h4>
                    <p className="text-gray-600">בדיקה שנתית של המערכת</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">תיקונים</h4>
                    <p className="text-gray-600">טיפול בתקלות ונזילות</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600">חלקי חילוף</h4>
                    <p className="text-gray-600">החלפת רכיבים תקולים</p>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">טיפים לשמירה על האחריות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠️</span>
                    <span>שמירת תעודת האחריות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠️</span>
                    <span>ביצוע טיפולים תקופתיים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-500">⚠️</span>
                    <span>שימוש בחלקים מקוריים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 shadow-lg text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">צריכים עזרה עם קולט השמש?</h2>
          <p className="text-xl text-blue-100 mb-8">אנחנו כאן בשבילכם 24/7. צרו קשר עכשיו!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:052-4516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              התקשרו עכשיו
            </a>
            <button className="bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
              השאירו פרטים
            </button>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
