import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function ElectricTimerPage() {
  // SEO Data
  const seoData = {
    title: "שעון לדוד חשמל | התקנה ותיקון מקצועי - אשף האינסטלציה",
    description: "התקנה והחלפת שעון לדוד חשמל ⭐ שירות מקצועי 24/7 ⭐ טכנאים מוסמכים ⭐ אחריות מלאה ⭐ מחירים הוגנים ⭐ זמין בכל הארץ ⭐ התקשרו עכשיו 052-4516082",
    keywords: ["שעון לדוד חשמל", "טיימר לדוד", "החלפת שעון דוד", "תיקון שעון דוד", "התקנת טיימר לדוד", "מפסק שעון לדוד", "שעון דוד דיגיטלי", "שעון שבת לדוד"],
    ogTitle: "התקנה מקצועית של שעון לדוד חשמל - שירות 24/7",
    ogUrl: "https://ashaf-d.com/water-heaters/electric-timer",
    ogDescription: "שירות מקצועי להתקנה והחלפת שעון לדוד חשמל. מגיעים תוך 30 דקות, עם אחריות מלאה ומחירים הוגנים.",
    ogImage: "/images/electric-timer-og.jpg"
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת שעון לדוד חשמל",
    description: "שירות מקצועי להתקנה והחלפת שעון לדוד חשמל, כולל אחריות מלאה ומחירים הוגנים",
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
      name: "שירותי התקנת שעון דוד",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת שעון דוד חדש",
            description: "התקנה מקצועית של שעון דוד חשמלי חדש"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת שעון דוד קיים",
            description: "החלפת שעון דוד ישן בחדש כולל אחריות"
          }
        }
      ]
    }
  };

  // Hero Section Data
  const heroData = {
    title: "התקנת שעון לדוד חשמל",
    subtitle: "שירות מקצועי 24/7",
    description: "שירות מקצועי להתקנה והחלפת שעון לדוד חשמל. צוות מיומן, אחריות מלאה ומחירים הוגנים. מגיעים תוך 30 דקות!",
    mainImage: {
      src: "/images/electric-timer-hero.jpg",
      alt: "התקנת שעון לדוד חשמל"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "דוד חשמל",
        href: "/water-heaters"
      },
      {
        label: "שעון לדוד חשמל",
        href: "/water-heaters/electric-timer"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים להתקנת שעון דוד",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנה והחלפה של שעוני דוד חשמליים. אנו מספקים שירות מקצועי, אמין ומהיר.",
    image: {
      src: "/images/expert-timer.jpg",
      alt: "מומחה בהתקנת שעון דוד"
    },
    stats: [
      {
        value: "1,500+",
        label: "התקנות מוצלחות",
        icon: "🔧"
      },
      {
        value: "98%",
        label: "שביעות רצון לקוחות",
        icon: "⭐"
      },
      {
        value: "24/7",
        label: "זמינות לקריאות",
        icon: "🕒"
      },
      {
        value: "30",
        label: "דקות זמן הגעה",
        icon: "⚡"
      }
    ],
    features: [
      {
        title: "טכנאים מוסמכים",
        description: "כל הטכנאים שלנו מוסמכים ובעלי ניסיון של שנים בתחום"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל התקנה למשך שנה, כולל חלקים ועבודה"
      },
      {
        title: "מחירים הוגנים",
        description: "תעריפים שקופים וללא הפתעות, עם אפשרויות תשלום נוחות"
      },
      {
        title: "שירות מהיר",
        description: "הגעה מהירה לכל מקום, עם כל הציוד הנדרש להתקנה מושלמת"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "info",
      label: "מידע כללי",
      href: "#info"
    },
    {
      id: "types",
      label: "סוגי שעונים",
      href: "#types"
    },
    {
      id: "savings",
      label: "חיסכון בחשמל",
      href: "#savings"
    },
    {
      id: "comparison",
      label: "השוואת מחירים",
      href: "#comparison"
    },
    {
      id: "safety",
      label: "בטיחות",
      href: "#safety"
    },
    {
      id: "installation",
      label: "מדריך התקנה",
      href: "#installation"
    },
    {
      id: "myths",
      label: "מיתוסים ועובדות",
      href: "#myths"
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
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "issues",
      label: "סימני תקלה",
      href: "#issues"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שעון דוד חשמלי מקצועי",
    subtitle: "התקנה מהירה ואמינה",
    description: "אנו מספקים שירות מקצועי להתקנה והחלפה של שעוני דוד חשמליים. הצוות שלנו מיומן ומנוסה, ומספק שירות מהיר ואמין עם אחריות מלאה."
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
      {/* סקשן 1: מידע כללי */}
      <section id="info" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שעון לדוד חשמל - כל מה שצריך לדעת</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 leading-relaxed mb-6">
              שעון לדוד חשמל הוא רכיב חיוני במערכת חימום המים הביתית, המותקן בהתאם לתקן הישראלי 4465. השעון מאפשר שליטה מדויקת בזמני ההפעלה והכיבוי של הדוד, 
              עם חיבור חשמלי תקני של 16A/250V ורמת אטימות IP44 המתאימה לסביבה לחה.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-blue-800">יתרונות מוכחים בשימוש בשעון דוד</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    חיסכון של 30-40% בצריכת החשמל החודשית
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    הארכת חיי הדוד ב-25% בממוצע
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    תכנות מדויק עם דיוק של עד 1 דקה
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    בטיחות מוגברת עם הגנת פחת מובנית
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-green-800">מפרט טכני מקצועי</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">⚡</span>
                    מתח עבודה: 230V ±10%
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">⚡</span>
                    זרם מקסימלי: 16A (מתאים לדוד עד 3800W)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">⚡</span>
                    טמפרטורת עבודה: 0°C עד 50°C
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">⚡</span>
                    גיבוי סוללה: עד 48 שעות
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl mt-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">תקנים ואישורים</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-start gap-2">
                  <span className="text-blue-500">📋</span>
                  <div>
                    <h4 className="font-semibold">תקן ישראלי 4465</h4>
                    <p className="text-sm text-gray-600">תקן רשמי למכשירי חשמל ביתיים</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-500">📋</span>
                  <div>
                    <h4 className="font-semibold">אישור מכון התקנים</h4>
                    <p className="text-sm text-gray-600">בדיקות בטיחות ואיכות</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-500">📋</span>
                  <div>
                    <h4 className="font-semibold">תקן CE אירופאי</h4>
                    <p className="text-sm text-gray-600">עמידה בתקני איכות בינלאומיים</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 2: סוגי שעונים */}
      <section id="types" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">סוגי שעונים לדוד חשמל</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* שעון מכני */}
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">⏰</div>
              <h3 className="text-xl font-semibold mb-3">שעון מכני</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  שעון אנלוגי קלאסי עם מנגנון מכני אמין. מתאים למשתמשים המעדיפים פשטות ואמינות לאורך זמן.
                </p>
                <div className="space-y-2">
                  <h4 className="font-medium text-blue-800">מפרט טכני:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• דיוק: ±5 דקות ביום</li>
                    <li>• זמן מינימלי: 15 דקות</li>
                    <li>• הגנת IP44</li>
                    <li>• עמידות לטמפרטורה: עד 40°C</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-blue-800">מותגים מובילים:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Grasslin - גרמניה</li>
                    <li>• Sangamo - בריטניה</li>
                    <li>• מולר - ישראל</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* שעון דיגיטלי */}
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🔌</div>
              <h3 className="text-xl font-semibold mb-3">שעון דיגיטלי</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  שעון מתקדם עם תצוגה דיגיטלית ותכנות מדויק. אידיאלי למשפחות עם צריכת מים חמים קבועה.
                </p>
                <div className="space-y-2">
                  <h4 className="font-medium text-blue-800">מפרט טכני:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• דיוק: ±1 דקה בשבוע</li>
                    <li>• 8 תוכניות שבועיות</li>
                    <li>• גיבוי סוללה: 48 שעות</li>
                    <li>• תצוגת LCD מוארת</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-blue-800">מותגים מובילים:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Theben - שוויץ</li>
                    <li>• Finder - איטליה</li>
                    <li>• שניידר אלקטריק - צרפת</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* שעון חכם */}
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-3">שעון חכם</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  שעון מתקדם עם חיבור WiFi ושליטה מרחוק. מושלם לבית חכם ולשליטה מלאה דרך הסמארטפון.
                </p>
                <div className="space-y-2">
                  <h4 className="font-medium text-blue-800">מפרט טכני:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• חיבור WiFi מובנה</li>
                    <li>• תמיכה ב-Alexa/Google Home</li>
                    <li>• ניטור צריכת חשמל</li>
                    <li>• עדכוני תוכנה אוטומטיים</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-blue-800">מותגים מובילים:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• SwitchBot - יפן</li>
                    <li>• Sonoff - סין</li>
                    <li>• שיאומי - סין</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* טבלת השוואה מפורטת */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-center">השוואה מפורטת בין סוגי השעונים</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg overflow-hidden">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-4 py-3 text-right border">מאפיין</th>
                    <th className="px-4 py-3 text-center border">שעון מכני</th>
                    <th className="px-4 py-3 text-center border">שעון דיגיטלי</th>
                    <th className="px-4 py-3 text-center border">שעון חכם</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 border font-medium">קלות תכנות</td>
                    <td className="px-4 py-3 text-center border">בינונית</td>
                    <td className="px-4 py-3 text-center border">קלה</td>
                    <td className="px-4 py-3 text-center border">קלה מאוד</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 border font-medium">דיוק בזמנים</td>
                    <td className="px-4 py-3 text-center border">±5 דקות</td>
                    <td className="px-4 py-3 text-center border">±1 דקה</td>
                    <td className="px-4 py-3 text-center border">±1 שניה</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 border font-medium">אמינות לטווח ארוך</td>
                    <td className="px-4 py-3 text-center border">גבוהה מאוד</td>
                    <td className="px-4 py-3 text-center border">גבוהה</td>
                    <td className="px-4 py-3 text-center border">בינונית</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 border font-medium">תכונות מתקדמות</td>
                    <td className="px-4 py-3 text-center border">אין</td>
                    <td className="px-4 py-3 text-center border">בסיסיות</td>
                    <td className="px-4 py-3 text-center border">מתקדמות</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 border font-medium">מחיר ממוצע</td>
                    <td className="px-4 py-3 text-center border">₪150-250</td>
                    <td className="px-4 py-3 text-center border">₪300-500</td>
                    <td className="px-4 py-3 text-center border">₪600-1000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* המלצות התקנה */}
          <div className="mt-8 bg-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-blue-800">המלצות להתקנה לפי סוג משתמש</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium">משפחה קטנה / דירת שותפים</h4>
                <p className="text-sm text-gray-600">
                  מומלץ שעון דיגיטלי עם תכנות שבועי לחיסכון מקסימלי בחשמל.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">משפחה גדולה</h4>
                <p className="text-sm text-gray-600">
                  מומלץ שעון חכם עם אפשרות לשליטה מרחוק והתאמה לצריכה משתנה.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">דירה להשכרה</h4>
                <p className="text-sm text-gray-600">
                  מומלץ שעון מכני בסיסי לאמינות מקסימלית ותפעול פשוט.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך חיסכון בחשמל */}
      <section id="savings" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך חיסכון בחשמל - שעון דוד חכם</h2>
          <div className="space-y-8">
            {/* טבלת השוואת חיסכון */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg overflow-hidden">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-6 py-4 text-right border-b">סוג שימוש</th>
                    <th className="px-6 py-4 text-center border-b">צריכת חשמל ללא שעון</th>
                    <th className="px-6 py-4 text-center border-b">צריכת חשמל עם שעון</th>
                    <th className="px-6 py-4 text-center border-b">חיסכון שנתי</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 border-b">משפחה של 4 נפשות</td>
                    <td className="px-6 py-4 text-center border-b">2,400 קוט"ש</td>
                    <td className="px-6 py-4 text-center border-b">1,440 קוט"ש</td>
                    <td className="px-6 py-4 text-center border-b text-green-600 font-semibold">₪1,200</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 border-b">זוג צעיר</td>
                    <td className="px-6 py-4 text-center border-b">1,800 קוט"ש</td>
                    <td className="px-6 py-4 text-center border-b">1,080 קוט"ש</td>
                    <td className="px-6 py-4 text-center border-b text-green-600 font-semibold">₪900</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 border-b">משפחה גדולה</td>
                    <td className="px-6 py-4 text-center border-b">3,600 קוט"ש</td>
                    <td className="px-6 py-4 text-center border-b">2,160 קוט"ש</td>
                    <td className="px-6 py-4 text-center border-b text-green-600 font-semibold">₪1,800</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* טיפים לחיסכון */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-green-800">טיפים לחיסכון מקסימלי</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">💰</span>
                    <span>הפעלת הדוד בשעות השפל (לילה) לחיסכון בתעריף החשמל</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">⏰</span>
                    <span>תכנות השעון לפי זמני השימוש הקבועים במים חמים</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">🌡️</span>
                    <span>כיוון טמפרטורת הדוד ל-60 מעלות - החום האופטימלי</span>
                  </li>
                </ul>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-blue-800">חישוב החיסכון השנתי</h3>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    החיסכון השנתי מחושב לפי:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• צריכת החשמל הממוצעת של דוד</li>
                    <li>• שעות הפעלה ללא שעון לעומת עם שעון</li>
                    <li>• תעריף החשמל הממוצע</li>
                    <li>• הפרשי תעריפים בין שעות שיא לשפל</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: השוואת מחירים */}
      <section id="comparison" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השוואת שעוני דוד - מחירים ותכונות</h2>
          <div className="space-y-8">
            {/* טבלת השוואה */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg overflow-hidden">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-6 py-4 text-right border-b">סוג השעון</th>
                    <th className="px-6 py-4 text-center border-b">מחיר ממוצע</th>
                    <th className="px-6 py-4 text-center border-b">תכונות עיקריות</th>
                    <th className="px-6 py-4 text-center border-b">אחריות</th>
                    <th className="px-6 py-4 text-center border-b">התאמה ל</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 border-b font-medium">שעון מכני בסיסי</td>
                    <td className="px-6 py-4 text-center border-b">₪150-250</td>
                    <td className="px-6 py-4 text-right border-b">תכנות יומי פשוט, אמינות גבוהה</td>
                    <td className="px-6 py-4 text-center border-b">שנה</td>
                    <td className="px-6 py-4 text-right border-b">משפחות קטנות, שימוש בסיסי</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 border-b font-medium">שעון דיגיטלי</td>
                    <td className="px-6 py-4 text-center border-b">₪300-500</td>
                    <td className="px-6 py-4 text-right border-b">תכנות שבועי, תצוגה דיגיטלית</td>
                    <td className="px-6 py-4 text-center border-b">שנתיים</td>
                    <td className="px-6 py-4 text-right border-b">משפחות, שימוש יומיומי</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 border-b font-medium">שעון חכם</td>
                    <td className="px-6 py-4 text-center border-b">₪600-1000</td>
                    <td className="px-6 py-4 text-right border-b">שליטה מרחוק, אפליקציה, חיבור WiFi</td>
                    <td className="px-6 py-4 text-center border-b">3 שנים</td>
                    <td className="px-6 py-4 text-right border-b">בית חכם, שימוש מתקדם</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* יתרונות וחסרונות */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-blue-800">שעון מכני</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">יתרונות:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• פשוט לתפעול</li>
                      <li>• אמינות גבוהה</li>
                      <li>• מחיר נמוך</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">חסרונות:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• אפשרויות תכנות מוגבלות</li>
                      <li>• ללא תכונות מתקדמות</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-purple-800">שעון דיגיטלי</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">יתרונות:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• תכנות שבועי מתקדם</li>
                      <li>• תצוגה ברורה</li>
                      <li>• דיוק גבוה</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">חסרונות:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• מחיר בינוני</li>
                      <li>• תלוי בחשמל/סוללה</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-green-800">שעון חכם</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">יתרונות:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• שליטה מרחוק</li>
                      <li>• אפשרויות תכנות מתקדמות</li>
                      <li>• חיסכון מקסימלי</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">חסרונות:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• מחיר גבוה</li>
                      <li>• תלוי בחיבור אינטרנט</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: בטיחות חשמל */}
      <section id="safety" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">בטיחות בשימוש בשעון דוד חשמלי</h2>
          <div className="space-y-8">
            {/* אזהרות בטיחות */}
            <div className="bg-red-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4 text-red-800 flex items-center gap-2">
                <span className="text-2xl">⚠️</span>
                אזהרות בטיחות חשובות
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⛔</span>
                    <span>אין לטפל בשעון הדוד כאשר יש מתח חשמלי</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⛔</span>
                    <span>אין להתקין שעון דוד ללא הסמכה מתאימה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⛔</span>
                    <span>אין להשתמש בשעון שניזוק ממים או מכה</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⛔</span>
                    <span>יש להרחיק ילדים משעון הדוד</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⛔</span>
                    <span>אין לכסות את השעון או למנוע אוורור</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⛔</span>
                    <span>יש להימנע ממגע עם מים בעת הטיפול</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* הנחיות בטיחות */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-green-800">הנחיות לשימוש בטוח</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>בדיקת תקינות השעון אחת לחודש</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>שמירה על ניקיון וייבוש סביבת השעון</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>הזמנת טכנאי מוסמך לכל תקלה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>שימוש בחלקי חילוף מקוריים בלבד</span>
                  </li>
                </ul>
              </div>
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-yellow-800">במקרה חירום</h3>
                <div className="space-y-4">
                  <p className="text-gray-600">במקרה של תקלה או חשש לבטיחות:</p>
                  <ol className="space-y-2">
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-yellow-800">1.</span>
                      <span>נתקו מיד את החשמל בלוח הראשי</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-yellow-800">2.</span>
                      <span>התקשרו מיד לשירות החירום שלנו 24/7</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-yellow-800">3.</span>
                      <span>אל תנסו לתקן בעצמכם</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-bold text-yellow-800">4.</span>
                      <span>המתינו להגעת טכנאי מוסמך</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך התקנה עצמית */}
      <section id="installation" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך התקנה עצמית - למקצוענים בלבד</h2>
          <div className="bg-yellow-50 p-4 rounded-xl mb-8">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <p className="text-yellow-800">
                <strong>אזהרה חשובה:</strong> התקנת שעון דוד חשמלי דורשת ידע וניסיון בחשמל. מומלץ להזמין טכנאי מוסמך. המידע להלן מיועד לאנשי מקצוע בלבד.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {/* שלבי ההתקנה */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">1</span>
                    הכנה
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      ניתוק החשמל בלוח הראשי
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      הסרת המכסה הקיים
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      בדיקת תקינות החיווט
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">2</span>
                    חיבור החוטים
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      זיהוי החוטים לפי צבעים
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      חיבור לפי תרשים היצרן
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      הידוק הברגים
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">3</span>
                    התקנת השעון
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      מיקום השעון בקופסה
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      קיבוע למקומו
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      חיבור המכסה
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">4</span>
                    בדיקה סופית
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      חיבור החשמל בזהירות
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      בדיקת פעולה תקינה
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      כיול השעון
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ציוד נדרש */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">ציוד נדרש להתקנה</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium mb-2">כלי עבודה</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• מברג פיליפס</li>
                    <li>• מברג שטוח</li>
                    <li>• פלאייר</li>
                    <li>• חותך חוטים</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">ציוד מדידה</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• מודד מתח</li>
                    <li>• טסטר</li>
                    <li>• מד זרם</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">ציוד בטיחות</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• כפפות מבודדות</li>
                    <li>• משקפי מגן</li>
                    <li>• שטיח מבודד</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מיתוסים ועובדות */}
      <section id="myths" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מיתוסים ועובדות על שעון דוד חשמלי</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* מיתוסים */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-red-800 flex items-center gap-2">
                <span>❌</span>
                מיתוסים נפוצים
              </h3>
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">מיתוס: שעון דוד מגדיל את צריכת החשמל</h4>
                  <p className="text-gray-600">האמת היא שהשעון דווקא מפחית משמעותית את צריכת החשמל על ידי הפעלה מבוקרת.</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">מיתוס: התקנה עצמית חוסכת כסף</h4>
                  <p className="text-gray-600">התקנה לא מקצועית עלולה לגרום נזק יקר ולסכן את בטיחות המשתמשים.</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">מיתוס: כל השעונים זהים</h4>
                  <p className="text-gray-600">ישנם הבדלים משמעותיים באיכות, בתכונות ובאמינות בין סוגי השעונים השונים.</p>
                </div>
              </div>
            </div>

            {/* עובדות */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-green-800 flex items-center gap-2">
                <span>✅</span>
                עובדות מוכחות
              </h3>
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">עובדה: חיסכון משמעותי בחשמל</h4>
                  <p className="text-gray-600">שעון דוד יכול לחסוך עד 40% מצריכת החשמל של הדוד.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">עובדה: הארכת חיי הדוד</h4>
                  <p className="text-gray-600">הפעלה מבוקרת מאריכה את חיי הדוד ומונעת בלאי מיותר.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">עובדה: החזר השקעה מהיר</h4>
                  <p className="text-gray-600">ההשקעה בשעון דוד מחזירה את עצמה תוך 6-12 חודשים בממוצע.</p>
                </div>
              </div>
            </div>
          </div>

          {/* טיפים נוספים */}
          <div className="mt-8 bg-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-blue-800">טיפים לבחירת שעון דוד</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">💡</span>
                <div>
                  <h4 className="font-semibold mb-1">בדקו את התקנים</h4>
                  <p className="text-sm text-gray-600">ודאו שהשעון עומד בתקני הבטיחות הישראליים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">💡</span>
                <div>
                  <h4 className="font-semibold mb-1">התאימה לצרכים</h4>
                  <p className="text-sm text-gray-600">בחרו שעון המתאים לדפוסי השימוש שלכם</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">💡</span>
                <div>
                  <h4 className="font-semibold mb-1">אחריות יצרן</h4>
                  <p className="text-sm text-gray-600">העדיפו שעונים עם אחריות ארוכה</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 3: תהליך העבודה */}
      <section id="process" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תהליך התקנת שעון לדוד חשמל</h2>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-blue-200"></div>
            <div className="space-y-8 relative">
              <div className="flex items-center gap-8">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white relative z-10">1</div>
                <div className="flex-1 bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-2">אבחון ראשוני</h3>
                  <p className="text-gray-600">בדיקת מצב הדוד והשעון הקיים, והתאמת הפתרון המושלם עבורכם.</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white relative z-10">2</div>
                <div className="flex-1 bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-2">התקנה מקצועית</h3>
                  <p className="text-gray-600">התקנת השעון החדש תוך הקפדה על כל כללי הבטיחות והתקנים.</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white relative z-10">3</div>
                <div className="flex-1 bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-2">בדיקה והדרכה</h3>
                  <p className="text-gray-600">בדיקת תקינות מקיפה והדרכה מלאה על השימוש בשעון החדש.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 4: שאלות נפוצות */}
      <section id="faq" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שאלות נפוצות</h2>
          <div className="space-y-4">
            <details className="group bg-gray-50 rounded-xl">
              <summary className="flex items-center justify-between p-4 cursor-pointer">
                <h3 className="text-lg font-medium">כמה זמן לוקחת התקנת שעון חדש?</h3>
                <span className="ml-4 transition-transform group-open:rotate-180">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-4 pb-4">
                <p className="text-gray-600">התקנת שעון חדש לוקחת בין 30-60 דקות, תלוי בסוג השעון ומצב התשתית הקיימת.</p>
              </div>
            </details>
            <details className="group bg-gray-50 rounded-xl">
              <summary className="flex items-center justify-between p-4 cursor-pointer">
                <h3 className="text-lg font-medium">האם יש אחריות על ההתקנה?</h3>
                <span className="ml-4 transition-transform group-open:rotate-180">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-4 pb-4">
                <p className="text-gray-600">כן, אנו מעניקים אחריות מלאה על העבודה ועל השעון המותקן למשך שנה.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* סקשן 5: טיפים מקצועיים */}
      <section id="tips" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">טיפים מקצועיים לשימוש בשעון דוד</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-yellow-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4 text-yellow-800">המלצות לחיסכון</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-yellow-500 mt-1">💡</span>
                  <span>כוונו את השעון לשעות שבהן אתם באמת צריכים מים חמים</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-500 mt-1">💡</span>
                  <span>התאימו את זמני ההפעלה לתעריפי החשמל המוזלים</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-500 mt-1">💡</span>
                  <span>בדקו את בידוד הדוד למניעת איבוד חום מיותר</span>
                </li>
              </ul>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4 text-purple-800">תחזוקה נכונה</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-purple-500 mt-1">🔧</span>
                  <span>בדקו את תקינות השעון אחת לחודש</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-500 mt-1">🔧</span>
                  <span>ודאו שהשעון מכוון לשעה הנכונה אחרי הפסקות חשמל</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-500 mt-1">🔧</span>
                  <span>שמרו על ניקיון השעון מאבק ולכלוך</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 6: סימני תקלה */}
      <section id="issues" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">סימנים לתקלה בשעון הדוד</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-red-50 p-4 rounded-lg">
                <div className="text-red-500 text-xl">⚠️</div>
                <div>
                  <h3 className="font-semibold text-red-800">הדוד לא נדלק בזמנים המתוכנתים</h3>
                  <p className="text-gray-600">יתכן שיש בעיה בתכנות או בחיבור החשמלי</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-red-50 p-4 rounded-lg">
                <div className="text-red-500 text-xl">⚠️</div>
                <div>
                  <h3 className="font-semibold text-red-800">השעון מאבד את התכנות</h3>
                  <p className="text-gray-600">סוללת הגיבוי עלולה להיות חלשה</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-red-50 p-4 rounded-lg">
                <div className="text-red-500 text-xl">⚠️</div>
                <div>
                  <h3 className="font-semibold text-red-800">רעשים מוזרים מהשעון</h3>
                  <p className="text-gray-600">יתכן שיש בעיה מכנית שדורשת טיפול</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-red-50 p-4 rounded-lg">
                <div className="text-red-500 text-xl">⚠️</div>
                <div>
                  <h3 className="font-semibold text-red-800">תצוגה לא ברורה</h3>
                  <p className="text-gray-600">יתכן שנדרשת החלפת שעון</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 7: אזורי שירות */}
      <section id="areas" className="mb-12">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזורי שירות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-b from-blue-50 to-white rounded-xl">
              <div className="text-3xl mb-4">🏢</div>
              <h3 className="text-xl font-semibold mb-2">חיפה והקריות</h3>
              <p className="text-gray-600">שירות מהיר תוך 30 דקות</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-b from-blue-50 to-white rounded-xl">
              <div className="text-3xl mb-4">🏘️</div>
              <h3 className="text-xl font-semibold mb-2">קריית ביאליק</h3>
              <p className="text-gray-600">כיסוי מלא לכל השכונות</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-b from-blue-50 to-white rounded-xl">
              <div className="text-3xl mb-4">🏡</div>
              <h3 className="text-xl font-semibold mb-2">קריית מוצקין</h3>
              <p className="text-gray-600">שירות מקצועי ואמין</p>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 8: קריאה לפעולה */}
      <section className="mb-12">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">צריכים עזרה עם שעון הדוד?</h2>
          <p className="text-xl mb-8">אנחנו כאן בשבילכם 24/7. התקשרו עכשיו ונגיע תוך 30 דקות!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:052-4516082" className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              052-4516082
            </a>
            <button className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              צור קשר בוואטסאפ
            </button>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
