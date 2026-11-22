"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function BlockagesPage() {
  // נתוני SEO
  const seoData = {
    title: "פתיחת סתימות 24/7 | שירות מקצועי ומהיר | אשף האינסטלציה",
    description: "שירות מקצועי לפתיחת סתימות בכל הארץ ⭐ זמינות 24/7 ⭐ מחירים הוגנים ⭐ צוות מקצועי ומנוסה ⭐ פתרון מהיר לכל סוגי הסתימות ⭐ התחייבות לתוצאות",
    keywords: ["פתיחת סתימות", "שירותי אינסטלציה", "פתיחת סתימות מקצועי", "אינסטלטור מומחה", "פתיחת סתימות ביוב", "שאיבת ביוב", "פתיחת סתימות בכיור", "פתיחת סתימה באמבטיה"],
    openGraph: {
      title: "שירות מקצועי לפתיחת סתימות 24/7 | אשף האינסטלציה",
      url: "https://ashaf-d.com/plumbing/blockages",
      description: "שירות מקצועי ומהיר לפתיחת סתימות בכל מקום בבית. צוות מומחים זמין 24/7 לטיפול בכל סוגי הסתימות. התקשרו עכשיו!",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/blockages-hero.jpg",
          width: 1200,
          height: 630,
          alt: "שירות פתיחת סתימות מקצועי"
        }
      ]
    }
  };

  const serviceInfo = {
    id: 'blockages',
    name: 'פתיחת סתימות',
    description: 'שירות מקצועי לפתיחת סתימות בכל הארץ, זמין 24/7 עם צוות מומחים מנוסה. אנו מטפלים בכל סוגי הסתימות בבית ובעסק, כולל סתימות בכיור, באמבטיה, בשירותים ובביוב.',
    shortDescription: 'שירות מקצועי לפתיחת סתימות בכל הארץ עם זמינות 24/7',
    features: [
      'זמינות 24/7 לקריאות חירום',
      'צוות מקצועי ומנוסה',
      'ציוד מתקדם לאיתור ופתיחת סתימות',
      'הגעה תוך 30 דקות',
      'שירות בפריסה ארצית'
    ],
    benefits: [
      'פתרון מהיר ויסודי',
      'מחירים הוגנים ושקופים',
      'אחריות על כל עבודה',
      'שירות אדיב ומקצועי',
      'ללא נזק לצנרת'
    ],
    priceRange: {
      min: 200,
      max: 1000,
      currency: 'ILS'
    },
    images: [
      {
        url: '/images/blockages-hero.jpg',
        width: 1200,
        height: 800,
        alt: 'שירות פתיחת סתימות מקצועי'
      }
    ],
    equipment: [
      'מצלמת אינסטלציה HD',
      'מכשיר לחץ מים מתקדם',
      'קפיץ אינסטלציה מקצועי',
      'ציוד אבחון דיגיטלי'
    ],
    relatedServices: ['ביוב', 'אינסטלציה כללית']
  };

  const cityInfo = {
    id: 'haifa',
    name: 'חיפה',
    nameInEnglish: 'Haifa',
    description: 'שירותי אינסטלציה מקצועיים בחיפה והסביבה',
    coordinates: {
      lat: 32.794044,
      lng: 34.989571
    },
    neighborhoods: [
      'הדר',
      'כרמל',
      'נווה שאנן',
      'קריית חיים',
      'קריית שמואל'
    ]
  };

  // נתוני Hero
  const heroData = {
    title: "שירות מקצועי לפתיחת סתימות",
    subtitle: "זמינות 24/7 בכל הארץ",
    description: "צוות המומחים שלנו מגיע אליכם תוך 30 דקות עם הציוד המתקדם ביותר לטיפול בכל סוגי הסתימות",
    mainImage: {
      src: "/images/blockages-hero.jpg",
      alt: "שירות פתיחת סתימות מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "פתיחת סתימות", href: "/plumbing/blockages" }
    ]
  };

  // נתוני Expert
  const expertData = {
    title: "המומחים לפתיחת סתימות",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מצויד בידע, ניסיון וטכנולוגיה מתקדמת לטיפול בכל סוגי הסתימות",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה בעבודה"
    },
    features: [
      "צוות מוסמך ומנוסה עם הכשרה מתקדמת",
      "שימוש בציוד החדיש ביותר לאיתור ופתיחת סתימות",
      "אחריות מלאה על כל עבודה",
      "זמינות 24/7 לקריאות חירום",
      "הגעה מהירה תוך 30 דקות"
    ],
    benefits: [
      "פתרון מהיר ויסודי לכל סוגי הסתימות",
      "מחירים הוגנים ושקופים ללא הפתעות",
      "שירות אדיב ומקצועי",
      "חיסכון בזמן וכסף",
      "מניעת נזקים עתידיים"
    ]
  };

  // נתוני ניווט
  const navigationData = [
    { id: "about", label: "אודות השירות", href: "#about" },
    { id: "prevention", label: "מדריך מניעה", href: "#prevention" },
    { id: "emergency-vs-routine", label: "חירום ושגרה", href: "#emergency-vs-routine" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "technologies", label: "טכנולוגיות", href: "#technologies" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "pricing", label: "מחירון", href: "#pricing" },
    { id: "areas", label: "אזורי שירות", href: "#areas" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "testimonials", label: "המלצות", href: "#testimonials" },
    { id: "innovation", label: "חדשנות", href: "#innovation" },
    { id: "price-comparison", label: "השוואת מחירים", href: "#price-comparison" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // נתוני כותרת ראשית
  const mainTitleData = {
    title: "פתיחת סתימות מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי לפתיחת סתימות בכל מקום בבית, כולל מטבח, שירותים, אמבטיה וביוב. הצוות שלנו זמין 24/7 לכל קריאה."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן הדף יוכנס כאן */}
      <div className="space-y-12 md:space-y-24">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שירות פתיחת סתימות מקצועי</h2>
          <div className="prose prose-lg max-w-none">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-4">15 שנות ניסיון בתחום</h3>
              <p className="text-gray-700">
                אנחנו מתמחים בפתיחת סתימות בכל חלקי הבית והעסק, עם צוות מקצועי ומיומן בעל ניסיון של למעלה מ-15 שנה. אלפי לקוחות מרוצים נהנים משירות אמין, מהיר ומקצועי.
              </p>
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-4">מומחיות בכל סוגי הסתימות</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-blue-600 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <span className="font-bold">סתימות בכיור המטבח</span>
                    <p className="text-gray-600">טיפול בסתימות שומן, שאריות מזון ולכלוך שהצטבר</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-blue-600 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <span className="font-bold">סתימות בשירותים</span>
                    <p className="text-gray-600">פתרון מהיר לסתימות בשירותים וביוב עם ציוד מתקדם</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ציוד וטכנולוגיה */}
        <div>
          <div className="bg-blue-50 p-6 rounded-xl mb-6">
            <h3 className="text-2xl font-bold mb-4">ציוד מקצועי מתקדם</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg ml-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">מצלמת אינסטלציה HD</h4>
                  <p className="text-gray-600">איתור מדויק של מיקום הסתימה ומצב הצנרת</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg ml-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">מכשיר לחץ מים מתקדם</h4>
                  <p className="text-gray-600">פתיחת סתימות קשות ללא נזק לצנרת</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg ml-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">ציוד אבחון דיגיטלי</h4>
                  <p className="text-gray-600">זיהוי מדויק של סוג הסתימה והטיפול הנדרש</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">יתרונות השירות שלנו</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 text-green-600 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>זמינות 24/7</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-green-600 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>אחריות מלאה</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-green-600 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>מחירים הוגנים</span>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-green-600 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>שירות מהיר</span>
              </div>
            </div>
          </div>
        </div>

        {/* קישורים לעמודי הסתימות לפי מקום — עד עכשיו רק /sitemap קישר אליהם */}
        <section id="blockage-types" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">פתיחת סתימות לפי מקום הסתימה</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { href: '/plumbing/blockages/sink', title: 'סתימה בכיור', text: 'כיור מטבח או אמבטיה שמתנקז לאט או לא מתנקז בכלל.' },
              { href: '/plumbing/blockages/toilet', title: 'סתימה באסלה', text: 'אסלה שעולה או לא מורידה מים כמו שצריך.' },
              { href: '/plumbing/blockages/shower', title: 'סתימה במקלחת', text: 'מים שעומדים ברצפת המקלחת, בדרך כלל משיער וסבון.' },
              { href: '/plumbing/blockages/bath', title: 'סתימה באמבטיה', text: 'ניקוז איטי באמבטיה וריח מהסיפון.' },
              { href: '/plumbing/blockages/sewage', title: 'סתימת ביוב', text: 'סתימה בקו הביוב או בשוחה — כמה נקודות בבית נסתמות יחד.' },
              { href: '/plumbing/blockages/blockage-roots', title: 'סתימת שורשים', text: 'שורשי עצים שחדרו לצנרת הביוב בחצר.' },
            ].map((item) => (
              <a key={item.href} href={item.href} className="block rounded-xl border border-blue-100 bg-blue-50 p-5 hover:border-blue-300 hover:bg-white transition-colors">
                <h3 className="text-xl font-bold text-blue-900">{item.title}</h3>
                <p className="mt-2 text-gray-700">{item.text}</p>
              </a>
            ))}
          </div>
        </section>

        {/* סקשן חדש: מדריך מניעה */}
        <section id="prevention" className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך למניעת סתימות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  הרגלים נכונים למניעת סתימות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>התקנת מסנן בכיור המטבח למניעת חדירת שאריות מזון</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>הימנעות מהשלכת שמנים ושומנים לכיור</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ניקוי שוטף של שיער ממסנני האמבטיה והמקלחת</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שימוש בנייר טואלט מתכלה בשירותים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  תחזוקה שוטפת מומלצת
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ניקוי חודשי של סיפונים בכיורים</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שטיפה שבועית במים חמים</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת תקינות אטמים וברזים</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  מוצרים מומלצים למניעה
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מסנני נירוסטה איכותיים לכיורים</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מלכודות שומן למטבח</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>חומרי ניקוי ידידותיים לצנרת</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  סימני אזהרה לסתימה מתפתחת
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>ניקוז איטי של מים</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>ריחות רעים מהכיור</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>רעשי בעבוע מהצנרת</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חירום vs שגרה */}
        <section id="emergency-vs-routine" className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">טיפול בסתימות: חירום מול שגרה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* חירום */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="bg-red-100 p-3 rounded-lg ml-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">מצבי חירום</h3>
                  <p className="text-gray-600">טיפול מיידי בסתימות דחופות</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-red-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h4 className="font-bold mb-1">הצפה פעילה</h4>
                    <p className="text-sm text-gray-600">טיפול מיידי במקרי הצפה עם סכנת נזק לרכוש</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-red-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h4 className="font-bold mb-1">גלישת ביוב</h4>
                    <p className="text-sm text-gray-600">טיפול דחוף במקרי גלישת ביוב מסוכנת</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-red-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h4 className="font-bold mb-1">סתימה מלאה</h4>
                    <p className="text-sm text-gray-600">טיפול מהיר בסתימות שמשביתות את המערכת</p>
                  </div>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-red-50 rounded-lg">
                <h4 className="font-bold text-red-700 mb-2">זמן תגובה בחירום:</h4>
                <p className="text-red-600">הגעה תוך 30 דקות 24/7</p>
              </div>
            </div>

            {/* שגרה */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="bg-green-100 p-3 rounded-lg ml-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">טיפול שגרתי</h3>
                  <p className="text-gray-600">תחזוקה מונעת ופתרון בעיות שוטפות</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <h4 className="font-bold mb-1">ניקוי תקופתי</h4>
                    <p className="text-sm text-gray-600">ניקוי מונע של צנרת למניעת סתימות</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <h4 className="font-bold mb-1">בדיקות תקופתיות</h4>
                    <p className="text-sm text-gray-600">בדיקת מערכת הניקוז והביוב</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <h4 className="font-bold mb-1">טיפול מונע</h4>
                    <p className="text-sm text-gray-600">התקנת אביזרי מניעה ומסננים</p>
                  </div>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <h4 className="font-bold text-green-700 mb-2">יתרונות הטיפול השגרתי:</h4>
                <p className="text-green-600">חיסכון בעלויות ומניעת נזקים עתידיים</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">תקנים ותקנות באינסטלציה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* תקנים */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-yellow-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">תקנים ישראליים</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תקן 1205 - מערכות שרברבות</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תקן 349 - צנרת פלסטיק</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תקן 958 - מערכות ביוב</span>
                </li>
              </ul>
            </div>

            {/* רישוי */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-yellow-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">רישוי והסמכות</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רישיון משרד העבודה</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>הסמכת שרברב מוסמך</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אישור עבודה בגובה</span>
                </li>
              </ul>
            </div>

            {/* בטיחות */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-yellow-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">תקנות בטיחות</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ציוד מגן אישי תקני</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>נהלי בטיחות בעבודה</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>הוראות חירום ובטיחות</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת טכנולוגיות */}
        <section id="technologies" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">טכנולוגיות מתקדמות לפתיחת סתימות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">קפיץ אינסטלציה מקצועי</h3>
              <div className="space-y-4">
                <p className="text-gray-600">פתרון יעיל לסתימות קלות עד בינוניות</p>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">יתרונות:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      פתרון מהיר
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      עלות נמוכה
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">לחץ מים מתקדם</h3>
              <div className="space-y-4">
                <p className="text-gray-600">טכנולוגיה חדישה לפתיחת סתימות קשות</p>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">יתרונות:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      יעילות גבוהה
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      ללא נזק לצנרת
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">מצלמת אינסטלציה</h3>
              <div className="space-y-4">
                <p className="text-gray-600">איתור מדויק של מיקום הסתימה</p>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">יתרונות:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      אבחון מדויק
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      חיסכון בזמן
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: יתרונות השירות */}
        <section className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">זמינות 24/7</h3>
              <p>זמינים עבורכם בכל שעה, כולל שבתות וחגים</p>
            </div>
            {/* המשך היתרונות... */}
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">תהליך העבודה שלנו</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative">
              <div className="bg-blue-100 p-6 rounded-xl">
                <div className="text-blue-600 text-2xl font-bold mb-2">1</div>
                <h3 className="font-bold mb-2">יצירת קשר</h3>
                <p>התקשרו אלינו ותארו את הבעיה</p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 w-full h-1 bg-blue-200"></div>
            </div>
            {/* המשך שלבי העבודה... */}
          </div>
        </section>

        {/* סקשן 4: מחירון */}
        <section id="pricing" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מחירון שירותים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">פתיחת סתימה בסיסית</h3>
              <div className="text-3xl font-bold text-blue-600 mb-4">החל מ-199 ₪</div>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  פתיחת סתימה בכיור
                </li>
                {/* המשך פריטי המחירון... */}
              </ul>
            </div>
            {/* המשך חבילות מחירים... */}
          </div>
        </section>

        {/* סקשן 5: אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אזורי שירות</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold mb-4">אזור חיפה והקריות</h3>
              <ul className="space-y-2">
                <li>חיפה</li>
                <li>קרית ביאליק</li>
                <li>קרית מוצקין</li>
                <li>קרית ים</li>
                <li>קרית אתא</li>
              </ul>
            </div>
            {/* המשך אזורי שירות... */}
          </div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="צריכים אינסטלטור מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
          variant="dark"
        />

        <section id="faq" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שאלות נפוצות</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-2">כמה זמן לוקח לפתוח סתימה?</h3>
              <p>ברוב המקרים, פתיחת סתימה אורכת בין 30-60 דקות, תלוי בחומרת הסתימה ומיקומה.</p>
            </div>
            {/* המשך שאלות נפוצות... */}
          </div>
        </section>

        {/* סקשן 7: המלצות */}
        <section id="testimonials" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">לקוחות ממליצים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2">5/5</div>
              </div>
              <p className="mb-4">"שירות מעולה ומקצועי. הגיעו תוך 20 דקות ופתרו את הבעיה במהירות."</p>
              <div className="font-bold">- דני כהן, חיפה</div>
            </div>
            {/* המשך המלצות... */}
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">צרו קשר עכשיו</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xl mb-4">זמינים 24/7 לכל קריאה</p>
              <div className="flex items-center mb-4">
                <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+972524516082" className="text-2xl font-bold">052-4516082</a>
              </div>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4">
                <input type="text" placeholder="שם מלא" className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70" />
                <input type="tel" placeholder="טלפון" className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70" />
                <textarea placeholder="תיאור הבעיה" className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 h-32"></textarea>
                <button type="submit" className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-50 transition-colors">
                  שליחה
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חדשנות */}
        <section id="innovation" className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">חדשנות בפתיחת סתימות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* טכנולוגיות חדשניות */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 p-3 rounded-lg ml-4">
                    <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">מצלמות תרמיות</h3>
                    <p className="text-gray-600">איתור נזילות ובעיות נסתרות</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זיהוי מדויק של מיקום הבעיה</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>חיסכון בזמן ועלויות תיקון</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 p-3 rounded-lg ml-4">
                    <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">רובוטים חכמים</h3>
                    <p className="text-gray-600">ניקוי צנרת אוטומטי</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ניקוי יסודי של הצנרת</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>גישה למקומות קשים להגעה</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* מערכות חכמות */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 p-3 rounded-lg ml-4">
                    <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">מערכת ניטור חכמה</h3>
                    <p className="text-gray-600">התראות מוקדם על בעיות</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זיהוי מוקדם של סתימות</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מניעת נזקים עתידיים</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md transform hover:scale-105 transition-transform">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 p-3 rounded-lg ml-4">
                    <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">טכנולוגיית אולטרה-סאונד</h3>
                    <p className="text-gray-600">פירוק סתימות ללא כימיקלים</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>פתרון ידידותי לסביבה</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-indigo-500 ml-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>יעיל במיוחד לסתימות קשות</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים */}
        <section id="price-comparison" className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">השוואת מחירי שירות</h2>
          
          {/* טבלת השוואת מחירים */}
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-md">
              <thead>
                <tr className="bg-emerald-600 text-white">
                  <th className="p-4 text-right">סוג השירות</th>
                  <th className="p-4 text-center">מחיר בסיסי</th>
                  <th className="p-4 text-center">מחיר ממוצע בשוק</th>
                  <th className="p-4 text-center">המחיר שלנו</th>
                  <th className="p-4 text-center">חיסכון</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-bold">פתיחת סתימה בסיסית</td>
                  <td className="p-4 text-center">250 ₪</td>
                  <td className="p-4 text-center">350 ₪</td>
                  <td className="p-4 text-center text-emerald-600 font-bold">199 ₪</td>
                  <td className="p-4 text-center text-emerald-600">עד 43%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-bold">פתיחת סתימה באמבטיה</td>
                  <td className="p-4 text-center">300 ₪</td>
                  <td className="p-4 text-center">400 ₪</td>
                  <td className="p-4 text-center text-emerald-600 font-bold">249 ₪</td>
                  <td className="p-4 text-center text-emerald-600">עד 38%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-bold">פתיחת סתימה בשירותים</td>
                  <td className="p-4 text-center">350 ₪</td>
                  <td className="p-4 text-center">450 ₪</td>
                  <td className="p-4 text-center text-emerald-600 font-bold">299 ₪</td>
                  <td className="p-4 text-center text-emerald-600">עד 34%</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">טיפול בביוב מרכזי</td>
                  <td className="p-4 text-center">600 ₪</td>
                  <td className="p-4 text-center">800 ₪</td>
                  <td className="p-4 text-center text-emerald-600 font-bold">499 ₪</td>
                  <td className="p-4 text-center text-emerald-600">עד 38%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* יתרונות המחירים */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-emerald-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">מחירים שקופים</h3>
              <p className="text-gray-600">מחירון ברור וללא הפתעות. המחיר שנקבע הוא המחיר שתשלמו.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-emerald-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">התחייבות למחיר</h3>
              <p className="text-gray-600">אנחנו מתחייבים למחיר שסוכם מראש, ללא תוספות נסתרות.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-emerald-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">תשלום נוח</h3>
              <p className="text-gray-600">אפשרויות תשלום מגוונות ופריסת תשלומים ללא ריבית.</p>
            </div>
          </div>
        </section>

        {/* המשך הסקשנים הקיימים... */}
      </div>
    </PlumberLayout>
  );
}
