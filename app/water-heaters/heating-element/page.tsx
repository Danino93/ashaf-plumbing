import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function HeatingElementPage() {
  // SEO Data
  const seoData = {
    title: "החלפת גוף חימום לדוד חשמל | תיקון גוף חימום לדוד - אשף האינסטלציה",
    description: "שירות מקצועי להחלפת גוף חימום לדוד חשמל. מומחים בתיקון והחלפת גופי חימום לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה על העבודה. ☎ 052-4516082",
    keywords: ["גוף חימום לדוד", "החלפת גוף חימום לדוד", "תיקון גוף חימום", "גוף חימום לדוד חשמל", "מחיר גוף חימום לדוד", "התקנת גוף חימום לדוד"],
    openGraph: {
      title: "החלפת גוף חימום לדוד חשמל | מומחים בתיקון גופי חימום",
      description: "שירות מקצועי להחלפת גוף חימום לדוד חשמל. מומחים בתיקון והחלפת גופי חימום לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות ואחריות מלאה.",
      url: "https://ashaf-inst.co.il/water-heaters/heating-element",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "החלפת גוף חימום לדוד חשמל",
    description: "שירות מקצועי להחלפת ותיקון גופי חימום לדודי חשמל. עבודה מקצועית עם אחריות מלאה.",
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
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי החלפת גוף חימום",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת גוף חימום לדוד חשמל",
            description: "שירות החלפת גוף חימום מקצועי לכל סוגי הדודים"
          }
        }
      ]
    }
  };

  // Hero Section Data
  const heroData = {
    title: "החלפת גוף חימום לדוד חשמל",
    subtitle: "שירות מקצועי 24/7",
    description: "מומחים בהחלפת גופי חימום לכל סוגי הדודים. הגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה.",
    mainImage: {
      src: "/images/heating-element-repair.jpg",
      alt: "החלפת גוף חימום לדוד חשמל"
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
        label: "החלפת גוף חימום",
        href: "/water-heaters/heating-element"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "מומחים בהחלפת גופי חימום",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהחלפת גופי חימום לכל סוגי הדודים, עם ניסיון של שנים בתחום.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה בהחלפת גוף חימום"
    },
    stats: [
      {
        value: "15+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
      },
      {
        value: "1000+",
        label: "לקוחות מרוצים",
        icon: "😊"
      }
    ],
    features: [
      {
        title: "מומחיות מקצועית",
        description: "צוות מיומן עם הכשרה מקיפה בכל סוגי הדודים וגופי החימום"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל מקום בחיפה והקריות"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על העבודה והחלקים לשקט נפשי מלא"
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
      id: "symptoms",
      label: "סימנים לתקלה",
      href: "#symptoms"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "types",
      label: "סוגי גופי חימום",
      href: "#types"
    },
    {
      id: "price-comparison",
      label: "השוואת מחירים",
      href: "#price-comparison"
    },
    {
      id: "savings-calculator",
      label: "מחשבון חיסכון",
      href: "#savings-calculator"
    },
    {
      id: "manufacturers",
      label: "השוואת יצרנים",
      href: "#manufacturers"
    },
    {
      id: "self-installation",
      label: "מדריך התקנה עצמית",
      href: "#self-installation"
    },
    {
      id: "advantages",
      label: "למה לבחור בנו",
      href: "#advantages"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "maintenance",
      label: "טיפים לתחזוקה",
      href: "#maintenance"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירות החלפת גוף חימום מקצועי",
    subtitle: "פתרון מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי להחלפת גוף חימום לדוד חשמל, עם אחריות מלאה על העבודה והחלקים. הצוות שלנו מגיע מצויד בכל הכלים והחלקים הנדרשים לביצוע העבודה במקום."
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
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה צריך להחליף גוף חימום לדוד?</h2>
            <div className="prose prose-lg">
              <p className="text-gray-700">
                גוף החימום הוא אחד הרכיבים החשובים ביותר בדוד החשמל שלכם. הוא אחראי על חימום המים ותקלה בו יכולה להשפיע משמעותית על איכות החיים שלכם. החלפת גוף חימום נדרשת במקרים של:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>אין מים חמים בדוד</li>
                <li>המים לא מתחממים מספיק</li>
                <li>קפיצת ממסר פחת</li>
                <li>רעשים חריגים מהדוד</li>
                <li>חשבון חשמל גבוה במיוחד</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 2: סימנים לתקלה */}
        <section id="symptoms" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איך לזהות תקלה בגוף החימום?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">סימן 1: אין מים חמים</h3>
                  <p className="text-gray-700">המים נשארים קרים גם לאחר המתנה ארוכה והדוד מופעל</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">סימן 2: חימום לא אחיד</h3>
                  <p className="text-gray-700">המים מתחממים באופן לא אחיד או לא מגיעים לטמפרטורה הרצויה</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">סימן 3: רעשים חריגים</h3>
                  <p className="text-gray-700">נשמעים רעשי רתיחה או צלילים חריגים מהדוד</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">סימן 4: צריכת חשמל גבוהה</h3>
                  <p className="text-gray-700">עלייה משמעותית בחשבון החשמל ללא שינוי בהרגלי השימוש</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך החלפת גוף חימום</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">אבחון ראשוני</h3>
                  <p className="text-gray-700">בדיקה מקיפה של הדוד וגוף החימום לאיתור הבעיה המדויקת</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">בחירת גוף חימום מתאים</h3>
                  <p className="text-gray-700">התאמת גוף חימום חדש בהתאם לסוג הדוד והצרכים שלכם</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">החלפה מקצועית</h3>
                  <p className="text-gray-700">ביצוע ההחלפה תוך שימוש בכלים מקצועיים ובטיחותיים</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">בדיקה ואחריות</h3>
                  <p className="text-gray-700">בדיקת תקינות מקיפה ומתן אחריות על העבודה והחלקים</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: סוגי גופי חימום */}
        <section id="types" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סוגי גופי חימום</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">גוף חימום רגיל</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• מתאים לדודי חשמל סטנדרטיים</li>
                  <li>• הספק של 2500-3000 וואט</li>
                  <li>• אורך חיים ממוצע של 3-5 שנים</li>
                  <li>• מחיר משתלם</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">גוף חימום מוגן אבנית</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• עמידות גבוהה בפני אבנית</li>
                  <li>• אורך חיים ממושך יותר</li>
                  <li>• חיסכון בחשמל</li>
                  <li>• מתאים לאזורים עם מים קשים</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
        <section id="price-comparison" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת מחירים - גופי חימום</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right border-b-2 border-blue-100">סוג גוף החימום</th>
                    <th className="p-4 text-right border-b-2 border-blue-100">מחיר ממוצע</th>
                    <th className="p-4 text-right border-b-2 border-blue-100">אורך חיים</th>
                    <th className="p-4 text-right border-b-2 border-blue-100">התאמה לדודים</th>
                    <th className="p-4 text-right border-b-2 border-blue-100">יתרונות עיקריים</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">גוף חימום סטנדרטי</td>
                    <td className="p-4 border-b border-gray-200">₪200-300</td>
                    <td className="p-4 border-b border-gray-200">3-5 שנים</td>
                    <td className="p-4 border-b border-gray-200">כל סוגי הדודים החשמליים</td>
                    <td className="p-4 border-b border-gray-200">מחיר משתלם, זמינות גבוהה</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">גוף חימום מוגן אבנית</td>
                    <td className="p-4 border-b border-gray-200">₪400-600</td>
                    <td className="p-4 border-b border-gray-200">5-8 שנים</td>
                    <td className="p-4 border-b border-gray-200">דודי חשמל מתקדמים</td>
                    <td className="p-4 border-b border-gray-200">עמידות גבוהה, חיסכון בחשמל</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">גוף חימום טיטניום</td>
                    <td className="p-4 border-b border-gray-200">₪800-1000</td>
                    <td className="p-4 border-b border-gray-200">8-12 שנים</td>
                    <td className="p-4 border-b border-gray-200">דודים מקצועיים</td>
                    <td className="p-4 border-b border-gray-200">אמינות מקסימלית, חיי שירות ארוכים</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-500 mt-4">* המחירים הם להערכה בלבד וכוללים התקנה מקצועית</p>
          </div>
        </section>

        {/* סקשן חדש: מחשבון חיסכון */}
        <section id="savings-calculator" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מחשבון חיסכון בחשמל</h2>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">צריכת חשמל חודשית ממוצעת (קוט"ש)</label>
                    <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="הכנס צריכה חודשית" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">גיל גוף החימום הנוכחי (שנים)</label>
                    <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="הכנס גיל" />
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    חשב חיסכון
                  </button>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">תוצאות החיסכון המשוער</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-600">חיסכון חודשי משוער:</p>
                      <p className="text-2xl font-bold text-green-600">₪50-100</p>
                    </div>
                    <div>
                      <p className="text-gray-600">חיסכון שנתי משוער:</p>
                      <p className="text-2xl font-bold text-green-600">₪600-1,200</p>
                    </div>
                    <div>
                      <p className="text-gray-600">החזר השקעה משוער:</p>
                      <p className="text-lg font-semibold text-blue-600">6-12 חודשים</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואה בין יצרנים */}
        <section id="manufacturers" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת יצרני גופי חימום מובילים</h2>
            <div className="grid gap-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center p-2">
                    <span className="text-2xl font-bold text-blue-600">A+</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Thermex</h3>
                    <p className="text-gray-600">מוביל עולמי בייצור גופי חימום</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אחריות יצרן ל-5 שנים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    טכנולוגיית הגנה מתקדמת מפני אבנית
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    חיסכון מוכח של עד 30% בחשמל
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center p-2">
                    <span className="text-2xl font-bold text-blue-600">A</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Elco</h3>
                    <p className="text-gray-600">איכות אירופאית מוכחת</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אחריות יצרן ל-3 שנים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    מערכת בטיחות כפולה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    התאמה לכל סוגי הדודים
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center p-2">
                    <span className="text-2xl font-bold text-blue-600">B+</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Chromagen</h3>
                    <p className="text-gray-600">איכות ישראלית מובילה</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אחריות יצרן לשנתיים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    זמינות גבוהה של חלקי חילוף
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    מחיר משתלם ביחס לאיכות
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך התקנה עצמית */}
        <section id="self-installation" className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך התקנה עצמית - גוף חימום לדוד</h2>
            
            <div className="space-y-8">
              {/* שלב 1: הכנה */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="text-xl font-semibold">הכנה ובטיחות</h3>
                </div>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>נתקו את החשמל לדוד במפסק הראשי</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>סגרו את ברז המים הראשי</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>הכינו כלי עבודה: מפתח צינורות, מברג בוחן, סרט טפלון</p>
                  </div>
                </div>
              </div>

              {/* שלב 2: פירוק */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-blue-600">2</span>
                  </div>
                  <h3 className="text-xl font-semibold">פירוק גוף החימום הישן</h3>
                </div>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>הסירו את מכסה הפלסטיק המגן על החיבורים החשמליים</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>נתקו את החוטים החשמליים (צלמו לפני הניתוק לזכור את הסדר)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>שחררו את גוף החימום בעזרת מפתח צינורות</p>
                  </div>
                </div>
              </div>

              {/* שלב 3: התקנה */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-blue-600">3</span>
                  </div>
                  <h3 className="text-xl font-semibold">התקנת גוף החימום החדש</h3>
                </div>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>נקו היטב את פתח ההברגה מאטמים ישנים</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>לפפו סרט טפלון על הברגת גוף החימום החדש</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>הבריגו את גוף החימום החדש וחברו את החוטים החשמליים</p>
                  </div>
                </div>
              </div>

              {/* שלב 4: בדיקה */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-blue-600">4</span>
                  </div>
                  <h3 className="text-xl font-semibold">בדיקה והפעלה</h3>
                </div>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>פתחו את ברז המים ובדקו נזילות</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>חברו את החשמל והמתינו לחימום</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>בדקו את טמפרטורת המים לאחר שעה</p>
                  </div>
                </div>
              </div>

              {/* אזהרה נוספת */}
              <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-red-800 mb-3">חשוב לזכור!</h3>
                <ul className="space-y-2 text-red-700">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>אם אינכם בטוחים בכל שלב - הזמינו איש מקצוע</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>התקנה לא נכונה עלולה לגרום לנזק לרכוש או לסכנת חיים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>שמרו על כללי הבטיחות בכל שלב</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: יתרונות השירות */}
        <section id="advantages" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בנו?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">זמינות 24/7</h3>
                <p className="text-gray-600">זמינים עבורכם בכל שעה, כולל שבתות וחגים</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">אחריות מלאה</h3>
                <p className="text-gray-600">אחריות על העבודה והחלקים</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">מחירים הוגנים</h3>
                <p className="text-gray-600">תמחור שקוף ללא הפתעות</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-semibold mb-2">כמה זמן לוקח להחליף גוף חימום?</h3>
                <p className="text-gray-700">החלפת גוף חימום אורכת בממוצע כשעה, כולל בדיקות תקינות.</p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-semibold mb-2">האם יש אחריות על גוף החימום החדש?</h3>
                <p className="text-gray-700">כן, אנו מספקים אחריות מלאה על גוף החימום החדש ועל העבודה.</p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-semibold mb-2">כמה עולה החלפת גוף חימום?</h3>
                <p className="text-gray-700">המחיר משתנה בהתאם לסוג הדוד וגוף החימום. צרו קשר לקבלת הצעת מחיר.</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 7: טיפים לתחזוקה */}
        <section id="maintenance" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים לתחזוקת דוד חשמל</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">בדיקה תקופתית</h3>
                  <p className="text-gray-700">מומלץ לבצע בדיקת תקינות לדוד אחת לשנה</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">ניקוי אבנית</h3>
                  <p className="text-gray-700">טיפול באבנית מונע נזק לגוף החימום ומאריך את חייו</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">כיוון טמפרטורה</h3>
                  <p className="text-gray-700">שמירה על טמפרטורה מתאימה חוסכת בחשמל ומאריכה את חיי הדוד</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">תחזוקה מונעת</h3>
                  <p className="text-gray-700">טיפול מונע יכול למנוע תקלות ולחסוך כסף בטווח הארוך</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">זקוקים להחלפת גוף חימום?</h2>
            <p className="text-xl mb-6">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:052-4516082" className="inline-flex items-center justify-center px-6 py-3 border-2 border-white rounded-xl text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                התקשרו עכשיו
              </a>
              <a href="#contact-form" className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-colors">
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
