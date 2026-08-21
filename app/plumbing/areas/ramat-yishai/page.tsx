"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function RamatYishaiPlumber() {
  const serviceInfo: ServiceInfo = {
    id: "plumber-ramat-yishai",
    name: "שירותי אינסטלציה ברמת ישי",
    description: "שירותי אינסטלציה מקצועיים ברמת ישי והסביבה. זמינות 24/7, הגעה מהירה, ומחירים הוגנים.",
    priceRange: "₪₪-₪₪₪",
    images: [{
      url: "/images/plumber-ramat-yishai-hero.jpg",
      width: 1200,
      height: 800,
      alt: "שירותי אינסטלציה מקצועיים ברמת ישי"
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
    id: "ramat-yishai",
    name: "רמת ישי",
    nameInEnglish: "Ramat Yishai",
    region: "צפון",
    description: "רמת ישי היא מועצה מקומית במחוז הצפון, הממוקמת בעמק יזרעאל. המועצה מציעה שירותים מקצועיים ואיכותיים לתושביה.",
    coordinates: {
      latitude: 32.7046,
      longitude: 35.1745
    }
  };

  // נתוני SEO
  const seoData = {
    title: "אינסטלטור ברמת ישי | שירות אינסטלציה מקצועי",
    description: "ברז מטפטף? סתימה ברמת ישי? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ שירות 24/7 כולל שבת ✓ מחיר מוסכם. 052-4516082",
    keywords: [
      "אינסטלטור ברמת ישי",
      "שירותי אינסטלציה ברמת ישי",
      "פתיחת סתימות ברמת ישי",
      "תיקון נזילות ברמת ישי",
      "החלפת צנרת ברמת ישי"
    ],
    openGraph: {
      title: "אינסטלטור ברמת ישי | שירות אינסטלציה מקצועי",
      description: "ברז מטפטף? סתימה ברמת ישי? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ שירות 24/7 כולל שבת ✓ מחיר מוסכם. 052-4516082",
      image: "/images/plumber-ramat-yishai.jpg",
      url: "https://ashaf-d.com/plumbing/areas/ramat-yishai"
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/ramat-yishai",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // נתוני Hero Section
  const heroData = {
    title: "אינסטלטור מקצועי ברמת ישי",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "אינסטלטור מקצועי ברמת ישי ובעמק יזרעאל — מרכז, שכונה צפונית ואזור נחל חיפה. מומחים בבתים פרטיים עם גינות, צנרת חיצונית ובעיות לחץ מים. הגעה מהירה.",
    mainImage: {
      src: "/images/plumber-ramat-yishai-hero.jpg",
      alt: "אינסטלטור מקצועי ברמת ישי בעבודה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור ברמת ישי", href: "/plumbing/areas/ramat-yishai" }
    ]
  };

  // נתוני Expert Section
  const expertData = {
    title: "השירות המקצועי ביותר ברמת ישי",
    subtitle: "מומחי אינסטלציה",
    description: "צוות האינסטלטורים המקצועי שלנו ברמת ישי מספק שירות מהיר ואמין 24/7. אנו מתמחים בכל סוגי עבודות האינסטלציה, כולל פתיחת סתימות, תיקון נזילות והחלפת צנרת.",
    image: {
      src: "/images/plumber-ramat-yishai-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו ברמת ישי"
    },
    features: [
      "מקצועיות וניסיון",
      "זמינות 24/7",
      "הגעה מהירה",
      "מחירים הוגנים"
    ],
    benefits: [
      "שירות מקצועי ואמין",
      "אחריות על כל עבודה",
      "צוות מיומן ומנוסה",
      "ציוד מתקדם"
    ]
  };

  // נתוני Navigation
  const navigationData = [
    { id: "advantages", label: "יתרונות", href: "#advantages" },
    { id: "guide", label: "מדריך בחירת אינסטלטור", href: "#guide" },
    { id: "loyalty", label: "תכנית נאמנות", href: "#loyalty" },
    { id: "environmental", label: "אינסטלציה ירוקה", href: "#environmental" },
    { id: "faq", label: "שאלות ותשובות", href: "#faq" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "pricing", label: "השוואת מחירים", href: "#pricing" },
    { id: "services", label: "שירותים נפוצים", href: "#services" },
    { id: "areas", label: "אזורי שירות", href: "#areas" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // נתוני Main Title
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים ברמת ישי",
    subtitle: "מענה מהיר 24/7",
    description: "אנו מספקים שירותי אינסטלציה מקצועיים ברמת ישי והסביבה. הצוות שלנו מוסמך ומנוסה, עם דגש על שירות אמין, מהיר ומקצועי."
  };

  const reviews = [
      {
        "name": "שלמה ד.",
        "location": "מרכז רמת ישי",
        "rating": 5,
        "text": "פתרו בעיית לחץ מים כרונית בבית. הגיעו, אבחנו ותיקנו ביום אחד. מקצוענים אמיתיים!"
      },
      {
        "name": "אפרת מ.",
        "location": "שכונת הגנים, רמת ישי",
        "rating": 5,
        "text": "תיקון ברז גרם מדרגות. הגיעו מהר, עבדו נקי ומחיר הוגן. שירות מקצועי ואדיב."
      },
      {
        "name": "גדי ל.",
        "location": "רמת ישי",
        "rating": 5,
        "text": "הגיעו לנזילה בלילה. שירות 24/7 אמיתי! תיקנו מהר ובאחריות. ממליץ בחום לכולם."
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
      {/* תוכן מותאם לרמת ישי */}
      <div className="space-y-12">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלטור מקצועי ברמת ישי</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-4">
                ברוכים הבאים לשירותי האינסטלציה המובילים ברמת ישי! כבר למעלה מעשור שאנחנו מספקים פתרונות אינסטלציה מקצועיים לתושבי רמת ישי והסביבה. הצוות שלנו, המורכב מאינסטלטורים מוסמכים ומנוסים, עומד לרשותכם 24/7 עם מענה מהיר ומקצועי לכל בעיית אינסטלציה.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 my-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3">המומחיות שלנו</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      פתיחת סתימות מקצועית
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      איתור ותיקון נזילות
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      החלפת צנרת מתקדמת
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      שיפוץ חדרי אמבטיה
                    </li>
                  </ul>
                </div>
                
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3">למה לבחור בנו?</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      הגעה תוך 30 דקות
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      אחריות מלאה על כל עבודה
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      מחירים הוגנים ושקופים
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      צוות מקצועי ואדיב
                    </li>
                  </ul>
                </div>
              </div>

              <p className="text-lg leading-relaxed mb-4">
                אנו משתמשים בטכנולוגיות המתקדמות ביותר בתחום, כולל מצלמות אינפרא-אדום לאיתור נזילות, ציוד מתקדם לפתיחת סתימות, ומערכות חדישות לבדיקת תקינות צנרת. כל זאת כדי להבטיח פתרון מהיר, יעיל ואיכותי לכל בעיית אינסטלציה.
              </p>

              <div className="bg-gray-50 rounded-xl p-6 my-6">
                <h3 className="text-xl font-bold mb-3">אזורי שירות עיקריים</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <span className="block font-bold">רמת ישי</span>
                    <span className="text-sm text-gray-600">מרכז</span>
                  </div>
                  <div className="text-center">
                    <span className="block font-bold">כפר תקווה</span>
                    <span className="text-sm text-gray-600">כל האזור</span>
                  </div>
                  <div className="text-center">
                    <span className="block font-bold">נהלל</span>
                    <span className="text-sm text-gray-600">וסביבתה</span>
                  </div>
                  <div className="text-center">
                    <span className="block font-bold">כפר יהושע</span>
                    <span className="text-sm text-gray-600">והסביבה</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-8">
                <a href="tel:+972524516082" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התקשרו עכשיו - 052-4516082
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: יתרונות */}
        <section id="advantages" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition-colors">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">זמינות מיידית</h3>
            <p>שירות 24/7 עם הגעה מהירה תוך 30 דקות לכל מקום ברמת ישי</p>
          </div>
          <div className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition-colors">
            <div className="text-4xl mb-4">💪</div>
            <h3 className="text-xl font-bold mb-2">מקצועיות</h3>
            <p>צוות מוסמך ומנוסה עם ידע נרחב בכל סוגי עבודות האינסטלציה</p>
          </div>
          <div className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition-colors">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2">אחריות מלאה</h3>
            <p>אחריות על כל עבודה ומחירים הוגנים ושקופים</p>
          </div>
        </section>

        {/* סקשן חדש: מדריך לבחירת אינסטלטור */}
        <section id="guide" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">איך לבחור אינסטלטור מקצועי?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">רישיון והסמכות</h3>
                    <p className="text-gray-600">ודאו שלאינסטלטור יש רישיון בתוקף והסמכות מתאימות ממשרד העבודה</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">ניסיון מוכח</h3>
                    <p className="text-gray-600">בדקו כמה שנות ניסיון יש לאינסטלטור ובקשו המלצות מלקוחות קודמים</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">שקיפות מחירים</h3>
                    <p className="text-gray-600">בקשו הצעת מחיר מפורטת מראש וודאו שאין עלויות נסתרות</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">זמינות ומהירות תגובה</h3>
                    <p className="text-gray-600">בחרו אינסטלטור שזמין 24/7 ומגיע במהירות במקרי חירום</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">אחריות על העבודה</h3>
                    <p className="text-gray-600">ודאו שהאינסטלטור מספק אחריות בכתב על העבודה והחלקים</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">ציוד מקצועי</h3>
                    <p className="text-gray-600">בדקו שהאינסטלטור משתמש בציוד מקצועי ועדכני</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תכנית נאמנות */}
        <section id="loyalty" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">תכנית הנאמנות שלנו</h2>
              <p className="text-xl text-gray-600">הצטרפו לתכנית הנאמנות שלנו ותיהנו מהטבות בלעדיות</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🥉</div>
                <h3 className="text-xl font-bold mb-4">חברות רגילה</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    10% הנחה על קריאת שירות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    בדיקת מערכת שנתית
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow relative">
                <div className="absolute -top-4 right-4 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                  המומלץ שלנו
                </div>
                <div className="text-4xl mb-4">🥈</div>
                <h3 className="text-xl font-bold mb-4">חברות כסף</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    15% הנחה על קריאת שירות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    שתי בדיקות מערכת שנתיות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    קדימות בתור
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🥇</div>
                <h3 className="text-xl font-bold mb-4">חברות זהב</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    20% הנחה על קריאת שירות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    בדיקות מערכת רבעוניות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    קדימות בתור VIP
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אחריות מורחבת
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 text-center">
              <a href="tel:+972524516082" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                הצטרפו עכשיו
              </a>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מידע סביבתי */}
        <section id="environmental" className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-green-600 bg-green-100 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                אינסטלציה ירוקה
              </span>
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">חיסכון במים ואינסטלציה ירוקה</h2>
              <p className="text-xl text-gray-600">יחד נשמור על הסביבה ונחסוך בהוצאות המים</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-4xl mb-4">💧</div>
                <h3 className="text-xl font-bold mb-4">טיפים לחיסכון במים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>התקנת חסכמים בברזים יכולה לחסוך עד 50% בצריכת המים</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שימוש במיכל הדחה דו-כמותי מפחית משמעותית את צריכת המים</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>תיקון נזילות מיידי יכול לחסוך אלפי ליטרים של מים בחודש</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-bold mb-4">פתרונות ירוקים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מערכות מחזור מים אפורים לגינה ולהדחת אסלות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>דודי שמש וחימום מים סולארי</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>צנרת אקולוגית וידידותית לסביבה</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-green-900 text-white rounded-xl p-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold mb-2">50%</div>
                  <p className="text-green-100">חיסכון בצריכת המים</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">70%</div>
                  <p className="text-green-100">חיסכון בחשבון המים</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">90%</div>
                  <p className="text-green-100">שביעות רצון לקוחות</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: שאלות ותשובות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">שאלות ותשובות נפוצות</h2>
              <p className="text-xl text-gray-600">התשובות לשאלות הנפוצות ביותר בנושא אינסטלציה</p>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-3">כמה זמן לוקח להגיע לרמת ישי?</h3>
                <p className="text-gray-700">אנחנו מתחייבים להגיע תוך 30 דקות לכל קריאה ברמת ישי. במקרי חירום, נעשה כל מאמץ להגיע אף מהר יותר.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-3">האם אתם נותנים אחריות על העבודה?</h3>
                <p className="text-gray-700">כן, אנחנו מספקים אחריות מלאה על כל עבודה שאנחנו מבצעים. האחריות כוללת גם את החלקים וגם את העבודה עצמה.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-3">מה המחיר לפתיחת סתימה?</h3>
                <p className="text-gray-700">המחיר משתנה בהתאם לסוג הסתימה ומיקומה. אנחנו תמיד נותנים הצעת מחיר מדויקת לפני תחילת העבודה, ללא הפתעות.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-3">האם אתם עובדים גם בסופי שבוע?</h3>
                <p className="text-gray-700">כן, אנחנו זמינים 24/7, כולל סופי שבוע וחגים. אנחנו מבינים שבעיות אינסטלציה יכולות לקרות בכל זמן.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-bold mb-3">איך אני יודע שהבעיה נפתרה לגמרי?</h3>
                <p className="text-gray-700">אנחנו מבצעים בדיקה מקיפה לאחר כל תיקון ומוודאים שהכל עובד כמו שצריך. אם יש בעיה חוזרת, אנחנו מגיעים שוב ללא עלות נוספת.</p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">יש לכם שאלה שלא מופיעה כאן?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+972524516082" className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התקשרו עכשיו
                </a>
                <a href="https://wa.me/972524516082" className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  שלחו הודעה
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-red-50 rounded-2xl p-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-red-600 bg-red-100 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                מדריך חירום
              </span>
              <h2 className="text-3xl font-bold mb-4">מה לעשות במקרה חירום?</h2>
              <p className="text-xl text-gray-600">המדריך המלא לטיפול בבעיות אינסטלציה דחופות עד להגעת האינסטלטור</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-red-500">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">💧</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">נזילת מים</h3>
                      <ol className="space-y-2 text-gray-700">
                        <li>1. סגרו מיד את ברז המים הראשי</li>
                        <li>2. נתקו חשמל מהאזור הרטוב</li>
                        <li>3. נסו לאתר את מקור הנזילה</li>
                        <li>4. הניחו דליים או מגבות לספיגה</li>
                      </ol>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-red-500">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🚽</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">הצפת אסלה</h3>
                      <ol className="space-y-2 text-gray-700">
                        <li>1. סגרו את ברז המים של האסלה</li>
                        <li>2. נסו להשתמש בפומפה</li>
                        <li>3. אל תמשיכו להוריד מים</li>
                        <li>4. הרחיקו חפצים מהאזור</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-red-500">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🚰</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">פיצוץ בצנרת</h3>
                      <ol className="space-y-2 text-gray-700">
                        <li>1. סגרו את ברז המים הראשי</li>
                        <li>2. פתחו ברזים לשחרור לחץ</li>
                        <li>3. צלמו את הנזק לביטוח</li>
                        <li>4. הרחיקו חפצים יקרי ערך</li>
                      </ol>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-red-500">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">⚡</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">דוד חשמל</h3>
                      <ol className="space-y-2 text-gray-700">
                        <li>1. כבו את הדוד במפסק</li>
                        <li>2. סגרו את ברז המים לדוד</li>
                        <li>3. בדקו אם יש נזילה</li>
                        <li>4. אל תפתחו את הדוד בעצמכם</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-red-100 rounded-xl">
              <h3 className="text-xl font-bold mb-4 text-center">מספרי חירום חשובים</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-bold">אינסטלטור</div>
                  <a href="tel:+972524516082" className="text-blue-600">052-4516082</a>
                </div>
                <div className="text-center">
                  <div className="font-bold">מוקד עירוני</div>
                  <div>106</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">חברת מים</div>
                  <div>1-800-200-119</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">כיבוי אש</div>
                  <div>102</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
      <MidPageCTA
        title='צריכים אינסטלטור ברמת ישי?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="pricing" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">מחירון שקוף ותחרותי</h2>
              <p className="text-xl text-gray-600">השוואת מחירים מול השוק והסבר מפורט על התמחור שלנו</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="p-4 text-right border-b-2 border-gray-200">סוג השירות</th>
                    <th className="p-4 text-center border-b-2 border-gray-200">המחיר שלנו</th>
                    <th className="p-4 text-center border-b-2 border-gray-200">מחיר ממוצע בשוק</th>
                    <th className="p-4 text-center border-b-2 border-gray-200">החיסכון שלכם</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">פתיחת סתימה בכיור</td>
                    <td className="p-4 text-center border-b border-gray-200">₪200</td>
                    <td className="p-4 text-center border-b border-gray-200">₪280</td>
                    <td className="p-4 text-center text-green-600 border-b border-gray-200">28%</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">פתיחת סתימה בביוב</td>
                    <td className="p-4 text-center border-b border-gray-200">₪350</td>
                    <td className="p-4 text-center border-b border-gray-200">₪450</td>
                    <td className="p-4 text-center text-green-600 border-b border-gray-200">22%</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">החלפת ברז</td>
                    <td className="p-4 text-center border-b border-gray-200">₪250</td>
                    <td className="p-4 text-center border-b border-gray-200">₪320</td>
                    <td className="p-4 text-center text-green-600 border-b border-gray-200">21%</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200">תיקון נזילה</td>
                    <td className="p-4 text-center border-b border-gray-200">₪280</td>
                    <td className="p-4 text-center border-b border-gray-200">₪380</td>
                    <td className="p-4 text-center text-green-600 border-b border-gray-200">26%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">למה המחירים שלנו נמוכים יותר?</h3>
                <p className="text-gray-700">אנחנו מאמינים במחירים הוגנים ושקופים. היעילות התפעולית שלנו והניסיון הרב מאפשרים לנו להציע מחירים תחרותיים מבלי להתפשר על איכות השירות.</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">מה כלול במחיר?</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>קריאת שירות והגעה</li>
                  <li>אבחון הבעיה</li>
                  <li>עבודה מקצועית</li>
                  <li>אחריות על העבודה</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 text-center">
              <a href="tel:+972524516082" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                התקשרו לקבלת הצעת מחיר
              </a>
            </div>
          </div>
        </section>

        {/* סקשן 3: שירותים נפוצים */}
        <section id="services" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">השירותים הנפוצים שלנו ברמת ישי</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-4">פתיחת סתימות</h3>
              <ul className="space-y-2">
                <li>• פתיחת סתימות בכיור</li>
                <li>• פתיחת סתימות באסלה</li>
                <li>• פתיחת סתימות בביוב</li>
                <li>• שטיפת קווים</li>
              </ul>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-4">איתור ותיקון נזילות</h3>
              <ul className="space-y-2">
                <li>• איתור נזילות מים</li>
                <li>• תיקון נזילות בצנרת</li>
                <li>• תיקון נזילות בגג</li>
                <li>• בדיקת תקינות מערכת המים</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 4: אזורי שירות */}
        <section id="areas" className="bg-gray-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות ברמת ישי והסביבה</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <h3 className="font-bold">רמת ישי</h3>
              <p className="text-sm text-gray-600">שירות מלא 24/7</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <h3 className="font-bold">כפר תקווה</h3>
              <p className="text-sm text-gray-600">הגעה תוך 30 דקות</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <h3 className="font-bold">נהלל</h3>
              <p className="text-sm text-gray-600">שירות מלא</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <h3 className="font-bold">כפר יהושע</h3>
              <p className="text-sm text-gray-600">שירות מלא</p>
            </div>
          </div>
        </section>

        {/* סקשן 5: צור קשר */}
        <section id="contact" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">צריכים אינסטלטור ברמת ישי?</h2>
            <p className="text-xl mb-8">אנחנו כאן בשבילכם 24/7. התקשרו עכשיו ונגיע תוך 30 דקות!</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a href="tel:+972524516082" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                052-4516082
              </a>
              <a href="https://wa.me/972524516082" className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors inline-flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לרמת ישי</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/tivon" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בטבעון</span>
            </Link>
            <Link href="/plumbing/areas/yokneam" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור ביוקנעם</span>
            </Link>
            <Link href="/plumbing/areas/nof-hagalil" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בנוף הגליל</span>
            </Link>
            <Link href="/plumbing/areas/haifa" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בחיפה</span>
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
            <Link href="/blog/plumbing/fix-leaking-faucet" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">תיקון ברז דולף: מדריך מקיף לאיתור וטיפול בנזילות</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/low-water-pressure" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">זרם חלש בברז או במקלחת? למה יש בעיות בלחץ המים בבית ואיך לפתור</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
