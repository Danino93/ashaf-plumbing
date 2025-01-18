"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function SmartSwitchPage() {
  // נתוני SEO
  const seoData = {
    title: "התקנת מפסק חכם לדוד שמש | שליטה מרחוק בדוד - אשף האינסטלציה",
    description: "התקנת מפסק חכם לדוד שמש מקצועית ✓ שליטה מהנייד בדוד ✓ חיסכון בחשמל ✓ התקנה תוך שעה ✓ אחריות מלאה ✓ שירות 24/7 ✓ צור קשר עכשיו!",
    keywords: ["מפסק חכם לדוד", "מפסק חכם לדוד שמש", "טיימר חכם לדוד", "שליטה מרחוק בדוד", "התקנת מפסק חכם", "מפסק דוד חכם", "בקר דוד חכם"],
    ogTitle: "התקנת מפסק חכם לדוד שמש | המומחים להתקנת מפסקים חכמים",
    ogDescription: "התקנת מפסק חכם לדוד שמש מקצועית עם אחריות. שליטה מלאה דרך הנייד, חיסכון בחשמל והתראות בזמן אמת. התקשרו עכשיו!",
    ogImage: "/images/smart-switch-hero.jpg",
    openGraph: {
      title: "התקנת מפסק חכם לדוד שמש | אשף האינסטלציה",
      description: "התקנת מפסק חכם לדוד שמש מקצועית עם אחריות. שליטה מלאה דרך הנייד, חיסכון בחשמל והתראות בזמן אמת.",
      url: "https://ashaf-inst.co.il/water-heaters/smart-switch",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // נתוני Schema.org
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "התקנת מפסק חכם לדוד שמש",
    description: "שירות התקנת מפסק חכם לדוד שמש הכולל התקנה מקצועית, הגדרה ותמיכה. שליטה מלאה דרך הנייד וחיסכון בחשמל.",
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
      name: "שירותי התקנת מפסק חכם לדוד",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "התקנת מפסק חכם לדוד שמש",
            description: "התקנה מקצועית של מפסק חכם לדוד שמש כולל הגדרה ותמיכה"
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
    title: "התקנת מפסק חכם לדוד שמש",
    subtitle: "שליטה מלאה בדוד מהנייד שלך",
    description: "התקנה מקצועית של מפסק חכם לדוד שמש. שליטה מרחוק, חיסכון בחשמל והתראות בזמן אמת. צוות מקצועי עם ניסיון רב.",
    mainImage: {
      src: "/images/smart-switch-hero.jpg",
      alt: "התקנת מפסק חכם לדוד שמש"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "דוד שמש", href: "/water-heaters" },
      { label: "מפסק חכם לדוד", href: "/water-heaters/smart-switch" }
    ]
  };

  // נתוני Expert
  const expertData = {
    title: "המומחים למפסקים חכמים לדוד",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנת מפסקים חכמים לדודי שמש. אנו מספקים פתרונות חכמים ומתקדמים לשליטה מלאה בדוד.",
    image: {
      src: "/images/smart-switch-expert.jpg",
      alt: "התקנת מפסק חכם על ידי מומחה"
    },
    stats: [
      {
        value: "1000+",
        label: "התקנות מוצלחות",
        icon: "🔧"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      },
      {
        value: "5",
        label: "שנות ניסיון",
        icon: "📅"
      }
    ],
    features: [
      {
        title: "מקצועיות",
        description: "צוות מוסמך ומנוסה"
      },
      {
        title: "אמינות",
        description: "שירות אמין ומהיר"
      }
    ]
  };

  // נתוני ניווט
  const navigationData = [
    { id: "features", label: "יתרונות", href: "#features" },
    { id: "how-it-works", label: "איך זה עובד", href: "#how-it-works" },
    { id: "additional-benefits", label: "יתרונות נוספים", href: "#additional-benefits" },
    { id: "tech-specs", label: "מפרט טכני", href: "#tech-specs" },
    { id: "comparison", label: "השוואת מפסקים", href: "#comparison" },
    { id: "compatible-apps", label: "אפליקציות תואמות", href: "#compatible-apps" },
    { id: "cost-savings", label: "עלויות וחיסכון", href: "#cost-savings" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "gallery", label: "גלריה", href: "#gallery" },
    { id: "reviews", label: "ביקורות", href: "#reviews" },
    { id: "guide", label: "מדריך בחירה", href: "#guide" },
    { id: "compatibility", label: "בדיקת התאמה", href: "#compatibility" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // נתוני כותרת ראשית
  const mainTitleData = {
    title: "מפסק חכם לדוד - הדור הבא של שליטה בדוד השמש",
    subtitle: "טכנולוגיה חכמה לחיסכון באנרגיה",
    description: "עם המפסק החכם לדוד תוכלו לשלוט בדוד השמש מכל מקום, בכל זמן, באמצעות אפליקציה ידידותית. חסכו בחשמל והפסיקו לדאוג אם השארתם את הדוד דלוק."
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
        {/* סקשן 1: יתרונות המפסק החכם */}
        <section id="features" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              למה כדאי להתקין מפסק חכם לדוד?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "שליטה מרחוק",
                  description: "הפעלה וכיבוי של הדוד מכל מקום באמצעות האפליקציה",
                  icon: "📱"
                },
                {
                  title: "חיסכון בחשמל",
                  description: "חיסכון של עד 30% בצריכת החשמל של דוד השמש",
                  icon: "💰"
                },
                {
                  title: "תזמון חכם",
                  description: "קביעת זמני הפעלה וכיבוי אוטומטיים לפי השגרה שלכם",
                  icon: "⏰"
                },
                {
                  title: "התראות בזמן אמת",
                  description: "קבלת התראות על מצב הדוד והטמפרטורה",
                  icon: "🔔"
                }
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-6 bg-blue-50 rounded-xl">
                  <span className="text-4xl">{feature.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 2: איך זה עובד */}
        <section id="how-it-works" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
              איך המפסק החכם עובד?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "התקנה מקצועית",
                  description: "התקנה מהירה ובטוחה על ידי חשמלאי מוסמך"
                },
                {
                  step: "2",
                  title: "חיבור לאפליקציה",
                  description: "הגדרה פשוטה של האפליקציה וחיבור למפסק"
                },
                {
                  step: "3",
                  title: "שליטה מלאה",
                  description: "שליטה מלאה בדוד מכל מקום, בכל זמן"
                }
              ].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-blue-100">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 3: יתרונות נוספים */}
        <section id="additional-benefits" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              יתרונות נוספים של המפסק החכם
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">בטיחות מקסימלית</h3>
                    <p className="text-gray-600">מניעת מצבים של דוד דולק לשווא והגנה מפני קצרים</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">חיסכון בזמן</h3>
                    <p className="text-gray-600">אין צורך לגשת פיזית לדוד בכל פעם שרוצים להפעיל או לכבות</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">ניטור צריכה</h3>
                    <p className="text-gray-600">מעקב אחר צריכת החשמל וחיסכון בהוצאות</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">תזמון חכם</h3>
                    <p className="text-gray-600">הגדרת זמני הפעלה קבועים לפי שגרת היום שלכם</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: מפרט טכני */}
        <section id="tech-specs" className="bg-gray-50 rounded-2xl p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              מפרט טכני
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מפרט המפסק</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span>תמיכה ב-WiFi 2.4GHz</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span>מתח עבודה: 220V-240V</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span>הספק מקסימלי: 16A</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span>תקן אבטחה: WPA/WPA2</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תאימות ותקנים</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>תקן ישראלי 61010</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>תמיכה ב-Google Home</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>תמיכה ב-Amazon Alexa</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>אפליקציה בעברית מלאה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מפסקים חכמים */}
        <section id="comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              השוואת מפסקים חכמים לדוד
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="p-4 text-right border-b">מאפיינים</th>
                    <th className="p-4 text-center border-b bg-blue-100">מפסק חכם פרימיום</th>
                    <th className="p-4 text-center border-b">מפסק חכם בסיסי</th>
                    <th className="p-4 text-center border-b">מפסק רגיל</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-4 border-b font-medium">שליטה מרחוק</td>
                    <td className="p-4 border-b text-center bg-blue-50">✓ מלאה + שליטה קולית</td>
                    <td className="p-4 border-b text-center">✓ בסיסית</td>
                    <td className="p-4 border-b text-center">✗</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">תמיכה באפליקציות</td>
                    <td className="p-4 border-b text-center bg-blue-50">Google Home, Alexa, Tuya, IFTTT</td>
                    <td className="p-4 border-b text-center">אפליקציה ייעודית בלבד</td>
                    <td className="p-4 border-b text-center">אין</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">חיסכון בחשמל</td>
                    <td className="p-4 border-b text-center bg-blue-50">עד 40% + ניטור צריכה</td>
                    <td className="p-4 border-b text-center">עד 25%</td>
                    <td className="p-4 border-b text-center">0%</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">התראות חכמות</td>
                    <td className="p-4 border-b text-center bg-blue-50">✓ כולל התראות טמפרטורה ותקלות</td>
                    <td className="p-4 border-b text-center">התראות בסיסיות</td>
                    <td className="p-4 border-b text-center">✗</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">תזמון מתקדם</td>
                    <td className="p-4 border-b text-center bg-blue-50">✓ שבועי + חגים + חופשות</td>
                    <td className="p-4 border-b text-center">תזמון יומי בלבד</td>
                    <td className="p-4 border-b text-center">✗</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">אבטחה</td>
                    <td className="p-4 border-b text-center bg-blue-50">הצפנה מתקדמת + הגנת סייבר</td>
                    <td className="p-4 border-b text-center">הצפנה בסיסית</td>
                    <td className="p-4 border-b text-center">ללא</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">שיתוף משתמשים</td>
                    <td className="p-4 border-b text-center bg-blue-50">✓ עד 10 משתמשים</td>
                    <td className="p-4 border-b text-center">משתמש יחיד</td>
                    <td className="p-4 border-b text-center">✗</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">תמיכה בבית חכם</td>
                    <td className="p-4 border-b text-center bg-blue-50">✓ אינטגרציה מלאה</td>
                    <td className="p-4 border-b text-center">✗</td>
                    <td className="p-4 border-b text-center">✗</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-b font-medium">אחריות</td>
                    <td className="p-4 border-b text-center bg-blue-50">3 שנים + תמיכה 24/7</td>
                    <td className="p-4 border-b text-center">שנה</td>
                    <td className="p-4 border-b text-center">חצי שנה</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אפליקציות תואמות */}
        <section id="compatible-apps" className="bg-gradient-to-br from-purple-600 to-purple-800 text-white rounded-2xl p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
              אפליקציות תואמות למפסק החכם
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <img src="/images/tuya-app.png" alt="Tuya Smart" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-center mb-4">Tuya Smart</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    ממשק בעברית מלא
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    תמיכה בכל הפיצ'רים המתקדמים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    עדכוני אבטחה שוטפים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    שיתוף עם בני משפחה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    סטטיסטיקות צריכה מפורטות
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <img src="/images/google-home-app.png" alt="Google Home" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-center mb-4">Google Home</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    שליטה קולית בעברית
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    אוטומציות מתקדמות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    שילוב עם מוצרי בית חכם
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    תזמונים לפי מיקום
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    שליטה דרך Google Assistant
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <img src="/images/alexa-app.png" alt="Amazon Alexa" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-center mb-4">Amazon Alexa</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    פקודות קוליות מותאמות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    שגרות חכמות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    התראות קוליות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    אינטגרציה עם Echo
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    תמיכה בעברית בסיסית
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת עלויות */}
        <section id="cost-savings" className="bg-gray-50 rounded-2xl p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              השוואת עלויות וחיסכון
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">עלות שנתית ללא מפסק חכם</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span>צריכת חשמל ממוצעת לדוד</span>
                    <span className="font-bold">₪1,800</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span>בזבוז עקב שכחת כיבוי</span>
                    <span className="font-bold text-red-500">₪450</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-bold">סה"כ עלות שנתית</span>
                    <span className="font-bold text-xl">₪2,520</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">עלות שנתית עם מפסק חכם</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span>צריכת חשמל ממוצעת</span>
                    <span className="font-bold">₪1,200</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span>עלות המפסק החכם</span>
                    <span className="font-bold text-green-500">₪350 (חד פעמי)</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-bold">סה"כ חיסכון שנתי</span>
                    <span className="font-bold text-xl text-green-500">₪970</span>
                  </div>
                </div>
              </div>
              <div className="md:col-span-2 bg-blue-50 p-6 rounded-xl mt-4">
                <h3 className="text-xl font-bold text-gray-900 mb-4">החזר השקעה</h3>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <span className="block text-sm text-gray-600">זמן החזר השקעה</span>
                    <span className="block text-2xl font-bold text-blue-600">4.3 חודשים</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-sm text-gray-600">חיסכון ל-5 שנים</span>
                    <span className="block text-2xl font-bold text-green-600">₪4,850</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-sm text-gray-600">חיסכון באנרגיה</span>
                    <span className="block text-2xl font-bold text-blue-600">40%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              שאלות נפוצות
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: "כמה זמן לוקחת ההתקנה?",
                  answer: "ההתקנה אורכת כשעה בממוצע, כולל חיבור לאפליקציה והדרכה מלאה."
                },
                {
                  question: "האם המפסק החכם בטיחותי?",
                  answer: "כן, המפסק עומד בכל תקני הבטיחות ומצויד במנגנוני הגנה מפני קצרים ועומס יתר."
                },
                {
                  question: "האם יש אחריות על המוצר?",
                  answer: "כן, אנו מעניקים אחריות מלאה לשנה על המוצר וההתקנה."
                },
                {
                  question: "האם ניתן לשלוט במפסק גם ללא אינטרנט?",
                  answer: "כן, המפסק כולל גם כפתור פיזי להפעלה וכיבוי ידניים."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 6: גלריית תמונות */}
        <section id="gallery" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              גלריית התקנות
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div key={num} className="aspect-square relative rounded-xl overflow-hidden">
                  <img
                    src={`/images/smart-switch-gallery-${num}.jpg`}
                    alt={`התקנת מפסק חכם תמונה ${num}`}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 7: ביקורות לקוחות */}
        <section id="reviews" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
              מה הלקוחות אומרים?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "יוסי כהן",
                  rating: 5,
                  review: "שירות מעולה ומקצועי. המפסק החכם חוסך לי המון כסף בחשבון החשמל."
                },
                {
                  name: "מירי לוי",
                  rating: 5,
                  review: "ההתקנה הייתה מהירה ומקצועית. האפליקציה מאוד נוחה לשימוש."
                },
                {
                  name: "דוד ישראלי",
                  rating: 5,
                  review: "שירות אדיב ומקצועי. ממליץ בחום על המפסק החכם והשירות."
                }
              ].map((review, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm mb-4">{review.review}</p>
                  <p className="font-bold">{review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירת מפסק */}
        <section id="guide" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
              המדריך המלא לבחירת מפסק חכם
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">שלב 1: בדיקת תאימות</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>בדקו את סוג הדוד והחיבור החשמלי הקיים</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>ודאו שיש קליטת WiFi באזור הדוד</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">שלב 2: בחירת סוג המפסק</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>בחרו בין מפסק בסיסי למפסק פרימיום לפי הצרכים שלכם</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>שקלו את אפשרויות התזמון והשליטה הנדרשות</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">שלב 3: תכונות חשובות</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>בדקו את אפשרויות התזמון והשליטה מרחוק</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>ודאו תמיכה באפליקציות הרצויות</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">שלב 4: התקנה ותמיכה</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>בחרו בשירות התקנה מקצועי עם אחריות</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      <span>ודאו שקיימת תמיכה טכנית זמינה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: שאלון התאמה */}
        <section id="compatibility" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
              בדקו את ההתאמה שלכם למפסק חכם
            </h2>
            <div className="space-y-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">שאלון התאמה מהיר</h3>
                <form className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">סוג הדוד שלכם:</label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option>דוד שמש</option>
                        <option>דוד חשמל</option>
                        <option>משולב</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">האם יש לכם חיבור WiFi יציב באזור הדוד?</label>
                      <div className="flex gap-4">
                        <label className="flex items-center">
                          <input type="radio" name="wifi" className="mr-2" />
                          <span>כן</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="wifi" className="mr-2" />
                          <span>לא</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">מה חשוב לכם במפסק חכם?</label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          <span>חיסכון בחשמל</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          <span>שליטה מרחוק</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          <span>תזמון אוטומטי</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          <span>התראות בזמן אמת</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                  >
                    בדקו את ההתאמה שלכם
                  </button>
                </form>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">קבלו ייעוץ אישי</h3>
                <p className="text-gray-600 mb-4">
                  לא בטוחים איזה מפסק מתאים לכם? צוות המומחים שלנו ישמח לעזור לכם לבחור את המפסק המתאים ביותר עבורכם.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:052-4516082"
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-green-700 transition-colors text-center"
                  >
                    התקשרו לייעוץ
                  </a>
                  <a
                    href="#contact"
                    className="flex-1 bg-white border-2 border-green-600 text-green-600 py-3 px-6 rounded-xl font-bold hover:bg-green-50 transition-colors text-center"
                  >
                    השאירו פרטים
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
