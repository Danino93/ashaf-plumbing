"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function SolarInstallationPage() {
  // נתוני SEO
  const seoData = {
    title: "התקנת דודי שמש מקצועית | שירות 24/7 | אשף האינסטלציה",
    description: "התקנת דודי שמש מקצועית על ידי מומחים מוסמכים ✓ אחריות מלאה ✓ שירות 24/7 ✓ מחירים הוגנים ✓ התקנה מהירה ומקצועית ✓ התקשרו עכשיו 052-4516082",
    keywords: ["התקנת דודי שמש", "התקנת דוד שמש", "החלפת דוד שמש", "תיקון דוד שמש", "שירות דודי שמש", "התקנת קולטי שמש", "דוד שמש חדש"],
    ogTitle: "התקנת דודי שמש מקצועית - שירות מהיר ואמין",
    ogDescription: "שירות התקנת דודי שמש מקצועי עם אחריות מלאה. צוות מומחים מוסמך, זמינות 24/7, והתחייבות למחיר הוגן.",
    ogImage: "/images/solar-heater-installation.jpg",
    openGraph: {
      title: "התקנת דודי שמש מקצועית | אשף האינסטלציה",
      description: "התקנת דודי שמש מקצועית על ידי מומחים מוסמכים. שירות 24/7, אחריות מלאה ומחירים הוגנים.",
      url: "https://ashaf-inst.co.il/water-heaters/solar-installation",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // נתוני Schema.org
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת דודי שמש מקצועית",
    description: "שירות התקנת דודי שמש מקצועי הכולל התקנה, החלפה ותיקון של דודי שמש וקולטים. שירות 24/7 עם אחריות מלאה.",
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
      name: "שירותי התקנת דודי שמש",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת דוד שמש חדש",
            description: "התקנה מקצועית של דוד שמש חדש כולל קולטים ואחריות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת דוד שמש ישן",
            description: "החלפת דוד שמש ישן בחדש כולל פירוק והתקנה מחדש"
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

  // נתוני Hero
  const heroData = {
    title: "התקנת דודי שמש מקצועית",
    subtitle: "שירות מהיר ואמין 24/7",
    description: "צוות מומחים מוסמך עם ניסיון של שנים בהתקנת דודי שמש. אחריות מלאה, מחירים הוגנים וזמינות מיידית.",
    mainImage: {
      src: "/images/solar-heater-hero.jpg",
      alt: "התקנת דוד שמש מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דודי מים", href: "/water-heaters" },
      { label: "התקנת דודי שמש", href: "/water-heaters/solar-installation" }
    ]
  };

  // נתוני מומחיות
  const expertData = {
    title: "המומחים להתקנת דודי שמש",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנת כל סוגי דודי השמש, עם דגש על איכות, בטיחות ושירות מעולה.",
    image: {
      src: "/images/expert-solar-installation.jpg",
      alt: "צוות מומחה בהתקנת דודי שמש"
    },
    stats: [
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "1000+",
        label: "התקנות מוצלחות",
        icon: "⭐"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "👍"
      }
    ],
    features: [
      {
        title: "התקנה מקצועית",
        description: "התקנה בטוחה ומקצועית של דודי שמש"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל העבודה והחלקים"
      }
    ]
  };

  // נתוני ניווט
  const navigationData = [
    {
      id: "about",
      label: "למה דוד שמש",
      href: "#about"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "types",
      label: "סוגי דודים",
      href: "#types"
    },
    {
      id: "technical-guide",
      label: "מדריך טכני",
      href: "#technical-guide"
    },
    {
      id: "price-comparison",
      label: "השוואת מחירים",
      href: "#price-comparison"
    },
    {
      id: "maintenance-guide",
      label: "מדריך תחזוקה",
      href: "#maintenance-guide"
    },
    {
      id: "regulations",
      label: "תקנים ותקנות",
      href: "#regulations"
    },
    {
      id: "myths",
      label: "מיתוסים ועובדות",
      href: "#myths"
    },
    {
      id: "safety-guide",
      label: "מדריך בטיחות",
      href: "#safety-guide"
    },
    {
      id: "selection-guide",
      label: "מדריך בחירה",
      href: "#selection-guide"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "gallery",
      label: "גלריית עבודות",
      href: "#gallery"
    },
    {
      id: "testimonials",
      label: "המלצות לקוחות",
      href: "#testimonials"
    }
  ];

  // נתוני כותרת ראשית
  const mainTitleData = {
    title: "התקנת דודי שמש מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי ואמין של התקנת דודי שמש, עם דגש על איכות, בטיחות ושביעות רצון מלאה של הלקוח."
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
      <div className="space-y-12 md:space-y-24">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">למה לבחור בדוד שמש?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">חיסכון בחשמל</h3>
                <p className="text-gray-700">דוד שמש מאפשר חיסכון של עד 80% בהוצאות החשמל על חימום מים.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-green-800 mb-2">ידידותי לסביבה</h3>
                <p className="text-gray-700">שימוש באנרגיה מתחדשת ללא פליטת גזי חממה.</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-800 mb-2">אורך חיים ארוך</h3>
                <p className="text-gray-700">דוד שמש איכותי יכול להחזיק מעמד 15-20 שנה עם תחזוקה נכונה.</p>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <img src="/images/solar-benefits.jpg" alt="יתרונות דוד שמש" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* סקשן 2: תהליך העבודה */}
        <section id="process" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">תהליך התקנת דוד השמש</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">יצירת קשר</h3>
              <p className="text-gray-600">פנייה ראשונית וקבלת הצעת מחיר</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">בדיקת השטח</h3>
              <p className="text-gray-600">סיור מקצועי והערכת צרכים</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">התקנה</h3>
              <p className="text-gray-600">התקנה מקצועית ובטוחה</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">בדיקה סופית</h3>
              <p className="text-gray-600">בדיקת תקינות ומתן אחריות</p>
            </div>
          </div>
        </section>

        {/* סקשן 3: סוגי דודים */}
        <section id="types" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">סוגי דודי שמש</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
              <img src="/images/basic-solar.jpg" alt="דוד שמש בסיסי" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-xl font-semibold mb-2">דוד שמש בסיסי</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• מתאים למשפחות קטנות</li>
                <li>• נפח: 120 ליטר</li>
                <li>• קולט אחד</li>
                <li>• אחריות לשנתיים</li>
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
              <img src="/images/advanced-solar.jpg" alt="דוד שמש משפחתי" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-xl font-semibold mb-2">דוד שמש משפחתי</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• מתאים למשפחות בינוניות</li>
                <li>• נפח: 150 ליטר</li>
                <li>• שני קולטים</li>
                <li>• אחריות ל-3 שנים</li>
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
              <img src="/images/premium-solar.jpg" alt="דוד שמש פרימיום" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-xl font-semibold mb-2">דוד שמש פרימיום</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• מתאים למשפחות גדולות</li>
                <li>• נפח: 200 ליטר</li>
                <li>• שני קולטים מתקדמים</li>
                <li>• אחריות ל-5 שנים</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך טכני */}
        <section id="technical-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">המדריך הטכני המקיף לדוד שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">מבנה דוד השמש</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">◆</span>
                    <div>
                      <strong className="block text-gray-900">דוד האגירה:</strong>
                      מיכל מבודד המיועד לאחסון המים החמים. מצופה אמייל או נירוסטה למניעת קורוזיה.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">◆</span>
                    <div>
                      <strong className="block text-gray-900">קולטי השמש:</strong>
                      לוחות מיוחדים הקולטים את קרינת השמש והופכים אותה לאנרגיית חום.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">◆</span>
                    <div>
                      <strong className="block text-gray-900">צנרת מחברת:</strong>
                      מערכת צינורות מבודדת המחברת בין הקולטים לדוד.
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">עקרון הפעולה</h3>
                <p className="text-gray-700 mb-4">
                  דוד השמש פועל בשיטת הסיפון התרמי (תרמוסיפון): המים הקרים יורדים לתחתית הקולט, מתחממים על ידי קרינת השמש ועולים בחזרה לדוד בשל צפיפותם הנמוכה יותר.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                    מים קרים
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    מים חמים
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">מפרט טכני מפורט</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="font-medium">נפח דוד סטנדרטי:</span>
                    <span>120-200 ליטר</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="font-medium">שטח קולט ממוצע:</span>
                    <span>2-2.5 מ"ר</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="font-medium">טמפרטורת מים מקסימלית:</span>
                    <span>60-70°C</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="font-medium">לחץ עבודה:</span>
                    <span>עד 8 בר</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">אורך חיים ממוצע:</span>
                    <span>15-20 שנה</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-800 mb-4">יעילות אנרגטית</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-gradient-to-r from-green-200 to-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">חיסכון בחשמל: 80%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">ניצול אנרגיית שמש: 65%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-14 h-2 bg-gradient-to-r from-yellow-200 to-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">איבוד חום: 15%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
        <section id="price-comparison" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">השוואת מחירים וכדאיות כלכלית</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-right">סוג המערכת</th>
                  <th className="p-4 text-center">מחיר התקנה</th>
                  <th className="p-4 text-center">חיסכון שנתי</th>
                  <th className="p-4 text-center">החזר השקעה</th>
                  <th className="p-4 text-center">אחריות</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-semibold">דוד שמש בסיסי</div>
                    <div className="text-sm text-gray-600">120 ליטר, קולט יחיד</div>
                  </td>
                  <td className="p-4 text-center">₪4,500-5,500</td>
                  <td className="p-4 text-center text-green-600">₪1,200-1,500</td>
                  <td className="p-4 text-center">3-4 שנים</td>
                  <td className="p-4 text-center">שנתיים</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-semibold">דוד שמש משפחתי</div>
                    <div className="text-sm text-gray-600">150 ליטר, שני קולטים</div>
                  </td>
                  <td className="p-4 text-center">₪5,500-6,500</td>
                  <td className="p-4 text-center text-green-600">₪1,500-1,800</td>
                  <td className="p-4 text-center">3-4 שנים</td>
                  <td className="p-4 text-center">3 שנים</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-semibold">דוד שמש פרימיום</div>
                    <div className="text-sm text-gray-600">200 ליטר, שני קולטים מתקדמים</div>
                  </td>
                  <td className="p-4 text-center">₪6,500-8,000</td>
                  <td className="p-4 text-center text-green-600">₪1,800-2,200</td>
                  <td className="p-4 text-center">4-5 שנים</td>
                  <td className="p-4 text-center">5 שנים</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-2">עלויות נלוות</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• התקנה: כלול במחיר</li>
                <li>• תחזוקה שנתית: ₪200-300</li>
                <li>• החלפת גוף חימום: ₪300-500</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-2">חיסכון לטווח ארוך</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• חיסכון חודשי: ₪100-180</li>
                <li>• חיסכון לאחר 5 שנים: ₪6,000-10,800</li>
                <li>• חיסכון לאחר 10 שנים: ₪12,000-21,600</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-2">כדאיות כלכלית</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• ROI ממוצע: 25%-35%</li>
                <li>• ערך הנכס: עלייה של 1%-2%</li>
                <li>• חיסכון בפליטת CO2: 2-3 טון בשנה</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה */}
        <section id="maintenance-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך תחזוקה מקיף לדוד שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-yellow-800 mb-4">בדיקות תקופתיות מומלצות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-yellow-200 rounded-full text-yellow-800 font-semibold">1</div>
                    <div>
                      <strong className="block text-gray-900">בדיקה חודשית:</strong>
                      <p className="text-gray-600">בדיקת לחץ מים, חיפוש נזילות ובדיקת תקינות ברז הביטחון</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-yellow-200 rounded-full text-yellow-800 font-semibold">2</div>
                    <div>
                      <strong className="block text-gray-900">בדיקה חצי שנתית:</strong>
                      <p className="text-gray-600">ניקוי קולטים, בדיקת בידוד צנרת ובדיקת אבנית</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[24px] h-6 flex items-center justify-center bg-yellow-200 rounded-full text-yellow-800 font-semibold">3</div>
                    <div>
                      <strong className="block text-gray-900">בדיקה שנתית:</strong>
                      <p className="text-gray-600">בדיקת מערכת חשמל, בדיקת אנודה מגנזיום וניקוי יסודי</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-red-800 mb-4">סימני אזהרה לתקלות</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    ירידה בלחץ המים החמים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    מים חמים לא מספיק ביום שמש
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    רעשים חריגים ממערכת הדוד
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠️</span>
                    נזילות או חלודה נראית לעין
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-800 mb-4">טיפים לתחזוקה נכונה</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-green-200 rounded-lg">
                      <span className="text-green-800">💡</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">ניקוי קולטים</strong>
                      <p className="text-gray-600">נקו את הקולטים מאבק ולכלוך בעזרת מטלית רכה ומים. הימנעו משימוש בחומרי ניקוי חריפים.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-green-200 rounded-lg">
                      <span className="text-green-800">💡</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">טיפול באבנית</strong>
                      <p className="text-gray-600">מומלץ לבצע טיפול מונע אבנית אחת לשנה על ידי איש מקצוע מוסמך.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-green-200 rounded-lg">
                      <span className="text-green-800">💡</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">בידוד צנרת</strong>
                      <p className="text-gray-600">בדקו את תקינות הבידוד של הצנרת למניעת איבוד חום ונזקי מזג אוויר.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">מתי לפנות למקצוען?</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📞</span>
                    בעת נזילות או חלודה נראית לעין
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📞</span>
                    כאשר המים לא מתחממים מספיק
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📞</span>
                    בעת רעשים חריגים מהמערכת
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">📞</span>
                    לביצוע טיפול שנתי מקיף
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="regulations" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">תקנים ותקנות בהתקנת דודי שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-indigo-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-indigo-800 mb-4">תקנים ישראליים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-indigo-200 rounded-lg text-indigo-800">
                      <span>📜</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">תקן 579</strong>
                      <p className="text-gray-600">תקן ישראלי רשמי למערכות סולאריות לחימום מים.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-indigo-200 rounded-lg text-indigo-800">
                      <span>📜</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">תקן 69</strong>
                      <p className="text-gray-600">תקן לבטיחות מכשירי חשמל ביתיים ומכשירים דומים.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-indigo-200 rounded-lg text-indigo-800">
                      <span>📜</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">תקן 1205</strong>
                      <p className="text-gray-600">תקן להתקנת מתקני תברואה ובדיקתם.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">דרישות בטיחות</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    התקנה על ידי מתקין מוסמך בלבד
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    שימוש בחומרים העומדים בתקן הישראלי
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    התקנת שסתום בטחון תקני
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    בדיקת לחץ מים לפי התקן
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-teal-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-teal-800 mb-4">תקנות בנייה</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-teal-200 rounded-lg text-teal-800">
                      <span>🏗️</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">מיקום התקנה</strong>
                      <p className="text-gray-600">חובת התקנה במקום נגיש לתחזוקה ובהתאם להנחיות העירייה.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-teal-200 rounded-lg text-teal-800">
                      <span>🏗️</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">חיזוק מבנה</strong>
                      <p className="text-gray-600">חובת בדיקת עומסים ואישור קונסטרוקטור במידת הצורך.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-orange-800 mb-4">אישורים נדרשים</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-orange-200 rounded-lg text-orange-800">
                      <span>📋</span>
                    </div>
                    <div>
                      <strong className="block">אישור מתקין מוסמך</strong>
                      <p className="text-sm text-gray-600">תעודת הסמכה ממשרד העבודה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-orange-200 rounded-lg text-orange-800">
                      <span>📋</span>
                    </div>
                    <div>
                      <strong className="block">אישור בדיקת תקינות</strong>
                      <p className="text-sm text-gray-600">בדיקת מערכת לאחר התקנה</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מיתוסים ועובדות */}
        <section id="myths" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מיתוסים ועובדות על דודי שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-red-800 mb-4">מיתוסים נפוצים</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-red-200 rounded-lg text-red-800">
                      <span>❌</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">"דוד שמש לא יעיל בחורף"</strong>
                      <p className="text-gray-600">למרות שהיעילות יורדת, דוד שמש עדיין מספק חימום משמעותי גם בימי חורף.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-red-200 rounded-lg text-red-800">
                      <span>❌</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">"התקנה יקרה מדי"</strong>
                      <p className="text-gray-600">ההשקעה הראשונית מתקזזת תוך 3-4 שנים בממוצע דרך חיסכון בחשמל.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-red-200 rounded-lg text-red-800">
                      <span>❌</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">"תחזוקה מסובכת"</strong>
                      <p className="text-gray-600">תחזוקה בסיסית פשוטה וניתנת לביצוע עצמי, עם בדיקה מקצועית שנתית בלבד.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-800 mb-4">עובדות מוכחות</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-green-200 rounded-lg text-green-800">
                      <span>✓</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">חיסכון מוכח בחשמל</strong>
                      <p className="text-gray-600">מחקרים מראים חיסכון של 70-80% בהוצאות החשמל על חימום מים.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-green-200 rounded-lg text-green-800">
                      <span>✓</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">אורך חיים ארוך</strong>
                      <p className="text-gray-600">דוד שמש איכותי מחזיק מעמד 15-20 שנה עם תחזוקה נכונה.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-green-200 rounded-lg text-green-800">
                      <span>✓</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">השפעה סביבתית חיובית</strong>
                      <p className="text-gray-600">הפחתה משמעותית בפליטת גזי חממה ושימוש באנרגיה מתחדשת.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">נתונים סטטיסטיים</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gradient-to-r from-blue-200 to-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">85% מהבתים בישראל משתמשים בדוד שמש</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-gradient-to-r from-green-200 to-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">4% חיסכון שנתי בצריכת החשמל הלאומית</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-gradient-to-r from-yellow-200 to-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">2.5 טון הפחתה בפליטת CO2 לבית בשנה</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety-guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך בטיחות מקיף להתקנת דוד שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-red-800 mb-4">הנחיות בטיחות חיוניות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-red-200 rounded-lg text-red-800">
                      <span>⚠️</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">עבודה בגובה</strong>
                      <p className="text-gray-600">חובת שימוש בציוד בטיחות מלא: רתמת בטיחות, קסדה ונעלי עבודה. אין לעבוד בתנאי מזג אוויר קיצוניים.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-red-200 rounded-lg text-red-800">
                      <span>⚠️</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">חיבורי חשמל</strong>
                      <p className="text-gray-600">חובת ניתוק זרם החשמל לפני תחילת העבודה. חיבורים חשמליים יבוצעו רק על ידי חשמלאי מוסמך.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-red-200 rounded-lg text-red-800">
                      <span>⚠️</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">לחץ מים</strong>
                      <p className="text-gray-600">יש לוודא התקנת שסתום בטחון תקני ובדיקת לחץ מים לפי התקן.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-orange-800 mb-4">ציוד בטיחות נדרש</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-orange-500">🦺</span>
                    <span>רתמת בטיחות</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-500">⛑️</span>
                    <span>קסדת מגן</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-500">🥾</span>
                    <span>נעלי עבודה</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-500">🧤</span>
                    <span>כפפות עבודה</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-500">👓</span>
                    <span>משקפי מגן</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-500">🔧</span>
                    <span>כלי עבודה תקניים</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-yellow-800 mb-4">נהלי חירום</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-yellow-200 rounded-lg text-yellow-800">
                      <span>🚨</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">במקרה של נפילה</strong>
                      <p className="text-gray-600">יש להזעיק עזרה רפואית מיידית ולא לזוז עד להגעת צוות חירום.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-yellow-200 rounded-lg text-yellow-800">
                      <span>🚨</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">במקרה של התחשמלות</strong>
                      <p className="text-gray-600">יש לנתק את זרם החשמל מיידית ולהזעיק עזרה רפואית.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-yellow-200 rounded-lg text-yellow-800">
                      <span>🚨</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">במקרה של פיצוץ צנרת</strong>
                      <p className="text-gray-600">יש לסגור את ברז המים הראשי ולהזמין איש מקצוע.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-800 mb-4">בדיקות בטיחות תקופתיות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    בדיקת תקינות שסתום הביטחון מדי חודש
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    בדיקת חיבורי חשמל כל חצי שנה
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    בדיקת תקינות קונסטרוקציה שנתית
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    בדיקת איטום וחיבורי צנרת כל רבעון
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירה */}
        <section id="selection-guide" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">המדריך המקיף לבחירת דוד שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">שיקולים עיקריים בבחירת דוד שמש</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-blue-200 rounded-lg text-blue-800">
                      <span>👨‍👩‍👧‍👦</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">גודל המשפחה</strong>
                      <p className="text-gray-600">
                        • זוג: 120 ליטר
                        • משפחה קטנה: 150 ליטר
                        • משפחה גדולה: 200 ליטר ומעלה
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-blue-200 rounded-lg text-blue-800">
                      <span>🏠</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">מיקום ההתקנה</strong>
                      <p className="text-gray-600">
                        • כיוון הגג
                        • הצללה
                        • מרחק מחדר האמבטיה
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="min-w-[32px] h-8 flex items-center justify-center bg-blue-200 rounded-lg text-blue-800">
                      <span>💰</span>
                    </div>
                    <div>
                      <strong className="block text-gray-900">תקציב</strong>
                      <p className="text-gray-600">
                        • עלות רכישה
                        • עלויות התקנה
                        • חיסכון ארוך טווח
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">טיפים לבחירה נכונה</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">💡</span>
                    בדקו את איכות הציפוי הפנימי של הדוד
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">💡</span>
                    וודאו שהדוד עומד בתקן הישראלי
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">💡</span>
                    בחרו בקולטים עם ציפוי סלקטיבי
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">💡</span>
                    בדקו את תקופת האחריות והשירות
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-teal-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-teal-800 mb-4">צ'קליסט לבחירת דוד שמש</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded text-teal-600" />
                    <span className="text-gray-700">בדיקת גודל מתאים למשפחה</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded text-teal-600" />
                    <span className="text-gray-700">בדיקת תקנים ואישורים</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded text-teal-600" />
                    <span className="text-gray-700">השוואת מחירים בין ספקים</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded text-teal-600" />
                    <span className="text-gray-700">בדיקת תנאי אחריות</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded text-teal-600" />
                    <span className="text-gray-700">בדיקת זמינות חלקי חילוף</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded text-teal-600" />
                    <span className="text-gray-700">בדיקת שירות לקוחות</span>
                  </div>
                </div>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-amber-800 mb-4">שאלות מפתח לספק</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500">❓</span>
                    מה משך ותנאי האחריות המלאים?
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500">❓</span>
                    האם המחיר כולל התקנה ואביזרים?
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500">❓</span>
                    מה זמן ההגעה במקרה של תקלה?
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500">❓</span>
                    האם יש עלות לקריאות שירות?
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות השירות */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-3xl font-bold text-center text-white mb-8">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">מהירות</h3>
              <p className="text-blue-100">הגעה מהירה תוך 24 שעות</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">אחריות</h3>
              <p className="text-blue-100">אחריות מלאה על העבודה</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">מחיר הוגן</h3>
              <p className="text-blue-100">תמורה מלאה לכספך</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👨‍🔧</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">מקצועיות</h3>
              <p className="text-blue-100">צוות מוסמך ומנוסה</p>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">שאלות נפוצות</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-semibold mb-2">כמה זמן לוקחת התקנת דוד שמש?</h3>
              <p className="text-gray-600">התקנה סטנדרטית אורכת בין 3-4 שעות, תלוי בסוג הדוד ומורכבות ההתקנה.</p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-semibold mb-2">האם יש אחריות על ההתקנה?</h3>
              <p className="text-gray-600">כן, אנו מספקים אחריות מלאה על העבודה והחלקים לתקופה של עד 5 שנים.</p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-semibold mb-2">מה כולל השירות?</h3>
              <p className="text-gray-600">השירות כולל פירוק הדוד הישן, התקנת הדוד החדש, חיבור לתשתיות, בדיקת תקינות ומתן אחריות.</p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-semibold mb-2">האם אתם עובדים בכל הארץ?</h3>
              <p className="text-gray-600">אנו מספקים שירות באזור חיפה והקריות. לאזורים אחרים יש לתאם מראש.</p>
            </div>
          </div>
        </section>

        {/* סקשן 6: גלריית עבודות */}
        <section className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">גלריית עבודות</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="/images/work1.jpg" alt="התקנת דוד שמש 1" className="w-full h-48 object-cover rounded-lg" />
            <img src="/images/work2.jpg" alt="התקנת דוד שמש 2" className="w-full h-48 object-cover rounded-lg" />
            <img src="/images/work3.jpg" alt="התקנת דוד שמש 3" className="w-full h-48 object-cover rounded-lg" />
            <img src="/images/work4.jpg" alt="התקנת דוד שמש 4" className="w-full h-48 object-cover rounded-lg" />
          </div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מה הלקוחות אומרים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-4 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2 text-gray-600">5.0</div>
              </div>
              <p className="text-gray-700 mb-4">"שירות מעולה ומקצועי. הגיעו בזמן, עבדו נקי ומסודר. ממליץ בחום!"</p>
              <div className="text-gray-600">- יוסי כהן, חיפה</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2 text-gray-600">5.0</div>
              </div>
              <p className="text-gray-700 mb-4">"מקצוענים אמיתיים. עשו עבודה מצוינת בהתקנת דוד השמש החדש."</p>
              <div className="text-gray-600">- רונית לוי, קרית ביאליק</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2 text-gray-600">5.0</div>
              </div>
              <p className="text-gray-700 mb-4">"שירות אדיב, מקצועי ומהיר. מחיר הוגן ותוצאה מעולה."</p>
              <div className="text-gray-600">- דוד ישראלי, קרית מוצקין</div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 shadow-lg text-white text-center">
          <h2 className="text-4xl font-bold text-white mb-4">צריכים התקנת דוד שמש?</h2>
          <p className="text-xl text-blue-100 mb-8">צרו קשר עכשיו וקבלו הצעת מחיר משתלמת!</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:052-4516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              התקשרו עכשיו
            </a>
            <a href="#contact" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
              השאירו פרטים
            </a>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}