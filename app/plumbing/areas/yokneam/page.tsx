"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function YokneamPlumberPage() {
  const serviceInfo: ServiceInfo = {
    id: "yokneam-plumber",
    name: "אשף האינסטלציה - אינסטלטור ביוקנעם",
    description: "שירותי אינסטלציה מקצועיים ביוקנעם והסביבה. מתמחים בפתיחת סתימות, תיקון נזילות, החלפת צנרת ושירותי ביוב.",
    priceRange: "₪₪",
    images: [{
      url: "/images/plumber-yokneam.png",
      width: 1200,
      height: 800,
      alt: "אינסטלטור ביוקנעם"
    }],
    features: [
      "שירות מקצועי ואמין",
      "זמינות 24/7 כולל שבתות וחגים",
      "מחירים הוגנים ושקופים",
      "אחריות מלאה על כל עבודה"
    ],
    benefits: [
      "הגעה מהירה תוך 30 דקות",
      "צוות מקצועי ומנוסה",
      "ציוד מתקדם",
      "שירות אדיב ומקצועי"
    ]
  };

  const cityInfo: CityInfo = {
    id: "yokneam",
    name: "יוקנעם",
    nameInEnglish: "Yokneam",
    region: "חיפה",
    description: "יוקנעם היא עיר במחוז חיפה, ישראל. העיר מתחלקת ליוקנעם עילית ויוקנעם המושבה.",
    coordinates: {
      latitude: 32.6598,
      longitude: 35.1093
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור ביוקנעם | שירות 24/7 | הגעה ב-30 דקות",
    description: "תקלת אינסטלציה ביוקנעם? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      "אינסטלטור ביוקנעם",
      "שירותי אינסטלציה ביוקנעם",
      "פתיחת סתימות ביוקנעם",
      "תיקון נזילות ביוקנעם",
      "החלפת צנרת ביוקנעם"
    ],
    openGraph: {
      title: "אינסטלטור ביוקנעם | שירות 24/7 | הגעה ב-30 דקות",
      description: "תקלת אינסטלציה ביוקנעם? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      url: "https://ashaf-d.com/plumbing/areas/yokneam",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [
        {
          url: "/images/plumber-yokneam.jpg",
          width: 1200,
          height: 630,
          alt: "אינסטלטור מקצועי ביוקנעם"
        }
      ]
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/yokneam",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי ביוקנעם",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "אינסטלטור מקצועי ביוקנעם עילית וביוקנעם המושבה. מומחים בבניינים חדשים ובבתים ישנים, פתיחת סתימות, תיקון נזילות, החלפת צנרת. הגעה מהירה מחיפה.",
    mainImage: {
      src: "/images/plumber-yokneam-hero.jpg",
      alt: "אינסטלטור מקצועי בעבודה ביוקנעם"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור ביוקנעם", href: "/plumbing/areas/yokneam" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "למה לבחור בנו?",
    subtitle: "האינסטלטור המקצועי ביותר ביוקנעם",
    description: "עם ניסיון של למעלה מ-15 שנות ניסיון, אנו מביאים איתנו את הידע, המקצועיות והשירות הטוב ביותר ליוקנעם והסביבה.",
    image: {
      src: "/images/plumber-yokneam-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו ביוקנעם"
    },
    features: [
      "מקצועיות וניסיון רב",
      "זמינות 24/7",
      "מחירים הוגנים",
      "שירות אדיב ומקצועי"
    ],
    benefits: [
      "הגעה מהירה",
      "אחריות מלאה",
      "ציוד מתקדם",
      "צוות מיומן"
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "about", label: "אודות", href: "#about" },
    { id: "services", label: "שירותים", href: "#services" },
    { id: "pricing", label: "מחירון", href: "#pricing" },
    { id: "areas", label: "אזורי שירות", href: "#areas" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים ביוקנעם",
    subtitle: "מענה מהיר לכל בעיית אינסטלציה",
    description: "אנו מספקים שירותי אינסטלציה מקיפים ביוקנעם והסביבה, כולל פתיחת סתימות, תיקון נזילות, החלפת צנרת, התקנת דודי שמש ועוד. הצוות המקצועי שלנו זמין 24/7 לכל קריאה."
  };

  const reviews = [
      {
        "name": "רחל ס.",
        "location": "מרכז יוקנעם",
        "rating": 5,
        "text": "פתחו סתימה קשה במטבח. הגיעו מהר, הסבירו הכל ונתנו מחיר הוגן לפני תחילת העבודה."
      },
      {
        "name": "אייל ל.",
        "location": "יוקנעם עילית",
        "rating": 5,
        "text": "תיקון דוד חשמלי שהתפוצץ בלילה. הגיעו תוך 40 דקות ותיקנו מהר. שירות 24/7 אמיתי!"
      },
      {
        "name": "תמר כ.",
        "location": "שכונת הגבעה, יוקנעם",
        "rating": 5,
        "text": "אינסטלציה לדירה חדשה – עבדו בצורה מסודרת ועם כל האישורים. מקצועיים ברמה הגבוהה ביותר."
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
      {/* אודות - About Section */}
      <section id="about" className="mb-16">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלטור מקצועי ביוקנעם והסביבה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                אנו מספקים שירותי אינסטלציה מקצועיים ביוקנעם והסביבה כבר למעלה מ-15 שנה. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המתמחים בכל סוגי עבודות האינסטלציה.
              </p>
              <p className="text-gray-600 mb-4">
                אנו מכסים את כל אזור יוקנעם, כולל יוקנעם עילית, יוקנעם המושבה והסביבה. הצוות שלנו מצויד בכלים המתקדמים ביותר ומשתמש בטכנולוגיות החדישות ביותר לאיתור ותיקון בעיות אינסטלציה.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>שירות מקצועי ואמין</li>
                <li>זמינות 24/7 כולל שבתות וחגים</li>
                <li>מחירים הוגנים ושקופים</li>
                <li>אחריות מלאה על כל עבודה</li>
                <li>הגעה מהירה תוך 30 דקות</li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold text-blue-800 mb-2">למה לבחור בנו?</h3>
                <p className="text-gray-600">אנו מתחייבים למקצועיות, אמינות ושירות מעולה. כל אינסטלטור בצוות שלנו הוא בעל הסמכה ממשרד העבודה וניסיון רב בתחום.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold text-green-800 mb-2">אחריות מלאה</h3>
                <p className="text-gray-600">אנו נותנים אחריות מלאה על כל עבודה שאנו מבצעים. אם מתעוררת בעיה, אנחנו כאן לפתור אותה במהירות וביעילות.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* שירותים מיוחדים - Special Services Section */}
      <section id="special-services" className="mb-16">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">שירותי אינסטלציה מיוחדים ביוקנעם</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">🚰</div>
              <h3 className="text-xl font-bold mb-3">איתור נזילות מתקדם</h3>
              <p className="text-blue-100">שימוש במצלמות תרמיות ומכשור מתקדם לאיתור נזילות סמויות ללא הרס.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-3">שטיפת קווים</h3>
              <p className="text-blue-100">ניקוי וחיטוי מקצועי של קווי ביוב וניקוז באמצעות ציוד מתקדם.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">טיפול בבעיות מורכבות</h3>
              <p className="text-blue-100">פתרון בעיות אינסטלציה מורכבות הדורשות מומחיות מיוחדת.</p>
            </div>
          </div>
        </div>
      </section>

      {/* אזורי שירות - Service Areas Section */}
      <section id="service-areas" className="mb-16">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות ביוקנעם והסביבה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-blue-800">אזורי שירות עיקריים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  יוקנעם עילית - כל השכונות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  יוקנעם המושבה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  אזור התעשייה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  שכונות חדשות
                </li>
              </ul>
              <div className="mt-6">
                <h4 className="font-bold text-gray-800 mb-2">זמני הגעה</h4>
                <p className="text-gray-600">אנו מתחייבים להגעה תוך 30 דקות לכל נקודה ביוקנעם והסביבה.</p>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4 text-blue-800">יישובים נוספים באזור</h3>
              <div className="grid grid-cols-2 gap-4 text-gray-600">
                <div>
                  <ul className="space-y-2">
                    <li>• רמת ישי</li>
                    <li>• רמות מנשה</li>
                    <li>• אליקים</li>
                    <li>• דליה</li>
                  </ul>
                </div>
                <div>
                  <ul className="space-y-2">
                    <li>• מגידו</li>
                    <li>• משמר העמק</li>
                    <li>• הזורע</li>
                    <li>• גלעד</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* שירותים נפוצים - Common Services Section */}
      <section id="common-services" className="mb-16">
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שירותי אינסטלציה נפוצים ביוקנעם</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🚽",
                title: "פתיחת סתימות",
                description: "פתיחת סתימות מקצועית בכיורים, אסלות וביוב",
                price: "החל מ-250 ₪"
              },
              {
                icon: "💧",
                title: "תיקון נזילות",
                description: "איתור ותיקון נזילות בצנרת, ברזים ואסלות",
                price: "החל מ-200 ₪"
              },
              {
                icon: "🔧",
                title: "החלפת צנרת",
                description: "החלפת צנרת ישנה וחידוש מערכות אינסטלציה",
                price: "לפי הצעת מחיר"
              },
              {
                icon: "🛁",
                title: "התקנת כלים סניטריים",
                description: "התקנת כיורים, אסלות, ברזים ומקלחונים",
                price: "החל מ-300 ₪"
              },
              {
                icon: "☀️",
                title: "דודי שמש",
                description: "התקנה ותיקון דודי שמש וחשמל",
                price: "החל מ-400 ₪"
              },
              {
                icon: "🔍",
                title: "איתור נזילות",
                description: "איתור נזילות מקצועי עם מכשור מתקדם",
                price: "החל מ-350 ₪"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-blue-600 font-bold">{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* יתרונות - Benefits Section */}
      <section id="benefits" className="mb-16">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">למה לבחור באשף האינסטלציה ביוקנעם?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "זמינות מיידית",
                description: "זמינים 24/7 כולל שבתות וחגים, מגיעים תוך 30 דקות"
              },
              {
                icon: "💰",
                title: "מחיר הוגן",
                description: "מחירים שקופים וללא הפתעות, הצעת מחיר מראש"
              },
              {
                icon: "🛠️",
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה, שימוש בציוד מתקדם"
              },
              {
                icon: "🤝",
                title: "אמינות",
                description: "אלפי לקוחות מרוצים, המלצות חמות"
              },
              {
                icon: "📋",
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה שאנו מבצעים"
              },
              {
                icon: "🎯",
                title: "דיוק",
                description: "עבודה מדויקת ומקצועית, תוצאות מובטחות"
              }
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="text-3xl">{benefit.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* שאלות נפוצות - FAQ Section */}
      <MidPageCTA
        title='צריכים אינסטלטור ביוקנעם?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="mb-16">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            {[
              {
                question: "כמה זמן לוקח להגיע ליוקנעם?",
                answer: "אנו מתחייבים להגיע תוך 30 דקות לכל מקום ביוקנעם והסביבה."
              },
              {
                question: "האם אתם נותנים שירות גם בשבת?",
                answer: "כן, אנחנו זמינים 24/7 כולל שבתות וחגים לכל מקרה חירום."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנו נותנים אחריות מלאה על כל עבודה שאנו מבצעים."
              },
              {
                question: "איך מתבצע התשלום?",
                answer: "אנו מקבלים תשלום במזומן, כרטיסי אשראי והעברה בנקאית. המחיר נקבע מראש ושקוף לחלוטין."
              },
              {
                question: "האם אתם מטפלים גם בבעיות מורכבות?",
                answer: "כן, הצוות שלנו מנוסה ומצויד בכלים מתקדמים לטיפול בכל סוגי הבעיות, כולל בעיות מורכבות."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="font-bold text-gray-800 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* טיפים מקצועיים - Pro Tips Section */}
      <section id="pro-tips" className="mb-16">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "מניעת סתימות",
                tips: [
                  "הימנעו מהשלכת שאריות מזון לכיור",
                  "השתמשו במסנן בכיור המטבח",
                  "הימנעו מהשלכת מגבונים לאסלה",
                  "בצעו ניקוי תקופתי של סיפונים"
                ]
              },
              {
                title: "חיסכון במים",
                tips: [
                  "תקנו נזילות מיד כשהן מתגלות",
                  "התקינו חסכמים בברזים",
                  "בחרו במכשירי חשמל חסכוניים במים",
                  "השקו את הגינה בשעות הערב"
                ]
              }
            ].map((tipGroup, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">{tipGroup.title}</h3>
                <ul className="space-y-3">
                  {tipGroup.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-center gap-2">
                      <span className="text-blue-200">•</span>
                      <span className="text-blue-100">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* מדריך חירום - Emergency Guide Section */}
      <section id="emergency-guide" className="mb-16">
        <div className="bg-red-50 rounded-2xl p-6 md:p-8 shadow-lg border-2 border-red-100">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-red-500 p-3 rounded-full text-white text-2xl">🚨</div>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך חירום - מה לעשות עד הגעת האינסטלטור</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-red-600 mb-4">פיצוץ צינור</h3>
                <ol className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">1.</span>
                    <p>סגרו מיד את ברז המים הראשי של הבית</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">2.</span>
                    <p>נתקו את החשמל באזור הרטוב</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">3.</span>
                    <p>הרחיקו חפצים יקרי ערך מהאזור הרטוב</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">4.</span>
                    <p>צלמו את הנזק לצורך תיעוד</p>
                  </li>
                </ol>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-red-600 mb-4">סתימה חמורה</h3>
                <ol className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">1.</span>
                    <p>הפסיקו מיד שימוש במים</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">2.</span>
                    <p>אל תנסו להשתמש בחומרים כימיים חריפים</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">3.</span>
                    <p>פנו את האזור מחפצים</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">4.</span>
                    <p>אווררו את החדר</p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-red-600 mb-4">נזילת גז</h3>
                <ol className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">1.</span>
                    <p>סגרו מיד את ברז הגז הראשי</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">2.</span>
                    <p>פתחו חלונות ודלתות לאוורור</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">3.</span>
                    <p>אל תדליקו אור או מכשירי חשמל</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-500">4.</span>
                    <p>פנו את הבית עד להגעת איש מקצוע</p>
                  </li>
                </ol>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-xl text-white">
                <h3 className="text-xl font-bold mb-4">מספרי חירום חשובים</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="font-bold">אשף האינסטלציה - 24/7</p>
                      <p className="text-red-100">052-4516082</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">🚰</span>
                    <div>
                      <p className="font-bold">תאגיד המים יוקנעם</p>
                      <p className="text-red-100">1-800-800-151</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <p className="font-bold">חברת החשמל</p>
                      <p className="text-red-100">103</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך ירוק - Green Guide Section */}
      <section id="green-guide" className="mb-16">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="bg-green-500 p-3 rounded-full text-white text-2xl">🌱</div>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך ירוק - חיסכון וקיימות</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">💧</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">חיסכון במים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>התקנת חסכמים בכל הברזים</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>שימוש במכונות כביסה ומדיחים חסכוניים</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>איסוף מי מזגנים להשקיה</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>תיקון נזילות באופן מיידי</p>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">♻️</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">מיחזור מים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>מערכות טיהור מים אפורים</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>שימוש חוזר במי גשמים</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>מערכות השקיה חכמות</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>טיפול במים לשימוש חוזר</p>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">🌞</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">אנרגיה ירוקה</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>דודי שמש חסכוניים</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>משאבות חום</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>בידוד צנרת יעיל</p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <p>מערכות חימום מים חכמות</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-green-800 mb-4">טכנולוגיות חכמות לחיסכון</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: "🚰",
                  title: "ברזים חכמים",
                  description: "חיישני תנועה וויסות לחץ"
                },
                {
                  icon: "📱",
                  title: "בקרת צריכה",
                  description: "ניטור צריכת מים בזמן אמת"
                },
                {
                  icon: "🌡️",
                  title: "בקרת טמפרטורה",
                  description: "חימום מים חכם וחסכוני"
                },
                {
                  icon: "🔍",
                  title: "איתור נזילות",
                  description: "מערכות התראה מתקדמות"
                }
              ].map((tech, index) => (
                <div key={index} className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl mb-2">{tech.icon}</div>
                  <h4 className="font-bold text-green-800 mb-1">{tech.title}</h4>
                  <p className="text-sm text-gray-600">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* מדריך בטיחות - Safety Guide Section */}
      <section id="safety-guide" className="mb-16">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="bg-yellow-500 p-3 rounded-full text-white text-2xl">⚠️</div>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך בטיחות - שמירה על הבית והמשפחה</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-yellow-600 mb-4">בדיקות תקופתיות מומלצות</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "בדיקת צנרת",
                      frequency: "כל 6 חודשים",
                      description: "בדיקת נזילות, קורוזיה ולחץ מים"
                    },
                    {
                      title: "בדיקת דוד",
                      frequency: "כל שנה",
                      description: "בדיקת תקינות, ניקוי אבנית ובדיקת בטיחות"
                    },
                    {
                      title: "בדיקת ביוב",
                      frequency: "כל 3 חודשים",
                      description: "ניקוי מונע וצילום קווים לפי הצורך"
                    },
                    {
                      title: "בדיקת מסנני מים",
                      frequency: "כל חודש",
                      description: "ניקוי והחלפה לפי הצורך"
                    }
                  ].map((check, index) => (
                    <li key={index} className="bg-yellow-50 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-yellow-800">{check.title}</h4>
                        <span className="text-sm bg-yellow-200 px-2 py-1 rounded-full text-yellow-800">{check.frequency}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{check.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-yellow-600 mb-4">המלצות בטיחות חשובות</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: "🔥",
                      title: "מניעת כוויות",
                      tips: [
                        "הגבלת טמפרטורת המים החמים",
                        "התקנת ברזים תרמוסטטיים",
                        "בדיקת טמפרטורה לפני שימוש"
                      ]
                    },
                    {
                      icon: "⚡",
                      title: "בטיחות חשמל",
                      tips: [
                        "הארקה תקינה בחדרי רחצה",
                        "שימוש במפסקי פחת",
                        "הרחקת מכשירי חשמל ממים"
                      ]
                    },
                    {
                      icon: "🦠",
                      title: "היגיינה ובריאות",
                      tips: [
                        "ניקוי וחיטוי מיכלי מים",
                        "טיפול במניעת לגיונלה",
                        "בדיקות איכות מים תקופתיות"
                      ]
                    }
                  ].map((safety, index) => (
                    <div key={index} className="bg-yellow-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{safety.icon}</span>
                        <h4 className="font-bold text-yellow-800">{safety.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {safety.tips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="flex items-start gap-2 text-gray-600">
                            <span className="text-yellow-500">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">זכרו תמיד!</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">⚠️</span>
                    <p>במקרה חירום - קודם כל סגרו את המים!</p>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">📞</span>
                    <p>שמרו את מספר החירום שלנו: 052-4516082</p>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">✅</span>
                    <p>תחזוקה מונעת חוסכת כסף וצרות!</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* המלצות - Testimonials Section */}
      <section id="testimonials" className="mb-16">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מה הלקוחות שלנו אומרים</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "יוסי כהן",
                location: "יוקנעם עילית",
                rating: 5,
                text: "הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מחיר הוגן ושירות מעולה!"
              },
              {
                name: "מירי לוי",
                location: "יוקנעם המושבה",
                rating: 5,
                text: "אינסטלטור מקצועי ואמין. טיפל בנזילה מורכבת בצורה יסודית. ממליצה בחום!"
              },
              {
                name: "דוד שמעוני",
                location: "אזור התעשייה",
                rating: 5,
                text: "שירות מקצועי ואדיב. פתרו בעיה מורכבת שאחרים לא הצליחו לפתור. מומלץ!"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                <div className="text-sm">
                  <div className="font-bold text-gray-800">{testimonial.name}</div>
                  <div className="text-gray-500">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים ליוקנעם</h2>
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
            <Link href="/plumbing/areas/ramat-yishai" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור ברמת ישי</span>
            </Link>
            <Link href="/plumbing/areas/atlit" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בעתלית</span>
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
