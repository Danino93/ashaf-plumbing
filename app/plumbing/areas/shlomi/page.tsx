"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';


export default function ShlomiPlumberPage() {
  const serviceInfo: ServiceInfo = {
    id: "plumber-shlomi",
    name: "שירותי אינסטלציה בשלומי",
    description: "שירותי אינסטלציה מקצועיים בשלומי והסביבה. זמינות 24/7, הגעה מהירה, ומחירים הוגנים.",
    priceRange: "₪₪-₪₪₪",
    images: [{
      url: "/images/plumber-shlomi-hero.jpg",
      width: 1200,
      height: 800,
      alt: "שירותי אינסטלציה מקצועיים בשלומי"
    }],
    features: [
      "מומחיות מקצועית",
      "שירות מהיר ואמין",
      "ציוד מתקדם",
      "אחריות מלאה"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "שירות מקצועי"
    ]
  };

  const cityInfo: CityInfo = {
    id: "shlomi",
    name: "שלומי",
    nameInEnglish: "Shlomi",
    region: "צפון",
    description: "שלומי היא מועצה מקומית במחוז הצפון, הממוקמת בגליל המערבי. המועצה מציעה שירותים מקצועיים ואיכותיים לתושביה.",
    coordinates: {
      latitude: 33.0721,
      longitude: 35.1447
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בשלומי | שירות 24/7 | מחיר הוגן ושקוף",
    description: "בעיית אינסטלציה בשלומי? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      "אינסטלטור בשלומי",
      "שירותי אינסטלציה בשלומי",
      "פתיחת סתימות בשלומי",
      "איתור נזילות בשלומי",
      "תיקון צנרת בשלומי",
      "ביובית בשלומי"
    ],
    openGraph: {
      title: "אינסטלטור בשלומי | שירות 24/7 | מחיר הוגן ושקוף",
      description: "בעיית אינסטלציה בשלומי? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      image: "/images/plumber-shlomi-og.jpg",
      url: "https://ashaf-d.com/plumbing/areas/shlomi"
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/shlomi",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בשלומי",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "שירות אינסטלציה מקצועי בשלומי ובגליל המערבי — מרכז שלומי, שכונות המזרח. הגשמים הכבדים בצפון גורמים לנזילות ולהצפות — אינסטלטור מנוסה עם פתרונות מותאמים. הגעה מהירה.",
    mainImage: {
      src: "/images/plumber-shlomi-hero.jpg",
      alt: "אינסטלטור מקצועי בשלומי בעבודה"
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
        label: "אזורי שירות",
        href: "/plumbing/areas"
      },
      {
        label: "אינסטלטור בשלומי",
        href: "/plumbing/areas/shlomi"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לאינסטלציה בשלומי",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המקצועי שלנו בשלומי מספק מענה מהיר לכל בעיית אינסטלציה. אנו מצוידים במיטב הכלים והטכנולוגיות המתקדמות.",
    image: {
      src: "/images/plumber-shlomi-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בשלומי"
    },
    features: [
      "מומחיות מקצועית",
      "זמינות 24/7",
      "ציוד מתקדם",
      "מחירים הוגנים"
    ],
    benefits: [
      "שירות מקצועי ואמין",
      "הגעה מהירה תוך 30 דקות",
      "אחריות על כל עבודה",
      "מענה 24/7 כולל שבתות"
    ]
  };

  // Navigation Data
  const navigationData = [
    
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "service-areas",
      label: "אזורי שירות",
      href: "#service-areas"
    },
    {
      id: "benefits",
      label: "יתרונות",
      href: "#benefits"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "diy-guides",
      label: "מדריכי DIY",
      href: "#diy-guides"
    },
    {
      id: "regulations",
      label: "תקנים וחוקים",
      href: "#regulations"
    },
    {
      id: "plumber-selection-guide",
      label: "מדריך בחירת אינסטלטור",
      href: "#plumber-selection-guide"
    },
    {
      id: "innovation",
      label: "חדשנות וטכנולוגיה",
      href: "#innovation"
    },
    {
      id: "emergency-center",
      label: "מרכז חירום",
      href: "#emergency-center"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בשלומי",
    subtitle: "מענה מהיר 24/7",
    description: "אנו מספקים שירותי אינסטלציה מקיפים בשלומי והסביבה, כולל פתיחת סתימות, איתור נזילות, תיקוני צנרת ושירותי ביוב. הצוות המקצועי שלנו זמין 24/7 לכל קריאה."
  };

  const reviews = [
      {
        "name": "שרית א.",
        "location": "מרכז שלומי",
        "rating": 5,
        "text": "שירות מצוין גם לישובים קטנים! הגיעו לתיקון נזילה תוך שעה. מקצועיים ומחיר הוגן."
      },
      {
        "name": "בנימין כ.",
        "location": "שכונת הצבר, שלומי",
        "rating": 5,
        "text": "פתחו סתימה קשה עם ציוד מיוחד. הסבירו מה עשו ונתנו אחריות. שירות 10/10!"
      },
      {
        "name": "רות ב.",
        "location": "שלומי",
        "rating": 5,
        "text": "תיקון צנרת ישנה בבית. עבדו עם תכנון מוקדם, בצורה נקייה ומסודרת. ממליצה!"
      }
    ];

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={reviews}
    >
      {/* תוכן עשיר לקידום SEO */}
      <div className="space-y-12">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור מקצועי בשלומי - למה לבחור בנו?</h2>
          <div className="prose prose-lg max-w-none">
            <p>
              אנו מספקים שירותי אינסטלציה מקצועיים בשלומי והסביבה כבר למעלה מעשור. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המצוידים בכלים המתקדמים ביותר בתחום.
            </p>
            <ul className="grid md:grid-cols-2 gap-4 mt-6">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                זמינות 24/7 כולל שבתות וחגים
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                הגעה מהירה תוך 30 דקות
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                מחירים הוגנים ושקופים
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                אחריות מלאה על כל עבודה
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                ציוד מתקדם ומקצועי
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                שירות אדיב ומקצועי
              </li>
            </ul>
          </div>
        </section>

        {/* סקשן 2: שירותים מובילים */}
        <section id="main-services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">השירותים המובילים שלנו בשלומי</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "פתיחת סתימות",
                description: "פתיחת סתימות מקצועית בכיורים, אסלות וביוב",
                icon: "🚰"
              },
              {
                title: "איתור נזילות",
                description: "איתור נזילות מקצועי עם ציוד מתקדם",
                icon: "💧"
              },
              {
                title: "תיקוני צנרת",
                description: "תיקון והחלפת צנרת בכל הבית",
                icon: "🔧"
              },
              {
                title: "שירותי ביוב",
                description: "טיפול מקיף בבעיות ביוב ותשתיות",
                icon: "🏗️"
              },
              {
                title: "התקנת כלים סניטריים",
                description: "התקנת כיורים, אסלות, ברזים ועוד",
                icon: "🛁"
              },
              {
                title: "שירותי חירום",
                description: "מענה מהיר 24/7 לכל בעיית אינסטלציה",
                icon: "🚨"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 3: אזורי שירות */}
        <section id="service-areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אזורי שירות - אינסטלטור בשלומי והסביבה</h2>
          <div className="prose prose-lg max-w-none">
            <p>
              אנו מספקים שירותי אינסטלציה מקצועיים בשלומי והישובים הסמוכים. אזורי השירות שלנו כוללים:
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              {[
                "שלומי",
                "חניתה",
                "יערה",
                "אדמית",
                "גשר הזיו",
                "בצת",
                "לימן",
                "נהריה",
                "כברי"
              ].map((area, index) => (
                <div key={index} className="bg-blue-50 rounded-lg p-4 text-center">
                  <span className="font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="benefits" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-6">למה לבחור באשף האינסטלציה בשלומי?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה",
                icon: "🏆"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות",
                icon: "⏰"
              },
              {
                title: "מחיר הוגן",
                description: "תעריפים שקופים וללא הפתעות",
                icon: "💰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "✅"
              },
              {
                title: "ציוד מתקדם",
                description: "שימוש בטכנולוגיה חדישה",
                icon: "🔧"
              },
              {
                title: "שירות אדיב",
                description: "יחס אישי ומקצועי",
                icon: "🤝"
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור בשלומי?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שאלות נפוצות - אינסטלטור בשלומי</h2>
          <div className="space-y-4">
            {[
              {
                question: "כמה זמן לוקח להגיע לשלומי?",
                answer: "אנו מתחייבים להגיע תוך 30 דקות לכל קריאה בשלומי והסביבה."
              },
              {
                question: "האם אתם זמינים בשבת?",
                answer: "כן, אנו מספקים שירות 24/7 כולל שבתות וחגים לכל מקרה חירום."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנו מספקים אחריות מלאה על כל עבודה שאנו מבצעים."
              },
              {
                question: "מה המחיר לפתיחת סתימה?",
                answer: "המחיר משתנה בהתאם לסוג הסתימה והעבודה הנדרשת. אנו מספקים הצעת מחיר מדויקת לפני תחילת העבודה."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 6: המלצות לקוחות */}
        <section id="testimonials" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מה הלקוחות שלנו בשלומי אומרים</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "דוד כהן",
                rating: 5,
                text: "הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מומלץ בחום!"
              },
              {
                name: "מירי לוי",
                rating: 5,
                text: "שירות אדיב ומקצועי, מחיר הוגן ועבודה נקייה. אשמח להמליץ לחברים."
              },
              {
                name: "יוסי אברהם",
                rating: 5,
                text: "טיפלו בנזילה מורכבת בצורה מקצועית. צוות אמין ומקצועי."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {"★".repeat(testimonial.rating)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                <p className="font-bold">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 7: צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-6">צור קשר - אינסטלטור בשלומי</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg mb-6">
                צריכים אינסטלטור מקצועי בשלומי? אנחנו כאן בשבילכם 24/7. צרו קשר עכשיו לקבלת שירות מהיר ומקצועי.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-bold">טלפון</p>
                    <a href="tel:+972524516082" className="text-blue-100 hover:text-white">052-4516082</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-bold">כתובת</p>
                    <p className="text-blue-100">שלומי, ישראל</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⏰</span>
                  <div>
                    <p className="font-bold">שעות פעילות</p>
                    <p className="text-blue-100">24/7 כולל שבתות וחגים</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">השאירו פרטים ונחזור אליכם</h3>
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="שם מלא"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-blue-100 text-white border border-white/30 focus:outline-none focus:border-white"
                />
                <input
                  type="tel"
                  placeholder="טלפון"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-blue-100 text-white border border-white/30 focus:outline-none focus:border-white"
                />
                <textarea
                  placeholder="תיאור הבעיה"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-blue-100 text-white border border-white/30 focus:outline-none focus:border-white h-32"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  שליחה
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </div>
          </div>
        </section>

        {/* סקשן 8: מדריכי DIY לתחזוקת אינסטלציה */}
        <section id="diy-guides" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריכי תחזוקת אינסטלציה ביתית</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "טיפול בסתימות קלות",
                description: "למדו כיצד לטפל בסתימות פשוטות בכיור המטבח והאמבטיה",
                icon: "🚰",
                tips: [
                  "שימוש בפומפה ביתית",
                  "ניקוי סיפון בסיסי",
                  "חומרים טבעיים לפתיחת סתימות"
                ]
              },
              {
                title: "חיסכון במים",
                description: "טיפים פשוטים לחיסכון משמעותי בצריכת המים",
                icon: "💧",
                tips: [
                  "בדיקת נזילות שבועית",
                  "התקנת חסכמים",
                  "שימוש חכם במים"
                ]
              },
              {
                title: "תחזוקה מונעת",
                description: "פעולות פשוטות למניעת בעיות אינסטלציה",
                icon: "🔧",
                tips: [
                  "ניקוי מסננים",
                  "בדיקת לחץ מים",
                  "טיפול בצנרת בחורף"
                ]
              }
            ].map((guide, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">{guide.icon}</div>
                <h3 className="text-xl font-bold mb-2">{guide.title}</h3>
                <p className="text-gray-600 mb-4">{guide.description}</p>
                <ul className="space-y-2">
                  {guide.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-green-500">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">* המדריכים נועדו לטיפול בבעיות קלות בלבד. במקרה של בעיה מורכבת, יש ליצור קשר עם איש מקצוע.</p>
          </div>
        </section>

        {/* סקשן 9: מידע על תקנים וחוקים */}
        <section id="regulations" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">תקנים וחוקים באינסטלציה</h2>
          <div className="space-y-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                חשוב להכיר את התקנים והחוקים בתחום האינסטלציה כדי להבטיח עבודה מקצועית ובטוחה. להלן המידע החשוב ביותר:
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">תקנות בנייה ואינסטלציה</h3>
                <ul className="space-y-3">
                  {[
                    "תקן ישראלי 1205 - מערכות שרברבות",
                    "תקנות התכנון והבנייה",
                    "תקנות המים והביוב",
                    "דרישות כיבוי אש"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">דרישות מקצועיות</h3>
                <ul className="space-y-3">
                  {[
                    "רישיון שרברב מוסמך",
                    "היתרי עבודה מיוחדים",
                    "ביטוח אחריות מקצועית",
                    "הסמכות מיוחדות לעבודות מורכבות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6 mt-6">
              <h3 className="text-xl font-bold mb-4">המלצות מקצועיות חשובות</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: "בדיקות תקופתיות",
                    description: "יש לבצע בדיקות תקופתיות למערכת האינסטלציה"
                  },
                  {
                    title: "שימוש בחומרים תקניים",
                    description: "חובה להשתמש בחומרים העומדים בתקן הישראלי"
                  },
                  {
                    title: "תיעוד עבודות",
                    description: "יש לתעד כל עבודת אינסטלציה משמעותית"
                  },
                  {
                    title: "אחריות מקצועית",
                    description: "חשוב לקבל אחריות כתובה על כל עבודה"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">⚠️</span>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 10: מדריך לבחירת אינסטלטור */}
        <section id="plumber-selection-guide" className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">המדריך המלא לבחירת אינסטלטור מקצועי</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="prose prose-lg">
                <p>
                  בחירת אינסטלטור מקצועי היא החלטה חשובה שיכולה להשפיע על איכות העבודה ועל עלויות עתידיות. להלן המדריך המקיף שיעזור לכם לבחור נכון:
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">רשימת בדיקה לבחירת אינסטלטור</h3>
                <div className="space-y-3">
                  {[
                    {
                      title: "רישיונות והסמכות",
                      items: [
                        "רישיון שרברב מוסמך",
                        "תעודות הסמכה רלוונטיות",
                        "חברות בארגונים מקצועיים"
                      ]
                    },
                    {
                      title: "ניסיון ומוניטין",
                      items: [
                        "שנות ניסיון בתחום",
                        "המלצות מלקוחות קודמים",
                        "דירוגים ברשת"
                      ]
                    },
                    {
                      title: "שירות ומקצועיות",
                      items: [
                        "זמינות ומהירות תגובה",
                        "שקיפות במחירים",
                        "אחריות על העבודה"
                      ]
                    }
                  ].map((category, index) => (
                    <div key={index} className="border-b border-gray-100 pb-3">
                      <h4 className="font-bold text-purple-700 mb-2">{category.title}</h4>
                      <ul className="space-y-1">
                        {category.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center gap-2 text-gray-600">
                            <span className="text-purple-500">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-purple-100 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">שאלות חשובות לשאול</h3>
                <div className="space-y-4">
                  {[
                    {
                      question: "מה כולל המחיר?",
                      explanation: "חשוב לקבל הצעת מחיר מפורטת הכוללת את כל העלויות"
                    },
                    {
                      question: "האם יש אחריות?",
                      explanation: "בררו מה תנאי האחריות ולכמה זמן היא תקפה"
                    },
                    {
                      question: "מה משך העבודה?",
                      explanation: "קבלו הערכת זמן מדויקת לביצוע העבודה"
                    },
                    {
                      question: "האם יש ביטוח?",
                      explanation: "ודאו שיש ביטוח אחריות מקצועית למקרה של נזקים"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white rounded-lg p-4">
                      <h4 className="font-bold text-purple-700">{item.question}</h4>
                      <p className="text-sm text-gray-600">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-red-700">סימני אזהרה</h3>
                <ul className="space-y-2">
                  {[
                    "מחיר נמוך באופן חריג",
                    "חוסר שקיפות במחירים",
                    "אי מתן אחריות בכתב",
                    "חוסר המלצות ודירוגים",
                    "אי הצגת רישיונות והסמכות"
                  ].map((warning, index) => (
                    <li key={index} className="flex items-center gap-2 text-red-600">
                      <span>⚠️</span>
                      {warning}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 11: חדשנות וטכנולוגיה */}
        <section id="innovation" className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">טכנולוגיה מתקדמת באינסטלציה</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="prose prose-lg">
                <p className="text-gray-600">
                  אנו משתמשים בטכנולוגיות המתקדמות ביותר בתחום האינסטלציה כדי לספק את השירות הטוב ביותר ללקוחותינו בשלומי והסביבה.
                </p>
              </div>

              <div className="grid gap-6">
                {[
                  {
                    title: "מצלמת אינסטלציה HD",
                    description: "איתור מדויק של סתימות ונזילות בצנרת",
                    icon: "📹",
                    features: [
                      "צילום באיכות גבוהה",
                      "איתור מדויק של בעיות",
                      "תיעוד מלא של המערכת"
                    ]
                  },
                  {
                    title: "גלאי נזילות דיגיטלי",
                    description: "איתור נזילות נסתרות ללא הרס",
                    icon: "🔍",
                    features: [
                      "איתור מדויק",
                      "ללא צורך בהרס",
                      "חיסכון בזמן ועלויות"
                    ]
                  },
                  {
                    title: "מכשור לפתיחת סתימות",
                    description: "ציוד מתקדם לפתיחת סתימות קשות",
                    icon: "🛠️",
                    features: [
                      "יעילות מקסימלית",
                      "טיפול בכל סוגי הסתימות",
                      "מניעת נזק לצנרת"
                    ]
                  }
                ].map((tech, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{tech.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                        <p className="text-gray-600 mb-4">{tech.description}</p>
                        <ul className="space-y-2">
                          {tech.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                              <span className="text-indigo-500">✓</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-indigo-100 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">יתרונות הטכנולוגיה המתקדמת</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "דיוק מרבי",
                      description: "איתור מדויק של בעיות ופתרונן",
                      icon: "🎯"
                    },
                    {
                      title: "חיסכון בזמן",
                      description: "פתרון בעיות מהיר ויעיל יותר",
                      icon: "⏱️"
                    },
                    {
                      title: "חיסכון בעלויות",
                      description: "מניעת עבודות מיותרות והרס מיותר",
                      icon: "💰"
                    },
                    {
                      title: "שקיפות מלאה",
                      description: "הצגת הבעיה והפתרון ללקוח בצורה ברורה",
                      icon: "👁️"
                    }
                  ].map((advantage, index) => (
                    <div key={index} className="flex items-start gap-3 bg-white rounded-lg p-4">
                      <div className="text-2xl">{advantage.icon}</div>
                      <div>
                        <h4 className="font-bold text-indigo-700">{advantage.title}</h4>
                        <p className="text-sm text-gray-600">{advantage.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">התחייבות לחדשנות</h3>
                <p className="mb-4">
                  אנו מתחייבים להתעדכן באופן שוטף בטכנולוגיות החדשות ביותר בתחום האינסטלציה, כדי להבטיח ללקוחותינו את השירות הטוב ביותר.
                </p>
                <ul className="space-y-2">
                  {[
                    "השקעה מתמדת בציוד חדש",
                    "הכשרות והתמקצעות צוות העובדים",
                    "שימוש בחומרים מתקדמים",
                    "אימוץ שיטות עבודה חדשניות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-indigo-200">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 12: מרכז חירום */}
        <section id="emergency-center" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מרכז חירום - מה לעשות במקרה של בעיית אינסטלציה?</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-red-100 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-red-800">צעדים מיידיים במקרה חירום</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "סגירת ברז ראשי",
                      description: "במקרה של נזילה גדולה, סגרו מיד את ברז המים הראשי",
                      icon: "🚰"
                    },
                    {
                      title: "ניתוק חשמל",
                      description: "אם יש מים בקרבת מכשירי חשמל, נתקו את החשמל באזור",
                      icon: "⚡"
                    },
                    {
                      title: "תיעוד ראשוני",
                      description: "צלמו את הנזק לצורך תיעוד ודיווח לביטוח",
                      icon: "📸"
                    },
                    {
                      title: "יצירת קשר",
                      description: "התקשרו מיד למספר החירום שלנו",
                      icon: "📞"
                    }
                  ].map((step, index) => (
                    <div key={index} className="flex items-start gap-3 bg-white rounded-lg p-4">
                      <div className="text-2xl">{step.icon}</div>
                      <div>
                        <h4 className="font-bold text-red-700">{step.title}</h4>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">רשימת בדיקה מהירה</h3>
                <div className="space-y-2">
                  {[
                    "האם יש ריח חריג של ביוב?",
                    "האם יש רטיבות או נזילה נראית לעין?",
                    "האם יש ירידה בלחץ המים?",
                    "האם נשמעים רעשים חריגים מהצנרת?",
                    "האם יש סתימה שלא נפתחת?"
                  ].map((check, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-white rounded-lg">
                      <input type="checkbox" className="w-4 h-4 text-orange-600" />
                      <label className="text-sm text-gray-700">{check}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">טיפים למניעת נזק נוסף</h3>
                <div className="grid gap-4">
                  {[
                    {
                      tip: "הרחקת חפצים רגישים",
                      description: "הרחיקו רהיטים וחפצים רגישים מאזור ההצפה"
                    },
                    {
                      tip: "ספיגת מים",
                      description: "השתמשו במגבות או סמרטוטים לספיגת המים"
                    },
                    {
                      tip: "אוורור",
                      description: "פתחו חלונות לאוורור האזור ומניעת עובש"
                    },
                    {
                      tip: "תיעוד מפורט",
                      description: "תעדו את כל הנזקים בצילום ובכתב"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white rounded-lg p-4">
                      <h4 className="font-bold text-yellow-700">{item.tip}</h4>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">מספרי חירום חשובים</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                    <span className="text-2xl">🚨</span>
                    <div>
                      <p className="font-bold">מוקד חירום 24/7</p>
                      <a href="tel:+972524516082" className="text-white hover:text-red-100">052-4516082</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                    <span className="text-2xl">💧</span>
                    <div>
                      <p className="font-bold">תאגיד המים</p>
                      <p className="text-sm">מוקד תקלות 24/7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/10 rounded-lg p-4">
                    <span className="text-2xl">🏢</span>
                    <div>
                      <p className="font-bold">מוקד עירוני שלומי</p>
                      <p className="text-sm">לדיווח על מפגעים</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לשלומי</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/nahariya" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בנהריה</span>
            </Link>
            <Link href="/plumbing/areas/maalot" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור במעלות תרשיחא</span>
            </Link>
            <Link href="/plumbing/areas/akko" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בעכו</span>
            </Link>
          </div>
        </div>
      </section>

      {/* מדריכים שיעניינו אתכם */}
      <section className="py-16 bg-white" id="related-articles">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריכים שיעניינו אתכם</h2>
            <p className="text-xl text-gray-600">טיפים ומידע מקצועי בנושאי אינסטלציה ושיפוצים</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link href="/blog/plumbing/no-water-at-home" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">אין מים בבית: מדריך מקיף לאיתור וטיפול בבעיה</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/old-pipes-replacement" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">החלפת צנרת ישנה: מדריך מקיף לשדרוג מערכת האינסטלציה</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
