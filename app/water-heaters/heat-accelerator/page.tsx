"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function HeatAcceleratorPage() {
  // SEO Data
  const seoData = {
    title: "מאיץ חום לדוד חשמל | התקנה ותיקון מאיץ חימום מקצועי - אשף האינסטלציה",
    description: "שירות החלפת מאיץ חום לדוד חשמל מקצועי ואמין. מומחים בהתקנת מאיצי חימום לכל סוגי הדודים, אחריות מלאה, זמינות 24/7 ומחירים הוגנים. ⭐ התקשרו עכשיו!",
    keywords: ["מאיץ חום לדוד", "מאיץ חימום לדוד", "החלפת מאיץ חום", "תיקון מאיץ חימום", "התקנת מאיץ חום", "גוף חימום לדוד", "מאיץ חום לדוד חשמל", "החלפת גוף חימום לדוד"],
    openGraph: {
      title: "מאיץ חום לדוד חשמל | התקנה מקצועית - אשף האינסטלציה",
      description: "שירות החלפת והתקנת מאיץ חום לדוד חשמל. מומחים בכל סוגי הדודים, שירות מקצועי 24/7, אחריות מלאה ומחירים הוגנים.",
      url: "https://ashaf-inst.co.il/water-heaters/heat-accelerator",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת והחלפת מאיץ חום לדוד חשמל",
    description: "שירות מקצועי להחלפת והתקנת מאיץ חום בדוד חשמל. כולל אבחון, החלפה, התקנה ואחריות מלאה על העבודה.",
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
        sameAs: "https://www.google.com/maps/place/חיפה"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.google.com/maps/place/קריות"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי מאיץ חום לדוד",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת מאיץ חום לדוד חשמל",
            description: "שירות החלפת מאיץ חום מקצועי כולל אחריות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת מאיץ חום חדש",
            description: "התקנת מאיץ חום חדש ואיכותי לדוד החשמל"
          }
        }
      ]
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "120",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "מאיץ חום לדוד חשמל",
    subtitle: "שירות מקצועי 24/7",
    description: "שירות החלפת והתקנת מאיץ חום לדוד חשמל מקצועי ואמין. צוות מומחים עם ניסיון רב בכל סוגי הדודים, אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: "/images/heat-accelerator-main.jpg",
      alt: "התקנת מאיץ חום לדוד חשמל"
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
        label: "מאיץ חום לדוד",
        href: "/water-heaters/heat-accelerator"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "מומחים במאיצי חום לדוד",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנה והחלפה של מאיצי חום לכל סוגי הדודים. אנו מספקים שירות מקצועי, אמין ומהיר.",
    image: {
      src: "/images/expert-heat-accelerator.jpg",
      alt: "מומחה בהתקנת מאיץ חום לדוד"
    },
    stats: [
      {
        value: "1000+",
        label: "התקנות מוצלחות",
        icon: "🔧"
      },
      {
        value: "24/7",
        label: "זמינות לקריאות",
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
        description: "צוות מוסמך עם ניסיון רב בכל סוגי מאיצי החום"
      },
      {
        title: "שירות מהיר",
        description: "הגעה מהירה והחלפה מקצועית תוך שעה"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על העבודה והחלקים למשך שנה"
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
      id: "types",
      label: "סוגי מאיצים",
      href: "#types"
    },
    {
      id: "price-comparison",
      label: "השוואת מחירים",
      href: "#price-comparison"
    },
    {
      id: "standards",
      label: "תקנים ובטיחות",
      href: "#standards"
    },
    {
      id: "symptoms",
      label: "סימני תקלה",
      href: "#symptoms"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "maintenance",
      label: "טיפים לתחזוקה",
      href: "#maintenance"
    },
    {
      id: "green-savings",
      label: "חיסכון ירוק",
      href: "#green-savings"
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
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירות החלפת מאיץ חום לדוד חשמל",
    subtitle: "מומחים בהתקנת מאיצי חימום",
    description: "אנו מספקים שירות מקצועי ומהיר להחלפת והתקנת מאיץ חום בדוד החשמל שלכם. הצוות שלנו מנוסה בכל סוגי הדודים ומספק אחריות מלאה על העבודה."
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
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אודות שירות החלפת מאיץ חום לדוד</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                מאיץ החום (או גוף החימום) הוא אחד הרכיבים החשובים ביותר בדוד החשמל שלכם. תפקידו לחמם את המים בדוד במהירות וביעילות. כאשר מאיץ החום מתקלקל, הדוד לא יחמם את המים כראוי או בכלל.
              </p>
              <p className="text-gray-700 leading-relaxed">
                אנו מציעים שירות מקצועי להחלפת מאיץ חום בדוד חשמל, כולל:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>אבחון מדויק של הבעיה</li>
                <li>החלפת מאיץ חום איכותי ומקורי</li>
                <li>התקנה מקצועית ובטוחה</li>
                <li>אחריות מלאה על העבודה והחלקים</li>
                <li>שירות מהיר ואדיב 24/7</li>
              </ul>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3]">
                <img
                  src="/images/heat-accelerator-about.jpg"
                  alt="החלפת מאיץ חום לדוד חשמל"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: סימנים לתקלה במאיץ חום */}
        <section id="symptoms" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סימנים לתקלה במאיץ חום</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "אין מים חמים",
                description: "המים בדוד נשארים קרים גם לאחר המתנה ארוכה",
                icon: "❄️"
              },
              {
                title: "חימום איטי",
                description: "לוקח זמן רב מהרגיל לחמם את המים בדוד",
                icon: "⏰"
              },
              {
                title: "רעשים מוזרים",
                description: "נשמעים רעשי רתיחה או צלצולים מהדוד",
                icon: "🔊"
              },
              {
                title: "קפיצת ממסר",
                description: "הפסקת חשמל תכופה בדוד",
                icon: "⚡"
              },
              {
                title: "חשבון חשמל גבוה",
                description: "עלייה משמעותית בצריכת החשמל",
                icon: "��"
              },
              {
                title: "ריח שרוף",
                description: "ריח חריג או שרוף מאזור הדוד",
                icon: "🔥"
              }
            ].map((symptom, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">{symptom.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{symptom.title}</h3>
                <p className="text-gray-600">{symptom.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך החלפת מאיץ חום</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: "אבחון ראשוני",
                  description: "בדיקה מקיפה של הדוד ומאיץ החום"
                },
                {
                  step: 2,
                  title: "הצעת מחיר",
                  description: "מתן הצעת מחיר הוגנת וללא התחייבות"
                },
                {
                  step: 3,
                  title: "ניתוק חשמל",
                  description: "ניתוק בטיחותי של החשמל לדוד"
                },
                {
                  step: 4,
                  title: "החלפת המאיץ",
                  description: "התקנת מאיץ חום חדש ואיכותי"
                },
                {
                  step: 5,
                  title: "בדיקת תקינות",
                  description: "בדיקה מקיפה של המערכת החדשה"
                }
              ].map((step) => (
                <div key={step.step} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3]">
                <img
                  src="/images/heat-accelerator-process.jpg"
                  alt="תהליך החלפת מאיץ חום"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: סוגי מאיצי חום */}
        <section id="types" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סוגי מאיצי חום</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "מאיץ חום סטנדרטי",
                power: "2000W",
                features: [
                  "מתאים לרוב הדודים",
                  "חימום יעיל",
                  "מחיר משתלם"
                ],
                image: "/images/standard-accelerator.jpg"
              },
              {
                title: "מאיץ חום מתקדם",
                power: "2500W",
                features: [
                  "חימום מהיר במיוחד",
                  "חיסכון בחשמל",
                  "אורך חיים ארוך"
                ],
                image: "/images/advanced-accelerator.jpg"
              },
              {
                title: "מאיץ חום פרימיום",
                power: "3000W",
                features: [
                  "הספק גבוה במיוחד",
                  "ציפוי מיוחד נגד אבנית",
                  "אחריות מורחבת"
                ],
                image: "/images/premium-accelerator.jpg"
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] relative">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{type.title}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{type.power}</p>
                  <ul className="space-y-2">
                    {type.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "כמה זמן לוקח להחליף מאיץ חום?",
                answer: "החלפת מאיץ חום אורכת בין 30-60 דקות, תלוי בסוג הדוד ומורכבות העבודה."
              },
              {
                question: "האם יש אחריות על העבודה?",
                answer: "כן, אנו מספקים אחריות מלאה על העבודה והחלקים למשך שנה."
              },
              {
                question: "מה המחיר של החלפת מאיץ חום?",
                answer: "המחיר משתנה בהתאם לסוג המאיץ והדוד. אנו מציעים הצעת מחיר ללא התחייבות."
              },
              {
                question: "האם אתם זמינים 24/7?",
                answer: "כן, אנחנו זמינים 24/7 לקריאות חירום, כולל שבתות וחגים."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן: יתרונות העבודה איתנו */}
        <section id="advantages" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה",
                icon: "🏆"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל חגים",
                icon: "⏰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על העבודה",
                icon: "✅"
              },
              {
                title: "מחיר הוגן",
                description: "תמורה מלאה לכספך",
                icon: "💰"
              }
            ].map((advantage, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן: טיפים לתחזוקה */}
        <section id="maintenance" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים לתחזוקת מאיץ החום</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                שמירה על תחזוקה נכונה של מאיץ החום יכולה להאריך משמעותית את חייו ולחסוך לכם כסף רב בטווח הארוך.
              </p>
              <ul className="space-y-4">
                {[
                  {
                    title: "ניקוי תקופתי",
                    description: "מומלץ לנקות את מאיץ החום מאבנית אחת לשנה"
                  },
                  {
                    title: "בדיקת תקינות",
                    description: "בצעו בדיקת תקינות כל חצי שנה"
                  },
                  {
                    title: "טיפול מונע",
                    description: "הזמינו טכנאי לבדיקה שנתית מקיפה"
                  },
                  {
                    title: "שימוש נכון",
                    description: "הימנעו מהפעלת הדוד כשהוא ריק ממים"
                  }
                ].map((tip, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{tip.title}</h3>
                      <p className="text-gray-600">{tip.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3]">
                <img
                  src="/images/heat-accelerator-maintenance.jpg"
                  alt="תחזוקת מאיץ חום"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: השוואת מחירים */}
        <section id="price-comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת מחירים ומפרטים טכניים</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right border-b-2 border-blue-100">מפרט</th>
                  <th className="p-4 text-center border-b-2 border-blue-100">מאיץ חום סטנדרטי</th>
                  <th className="p-4 text-center border-b-2 border-blue-100">מאיץ חום מתקדם</th>
                  <th className="p-4 text-center border-b-2 border-blue-100">מאיץ חום פרימיום</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-medium">הספק</td>
                  <td className="p-4 border-b border-gray-200 text-center">2000W</td>
                  <td className="p-4 border-b border-gray-200 text-center">2500W</td>
                  <td className="p-4 border-b border-gray-200 text-center">3000W</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-medium">זמן חימום ממוצע</td>
                  <td className="p-4 border-b border-gray-200 text-center">90 דקות</td>
                  <td className="p-4 border-b border-gray-200 text-center">60 דקות</td>
                  <td className="p-4 border-b border-gray-200 text-center">45 דקות</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-medium">אחריות</td>
                  <td className="p-4 border-b border-gray-200 text-center">שנה</td>
                  <td className="p-4 border-b border-gray-200 text-center">שנתיים</td>
                  <td className="p-4 border-b border-gray-200 text-center">3 שנים</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-medium">הגנה מפני אבנית</td>
                  <td className="p-4 border-b border-gray-200 text-center">בסיסית</td>
                  <td className="p-4 border-b border-gray-200 text-center">מתקדמת</td>
                  <td className="p-4 border-b border-gray-200 text-center">פרימיום</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-medium">חיסכון בחשמל</td>
                  <td className="p-4 border-b border-gray-200 text-center">עד 10%</td>
                  <td className="p-4 border-b border-gray-200 text-center">עד 20%</td>
                  <td className="p-4 border-b border-gray-200 text-center">עד 30%</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-gray-200 font-medium">טווח מחירים</td>
                  <td className="p-4 border-b border-gray-200 text-center">₪300-400</td>
                  <td className="p-4 border-b border-gray-200 text-center">₪450-600</td>
                  <td className="p-4 border-b border-gray-200 text-center">₪650-800</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* סקשן: תקנים ובטיחות */}
        <section id="standards" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקנים, תקנות ובטיחות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תקנים ישראליים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <span className="font-medium">תקן ישראלי 69</span>
                      <p className="text-gray-600 text-sm">תקן רשמי למחממי מים חשמליים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <span className="font-medium">תקן IEC 60335</span>
                      <p className="text-gray-600 text-sm">תקן בינלאומי לבטיחות מכשירי חשמל ביתיים</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">דרישות בטיחות</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <span className="font-medium">הארקה תקנית</span>
                      <p className="text-gray-600 text-sm">חובת הארקה תקנית לדוד החשמל</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <span className="font-medium">מפסק פחת</span>
                      <p className="text-gray-600 text-sm">התקנת מפסק פחת תקני</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">אישורים נדרשים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-medium">אישור מכון התקנים</span>
                      <p className="text-gray-600 text-sm">כל מאיצי החום שלנו מאושרים ע"י מכון התקנים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-medium">אישור חשמלאי מוסמך</span>
                      <p className="text-gray-600 text-sm">התקנה ע"י חשמלאי מוסמך בלבד</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות בטיחות</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-600">
                    <span className="font-medium">1.</span>
                    <p>בדיקת תקינות הארקה לפני התקנה</p>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <span className="font-medium">2.</span>
                    <p>ניתוק החשמל לפני כל טיפול</p>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <span className="font-medium">3.</span>
                    <p>בדיקת אטימות לאחר התקנה</p>
                  </li>
                  <li className="flex items-start gap-3 text-gray-600">
                    <span className="font-medium">4.</span>
                    <p>תחזוקה שוטפת ע"י איש מקצוע</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: חיסכון ירוק */}
        <section id="green-savings" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">חיסכון ירוק ושמירה על הסביבה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות סביבתיים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">
                      🌱
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">חיסכון באנרגיה</h4>
                      <p className="text-gray-600">מאיצי החום החדשים חוסכים עד 30% בצריכת החשמל</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">
                      ♻️
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">מיחזור חומרים</h4>
                      <p className="text-gray-600">אנו ממחזרים את כל חלקי המאיץ הישן בצורה ידידותית לסביבה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">
                      💧
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">חיסכון במים</h4>
                      <p className="text-gray-600">חימום יעיל מוביל לשימוש מופחת במים חמים</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חישוב חיסכון שנתי</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">חיסכון בחשמל:</span>
                    <span className="text-green-600 font-bold">עד ₪600 בשנה</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">הפחתת פחמן דו חמצני:</span>
                    <span className="text-green-600 font-bold">250 ק"ג בשנה</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">חיסכון במים:</span>
                    <span className="text-green-600 font-bold">עד 5,000 ליטר בשנה</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טכנולוגיה ירוקה</h3>
                <div className="space-y-4">
                  <div className="border-r-4 border-green-500 pr-4">
                    <h4 className="font-bold text-gray-900">ציפוי אקולוגי</h4>
                    <p className="text-gray-600">ציפוי מיוחד שמונע הצטברות אבנית ומאריך את חיי המאיץ</p>
                  </div>
                  <div className="border-r-4 border-green-500 pr-4">
                    <h4 className="font-bold text-gray-900">בידוד מתקדם</h4>
                    <p className="text-gray-600">בידוד תרמי משופר לשמירה על חום המים לאורך זמן</p>
                  </div>
                  <div className="border-r-4 border-green-500 pr-4">
                    <h4 className="font-bold text-gray-900">חומרים ממוחזרים</h4>
                    <p className="text-gray-600">שימוש בחומרים ידידותיים לסביבה וניתנים למיחזור</p>
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <div className="aspect-[4/3]">
                  <img
                    src="/images/green-technology.jpg"
                    alt="טכנולוגיה ירוקה במאיצי חום"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 shadow-lg text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">זקוקים להחלפת מאיץ חום?</h2>
          <p className="text-xl text-blue-100 mb-8">
            צוות המומחים שלנו זמין 24/7 לכל קריאה. אנחנו מבטיחים שירות מקצועי, מהיר ואמין.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:052-4516082"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו
            </a>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
            >
              השאירו פרטים
            </button>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
