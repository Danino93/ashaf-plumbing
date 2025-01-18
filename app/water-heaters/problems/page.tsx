"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function WaterHeaterProblemsPage() {
  // SEO Data
  const seoData = {
    title: "בעיות דוד שמש נפוצות - פתרונות מקצועיים | אשף האינסטלציה",
    description: "מדריך מקיף לבעיות נפוצות בדודי שמש וחשמל: נזילות, חימום לקוי, לחץ מים נמוך ועוד. פתרונות מקצועיים מאינסטלטור מוסמך עם 15 שנות ניסיון. זמינות 24/7 בכל הארץ.",
    keywords: ["תיקון דוד שמש", "בעיות דוד חשמל", "נזילות בדוד", "החלפת דוד שמש", "תיקון דוד חשמל", "שירות דודי שמש", "התקנת דוד שמש", "אינסטלטור דודי שמש", "חימום מים דוד שמש", "תחזוקת דוד שמש"],
    openGraph: {
      title: "מדריך מקיף לבעיות דודי שמש ופתרונות מקצועיים",
      description: "כל מה שצריך לדעת על בעיות נפוצות בדודי שמש: איתור תקלות, פתרונות מקצועיים וטיפים למניעה. שירות מקצועי 24/7 בפריסה ארצית.",
      url: "https://ashaf-inst.co.il/water-heaters/problems",
      type: "article",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Article",
    name: "מדריך מקיף לבעיות דודי שמש ופתרונות",
    description: "מדריך מקצועי המפרט את הבעיות הנפוצות בדודי שמש וחשמל, כולל פתרונות מעשיים וטיפים למניעת תקלות עתידיות",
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
      name: "שירותי תיקון דודי שמש",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון דוד שמש",
            description: "שירות תיקון מקצועי לכל סוגי דודי השמש"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת דוד שמש",
            description: "שירות החלפת דוד שמש כולל אחריות מלאה"
          }
        }
      ]
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5"
      },
      author: {
        "@type": "Person",
        name: "דני כהן"
      },
      reviewBody: "שירות מקצועי ואמין. הגיעו במהירות ופתרו את הבעיה בדוד השמש."
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "150",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "בעיות נפוצות בדודי שמש",
    subtitle: "פתרונות מקצועיים לכל בעיה",
    description: "מדריך מקיף לאיתור ופתרון בעיות בדודי שמש וחשמל. צוות מקצועי זמין 24/7 לכל תקלה.",
    mainImage: {
      src: "/images/water-heater-problems.jpg",
      alt: "תיקון דוד שמש מקצועי"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "דודי שמש",
        href: "/water-heaters"
      },
      {
        label: "בעיות נפוצות",
        href: "/water-heaters/problems"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לפתרון בעיות בדודי שמש",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה באיתור ופתרון כל סוגי התקלות בדודי שמש וחשמל",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן דוד שמש"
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
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "מומחיות מקצועית",
        description: "צוות מוסמך עם ניסיון רב בכל סוגי דודי השמש"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל קריאת שירות דחופה"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל העבודות והחלקים המוחלפים"
      },
      {
        title: "מחירים הוגנים",
        description: "תמחור שקוף וללא הפתעות"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "common-problems",
      label: "בעיות נפוצות",
      href: "#common-problems"
    },
    {
      id: "solutions",
      label: "פתרונות מקצועיים",
      href: "#solutions"
    },
    {
      id: "cost-comparison",
      label: "השוואת עלויות",
      href: "#cost-comparison"
    },
    {
      id: "innovations",
      label: "חדשנות בתחום",
      href: "#innovations"
    },
    {
      id: "myths",
      label: "מיתוסים ועובדות",
      href: "#myths"
    },
    {
      id: "prevention",
      label: "מניעת תקלות",
      href: "#prevention"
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
      id: "heater-types",
      label: "סוגי דודים",
      href: "#heater-types"
    },
    {
      id: "testimonials",
      label: "המלצות לקוחות",
      href: "#testimonials"
    },
    {
      id: "buying-guide",
      label: "מדריך קנייה",
      href: "#buying-guide"
    },
    {
      id: "regulations",
      label: "חוקים ותקנות",
      href: "#regulations"
    },
    {
      id: "diy-guide",
      label: "מדריך תחזוקה",
      href: "#diy-guide"
    },
    {
      id: "warranty",
      label: "אחריות ושירות",
      href: "#warranty"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "פתרונות מקצועיים לבעיות בדודי שמש",
    subtitle: "שירות מהיר ואמין",
    description: "צוות המומחים שלנו מספק פתרונות מקצועיים לכל סוגי התקלות בדודי שמש וחשמל. זמינים 24/7 לקריאות חירום."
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
        {/* סקשן 1: בעיות נפוצות */}
        <section id="common-problems" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">בעיות נפוצות בדודי שמש</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "מים לא חמים",
                description: "הדוד לא מחמם מספיק? בעיה זו יכולה לנבוע ממספר גורמים",
                icon: "❄️",
                image: "/images/cold-water-heater.jpg",
                causes: [
                  "גוף חימום תקול",
                  "תרמוסטט לא מכויל",
                  "אבנית מצטברת",
                  "קולט שמש מלוכלך"
                ],
                solutions: [
                  "בדיקת תקינות גוף החימום והחלפה במידת הצורך",
                  "כיול מחדש של התרמוסטט",
                  "ניקוי אבנית מקצועי",
                  "ניקוי וטיפול בקולט השמש"
                ],
                urgency: "בינונית",
                averageCost: "300-800 ₪"
              },
              {
                title: "נזילות",
                description: "נזילות בדוד השמש מהוות סכנה למבנה ודורשות טיפול מיידי",
                icon: "💧",
                image: "/images/water-heater-leak.jpg",
                causes: [
                  "אטמים בלויים",
                  "חיבורים רופפים",
                  "קורוזיה במיכל",
                  "סדקים בצנרת"
                ],
                solutions: [
                  "החלפת אטמים",
                  "הידוק וחידוש חיבורים",
                  "טיפול בקורוזיה או החלפת מיכל",
                  "תיקון או החלפת צנרת פגומה"
                ],
                urgency: "גבוהה",
                averageCost: "400-1,200 ₪"
              },
              {
                title: "לחץ מים נמוך",
                description: "לחץ מים חלש מהדוד יכול להעיד על מספר בעיות אפשריות",
                icon: "📉",
                image: "/images/low-pressure-heater.jpg",
                causes: [
                  "שסתום לחץ תקול",
                  "סתימות בצנרת",
                  "אבנית בברזים",
                  "ווסת לחץ לא תקין"
                ],
                solutions: [
                  "החלפת שסתום לחץ",
                  "ניקוי מקצועי של הצנרת",
                  "הסרת אבנית מברזים ומסננים",
                  "כיול או החלפת ווסת לחץ"
                ],
                urgency: "בינונית",
                averageCost: "250-600 ₪"
              },
              {
                title: "רעשים חריגים",
                description: "רעשים מהדוד יכולים להעיד על בעיות פנימיות שדורשות טיפול",
                icon: "🔊",
                image: "/images/noisy-heater.jpg",
                causes: [
                  "אבנית על גוף החימום",
                  "בועות אוויר במערכת",
                  "רעידות בצנרת",
                  "משאבה תקולה"
                ],
                solutions: [
                  "טיפול באבנית",
                  "שחרור אוויר מהמערכת",
                  "קיבוע וחיזוק צנרת",
                  "תיקון או החלפת משאבה"
                ],
                urgency: "נמוכה",
                averageCost: "200-500 ₪"
              }
            ].map((problem, index) => (
              <div key={index} className="bg-blue-50 rounded-xl p-6 hover:bg-blue-100 transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">{problem.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h3>
                    <p className="text-gray-600 mb-4">{problem.description}</p>
                  </div>
                </div>

                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <img
                    src={problem.image}
                    alt={`תמונת המחשה - ${problem.title}`}
                    className="object-cover w-full h-full"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">גורמים אפשריים:</h4>
                    <ul className="space-y-1">
                      {problem.causes.map((cause, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          {cause}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">פתרונות מומלצים:</h4>
                    <ul className="space-y-1">
                      {problem.solutions.map((solution, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-blue-200">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-700">דחיפות:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        problem.urgency === 'גבוהה' ? 'bg-red-100 text-red-700' :
                        problem.urgency === 'בינונית' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>{problem.urgency}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-bold text-gray-700">עלות ממוצעת:</span>
                      <span className="text-blue-600 mr-1">{problem.averageCost}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 2: פתרונות מקצועיים */}
        <section id="solutions" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">פתרונות מקצועיים לכל בעיה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "איתור נזילות",
                description: "שימוש בטכנולוגיה מתקדמת לאיתור מדויק של נזילות",
                icon: "🔍"
              },
              {
                title: "תיקון מקצועי",
                description: "תיקון מהיר ומקצועי של כל סוגי התקלות בדוד",
                icon: "🔧"
              },
              {
                title: "החלפת חלקים",
                description: "החלפת חלקים תקולים בחלקים מקוריים עם אחריות",
                icon: "🔄"
              }
            ].map((solution, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
                <div className="text-3xl mb-4">{solution.icon}</div>
                <h3 className="text-xl font-bold mb-2">{solution.title}</h3>
                <p className="text-blue-100">{solution.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: השוואת עלויות */}
        <section id="cost-comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת עלויות: תיקון מול החלפה</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right border-b-2 border-blue-200">סוג הטיפול</th>
                  <th className="p-4 text-right border-b-2 border-blue-200">עלות ממוצעת</th>
                  <th className="p-4 text-right border-b-2 border-blue-200">אורך חיים צפוי</th>
                  <th className="p-4 text-right border-b-2 border-blue-200">ROI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b border-gray-200">תיקון נזילה</td>
                  <td className="p-4 border-b border-gray-200">200-500 ₪</td>
                  <td className="p-4 border-b border-gray-200">1-2 שנים</td>
                  <td className="p-4 border-b border-gray-200">בינוני</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b border-gray-200">החלפת גוף חימום</td>
                  <td className="p-4 border-b border-gray-200">400-800 ₪</td>
                  <td className="p-4 border-b border-gray-200">3-5 שנים</td>
                  <td className="p-4 border-b border-gray-200">גבוה</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b border-gray-200">החלפת דוד מלאה</td>
                  <td className="p-4 border-b border-gray-200">2,000-4,000 ₪</td>
                  <td className="p-4 border-b border-gray-200">10-15 שנים</td>
                  <td className="p-4 border-b border-gray-200">גבוה מאוד</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-bold text-lg mb-2">💡 טיפ חשוב</h3>
            <p className="text-gray-700">ההחלטה בין תיקון להחלפה תלויה בגיל הדוד, תדירות התקלות והעלות המצטברת של התיקונים. דוד מעל גיל 8 שנים עם תקלות חוזרות - כדאי לשקול החלפה.</p>
          </div>
        </section>

        {/* סקשן חדש: חדשנות בתחום */}
        <section id="innovations" className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">חדשנות בתחום דודי השמש</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "דודים חכמים",
                description: "שליטה מרחוק, ניטור צריכה בזמן אמת והתראות על תקלות",
                features: ["שליטה באפליקציה", "חיסכון של עד 30% בחשמל", "זיהוי נזילות אוטומטי"],
                icon: "📱"
              },
              {
                title: "טכנולוגיית היברידית",
                description: "שילוב מערכות סולאריות וחשמליות לחיסכון מקסימלי",
                features: ["ניצול אנרגיה אופטימלי", "עבודה בכל מזג אוויר", "חיסכון כספי משמעותי"],
                icon: "🔋"
              },
              {
                title: "מערכות חיסכון",
                description: "טכנולוגיות חדשניות לשיפור היעילות האנרגטית",
                features: ["בידוד מתקדם", "מערכת סחרור חכמה", "ציפוי ננו-טכנולוגי"],
                icon: "💡"
              }
            ].map((tech, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
                <div className="text-3xl mb-4">{tech.icon}</div>
                <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                <p className="text-indigo-100 mb-4">{tech.description}</p>
                <ul className="space-y-2">
                  {tech.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <span className="text-green-400">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: מיתוסים ועובדות */}
        <section id="myths" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מיתוסים ועובדות על דודי שמש</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                myth: "דוד שמש לא יעיל בחורף",
                fact: "דוד שמש מודרני מסוגל לספק מים חמים גם בימי חורף מעוננים. הטכנולוגיה המתקדמת של היום כוללת גיבוי חשמלי חכם ומערכות בקרה שמבטיחות אספקת מים חמים בכל מזג אוויר.",
                explanation: "מחקרים מראים שדוד שמש מודרני יכול לחסוך עד 70% מעלויות חימום המים גם בחורף",
                icon: "❄️",
                source: "המשרד להגנת הסביבה"
              },
              {
                myth: "תיקון תמיד עדיף על החלפה",
                fact: "בדודים מעל גיל 8 שנים, החלפה יכולה להיות משתלמת יותר כלכלית. דוד חדש יהיה יעיל יותר אנרגטית, יחסוך בעלויות חשמל ויספק ביצועים טובים יותר.",
                explanation: "ניתוח עלות-תועלת מראה שהחזר ההשקעה על דוד חדש מתקבל תוך 3-4 שנים בממוצע",
                icon: "💰",
                source: "מכון התקנים הישראלי"
              },
              {
                myth: "דוד שמש דורש המון תחזוקה",
                fact: "תחזוקה בסיסית פעם בשנה מספיקה לרוב. הדבר כולל ניקוי קולטים, בדיקת אטמים ובדיקת תקינות כללית. דודי שמש מודרניים מתוכננים לאמינות ועמידות.",
                explanation: "בדיקות מראות שדוד שמש מתוחזק כראוי יכול לפעול ביעילות למעלה מ-15 שנה",
                icon: "🔧",
                source: "איגוד מתקיני דודי השמש"
              },
              {
                myth: "כל הדודים זהים",
                fact: "קיימים הבדלים משמעותיים באיכות, יעילות וטכנולוגיה. דודים מודרניים כוללים בידוד משופר, ציפויים מתקדמים, ומערכות בקרה חכמות.",
                explanation: "השוואות מראות הבדלים של עד 30% ביעילות האנרגטית בין דגמים שונים",
                icon: "⚡",
                source: "מכון האנרגיה הישראלי"
              },
              {
                myth: "דוד שמש יקר מדי להתקנה",
                fact: "למרות העלות הראשונית הגבוהה יותר, דוד שמש מחזיר את ההשקעה תוך 3-5 שנים בממוצע דרך חיסכון בחשמל. בנוסף, קיימים מענקים ותמריצים ממשלתיים.",
                explanation: "חיסכון ממוצע של 2,000-3,000 ₪ בשנה בחשבון החשמל",
                icon: "💵",
                source: "רשות החשמל"
              },
              {
                myth: "קולטי שמש פוגעים בגג הבית",
                fact: "התקנה מקצועית של דוד שמש כוללת איטום מלא ומערכת עיגון בטיחותית. הקולטים אף יכולים להגן על הגג מפגעי מזג האוויר.",
                explanation: "מחקרי בטיחות מראים שהתקנה תקנית מחזקת את מבנה הגג",
                icon: "🏠",
                source: "התאחדות הקבלנים והבונים"
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div className="space-y-4 flex-1">
                    <div>
                      <h3 className="text-xl font-bold text-red-500 mb-2">מיתוס:</h3>
                      <p className="text-gray-800">{item.myth}</p>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 text-green-600 font-bold mb-2">
                        <span>✓</span>
                        <h4>עובדה:</h4>
                      </div>
                      <p className="text-gray-700">{item.fact}</p>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-blue-600 font-bold mb-2">
                        <span>📊</span>
                        <h4>נתונים:</h4>
                      </div>
                      <p className="text-gray-600">{item.explanation}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-200 pt-3 mt-3">
                      <span>מקור:</span>
                      <span className="font-medium">{item.source}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">💡 טיפים להחלטה מושכלת</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  tip: "התייעצו עם מספר מתקינים מורשים",
                  description: "קבלו מספר הצעות מחיר והשוו בין אפשרויות שונות"
                },
                {
                  tip: "בדקו את התקנים והאישורים",
                  description: "ודאו שהמוצר עומד בכל התקנים הנדרשים בישראל"
                },
                {
                  tip: "חשבו על טווח ארוך",
                  description: "התחשבו בעלויות התחזוקה והחיסכון העתידי"
                }
              ].map((tip, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-bold text-blue-800 mb-2">{tip.tip}</h4>
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 3: מניעת תקלות */}
        <section id="prevention" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים למניעת תקלות</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "תחזוקה שוטפת",
                description: "בדיקות תקופתיות וטיפולים מונעים לדוד השמש",
                icon: "📅"
              },
              {
                title: "ניקוי וטיפול",
                description: "ניקוי קולטים ובדיקת תקינות מערכת החימום",
                icon: "🧹"
              },
              {
                title: "בדיקות לחץ",
                description: "בדיקות לחץ תקופתיות ואיתור נזילות מוקדם",
                icon: "📊"
              },
              {
                title: "החלפת חלקים מונעת",
                description: "החלפת חלקים בלויים לפני התקלה",
                icon: "🔨"
              }
            ].map((tip, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-all">
                <div className="text-3xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 4: יתרונות השירות */}
        <section id="advantages" className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "זמינות 24/7",
                description: "זמינים לקריאות חירום בכל שעה",
                icon: "⏰"
              },
              {
                title: "מחירים הוגנים",
                description: "תמחור שקוף ללא הפתעות",
                icon: "💰"
              },
              {
                title: "אחריות מלאה",
                description: "אחריות על כל העבודות והחלקים",
                icon: "✅"
              },
              {
                title: "צוות מקצועי",
                description: "טכנאים מוסמכים ומנוסים",
                icon: "👨‍🔧"
              }
            ].map((advantage, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
                <div className="text-3xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                <p className="text-green-100">{advantage.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            {[
              {
                question: "כמה זמן לוקח להחליף דוד שמש?",
                answer: "החלפת דוד שמש אורכת בין 3-4 שעות בממוצע, תלוי בגודל הדוד ומורכבות ההתקנה."
              },
              {
                question: "האם כדאי לתקן דוד ישן או להחליף לחדש?",
                answer: "ההחלטה תלויה בגיל הדוד ועלות התיקון. בדרך כלל, אם הדוד מעל 8 שנים ועלות התיקון גבוהה, מומלץ להחליף לדוד חדש."
              },
              {
                question: "מה העלות הממוצעת של תיקון דוד שמש?",
                answer: "העלות משתנה בהתאם לסוג התקלה, אך בדרך כלל נעה בין 200-1000 ש\"ח."
              },
              {
                question: "האם יש אחריות על התיקון?",
                answer: "כן, אנו מעניקים אחריות מלאה על כל עבודות התיקון והחלקים המוחלפים."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 6: סוגי דודים */}
        <section id="heater-types" className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">סוגי דודי שמש</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "דוד שמש קלאסי",
                description: "מערכת חימום מים סולארית עם קולט שמש ומיכל אגירה",
                features: ["חסכוני באנרגיה", "ידידותי לסביבה", "אורך חיים ארוך"]
              },
              {
                title: "דוד חשמל",
                description: "מערכת חימום מים חשמלית לימים מעוננים וחורפיים",
                features: ["חימום מהיר", "קל לתחזוקה", "מתאים לכל מזג אוויר"]
              },
              {
                title: "דוד סולארי חכם",
                description: "מערכת היברידית משולבת עם טכנולוגיה חכמה",
                features: ["שליטה מרחוק", "חיסכון מקסימלי", "התראות בזמן אמת"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
                <h3 className="text-xl font-bold mb-4">{type.title}</h3>
                <p className="text-purple-100 mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <span className="text-green-400">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section id="testimonials" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות אומרים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "דני כהן",
                location: "חיפה",
                rating: 5,
                text: "שירות מעולה ומקצועי. הגיעו במהירות ופתרו את הבעיה בדוד."
              },
              {
                name: "מירי לוי",
                location: "קריית ביאליק",
                rating: 5,
                text: "מחירים הוגנים ושירות אדיב. ממליצה בחום!"
              },
              {
                name: "יוסי אברהם",
                location: "קריית מוצקין",
                rating: 5,
                text: "עבודה מקצועית ונקייה. תודה רבה על השירות המהיר."
              }
            ].map((review, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  {"⭐".repeat(review.rating)}
                </div>
                <p className="text-gray-600 mb-4">{review.text}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">{review.name}</span>
                  <span className="text-gray-500">{review.location}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: מדריך קנייה */}
        <section id="buying-guide" className="bg-gradient-to-br from-yellow-600 to-yellow-800 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">המדריך המקיף לבחירת דוד שמש</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">איך לבחור את הדוד המתאים?</h3>
                <ul className="space-y-3">
                  {[
                    "גודל המשפחה וצריכת המים היומית",
                    "תנאי מזג האוויר באזור המגורים",
                    "מיקום ההתקנה ותנאי השטח",
                    "תקציב ועלויות תחזוקה",
                    "דרישות אנרגטיות ויעילות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-yellow-300">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">מפרט טכני מומלץ</h3>
                <div className="space-y-3">
                  {[
                    { label: "נפח מיכל", value: "120-200 ליטר למשפחה ממוצעת" },
                    { label: "שטח קולט", value: "2-3 מ\"ר" },
                    { label: "חומר בידוד", value: "פוליאוריתן מוקצף" },
                    { label: "ציפוי פנימי", value: "אמאייל או נירוסטה" },
                    { label: "אחריות", value: "מינימום 5 שנים" }
                  ].map((spec, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="font-bold text-yellow-200">{spec.label}:</span>
                      <span>{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">השוואת יצרנים מובילים</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "כרומגן",
                      features: ["איכות גבוהה", "אחריות ארוכה", "מחיר גבוה"],
                      rating: 5
                    },
                    {
                      name: "המילטון",
                      features: ["תמורה טובה למחיר", "שירות מצוין", "זמינות חלקים"],
                      rating: 4.5
                    },
                    {
                      name: "אמקור",
                      features: ["מותג ישראלי ותיק", "מחיר תחרותי", "רשת שירות רחבה"],
                      rating: 4
                    }
                  ].map((brand, index) => (
                    <div key={index} className="border-b border-white/20 pb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold">{brand.name}</span>
                        <span>{"⭐".repeat(Math.floor(brand.rating))}</span>
                      </div>
                      <ul className="text-sm">
                        {brand.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center gap-2">
                            <span className="text-yellow-300">✓</span>
                            <span>{feature}</span>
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

        {/* סקשן חדש: חוקים ותקנות */}
        <section id="regulations" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">חוקים, תקנות ותקנים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תקנים ישראליים</h3>
                <ul className="space-y-3">
                  {[
                    {
                      title: "תקן 579",
                      description: "תקן רשמי למערכות סולאריות לחימום מים"
                    },
                    {
                      title: "תקן 69",
                      description: "דרישות בטיחות ושיטות בדיקה למחממי מים חשמליים"
                    },
                    {
                      title: "תקן 5452",
                      description: "בדיקת מוצרים הבאים במגע עם מי שתייה"
                    }
                  ].map((standard, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-500 font-bold min-w-[80px]">{standard.title}</span>
                      <span className="text-gray-600">{standard.description}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">דרישות רישוי</h3>
                <ul className="space-y-3">
                  {[
                    "רישיון שרברב מוסמך",
                    "היתר עבודה בגובה",
                    "אישור חשמלאי מוסמך",
                    "ביטוח אחריות מקצועית"
                  ].map((req, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span className="text-gray-600">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">הנחיות בטיחות חשובות</h3>
                <ul className="space-y-3">
                  {[
                    "התקנה בהתאם לתקנות הבטיחות בעבודה",
                    "שימוש בציוד מגן אישי תקני",
                    "בדיקת תקינות מערכת החשמל",
                    "וידוא תקינות שסתום הביטחון",
                    "בדיקת לחץ מים תקופתית"
                  ].map((safety, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-red-500">⚠️</span>
                      <span className="text-gray-600">{safety}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">זכויות הצרכן</h3>
                <ul className="space-y-3">
                  {[
                    "אחריות יצרן מינימלית לפי חוק",
                    "זכות לקבלת הצעת מחיר מפורטת",
                    "חובת מתן תעודת אחריות",
                    "זכות לביטול עסקה בתנאים מסוימים"
                  ].map((right, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-purple-500">👥</span>
                      <span className="text-gray-600">{right}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך DIY */}
        <section id="diy-guide" className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">מדריך תחזוקה עצמית</h2>
          
          {/* אזהרת בטיחות */}
          <div className="bg-red-500/20 backdrop-blur-sm rounded-xl p-6 mb-8 border-2 border-red-500/50">
            <div className="flex items-start gap-3">
              <span className="text-3xl">⚠️</span>
              <div>
                <h3 className="text-xl font-bold mb-2">אזהרת בטיחות חשובה</h3>
                <p className="text-white/90">יש לבצע רק פעולות תחזוקה בסיסיות. במקרה של ספק או בעיה מורכבת, יש להזמין איש מקצוע מוסמך. טיפול לא מקצועי עלול לגרום לנזק או סכנה.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* בדיקות תקופתיות */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">בדיקות תקופתיות מומלצות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "בדיקה יומית",
                      tasks: [
                        "בדיקת טמפרטורת המים",
                        "בדיקת לחץ מים",
                        "האזנה לרעשים חריגים"
                      ]
                    },
                    {
                      title: "בדיקה שבועית",
                      tasks: [
                        "בדיקת נזילות בחיבורים",
                        "בדיקת תקינות ברזי ניתוק",
                        "ניקוי מסנני מים"
                      ]
                    },
                    {
                      title: "בדיקה חודשית",
                      tasks: [
                        "בדיקת שסתום ביטחון",
                        "ניקוי קולטי השמש מאבק",
                        "בדיקת בידוד צנרת"
                      ]
                    }
                  ].map((check, index) => (
                    <div key={index} className="border-b border-white/10 pb-4">
                      <h4 className="font-bold text-green-300 mb-2">{check.title}</h4>
                      <ul className="space-y-2">
                        {check.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-green-300">✓</span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">סימנים לבעיות נפוצות</h3>
                <div className="space-y-3">
                  {[
                    {
                      sign: "מים לא מספיק חמים",
                      check: "בדוק את כיוון התרמוסטט וניקיון הקולטים"
                    },
                    {
                      sign: "לחץ מים חלש",
                      check: "בדוק את המסננים וברזי הניתוק"
                    },
                    {
                      sign: "רעשים חריגים",
                      check: "בדוק אוויר במערכת וחיבורים רופפים"
                    },
                    {
                      sign: "נזילות קלות",
                      check: "בדוק אטמים וחיזוק חיבורים"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-yellow-300 mt-1">⚠️</span>
                      <div>
                        <div className="font-bold">{item.sign}</div>
                        <div className="text-white/80 text-sm">{item.check}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* כלים וציוד */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">כלים וציוד נדרש</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      category: "כלי עבודה בסיסיים",
                      tools: [
                        { name: "מפתח צינורות מתכוונן", icon: "🔧" },
                        { name: "מברגים שונים", icon: "🪛" },
                        { name: "פלאייר", icon: "🗜️" },
                        { name: "סרט טפלון", icon: "📏" }
                      ]
                    },
                    {
                      category: "ציוד מדידה",
                      tools: [
                        { name: "מד לחץ מים", icon: "📊" },
                        { name: "מד טמפרטורה", icon: "🌡️" },
                        { name: "מד מפלס", icon: "📏" }
                      ]
                    },
                    {
                      category: "ציוד ניקוי",
                      tools: [
                        { name: "מברשת ניקוי קולטים", icon: "🧹" },
                        { name: "חומר ניקוי אבנית", icon: "🧪" },
                        { name: "מטלית מיקרופייבר", icon: "🧻" }
                      ]
                    },
                    {
                      category: "ציוד בטיחות",
                      tools: [
                        { name: "כפפות עבודה", icon: "🧤" },
                        { name: "משקפי מגן", icon: "👓" },
                        { name: "נעלי בטיחות", icon: "👞" }
                      ]
                    }
                  ].map((category, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-4">
                      <h4 className="font-bold text-green-300 mb-3">{category.category}</h4>
                      <ul className="space-y-2">
                        {category.tools.map((tool, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <span>{tool.icon}</span>
                            <span>{tool.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">מתי לקרוא לאיש מקצוע</h3>
                <div className="space-y-4">
                  {[
                    {
                      situation: "בעיות חשמל",
                      description: "כל תקלה הקשורה למערכת החשמל מחייבת טיפול של חשמלאי מוסמך",
                      urgency: "גבוהה"
                    },
                    {
                      situation: "נזילות משמעותיות",
                      description: "נזילות שלא נפתרות בהידוק פשוט של חיבורים",
                      urgency: "גבוהה"
                    },
                    {
                      situation: "בעיות במיכל האגירה",
                      description: "סדקים, קורוזיה או בעיות מבניות במיכל",
                      urgency: "בינונית"
                    },
                    {
                      situation: "תקלות בקולט השמש",
                      description: "שברים, דליפות או בעיות בזכוכית הקולט",
                      urgency: "בינונית"
                    }
                  ].map((item, index) => (
                    <div key={index} className="border-b border-white/10 pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">{item.situation}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          item.urgency === 'גבוהה' ? 'bg-red-500/20 text-red-200' : 'bg-yellow-500/20 text-yellow-200'
                        }`}>
                          {item.urgency}
                        </span>
                      </div>
                      <p className="text-white/80 text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אחריות ושירות */}
        <section id="warranty" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">אחריות ושירות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תנאי אחריות</h3>
                <ul className="space-y-3">
                  {[
                    {
                      title: "אחריות יצרן",
                      details: "5-10 שנים על המיכל, שנה על חלקים"
                    },
                    {
                      title: "אחריות התקנה",
                      details: "שנה על עבודת ההתקנה וחיבורים"
                    },
                    {
                      title: "אחריות שירות",
                      details: "3 חודשים על כל תיקון"
                    }
                  ].map((warranty, index) => (
                    <li key={index} className="border-b border-blue-100 pb-2">
                      <div className="font-bold text-blue-800">{warranty.title}</div>
                      <div className="text-gray-600">{warranty.details}</div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">שירות לקוחות</h3>
                <ul className="space-y-3">
                  {[
                    "מוקד שירות 24/7",
                    "זמן תגובה מהיר לקריאות חירום",
                    "מעקב אחר קריאות שירות",
                    "משוב לקוחות והערכת שביעות רצון"
                  ].map((service, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span className="text-gray-600">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חבילות שירות</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "בסיסית",
                      features: ["בדיקה שנתית", "ניקוי קולטים", "בדיקת לחץ"],
                      price: "299 ₪ לשנה"
                    },
                    {
                      name: "מורחבת",
                      features: ["כל השירותים הבסיסיים", "החלפת אבנית", "טיפול מונע"],
                      price: "499 ₪ לשנה"
                    },
                    {
                      name: "פרימיום",
                      features: ["כל השירותים המורחבים", "קדימות בקריאות", "חלקי חילוף"],
                      price: "799 ₪ לשנה"
                    }
                  ].map((servicePackage, index) => (
                    <div key={index} className="border-b border-yellow-100 pb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-gray-900">{servicePackage.name}</span>
                        <span className="text-green-600">{servicePackage.price}</span>
                      </div>
                      <ul className="text-sm space-y-1">
                        {servicePackage.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center gap-2">
                            <span className="text-yellow-500">•</span>
                            <span className="text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות נוספים</h3>
                <ul className="space-y-3">
                  {[
                    "הנחות למנויים קבועים",
                    "אפשרות לתשלומים ללא ריבית",
                    "שדרוג חבילת שירות בכל עת",
                    "ייעוץ מקצועי חינם"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-purple-500">★</span>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">זקוקים לעזרה עם הדוד?</h2>
          <p className="text-xl text-blue-100 mb-8">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:052-4516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2">
              <span>📞</span>
              התקשרו עכשיו
            </a>
            <a href="#contact" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2">
              <span>✉️</span>
              השאירו פרטים
            </a>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
