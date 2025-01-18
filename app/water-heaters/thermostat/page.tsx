import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function ThermostatPage() {
  // SEO Data
  const seoData = {
    title: "החלפת טרמוסטט לדוד חשמל | תיקון טרמוסטט לדוד שמש - אשף האינסטלציה",
    description: "שירות החלפת טרמוסטט לדוד חשמל ודוד שמש מקצועי ומהיר. מומחים בתיקון והחלפת טרמוסטטים לכל סוגי הדודים. זמינים 24/7 בפריסה ארצית. ☎ 052-4516082",
    keywords: ["טרמוסטט לדוד", "החלפת טרמוסטט לדוד", "תיקון טרמוסטט לדוד שמש", "טרמוסטט לדוד חשמל", "החלפת טרמוסטט", "מחיר החלפת טרמוסטט לדוד"],
    openGraph: {
      title: "החלפת טרמוסטט לדוד - שירות מקצועי 24/7 | אשף האינסטלציה",
      description: "שירות החלפת ותיקון טרמוסטט לדוד חשמל ודוד שמש. צוות מקצועי, שירות מהיר, אחריות מלאה ומחירים הוגנים.",
      url: "https://ashaf-inst.co.il/water-heaters/thermostat",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "החלפת טרמוסטט לדוד חשמל ודוד שמש",
    description: "שירות מקצועי להחלפת ותיקון טרמוסטטים בכל סוגי הדודים. כולל אחריות מלאה ושירות 24/7.",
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
      name: "שירותי החלפת טרמוסטט",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת טרמוסטט לדוד חשמל",
            description: "שירות החלפת טרמוסטט מקצועי לדוד חשמל כולל אחריות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון טרמוסטט לדוד שמש",
            description: "שירות תיקון והחלפת טרמוסטט לדוד שמש"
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
    title: "החלפת טרמוסטט לדוד",
    subtitle: "שירות מקצועי 24/7",
    description: "שירות החלפת טרמוסטט מקצועי לכל סוגי הדודים. צוות מומחים מנוסה, הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: "/images/thermostat-repair.jpg",
      alt: "החלפת טרמוסטט לדוד חשמל ודוד שמש"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דודי מים", href: "/water-heaters" },
      { label: "החלפת טרמוסטט", href: "/water-heaters/thermostat" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "מומחים בהחלפת טרמוסטט",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהחלפת טרמוסטטים לכל סוגי הדודים, עם ניסיון של שנים בתחום.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "מומחה בהחלפת טרמוסטט לדוד"
    },
    stats: [
      { value: "24/7", label: "זמינות", icon: "⏰" },
      { value: "30", label: "דקות הגעה", icon: "🚗" },
      { value: "100%", label: "שביעות רצון", icon: "⭐" }
    ],
    features: [
      {
        title: "מומחיות מקצועית",
        description: "צוות מוסמך עם ניסיון רב בהחלפת טרמוסטטים לכל סוגי הדודים"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל מקום בחיפה והקריות"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על העבודה והחלקים למשך שנה"
      },
      {
        title: "מחירים הוגנים",
        description: "תמחור שקוף וללא הפתעות, כולל הצעת מחיר מראש"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "about", label: "מידע כללי", href: "#about" },
    { id: "advantages", label: "יתרונות השירות", href: "#advantages" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "types", label: "סוגי טרמוסטטים", href: "#types" },
    { id: "prices", label: "השוואת מחירים", href: "#prices" },
    { id: "safety", label: "בטיחות וחירום", href: "#safety" },
    { id: "diy", label: "מדריך בדיקה עצמית", href: "#diy" },
    { id: "maintenance", label: "טיפים ותחזוקה", href: "#maintenance" },
    { id: "areas", label: "אזורי שירות", href: "#areas" },
    { id: "myths", label: "מיתוסים ועובדות", href: "#myths" },
    { id: "warranty", label: "אחריות ושירות", href: "#warranty" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "החלפת טרמוסטט לדוד בצורה מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות החלפת טרמוסטט מקצועי לכל סוגי הדודים, כולל דוד שמש ודוד חשמל. השירות כולל אבחון מקצועי, החלפה מהירה ואחריות מלאה."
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
      {/* סקשן 1: מידע כללי על טרמוסטט לדוד */}
      <section id="about" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מה זה טרמוסטט לדוד וכיצד הוא פועל?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  טרמוסטט לדוד הוא רכיב חיוני במערכת חימום המים, האחראי על בקרת הטמפרטורה ושמירה על בטיחות המערכת. הוא מווסת את פעולת גוף החימום ומבטיח שהמים יהיו בטמפרטורה הרצויה.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>בקרת טמפרטורה מדויקת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>חיסכון בחשמל</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>הגנה מפני התחממות יתר</span>
                  </li>
                </ul>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4">סימנים לתקלה בטרמוסטט:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span>המים לא מתחממים כראוי</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span>המים חמים מדי או קרים מדי</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span>הדוד מפסיק לעבוד לעיתים קרובות</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 2: יתרונות השירות */}
      <section id="advantages" className="py-12 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">למה לבחור בשירות החלפת טרמוסטט שלנו?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🛠️",
                title: "מקצועיות",
                description: "צוות מוסמך עם ניסיון רב בהחלפת טרמוסטטים"
              },
              {
                icon: "⚡",
                title: "זמינות מיידית",
                description: "הגעה תוך 30 דקות בכל שעות היממה"
              },
              {
                icon: "💰",
                title: "מחיר הוגן",
                description: "תמחור שקוף וללא הפתעות"
              },
              {
                icon: "✅",
                title: "אחריות מלאה",
                description: "אחריות על העבודה והחלקים"
              },
              {
                icon: "🏃",
                title: "שירות מהיר",
                description: "החלפת טרמוסטט מקצועית תוך זמן קצר"
              },
              {
                icon: "🔍",
                title: "אבחון מקצועי",
                description: "בדיקה מקיפה לפני ההחלפה"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 3: תהליך העבודה */}
      <section id="process" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תהליך החלפת טרמוסטט מקצועי</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: 1,
                  title: "יצירת קשר ואבחון ראשוני",
                  description: "צוות המומחים שלנו יקבל את פנייתכם ויבצע אבחון ראשוני של הבעיה"
                },
                {
                  step: 2,
                  title: "הגעה מהירה לבית הלקוח",
                  description: "אינסטלטור מוסמך יגיע לביתכם תוך 30 דקות"
                },
                {
                  step: 3,
                  title: "בדיקה מקיפה של המערכת",
                  description: "נבצע בדיקה יסודית של הדוד והטרמוסטט לאיתור הבעיה המדויקת"
                },
                {
                  step: 4,
                  title: "החלפת הטרמוסטט",
                  description: "החלפה מקצועית של הטרמוסטט תוך שימוש בחלקים מקוריים ואיכותיים"
                },
                {
                  step: 5,
                  title: "בדיקת תקינות",
                  description: "בדיקה מקיפה של המערכת לאחר ההחלפה"
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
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
        </div>
      </section>

      {/* סקשן 4: שאלות נפוצות */}
      <section id="faq" className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שאלות נפוצות על החלפת טרמוסטט</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "כמה זמן לוקח להחליף טרמוסטט?",
                a: "החלפת טרמוסטט אורכת בין 30-60 דקות, תלוי בסוג הדוד ומורכבות העבודה."
              },
              {
                q: "האם יש אחריות על הטרמוסטט החדש?",
                a: "כן, אנו מספקים אחריות מלאה על העבודה והחלקים למשך שנה."
              },
              {
                q: "מה המחיר של החלפת טרמוסטט?",
                a: "המחיר משתנה בהתאם לסוג הדוד והטרמוסטט. אנו מציעים הצעת מחיר מדויקת לאחר בדיקה."
              },
              {
                q: "האם אתם מגיעים לכל הארץ?",
                a: "אנו מספקים שירות בחיפה והקריות עם זמן הגעה של עד 30 דקות."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-lg font-semibold mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 5: סוגי טרמוסטטים */}
      <section id="types" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">סוגי טרמוסטטים וההתאמה שלהם</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "טרמוסטט לדוד חשמל",
                features: [
                  "בקרת טמפרטורה מדויקת",
                  "חיסכון בחשמל",
                  "התאמה לכל סוגי הדודים החשמליים"
                ]
              },
              {
                title: "טרמוסטט לדוד שמש",
                features: [
                  "עמידות גבוהה",
                  "חיישן טמפרטורה מתקדם",
                  "מנגנון בטיחות כפול"
                ]
              },
              {
                title: "טרמוסטט דיגיטלי",
                features: [
                  "תצוגה דיגיטלית",
                  "בקרה מדויקת יותר",
                  "חיסכון מקסימלי בחשמל"
                ]
              }
            ].map((item, index) => (
              <div key={index} className="border p-6 rounded-xl hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                <ul className="space-y-3">
                  {item.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: השוואת מחירים */}
      <section id="prices" className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השוואת מחירי טרמוסטטים והתקנה</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* טבלת השוואת מחירים */}
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-lg">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-right">יצרן ודגם</th>
                    <th className="px-6 py-4 text-center">מחיר הטרמוסטט</th>
                    <th className="px-6 py-4 text-center">עלות התקנה</th>
                    <th className="px-6 py-4 text-center">אחריות</th>
                    <th className="px-6 py-4 text-center">יתרונות עיקריים</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-semibold">Thermex Premium</span>
                        <p className="text-sm text-gray-600">טרמוסטט דיגיטלי</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">₪450-550</td>
                    <td className="px-6 py-4 text-center">₪250</td>
                    <td className="px-6 py-4 text-center">3 שנים</td>
                    <td className="px-6 py-4">
                      <ul className="text-sm">
                        <li>• דיוק מרבי בטמפרטורה</li>
                        <li>• חיסכון של עד 30% בחשמל</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-semibold">Elco Smart</span>
                        <p className="text-sm text-gray-600">טרמוסטט חכם</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">₪600-800</td>
                    <td className="px-6 py-4 text-center">₪300</td>
                    <td className="px-6 py-4 text-center">5 שנים</td>
                    <td className="px-6 py-4">
                      <ul className="text-sm">
                        <li>• שליטה מרחוק</li>
                        <li>• תכנות שבועי</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-semibold">Universal Basic</span>
                        <p className="text-sm text-gray-600">טרמוסטט רגיל</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">₪150-250</td>
                    <td className="px-6 py-4 text-center">₪200</td>
                    <td className="px-6 py-4 text-center">שנה</td>
                    <td className="px-6 py-4">
                      <ul className="text-sm">
                        <li>• התקנה פשוטה</li>
                        <li>• מתאים לכל הדודים</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* מידע על עלויות התקנה */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold mb-4">עלויות התקנה במצבים שונים</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center border-b pb-2">
                    <span>החלפת טרמוסטט רגילה</span>
                    <span className="font-semibold">₪200-300</span>
                  </li>
                  <li className="flex justify-between items-center border-b pb-2">
                    <span>התקנה דחופה (תוך שעה)</span>
                    <span className="font-semibold">₪350-450</span>
                  </li>
                  <li className="flex justify-between items-center border-b pb-2">
                    <span>התקנת טרמוסטט חכם</span>
                    <span className="font-semibold">₪300-400</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>כולל החלפת חיישנים</span>
                    <span className="font-semibold">₪400-500</span>
                  </li>
                </ul>
              </div>

              {/* מבצעים והנחות */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🎉</span>
                  מבצעים והנחות
                </h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border border-blue-200">
                    <div className="text-lg font-semibold text-blue-800 mb-2">מבצע החודש! 🔥</div>
                    <p className="text-gray-600 mb-2">טרמוסטט דיגיטלי + התקנה</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg line-through text-gray-400">₪800</span>
                      <span className="text-xl font-bold text-blue-600">₪649</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-500">✓</span>
                      <span>10% הנחה ללקוחות חוזרים</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-500">✓</span>
                      <span>15% הנחה בהזמנת 2 טרמוסטטים ומעלה</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-500">✓</span>
                      <span>התקנה חינם בקניית טרמוסטט חכם</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* מידע נוסף */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold mb-4">מידע חשוב על המחירים</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">המחיר כולל:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>בדיקת תקינות מערכת החשמל</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>כיול והגדרה ראשונית</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>תעודת אחריות דיגיטלית</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">המחיר אינו כולל:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">×</span>
                      <span>תיקון תקלות נלוות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">×</span>
                      <span>החלפת חיישנים (אם נדרש)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">×</span>
                      <span>נסיעה מעל 30 ק"מ</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: בטיחות וחירום */}
      <section id="safety" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך בטיחות וזיהוי מצבי חירום</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* מצבי חירום */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 p-6 rounded-xl">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-3xl">🚨</span>
                  <h3 className="text-xl font-semibold text-red-700">מצבי חירום מיידיים</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl">⚠️</span>
                    <div>
                      <h4 className="font-semibold mb-1">מים רותחים מהברז</h4>
                      <p className="text-gray-700">סכנת כוויות חמורה!</p>
                      <ul className="mt-2 space-y-1 text-sm">
                        <li className="text-red-600">1. סגרו מיד את ברז המים החמים</li>
                        <li className="text-red-600">2. נתקו את החשמל לדוד</li>
                        <li className="text-red-600">3. התקשרו מיד לשירות חירום</li>
                      </ul>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-xl">⚠️</span>
                    <div>
                      <h4 className="font-semibold mb-1">עשן או ריח שריפה</h4>
                      <p className="text-gray-700">סכנת התחשמלות ושריפה!</p>
                      <ul className="mt-2 space-y-1 text-sm">
                        <li className="text-red-600">1. נתקו מיד את החשמל בלוח הראשי</li>
                        <li className="text-red-600">2. פנו את הדיירים מהאזור</li>
                        <li className="text-red-600">3. הזמינו טכנאי בדחיפות</li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="space-y-6">
                <div className="bg-yellow-50 p-6 rounded-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-3xl">⚡</span>
                    <h3 className="text-xl font-semibold text-yellow-700">סימני אזהרה מוקדמים</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <div>
                        <span className="font-semibold">תנודות בטמפרטורה</span>
                        <p className="text-sm text-gray-600">שינויים פתאומיים בטמפרטורת המים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <div>
                        <span className="font-semibold">רעשים חריגים</span>
                        <p className="text-sm text-gray-600">קולות נקישה או שריקה מהדוד</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <div>
                        <span className="font-semibold">ריח חריג</span>
                        <p className="text-sm text-gray-600">ריח שרוף או ריח חשמל</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-3xl">📞</span>
                    <h3 className="text-xl font-semibold text-blue-700">מספרי חירום</h3>
                  </div>
                  <div className="space-y-4">
                    <a href="tel:052-4516082" className="flex items-center gap-3 text-blue-600 font-semibold hover:text-blue-700">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      052-4516082 - שירות 24/7
                    </a>
                    <div className="text-sm text-gray-600">
                      <p>• זמינים 24/7 לכל מקרה חירום</p>
                      <p>• הגעה תוך 30 דקות</p>
                      <p>• טכנאים מוסמכים</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* תקנים ובטיחות */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-3xl">📋</span>
                  <h3 className="text-xl font-semibold text-green-700">תקנים ותקנות בטיחות</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">תקן ישראלי 69</h4>
                    <p className="text-sm text-gray-600">תקן רשמי לבטיחות מכשירי חשמל ביתיים</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">תקן ישראלי 1296</h4>
                    <p className="text-sm text-gray-600">דרישות בטיחות למערכות חימום מים</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">תקנות החשמל</h4>
                    <p className="text-sm text-gray-600">הוראות התקנה ובטיחות לדודי חשמל</p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 p-6 rounded-xl">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-3xl">🛡️</span>
                  <h3 className="text-xl font-semibold text-indigo-700">המלצות בטיחות שוטפות</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">1</span>
                    <div>
                      <h4 className="font-semibold mb-1">בדיקה חודשית</h4>
                      <p className="text-sm text-gray-600">בדקו את תקינות שסתום הביטחון והטרמוסטט</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">2</span>
                    <div>
                      <h4 className="font-semibold mb-1">תחזוקה מונעת</h4>
                      <p className="text-sm text-gray-600">הזמינו בדיקת מערכת שנתית על ידי טכנאי מוסמך</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">3</span>
                    <div>
                      <h4 className="font-semibold mb-1">כיול טמפרטורה</h4>
                      <p className="text-sm text-gray-600">הגדירו טמפרטורה בטוחה של 60-65 מעלות</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* אזהרה חשובה */}
            <div className="bg-orange-50 p-6 rounded-xl border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">⚠️</span>
                <h3 className="text-xl font-semibold text-orange-700">אזהרה חשובה</h3>
              </div>
              <div className="text-gray-700 space-y-2">
                <p>אין לבצע תיקונים או שינויים במערכת החשמל של הדוד באופן עצמאי!</p>
                <p>כל טיפול בטרמוסטט או במערכת החשמל חייב להתבצע על ידי חשמלאי מוסמך בלבד.</p>
                <p className="font-semibold text-orange-600">אי עמידה בהנחיות אלו עלולה לגרום לסכנת חיים!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך DIY */}
      <section id="diy" className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך לבדיקה עצמית של הטרמוסטט</h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-6">בדיקות שאתם יכולים לבצע בעצמכם</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">1</span>
                      <div>
                        <h4 className="font-semibold mb-1">בדיקת טמפרטורת המים</h4>
                        <p className="text-gray-600">מדדו את טמפרטורת המים בברז. אם היא לא תואמת לכיוון הטרמוסטט, יתכן שיש בעיה.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">2</span>
                      <div>
                        <h4 className="font-semibold mb-1">בדיקת זמן חימום</h4>
                        <p className="text-gray-600">מדדו כמה זמן לוקח לדוד לחמם את המים. חימום ארוך מהרגיל מצביע על בעיה.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">3</span>
                      <div>
                        <h4 className="font-semibold mb-1">בדיקת רעשים</h4>
                        <p className="text-gray-600">האזינו לרעשים חריגים מהדוד בזמן פעולתו.</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="space-y-6">
                  <div className="bg-yellow-50 p-6 rounded-xl">
                    <h3 className="text-xl font-semibold mb-4 text-yellow-700">⚠️ אזהרה חשובה</h3>
                    <p className="text-gray-700">אין לנסות לתקן או להחליף את הטרמוסטט באופן עצמאי. הבדיקות הן לאיתור בעיות בלבד.</p>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-xl">
                    <h3 className="text-xl font-semibold mb-4">מתי לקרוא למקצוען?</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-red-500">•</span>
                        <span>כשהמים לא מתחממים בכלל</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-500">•</span>
                        <span>כשיש תנודות חדות בטמפרטורה</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-500">•</span>
                        <span>כשנשמעים רעשים חריגים</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 6: טיפים ותחזוקה */}
      <section id="maintenance" className="py-12 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">טיפים לתחזוקת טרמוסטט ומניעת תקלות</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-4">סימנים לתקלה בטרמוסטט</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-red-500">⚠️</span>
                  <span>מים לא מתחממים באופן אחיד</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">⚠️</span>
                  <span>רעשים חריגים מהדוד</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500">⚠️</span>
                  <span>צריכת חשמל גבוהה</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-4">המלצות לתחזוקה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>בדיקה תקופתית של הטרמוסטט</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>ניקוי אבנית תקופתי</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>כיול טמפרטורה אופטימלי</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 7: אזורי שירות */}
      <section id="areas" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזורי שירות החלפת טרמוסטט</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                area: "חיפה",
                neighborhoods: ["הדר", "כרמל", "נווה שאנן", "קריית חיים"]
              },
              {
                area: "קריות",
                neighborhoods: ["קריית ביאליק", "קריית מוצקין", "קריית ים", "קריית אתא"]
              },
              {
                area: "סביבה",
                neighborhoods: ["טירת כרמל", "נשר", "רכסים", "קריית טבעון"]
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-semibold mb-4">{item.area}</h3>
                <ul className="space-y-2">
                  {item.neighborhoods.map((hood, hIndex) => (
                    <li key={hIndex} className="text-gray-600">{hood}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: מיתוסים ועובדות */}
      <section id="myths" className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מיתוסים ועובדות על טרמוסטט לדוד</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {[
              {
                myth: "טרמוסטט תקול לא משפיע על צריכת החשמל",
                fact: "טרמוסטט תקול יכול להעלות את צריכת החשמל ב-30% ויותר",
                icon: "💡"
              },
              {
                myth: "אפשר להחליף טרמוסטט באופן עצמאי",
                fact: "החלפת טרמוסטט דורשת ידע מקצועי והבנה בחשמל. התקנה לא נכונה מסוכנת",
                icon: "⚡"
              },
              {
                myth: "כל הטרמוסטטים זהים",
                fact: "ישנם סוגים שונים של טרמוסטטים המותאמים לסוגי דודים שונים",
                icon: "🔄"
              },
              {
                myth: "טרמוסטט חדש לא משפיע על איכות המים",
                fact: "טרמוסטט תקין מבטיח טמפרטורה אחידה ומונע התפתחות חיידקים",
                icon: "💧"
              },
              {
                myth: "אין צורך בתחזוקה שוטפת",
                fact: "בדיקה תקופתית של הטרמוסטט מאריכה את חייו ומונעת תקלות",
                icon: "🔧"
              },
              {
                myth: "טרמוסטט דיגיטלי מבזבז יותר חשמל",
                fact: "טרמוסטט דיגיטלי מדויק יותר ויכול לחסוך עד 20% בצריכת החשמל",
                icon: "📊"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{item.icon}</span>
                  <div>
                    <div className="bg-red-50 p-3 rounded-lg mb-3">
                      <h3 className="text-lg font-semibold text-red-700">המיתוס:</h3>
                      <p className="text-gray-700">{item.myth}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <h3 className="text-lg font-semibold text-green-700">העובדה:</h3>
                      <p className="text-gray-700">{item.fact}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: אחריות ושירות */}
      <section id="warranty" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אחריות ושירות מקיף</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4">תנאי האחריות שלנו</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 mt-1">✓</span>
                      <div>
                        <h4 className="font-semibold">אחריות יצרן</h4>
                        <p className="text-gray-600">אחריות מלאה על הטרמוסטט החדש למשך שנה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 mt-1">✓</span>
                      <div>
                        <h4 className="font-semibold">אחריות על העבודה</h4>
                        <p className="text-gray-600">6 חודשי אחריות על ההתקנה והכיוונים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 mt-1">✓</span>
                      <div>
                        <h4 className="font-semibold">ביקורת חינם</h4>
                        <p className="text-gray-600">בדיקת תקינות ללא עלות אחרי חודש</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4">שירות לקוחות 24/7</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>מענה מקצועי בכל שעה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>טיפול מהיר בתקלות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>מעקב אחרי פניות</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-purple-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4">הטבות ללקוחות</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">🎁</span>
                      <div>
                        <h4 className="font-semibold">בדיקה שנתית חינם</h4>
                        <p className="text-gray-600">ללקוחות קבועים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">🎁</span>
                      <div>
                        <h4 className="font-semibold">הנחה בהחלפה הבאה</h4>
                        <p className="text-gray-600">10% הנחה בשדרוג לטרמוסטט חכם</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">🎁</span>
                      <div>
                        <h4 className="font-semibold">שירות VIP</h4>
                        <p className="text-gray-600">קדימות בתורים ושירות מועדף</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4">תעודות והסמכות</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <span className="text-yellow-500">🏆</span>
                      <span>הסמכת משרד העבודה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-yellow-500">🏆</span>
                      <span>תו תקן ישראלי</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-yellow-500">🏆</span>
                      <span>אישור בטיחות מהיצרן</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 8: קריאה לפעולה */}
      <section id="contact" className="py-12 bg-gradient-to-b from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-center text-white">זקוקים להחלפת טרמוסטט?</h2>
          <p className="text-xl mb-8">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:052-4516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              052-4516082
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
              השאירו פרטים
            </button>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
