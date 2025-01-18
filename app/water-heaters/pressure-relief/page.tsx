"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Link from 'next/link';

export default function PressureReliefValvePage() {
  // SEO Data
  const seoData = {
    title: "החלפת פורק לחץ לדוד שמש ודוד חשמל | אשף האינסטלציה",
    description: "שירות מקצועי להחלפת פורק לחץ לדוד שמש ודוד חשמל. מומחים בהתקנה ותיקון של פורקי לחץ לכל סוגי הדודים. זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה על העבודה.",
    keywords: ["פורק לחץ לדוד", "החלפת פורק לחץ", "תיקון פורק לחץ", "פורק לחץ לדוד שמש", "התקנת פורק לחץ", "שסתום בטחון לדוד"],
    openGraph: {
      title: "שירות החלפת פורק לחץ לדוד - מקצועיות ואמינות",
      description: "שירות מקצועי להחלפת פורק לחץ לדוד שמש ודוד חשמל. מומחים בהתקנה ותיקון של פורקי לחץ לכל סוגי הדודים.",
      url: "https://ashaf-inst.co.il/water-heaters/pressure-relief",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "החלפת פורק לחץ לדוד",
    description: "שירות מקצועי להחלפת והתקנת פורקי לחץ לכל סוגי הדודים. כולל אחריות מלאה ושירות 24/7.",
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
      name: "שירותי החלפת פורק לחץ",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת פורק לחץ לדוד שמש",
            description: "שירות החלפת פורק לחץ מקצועי לדוד שמש כולל אחריות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת פורק לחץ לדוד חשמל",
            description: "שירות החלפת פורק לחץ מקצועי לדוד חשמל כולל אחריות"
          }
        }
      ]
    }
  };

  // Hero Section Data
  const heroData = {
    title: "החלפת פורק לחץ לדוד",
    subtitle: "שירות מקצועי 24/7",
    description: "שירות מקצועי להחלפת פורק לחץ לכל סוגי הדודים. צוות מיומן, הגעה מהירה, ואחריות מלאה על העבודה.",
    mainImage: {
      src: "/images/pressure-relief-valve.jpg",
      alt: "החלפת פורק לחץ לדוד"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "דוד שמש",
        href: "/water-heaters"
      },
      {
        label: "פורק לחץ",
        href: "/water-heaters/pressure-relief"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "מומחים בהחלפת פורק לחץ",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהחלפת פורקי לחץ לכל סוגי הדודים",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה"
    },
    stats: [
      {
        value: "10+",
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
        title: "מקצועיות",
        description: "צוות מוסמך עם ניסיון רב בהחלפת פורקי לחץ"
      },
      {
        title: "שירות מהיר",
        description: "הגעה תוך 30 דקות לכל קריאת חירום"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל עבודה והחלפים שאנו מתקינים"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'info', label: 'מידע כללי', href: '#info' },
    { id: 'prices', label: 'השוואת מחירים', href: '#prices' },
    { id: 'maintenance', label: 'מדריך תחזוקה', href: '#maintenance' },
    { id: 'diy', label: 'בדיקה עצמית', href: '#diy' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'advantages', label: 'היתרונות שלנו', href: '#advantages' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'types', label: 'סוגי דודים', href: '#types' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
  ];

  // Main Title Data
  const mainTitleData = {
    title: "החלפת פורק לחץ לדוד - שירות מקצועי ואמין",
    subtitle: "מומחים בהחלפת פורקי לחץ",
    description: "אנו מספקים שירות מקצועי להחלפת פורק לחץ לכל סוגי הדודים, כולל דוד שמש ודוד חשמל. השירות כולל אבחון מקצועי, החלפה מהירה ואחריות מלאה."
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
        {/* סקשן 1: מידע על פורק לחץ */}
        <section id="about" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">מהו פורק לחץ לדוד ולמה הוא חשוב?</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">
              פורק לחץ (שסתום בטחון) הוא רכיב קריטי במערכת דוד השמש או דוד החשמל שלכם. 
              תפקידו העיקרי הוא לשמור על בטיחות המערכת על ידי שחרור לחץ מים עודף שעלול להיווצר בדוד.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">יתרונות פורק לחץ תקין:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>מניעת פיצוץ הדוד</li>
                  <li>הארכת חיי הדוד</li>
                  <li>חיסכון בעלויות תחזוקה</li>
                  <li>שמירה על בטיחות המשתמשים</li>
                </ul>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-semibold text-red-800 mb-2">סימנים לפורק לחץ תקול:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>נזילות מתמשכות</li>
                  <li>רעשים חריגים מהדוד</li>
                  <li>לחץ מים חלש</li>
                  <li>חשבון מים גבוה</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
        <section id="prices" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">השוואת מחירים ומפרטים טכניים</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-blue-100">
                <tr>
                  <th className="p-4 text-right">סוג פורק לחץ</th>
                  <th className="p-4 text-right">מחיר ממוצע</th>
                  <th className="p-4 text-right">לחץ עבודה</th>
                  <th className="p-4 text-right">אורך חיים צפוי</th>
                  <th className="p-4 text-right">התאמה</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="p-4">פורק לחץ סטנדרטי</td>
                  <td className="p-4">₪150-200</td>
                  <td className="p-4">6-8 בר</td>
                  <td className="p-4">5-7 שנים</td>
                  <td className="p-4">דודי שמש ביתיים</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">פורק לחץ משולב</td>
                  <td className="p-4">₪250-350</td>
                  <td className="p-4">8-10 בר</td>
                  <td className="p-4">7-10 שנים</td>
                  <td className="p-4">דודי שמש מרכזיים</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">פורק לחץ פרימיום</td>
                  <td className="p-4">₪400-600</td>
                  <td className="p-4">10-12 בר</td>
                  <td className="p-4">10-15 שנים</td>
                  <td className="p-4">מערכות תעשייתיות</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">* המחירים כוללים התקנה ואחריות לשנה. המחיר הסופי עשוי להשתנות בהתאם למורכבות ההתקנה.</p>
          </div>
        </section>

        {/* סקשן חדש: טיפים לתחזוקה */}
        <section id="maintenance" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">המדריך המקיף לתחזוקת פורק לחץ</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-blue-700 mb-4">פעולות תחזוקה שוטפת</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "בדיקה חודשית",
                    content: "הפעלה ידנית של פורק הלחץ לבדיקת תקינות",
                    icon: "🔄"
                  },
                  {
                    title: "ניקוי תקופתי",
                    content: "ניקוי משקעים ואבנית כל 6 חודשים",
                    icon: "🧹"
                  },
                  {
                    title: "בדיקת נזילות",
                    content: "מעקב שוטף אחר סימני נזילה או טפטוף",
                    icon: "💧"
                  },
                  {
                    title: "בדיקת לחץ",
                    content: "מדידת לחץ המים בדוד אחת לרבעון",
                    icon: "📊"
                  }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold text-blue-800">{item.title}</h4>
                      <p className="text-gray-600">{item.content}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-700 mb-4">סימנים לבעיות נפוצות</h3>
              <div className="space-y-4">
                {[
                  {
                    problem: "טפטוף מתמשך",
                    solution: "בדיקת אטמים והחלפה במידת הצורך",
                    urgency: "בינונית"
                  },
                  {
                    problem: "רעשים חריגים",
                    solution: "בדיקת תקינות השסתום ולחץ המים",
                    urgency: "גבוהה"
                  },
                  {
                    problem: "קושי בהפעלה ידנית",
                    solution: "ניקוי או החלפת מנגנון ההפעלה",
                    urgency: "גבוהה"
                  },
                  {
                    problem: "חלודה או קורוזיה",
                    solution: "החלפת פורק הלחץ בהקדם",
                    urgency: "גבוהה מאוד"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{item.problem}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        item.urgency === 'גבוהה מאוד' ? 'bg-red-100 text-red-800' :
                        item.urgency === 'גבוהה' ? 'bg-orange-100 text-orange-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {item.urgency}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.solution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך DIY */}
        <section id="diy" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">מדריך לבדיקה עצמית של פורק לחץ</h2>
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-blue-700 mb-4">בדיקות שאתם יכולים לבצע בעצמכם</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "בדיקה ויזואלית",
                    steps: [
                      "חפשו סימני נזילה או חלודה",
                      "בדקו את חיבורי הצנרת",
                      "וודאו שאין סדקים או שברים"
                    ],
                    warning: "אם מצאתם סימני חלודה, הזמינו טכנאי בהקדם"
                  },
                  {
                    title: "בדיקת הפעלה ידנית",
                    steps: [
                      "סובבו את הידית בעדינות",
                      "וודאו שיש זרימת מים",
                      "בדקו שהידית חוזרת למקומה"
                    ],
                    warning: "אם הידית תקועה, אל תפעילו כוח"
                  }
                ].map((check, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-lg mb-3">{check.title}</h4>
                    <ul className="space-y-2 mb-4">
                      {check.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-600">{step}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-yellow-50 p-3 rounded-lg">
                      <p className="text-sm text-yellow-800">⚠️ {check.warning}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-red-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-red-800 mb-4">מתי חייבים להזמין מקצוען?</h3>
              <ul className="grid md:grid-cols-2 gap-4">
                {[
                  "נזילה מתמשכת שלא נפתרת",
                  "רעשים חריגים מהדוד",
                  "לחץ מים נמוך באופן קבוע",
                  "חלודה או קורוזיה נראית לעין",
                  "הפעלה ידנית לא תקינה",
                  "גיל פורק הלחץ מעל 5 שנים"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 bg-white p-3 rounded-lg">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-red-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">מדריך חירום - מה עושים במקרה של תקלה?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-red-700 mb-4">צעדים מיידיים במקרה חירום</h3>
                <ol className="space-y-4">
                  {[
                    {
                      title: "סגירת ברז המים הראשי",
                      description: "מיקום הברז בדרך כלל בכניסה לדירה או במונה המים",
                      icon: "🚰"
                    },
                    {
                      title: "ניתוק החשמל לדוד",
                      description: "כבו את המפסק הראשי של הדוד בלוח החשמל",
                      icon: "⚡"
                    },
                    {
                      title: "פינוי האזור",
                      description: "הרחיקו חפצים וריהוט מאזור הנזילה",
                      icon: "📦"
                    },
                    {
                      title: "תיעוד המצב",
                      description: "צלמו את הנזק עבור חברת הביטוח",
                      icon: "📸"
                    }
                  ].map((step, index) => (
                    <li key={index} className="flex items-start gap-4 bg-red-50 p-4 rounded-lg">
                      <div className="flex items-center justify-center w-8 h-8 bg-red-100 rounded-full text-xl">
                        {step.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-red-800">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-red-700 mb-4">מצבי חירום נפוצים</h3>
                <div className="space-y-4">
                  {[
                    {
                      situation: "פיצוץ בצנרת",
                      actions: ["סגירת ברז ראשי מיידית", "ניתוק חשמל", "הזמנת טכנאי חירום"],
                      severity: "קריטי"
                    },
                    {
                      situation: "נזילה משמעותית",
                      actions: ["איתור מקור הנזילה", "הנחת כלי קיבול", "סגירת ברז"],
                      severity: "גבוה"
                    },
                    {
                      situation: "רעשים חריגים",
                      actions: ["כיבוי הדוד", "בדיקת לחץ", "הזמנת טכנאי"],
                      severity: "בינוני"
                    }
                  ].map((emergency, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-800">{emergency.situation}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          emergency.severity === 'קריטי' ? 'bg-red-100 text-red-800' :
                          emergency.severity === 'גבוה' ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {emergency.severity}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {emergency.actions.map((action, actionIndex) => (
                          <li key={actionIndex} className="flex items-center gap-2 text-gray-600">
                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-100 p-5 rounded-xl">
                <h3 className="text-lg font-bold text-red-800 mb-3">מספרי חירום חשובים</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-bold">שירות חירום 24/7</p>
                      <a href="tel:052-4516082" className="text-red-600 font-bold">052-4516082</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים */}
        <section id="services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">השירותים שלנו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">החלפת פורק לחץ</h3>
              <p className="text-gray-600">החלפה מקצועית של פורק לחץ תקול בחדש, כולל אחריות מלאה</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-green-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">בדיקת תקינות</h3>
              <p className="text-gray-600">בדיקה מקיפה של מערכת פורק הלחץ והדוד</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-purple-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">שירות חירום</h3>
              <p className="text-gray-600">זמינות 24/7 לטיפול בבעיות דחופות</p>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">תהליך העבודה שלנו</h2>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-blue-200"></div>
            <div className="space-y-8">
              {[
                {
                  title: "פנייה ראשונית",
                  description: "יצירת קשר ותיאום הגעת טכנאי",
                  icon: "📞"
                },
                {
                  title: "אבחון מקצועי",
                  description: "בדיקה מקיפה של המערכת ואיתור הבעיה",
                  icon: "🔍"
                },
                {
                  title: "הצעת מחיר",
                  description: "קבלת הצעת מחיר מפורטת ושקופה",
                  icon: "💰"
                },
                {
                  title: "ביצוע העבודה",
                  description: "החלפת פורק הלחץ על ידי טכנאי מוסמך",
                  icon: "🔧"
                },
                {
                  title: "בדיקה סופית",
                  description: "וידוא תקינות המערכת ומתן אחריות",
                  icon: "✅"
                }
              ].map((step, index) => (
                <div key={index} className="relative flex items-center">
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'} ${index % 2 === 0 ? 'mr-auto' : ''}`}>
                    <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה",
                icon: "🏆"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "⏰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "📝"
              },
              {
                title: "מחיר הוגן",
                description: "תמחור שקוף ותחרותי",
                icon: "💎"
              }
            ].map((advantage, index) => (
              <div key={index} className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{advantage.icon}</div>
                <h3 className="font-bold text-lg mb-2">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            {[
              {
                question: "כמה זמן לוקחת החלפת פורק לחץ?",
                answer: "החלפת פורק לחץ אורכת בממוצע כשעה, תלוי במורכבות ההתקנה ומצב המערכת."
              },
              {
                question: "האם יש אחריות על העבודה?",
                answer: "כן, אנו מעניקים אחריות מלאה על העבודה ועל החלקים למשך שנה."
              },
              {
                question: "מתי צריך להחליף פורק לחץ?",
                answer: "מומלץ להחליף פורק לחץ כאשר יש נזילות מתמשכות, רעשים חריגים או כל 5 שנים כתחזוקה מונעת."
              },
              {
                question: "האם אתם עובדים בכל הארץ?",
                answer: "אנו מספקים שירות באזור חיפה והקריות. לאזורים אחרים יש לתאם מראש."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 6: אזורי שירות */}
        <section id="areas" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">אזורי שירות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "חיפה", "קריית ביאליק", "קריית מוצקין",
              "קריית ים", "קריית אתא", "נשר",
              "טירת הכרמל", "עכו", "קריית חיים"
            ].map((city, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md text-center">
                <h3 className="font-bold text-blue-600">{city}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 7: סוגי דודים */}
        <section id="types" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">סוגי דודים שאנו מטפלים</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-5 rounded-xl">
              <h3 className="font-bold text-xl mb-4">דוד שמש</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דודי שמש משפחתיים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מערכות סולאריות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דודים מרכזיים</span>
                </li>
              </ul>
            </div>
            <div className="bg-blue-50 p-5 rounded-xl">
              <h3 className="font-bold text-xl mb-4">דוד חשמל</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דודים ביתיים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דודים תעשייתיים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דודים מהירים</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 shadow-lg text-white text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">זקוקים להחלפת פורק לחץ?</h2>
          <p className="text-xl mb-6">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:052-4516082" className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו
            </a>
            <button className="bg-transparent border-2 border-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">
              השאירו פרטים
            </button>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
