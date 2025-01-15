"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function ConcealedTankPage() {
  // SEO Data
  const seoData = {
    title: "תיקון ניאגרה סמויה | שירות מקצועי 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לתיקון והתקנת ניאגרה סמויה. מומחים בכל סוגי הניאגרות הסמויות: גרואה, גבריט ועוד. זמינות 24/7, הגעה תוך 30 דקות ואחריות מלאה על העבודה.",
    keywords: ["תיקון ניאגרה סמויה", "התקנת ניאגרה סמויה", "החלפת ניאגרה סמויה", "ניאגרה נסתרת", "תיקון מיכל הדחה סמוי", "שירות ניאגרות", "אינסטלטור מקצועי", "תיקון נזילות בניאגרה"],
    ogTitle: "תיקון ניאגרה סמויה - שירות מקצועי עם אחריות",
    ogDescription: "שירות מקצועי לתיקון והתקנת ניאגרה סמויה. מומחים בכל סוגי הניאגרות הסמויות. זמינות 24/7 והגעה מהירה.",
    ogImage: "/images/concealed-tank-repair.jpg",
    openGraph: {
      title: "תיקון ניאגרה סמויה - שירות מקצועי עם אחריות",
      description: "שירות מקצועי לתיקון והתקנת ניאגרה סמויה. מומחים בכל סוגי הניאגרות הסמויות. זמינות 24/7 והגעה מהירה.",
      url: "https://ashaf-inst.co.il/plumbing/concealed-tank",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "תיקון ניאגרה סמויה",
    description: "שירות מקצועי לתיקון והתקנת ניאגרה סמויה. מומחים בכל סוגי הניאגרות הסמויות כולל גרואה וגבריט.",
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
      name: "שירותי תיקון ניאגרה סמויה",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון ניאגרה סמויה",
            description: "שירות תיקון מקצועי לכל סוגי הניאגרות הסמויות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת ניאגרה סמויה",
            description: "התקנה מקצועית של ניאגרות סמויות מכל הסוגים"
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
    title: "תיקון ניאגרה סמויה",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מתמחה בתיקון והתקנה של ניאגרות סמויות מכל הסוגים. עם ניסיון של שנים וידע מקצועי נרחב, אנחנו מבטיחים פתרון מהיר ואיכותי לכל בעיה.",
    mainImage: {
      src: "/images/concealed-tank-repair.jpg",
      alt: "תיקון ניאגרה סמויה מקצועי"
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
        label: "תיקון ניאגרה סמויה",
        href: "/plumbing/concealed-tank"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לתיקון ניאגרה סמויה",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו עבר הכשרה מקיפה בתיקון והתקנה של ניאגרות סמויות מכל היצרנים המובילים.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן ניאגרה סמויה"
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
        icon: "😊"
      },
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
      }
    ],
    features: [
      {
        title: "מומחיות בכל סוגי הניאגרות",
        description: "ניסיון עשיר בתיקון והתקנה של כל סוגי הניאגרות הסמויות מהמותגים המובילים"
      },
      {
        title: "שירות מקצועי ואמין",
        description: "צוות מיומן ומקצועי שעבר הכשרות מקיפות ומתמחה בפתרון כל סוגי התקלות"
      },
      {
        title: "אחריות מלאה",
        description: "אנו מעניקים אחריות מלאה על כל עבודה שאנו מבצעים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "מידע כללי",
      href: "#about"
    },
    {
      id: "common-issues",
      label: "תקלות נפוצות",
      href: "#common-issues"
    },
    {
      id: "repair-process",
      label: "תהליך התיקון",
      href: "#repair-process"
    },
    {
      id: "why-us",
      label: "למה אנחנו",
      href: "#why-us"
    },
    {
      id: "brands",
      label: "מותגים",
      href: "#brands"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "maintenance",
      label: "טיפים ותחזוקה",
      href: "#maintenance"
    },
    {
      id: "standards",
      label: "תקנים ותקנות",
      href: "#standards"
    },
    {
      id: "comparison",
      label: "השוואת ניאגרות",
      href: "#comparison"
    },
    {
      id: "services",
      label: "שירותים ואחריות",
      href: "#services"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "תיקון ניאגרה סמויה מקצועי",
    subtitle: "פתרונות מתקדמים לכל סוגי הניאגרות",
    description: "אנחנו מספקים שירות מקיף לתיקון והתקנה של ניאגרות סמויות, כולל טיפול בנזילות, החלפת חלקים ושדרוג מערכות קיימות. השירות שלנו כולל אחריות מלאה ומחירים הוגנים."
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
      {/* תוכן עשיר לקידום בגוגל */}
      <div className="space-y-12 md:space-y-16">
        {/* סקשן 1: מידע כללי על ניאגרות סמויות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה זו ניאגרה סמויה ולמה היא חשובה?</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                ניאגרה סמויה היא פתרון מתקדם ואלגנטי למערכת ההדחה בשירותים המודרניים. בניגוד לניאגרה הרגילה, המיכל מוסתר בתוך הקיר או מאחורי פנל מעוצב, כאשר רק לחצני ההפעלה נראים לעין. פתרון זה הפך לסטנדרט בבנייה המודרנית ובשיפוצים איכותיים.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">מרכיבי המערכת</h3>
                  <ul className="space-y-3">
                    {[
                      "מיכל הדחה מובנה בקיר",
                      "מסגרת תמיכה מפלדה",
                      "לחצני הפעלה מעוצבים",
                      "מנגנון הדחה דו-כמותי",
                      "צנרת חיבור מתקדמת"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות מרכזיים</h3>
                  <ul className="space-y-3">
                    {[
                      "עיצוב נקי ומינימליסטי",
                      "חיסכון משמעותי במקום",
                      "בידוד אקוסטי מעולה",
                      "חיסכון במים עד 40%",
                      "תחזוקה פשוטה לטווח ארוך"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">התאמה לחללים שונים</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    {
                      type: "דירות מגורים",
                      features: "אידיאלי לחדרי רחצה קטנים",
                      icon: "🏠"
                    },
                    {
                      type: "בתי מלון",
                      features: "פתרון יוקרתי ועמיד",
                      icon: "🏨"
                    },
                    {
                      type: "מבני ציבור",
                      features: "מתאים לשימוש אינטנסיבי",
                      icon: "🏢"
                    }
                  ].map((space, index) => (
                    <div key={index} className="text-center">
                      <span className="text-3xl mb-2 block">{space.icon}</span>
                      <h4 className="font-bold text-gray-900 mb-1">{space.type}</h4>
                      <p className="text-gray-600 text-sm">{space.features}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">שיקולים בבחירת ניאגרה סמויה</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">שיקולים טכניים</h4>
                    <ul className="space-y-2">
                      {[
                        "עובי הקיר המינימלי הנדרש",
                        "סוג התשתית והצנרת הקיימת",
                        "מיקום אופטימלי בחלל",
                        "גישה לתחזוקה עתידית"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700 text-sm">
                          <svg className="w-4 h-4 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">שיקולים עיצוביים</h4>
                    <ul className="space-y-2">
                      {[
                        "סגנון לחצני ההפעלה",
                        "התאמה לעיצוב הכללי",
                        "בחירת חיפוי מתאים",
                        "תאורה ואלמנטים משלימים"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700 text-sm">
                          <svg className="w-4 h-4 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: סוגי תקלות נפוצות */}
        <section id="common-issues" className="bg-blue-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקלות נפוצות בניאגרה סמויה</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "נזילות מים",
                  description: "נזילות יכולות להופיע בחיבורים, באטמים או במנגנון ההדחה",
                  icon: "💧"
                },
                {
                  title: "בעיות הדחה",
                  description: "הדחה חלשה או חוסר הדחה בכלל עקב בעיות במנגנון",
                  icon: "🚽"
                },
                {
                  title: "רעשים חריגים",
                  description: "רעשי מים או שריקות בזמן המילוי או ההדחה",
                  icon: "🔊"
                },
                {
                  title: "לחצן תקוע",
                  description: "לחצן הדחה שנתקע או לא מגיב ללחיצה",
                  icon: "🔘"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך התיקון */}
        <section id="repair-process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך תיקון ניאגרה סמויה</h2>
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "אבחון התקלה",
                  description: "זיהוי מדויק של מקור הבעיה באמצעות ציוד מתקדם"
                },
                {
                  step: "2",
                  title: "הצעת פתרון",
                  description: "הסבר מפורט על הבעיה והצעת פתרון מתאים"
                },
                {
                  step: "3",
                  title: "ביצוע התיקון",
                  description: "תיקון מקצועי תוך שימוש בחלקים מקוריים"
                },
                {
                  step: "4",
                  title: "בדיקה ואחריות",
                  description: "בדיקת המערכת ומתן אחריות על העבודה"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות השירות שלנו */}
        <section id="why-us" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">למה לבחור בשירות שלנו?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "זמינות 24/7",
                  description: "שירות חירום זמין בכל שעות היממה",
                  icon: "⏰"
                },
                {
                  title: "מחירים הוגנים",
                  description: "תמחור שקוף וללא הפתעות",
                  icon: "💰"
                },
                {
                  title: "אחריות מלאה",
                  description: "אחריות על כל עבודה שאנחנו מבצעים",
                  icon: "✅"
                },
                {
                  title: "צוות מקצועי",
                  description: "אינסטלטורים מוסמכים עם ניסיון רב",
                  icon: "👨‍🔧"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-bold mb-2">{item.title}</h3>
                      <p className="text-blue-100">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 5: מותגים ודגמים */}
        <section id="brands" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מותגי ניאגרה סמויה שאנחנו מתקנים</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "גרואה (Grohe)",
                "גבריט (Geberit)",
                "פלסאון",
                "אלקטרה",
                "חמת",
                "דאל (DAL)"
              ].map((brand, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
                  <span className="font-medium text-gray-900">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        <section id="faq" className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
            <div className="space-y-4">
              {[
                {
                  question: "כמה עולה תיקון ניאגרה סמויה?",
                  answer: "המחיר משתנה בהתאם לסוג התקלה והחלקים הנדרשים. אנחנו מספקים הצעת מחיר מדויקת לאחר בדיקה."
                },
                {
                  question: "כמה זמן לוקח תיקון ניאגרה סמויה?",
                  answer: "רוב התיקונים מתבצעים תוך 1-2 שעות, תלוי בסוג התקלה ומורכבותה."
                },
                {
                  question: "האם אתם נותנים אחריות על התיקון?",
                  answer: "כן, אנחנו מספקים אחריות מלאה על כל עבודה שאנחנו מבצעים."
                },
                {
                  question: "האם אתם מספקים שירות חירום?",
                  answer: "כן, אנחנו זמינים 24/7 לקריאות חירום ומגיעים תוך 30 דקות."
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <h3 className="font-bold text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 7: טיפים ותחזוקה */}
        <section id="maintenance" className="bg-blue-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים לתחזוקת ניאגרה סמויה</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "ניקיון שוטף",
                  description: "ניקוי סדיר של לחצני ההדחה למניעת הצטברות אבנית",
                  icon: "🧹"
                },
                {
                  title: "בדיקה תקופתית",
                  description: "בדיקת תקינות המערכת אחת לחצי שנה",
                  icon: "📋"
                },
                {
                  title: "טיפול מונע",
                  description: "החלפת אטמים ישנים לפני שמתפתחת נזילה",
                  icon: "🔧"
                },
                {
                  title: "שימוש נכון",
                  description: "הימנעות מהשלכת חפצים זרים לאסלה",
                  icon: "⚠️"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תקנים */}
        <section id="standards" className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקנים ותקנות בהתקנת ניאגרה סמויה</h2>
            
            <div className="space-y-8">
              {/* תקנים ישראליים */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תקנים ישראליים רלוונטיים</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "ת״י 1205",
                      description: "התקנת מערכות שרברבות",
                      details: [
                        "הוראות התקנה כלליות",
                        "דרישות בטיחות",
                        "מפרט טכני מחייב"
                      ],
                      icon: "📜"
                    },
                    {
                      title: "ת״י 1385",
                      description: "מיכלי הדחה",
                      details: [
                        "דרישות איכות וביצועים",
                        "תקני בטיחות",
                        "נפח מים מינימלי"
                      ],
                      icon: "🏆"
                    }
                  ].map((standard, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{standard.icon}</span>
                        <h4 className="font-bold text-gray-900">{standard.title}</h4>
                      </div>
                      <p className="text-gray-600">{standard.description}</p>
                      <ul className="space-y-2">
                        {standard.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* דרישות רגולטוריות */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">דרישות רגולטוריות</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "היתרי בנייה",
                      items: [
                        "אישור תוכניות אינסטלציה",
                        "התאמה לתקנות התכנון והבנייה",
                        "אישור מהנדס אינסטלציה"
                      ],
                      icon: "🏗️"
                    },
                    {
                      title: "תקנות המים",
                      items: [
                        "חיסכון במים",
                        "מניעת זיהום מים",
                        "שימוש בחומרים מאושרים"
                      ],
                      icon: "💧"
                    }
                  ].map((regulation, index) => (
                    <div key={index} className="bg-purple-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{regulation.icon}</span>
                        <h4 className="font-bold text-gray-900">{regulation.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {regulation.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* תו תקן */}
              <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-lg">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">חשיבות תו התקן</h4>
                    <p className="text-gray-700">
                      כל ניאגרה סמויה המותקנת בישראל חייבת לשאת תו תקן ישראלי. התו מבטיח עמידה בתקנים הנדרשים, בטיחות המוצר ואיכות ההתקנה.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואה לניאגרות רגילות */}
        <section id="comparison" className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">ניאגרה סמויה לעומת ניאגרה רגילה</h2>
            
            <div className="space-y-8">
              {/* טבלת השוואה */}
              <div className="bg-white rounded-xl p-6 shadow-md overflow-hidden">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <div className="bg-gray-50 rounded-lg p-4 h-full">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">קריטריון להשוואה</h3>
                      {[
                        "עיצוב וחזות",
                        "חיסכון במקום",
                        "התקנה",
                        "תחזוקה",
                        "עלויות",
                        "אקוסטיקה"
                      ].map((item, index) => (
                        <div key={index} className="py-3 border-b border-gray-200 last:border-0">
                          <span className="font-medium text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="md:col-span-1">
                    <div className="bg-blue-50 rounded-lg p-4 h-full">
                      <h3 className="text-lg font-bold text-blue-900 mb-4">ניאגרה סמויה</h3>
                      {[
                        "מראה נקי ומינימליסטי",
                        "חסכוני מאוד במקום",
                        "מורכבת יותר, דורשת מקצועיות",
                        "גישה מוגבלת, תיקונים מורכבים",
                        "יקרה יותר בהתקנה",
                        "שקטה יותר בפעולה"
                      ].map((item, index) => (
                        <div key={index} className="py-3 border-b border-blue-200 last:border-0">
                          <span className="text-blue-800">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-1">
                    <div className="bg-green-50 rounded-lg p-4 h-full">
                      <h3 className="text-lg font-bold text-green-900 mb-4">ניאגרה רגילה</h3>
                      {[
                        "מראה סטנדרטי",
                        "תופסת מקום בחלל",
                        "פשוטה יותר להתקנה",
                        "גישה נוחה לתיקונים",
                        "זולה יותר בהתקנה",
                        "רעשי מים חזקים יותר"
                      ].map((item, index) => (
                        <div key={index} className="py-3 border-b border-green-200 last:border-0">
                          <span className="text-green-800">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* יתרונות וחסרונות */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-green-600 mb-4">יתרונות ניאגרה סמויה</h3>
                  <ul className="space-y-3">
                    {[
                      "עיצוב מודרני ונקי",
                      "חיסכון משמעותי במקום",
                      "בידוד אקוסטי משופר",
                      "אפשרויות עיצוב מגוונות",
                      "חיסכון במים עם מנגנון דו-כמותי",
                      "ערך מוסף לנכס"
                    ].map((pro, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-red-600 mb-4">חסרונות ניאגרה סמויה</h3>
                  <ul className="space-y-3">
                    {[
                      "עלות התקנה גבוהה יותר",
                      "התקנה מורכבת יותר",
                      "תיקונים מורכבים יותר",
                      "דורש מקצועיות בהתקנה",
                      "זמן התקנה ארוך יותר",
                      "עלות חלקי חילוף גבוהה"
                    ].map((con, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* המלצת מומחה */}
              <div className="bg-gradient-to-r from-blue-100 to-green-100 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-lg">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">המלצת המומחה</h4>
                    <p className="text-gray-700">
                      ניאגרה סמויה מומלצת במיוחד בשיפוץ מקיף או בנייה חדשה, כאשר התקציב מאפשר. היתרונות העיצוביים והפונקציונליים מצדיקים את ההשקעה הגבוהה יותר, במיוחד בחללי אמבטיה קטנים.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: פירוט שירותים ואחריות */}
        <section id="services" className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השירותים והאחריות שלנו</h2>
            
            <div className="space-y-8">
              {/* חבילות שירות */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חבילות שירות מקיפות</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      title: "תיקון בסיסי",
                      services: [
                        "החלפת אטמים",
                        "כיוון מנגנון הדחה",
                        "תיקון נזילות קלות",
                        "ניקוי מערכת"
                      ],
                      icon: "🔧"
                    },
                    {
                      title: "שירות מקיף",
                      services: [
                        "החלפת מנגנון מלאה",
                        "תיקון מערכת ההדחה",
                        "טיפול בבעיות מורכבות",
                        "שדרוג חלקים"
                      ],
                      icon: "⚙️"
                    },
                    {
                      title: "התקנה חדשה",
                      services: [
                        "התקנת מערכת חדשה",
                        "בחירת מוצר מתאים",
                        "הכנת תשתית",
                        "חיבור מלא"
                      ],
                      icon: "🛠️"
                    }
                  ].map((servicePackage, index) => (
                    <div key={index} className="bg-gradient-to-br from-white to-indigo-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{servicePackage.icon}</span>
                        <h4 className="font-bold text-gray-900">{servicePackage.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {servicePackage.services.map((service, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                            </svg>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* פירוט אחריות */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">אחריות מקיפה על כל עבודה</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">תנאי האחריות שלנו</h4>
                    <ul className="space-y-3">
                      {[
                        "אחריות מלאה על חלקים מקוריים",
                        "12 חודשי אחריות על התקנה חדשה",
                        "6 חודשי אחריות על תיקונים",
                        "שירות תמיכה טלפוני 24/7",
                        "ביקור חוזר ללא עלות במקרה של תקלה"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">מה האחריות מכסה?</h4>
                    <ul className="space-y-3">
                      {[
                        "תקלות במנגנון ההדחה",
                        "נזילות וטפטופים",
                        "בעיות בלחצני ההפעלה",
                        "תקלות במילוי המים",
                        "בעיות אטימה"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* יתרונות נוספים */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "שקיפות מלאה",
                    description: "מחירים ותנאים ברורים מראש, ללא הפתעות",
                    icon: "👁️"
                  },
                  {
                    title: "זמינות גבוהה",
                    description: "שירות חירום 24/7 וזמן תגובה מהיר",
                    icon: "⏰"
                  },
                  {
                    title: "מקצועיות",
                    description: "צוות מוסמך עם ניסיון רב בכל סוגי הניאגרות",
                    icon: "🏆"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-md">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">זקוקים לעזרה עם הניאגרה הסמויה?</h2>
            <p className="text-xl text-blue-100 mb-8">
              צוות המומחים שלנו זמין 24/7 לכל בעיה. התקשרו עכשיו וקבלו שירות מקצועי תוך 30 דקות!
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">למה לבחור בנו?</h3>
                <ul className="space-y-3 text-right">
                  {[
                    "צוות מקצועי ומנוסה",
                    "הגעה מהירה תוך 30 דקות",
                    "אחריות מלאה על כל עבודה",
                    "מחירים הוגנים וללא הפתעות",
                    "שימוש בחלקים מקוריים"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-blue-100">
                      <svg className="w-5 h-5 text-blue-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">מה תקבלו?</h3>
                <ul className="space-y-3 text-right">
                  {[
                    "בדיקה מקצועית ללא עלות",
                    "הצעת מחיר מפורטת מראש",
                    "פתרון מקיף לכל בעיה",
                    "שירות אדיב ומקצועי",
                    "תעודת אחריות דיגיטלית"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-blue-100">
                      <svg className="w-5 h-5 text-blue-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a href="tel:052-4516082" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl text-xl font-bold flex items-center gap-2 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                התקשרו עכשיו: 052-4516082
              </a>
              
              <a href="#contact-form" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl text-xl font-bold flex items-center gap-2 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}