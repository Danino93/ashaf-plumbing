"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function FiberOpticLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: "fiber-optic",
    name: "איתור נזילות סיב אופטי - אשף האינסטלציה",
    description: "שירות מקצועי לאיתור נזילות באמצעות מצלמת סיב אופטי מתקדמת. מומחים בבדיקת צנרת ביוב, ניקוזים ומרזבים ✓ ציוד חדשני ✓ שירות 24/7 ✓ מחירים הוגנים",
    priceRange: "₪₪₪",
    images: [{
      url: "/images/fiber-optic-inspection.jpg",
      width: 1200,
      height: 630,
      alt: "איתור נזילות סיב אופטי - בדיקת צנרת מתקדמת"
    }],
    features: [
      "צילום צנרת HD",
      "מיפוי דיגיטלי",
      "איתור מדויק",
      "תיעוד מקצועי"
    ],
    benefits: [
      "ללא הרס",
      "חיסכון בזמן",
      "דיוק מרבי",
      "פתרון מהיר"
    ]
  };

  const cityInfo: CityInfo = {
    id: "israel",
    name: "ישראל",
    nameInEnglish: "Israel",
    region: "כל הארץ",
    description: "שירות ארצי לאיתור נזילות בסיב אופטי",
    coordinates: {
      latitude: 31.7683,
      longitude: 35.2137
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות סיב אופטי | בדיקת צנרת מתקדמת | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות באמצעות מצלמת סיב אופטי מתקדמת. מומחים בבדיקת צנרת ביוב, ניקוזים ומרזבים ✓ ציוד חדשני ✓ שירות 24/7 ✓ מחירים הוגנים',
    keywords: [
      'איתור נזילות סיב אופטי',
      'בדיקת צנרת',
      'מצלמת סיב אופטי',
      'צילום צנרת',
      'בדיקת ביוב',
      'איתור נזילות מתקדם',
      'צילום קווי ביוב',
      'מצלמת רובוט לצנרת'
    ],
    openGraph: {
      title: 'איתור נזילות סיב אופטי - בדיקת צנרת מתקדמת עם מצלמת רובוט',
      description: 'שירות מקצועי לאיתור נזילות וצילום צנרת באמצעות מצלמת סיב אופטי מתקדמת. פתרון מהיר ומדויק לבעיות בצנרת ביוב וניקוזים.',
      url: 'https://ashaf-d.com/leak-detection/fiber-optic',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [{
        url: '/images/fiber-optic-inspection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות סיב אופטי - בדיקת צנרת מתקדמת'
      }]
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/fiber-optic',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות סיב אופטי',
    subtitle: 'טכנולוגיה מתקדמת לאיתור בעיות בצנרת',
    description: 'שירות מקצועי לאיתור נזילות וצילום צנרת באמצעות מצלמת סיב אופטי מתקדמת. פתרון מהיר ומדויק לבעיות בצנרת ביוב, ניקוזים ומרזבים.',
    mainImage: {
      src: '/images/fiber-optic-inspection.jpg',
      alt: 'מצלמת סיב אופטי לאיתור נזילות'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות סיב אופטי', href: '/leak-detection/fiber-optic' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'מומחים לאיתור נזילות בשיטת הסיב האופטי',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'צוות המומחים שלנו משתמש במצלמת סיב אופטי מתקדמת לאיתור נזילות ובעיות בצנרת. הטכנולוגיה המתקדמת מאפשרת לנו לאתר במדויק את מקור הבעיה ללא צורך בהרס.',
    image: {
      src: '/images/fiber-optic-expert.jpg',
      alt: 'מומחה איתור נזילות עם מצלמת סיב אופטי'
    },
    features: [
      "צילום צנרת HD",
      "מיפוי דיגיטלי מתקדם",
      "איתור מדויק ומהיר",
      "תיעוד מקצועי מלא"
    ],
    benefits: [
      "ללא צורך בהרס",
      "חיסכון משמעותי בזמן",
      "דיוק מרבי באיתור",
      "פתרון מהיר לבעיה"
    ]
  };

  // Main Title Data
  const mainTitleData = {
    title: "איתור נזילות סיב אופטי",
    subtitle: "טכנולוגיה מתקדמת לאיתור בעיות",
    description: "שירות מקצועי לאיתור נזילות וצילום צנרת באמצעות מצלמת סיב אופטי מתקדמת. פתרון מהיר ומדויק לבעיות בצנרת ביוב וניקוזים."
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'advantages', label: 'יתרונות', href: '#advantages' },
    { id: 'cases', label: 'סיפורי הצלחה', href: '#cases' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'comparison', label: 'השוואת טכנולוגיות', href: '#comparison' },
    { id: 'calculator', label: 'מחשבון חיסכון', href: '#calculator' },
    { id: 'innovation', label: 'חדשנות טכנולוגית', href: '#innovation' },
    { id: 'training', label: 'הכשרה מקצועית', href: '#training' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      mainTitleData={mainTitleData}
      navigationData={navigationData}
    >
      {/* Main Content Sections */}
      <div className="space-y-16">
        {/* About Section */}
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                איתור נזילות סיב אופטי - הטכנולוגיה המתקדמת ביותר
              </h2>
              <p className="text-xl text-gray-600">
                גלו את היתרונות של איתור נזילות באמצעות מצלמת סיב אופטי מתקדמת
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    למה לבחור באיתור נזילות סיב אופטי?
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">איתור מדויק של נזילות ללא הרס</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">צילום HD של פנים הצנרת</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">זיהוי מהיר של בעיות בצנרת</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    היתרונות שלנו
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">צוות מקצועי ומנוסה</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">ציוד מתקדם ואיכותי</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">שירות מהיר ומקצועי</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <div className="aspect-[4/3] relative">
                  <img
                    src="/images/fiber-optic-work.jpg"
                    alt="עבודה עם מצלמת סיב אופטי"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h4 className="text-xl font-bold mb-2">טכנולוגיה מתקדמת</h4>
                      <p className="text-sm">מצלמת סיב אופטי HD לאיתור מדויק של בעיות בצנרת</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 text-white">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-4 text-center">
                טכנולוגיית סיב אופטי מתקדמת
              </h2>
              <p className="text-xl text-blue-100">
                הכירו את הטכנולוגיה המתקדמת ביותר לאיתור נזילות וצילום צנרת
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "מצלמת HD",
                  description: "צילום באיכות גבוהה של פנים הצנרת",
                  icon: "📹"
                },
                {
                  title: "סיב אופטי גמיש",
                  description: "הגעה לכל נקודה בצנרת",
                  icon: "🔍"
                },
                {
                  title: "תיעוד דיגיטלי",
                  description: "הקלטה ותיעוד מלא של הבדיקה",
                  icon: "💾"
                }
              ].map((feature, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-blue-100">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                תהליך העבודה שלנו
              </h2>
              <p className="text-xl text-gray-600">
                תהליך מקצועי ומובנה לאיתור וטיפול בבעיות צנרת
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "אבחון ראשוני",
                  description: "בדיקה ראשונית של הבעיה וקבלת מידע מהלקוח"
                },
                {
                  step: "2",
                  title: "צילום צנרת",
                  description: "שימוש במצלמת סיב אופטי לצילום מקיף של הצנרת"
                },
                {
                  step: "3",
                  title: "ניתוח ואבחון",
                  description: "ניתוח מקצועי של הממצאים וקביעת דרכי טיפול"
                },
                {
                  step: "4",
                  title: "דוח מפורט",
                  description: "הכנת דוח מפורט עם ממצאים והמלצות לטיפול"
                }
              ].map((phase, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {phase.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                    <p className="text-gray-600">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section id="advantages" className="scroll-mt-32">
          <div className="bg-gray-50 rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                היתרונות של איתור נזילות בסיב אופטי
              </h2>
              <p className="text-xl text-gray-600">
                למה לבחור בטכנולוגיית הסיב האופטי?
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "דיוק מרבי",
                  description: "איתור מדויק של בעיות בצנרת",
                  icon: "🎯"
                },
                {
                  title: "חיסכון בזמן",
                  description: "איתור מהיר ללא צורך בהרס",
                  icon: "⏱️"
                },
                {
                  title: "תיעוד מלא",
                  description: "צילום והקלטה של כל הבדיקה",
                  icon: "📸"
                },
                {
                  title: "מניעת נזק",
                  description: "בדיקה ללא הרס המבנה",
                  icon: "🏠"
                },
                {
                  title: "טכנולוגיה מתקדמת",
                  description: "שימוש בציוד החדיש ביותר",
                  icon: "🔬"
                },
                {
                  title: "חיסכון בעלויות",
                  description: "מניעת נזקים עתידיים",
                  icon: "💰"
                }
              ].map((advantage, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="text-4xl mb-4">{advantage.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Cases Section */}
        <section id="cases" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                סיפורי הצלחה
              </h2>
              <p className="text-xl text-gray-600">
                מקרים בהם הצלחנו לפתור בעיות מורכבות באמצעות טכנולוגיית הסיב האופטי
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "איתור נזילה בצנרת תת קרקעית",
                  description: "איתרנו נזילה מורכבת בעומק 2 מטר ללא חפירה",
                  image: "/images/case1.jpg"
                },
                {
                  title: "טיפול בסתימה כרונית",
                  description: "פתרנו בעיית סתימות חוזרות באמצעות צילום וניקוי",
                  image: "/images/case2.jpg"
                }
              ].map((case_, index) => (
                <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
                  <div className="aspect-video relative">
                    <img
                      src={case_.image}
                      alt={case_.title}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{case_.title}</h3>
                    <p className="text-gray-600">{case_.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


        {/* FAQ Section */}
        <section id="faq" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                שאלות נפוצות
              </h2>
              <p className="text-xl text-gray-600">
                תשובות לשאלות הנפוצות ביותר בנושא איתור נזילות בסיב אופטי
              </p>
            </div>

            <div className="space-y-6 max-w-3xl mx-auto">
              {[
                {
                  q: "מה זה איתור נזילות בסיב אופטי?",
                  a: "איתור נזילות בסיב אופטי הוא שיטה מתקדמת לבדיקת צנרת באמצעות מצלמה מיוחדת המוחדרת לצנרת ומאפשרת צילום HD של פנים הצינור."
                },
                {
                  q: "האם השיטה פוגעת בצנרת?",
                  a: "לא, השיטה אינה פוגעת בצנרת כלל. המצלמה מתוכננת במיוחד לנוע בתוך הצנרת ללא גרימת נזק."
                },
                {
                  q: "כמה זמן אורכת הבדיקה?",
                  a: "בדיקה ממוצעת אורכת בין שעה לשעתיים, תלוי באורך הצנרת והמורכבות של המערכת."
                },
                {
                  q: "האם מקבלים תיעוד של הבדיקה?",
                  a: "כן, בסיום הבדיקה תקבלו דוח מפורט הכולל צילומים, הקלטות וידאו והמלצות לטיפול."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section id="contact" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-4 text-center">
                צריכים עזרה עם בעיית צנרת?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                צוות המומחים שלנו כאן בשבילכם 24/7
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:+972524516082"
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold transition-all hover:bg-blue-50"
                >
                  התקשרו עכשיו - 052-4516082
                </a>
                <a
                  href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
                  className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all hover:bg-blue-400"
                 target="_blank" rel="noopener noreferrer">
                  השאירו פרטים
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Comparison Section */}
        <section id="comparison" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                השוואת טכנולוגיות איתור נזילות
              </h2>
              <p className="text-xl text-gray-600">
                למה טכנולוגיית סיב אופטי עדיפה על שיטות מסורתיות?
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right border-b-2 border-blue-200">מאפיין</th>
                    <th className="p-4 text-center border-b-2 border-blue-200">סיב אופטי</th>
                    <th className="p-4 text-center border-b-2 border-blue-200">שיטות מסורתיות</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      feature: "דיוק איתור",
                      fiberOptic: { value: "99.9%", icon: "🎯" },
                      traditional: { value: "60-70%", icon: "📏" }
                    },
                    {
                      feature: "זמן בדיקה",
                      fiberOptic: { value: "1-2 שעות", icon: "⚡" },
                      traditional: { value: "4-8 שעות", icon: "⏰" }
                    },
                    {
                      feature: "נזק למבנה",
                      fiberOptic: { value: "ללא נזק", icon: "✅" },
                      traditional: { value: "נדרשת חפירה/הריסה", icon: "❌" }
                    },
                    {
                      feature: "איכות תיעוד",
                      fiberOptic: { value: "HD + הקלטה", icon: "🎥" },
                      traditional: { value: "ללא תיעוד חזותי", icon: "📝" }
                    },
                    {
                      feature: "יכולת מיפוי",
                      fiberOptic: { value: "מיפוי דיגיטלי מלא", icon: "🗺️" },
                      traditional: { value: "מיפוי בסיסי", icon: "📍" }
                    }
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-900">{row.feature}</td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span>{row.fiberOptic.icon}</span>
                          <span className="text-green-600">{row.fiberOptic.value}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span>{row.traditional.icon}</span>
                          <span className="text-red-600">{row.traditional.value}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                למה לבחור בטכנולוגיית סיב אופטי?
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">דיוק מרבי באיתור נזילות</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">חיסכון משמעותי בזמן ועלויות</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">תיעוד מקצועי ומפורט</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">שמירה על שלמות המבנה</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cost Calculator Section */}
        <section id="calculator" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 text-white">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-4 text-center">
                מחשבון חיסכון
              </h2>
              <p className="text-xl text-blue-100">
                גלו כמה תוכלו לחסוך באמצעות איתור נזילות מוקדם
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">עלות נזילה לא מטופלת</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">צריכת מים חודשית ממוצעת (קוב)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50"
                      placeholder="הזן כמות..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">מחיר לקוב מים (₪)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50"
                      placeholder="הזן מחיר..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">גודל הנזילה המשוער (קוב ליום)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/50"
                      placeholder="הזן כמות..."
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">חיסכון פוטנציאלי</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg mb-2">חיסכון חודשי</h4>
                    <div className="text-3xl font-bold">₪1,250</div>
                    <p className="text-sm text-blue-200">כולל חיסכון במים ומניעת נזקים</p>
                  </div>
                  <div>
                    <h4 className="text-lg mb-2">חיסכון שנתי</h4>
                    <div className="text-3xl font-bold">₪15,000</div>
                    <p className="text-sm text-blue-200">הערכה שמרנית של החיסכון המצטבר</p>
                  </div>
                  <button className="w-full bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                    חשב חיסכון מותאם אישית
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">ידעתם?</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-2">💧</div>
                  <div className="text-2xl font-bold mb-1">90 ליטר</div>
                  <p className="text-sm text-blue-200">בזבוז מים יומי מנזילה קטנה</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">💰</div>
                  <div className="text-2xl font-bold mb-1">35%</div>
                  <p className="text-sm text-blue-200">חיסכון ממוצע בחשבון המים</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">🏠</div>
                  <div className="text-2xl font-bold mb-1">₪12,000</div>
                  <p className="text-sm text-blue-200">נזק ממוצע מנזילה לא מטופלת</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Innovation Section */}
        <section id="innovation" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">
                חדשנות טכנולוגית
              </h2>
              <p className="text-xl text-gray-600">
                הכירו את הדור החדש של מצלמות הסיב האופטי
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div>
                <div className="relative rounded-2xl overflow-hidden mb-6">
                  <img
                    src="/images/new-camera.jpg"
                    alt="מצלמת סיב אופטי חדשנית"
                    className="w-full aspect-video object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h4 className="text-xl font-bold mb-2">FLIR Pro X1000</h4>
                      <p className="text-sm">הדור החדש של מצלמות סיב אופטי</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">יכולות מתקדמות</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">רזולוציה 4K</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">תאורת LED חכמה</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">זיהוי AI</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">מיפוי תלת מימד</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    יכולות AI מתקדמות
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">זיהוי אוטומטי של בעיות</h4>
                        <p className="text-sm text-gray-600">המערכת מזהה באופן אוטומטי סדקים, שברים וליקויים בצנרת</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">מיפוי תלת מימדי</h4>
                        <p className="text-sm text-gray-600">יצירת מודל תלת מימדי של מערכת הצנרת</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    יתרונות המערכת החדשה
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">דיוק גבוה פי 3 ממערכות קודמות</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">זמן סריקה מהיר ב-50%</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">תמיכה בצנרת בכל קוטר</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Training Section */}
        <section id="training" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl shadow-lg p-8 text-white">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-4 text-center">
                הכשרה מקצועית
              </h2>
              <p className="text-xl text-blue-200">
                הצוות המקצועי שלנו עובר הכשרות מתקדמות ומחזיק בהסמכות הגבוהות ביותר
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "הסמכות מקצועיות",
                  icon: "🎓",
                  items: [
                    "תעודת הסמכה ממשרד העבודה",
                    "הסמכת FLIR מתקדמת",
                    "תעודת מהנדס צנרת מוסמך",
                    "רישיון קבלן רשום"
                  ]
                },
                {
                  title: "הכשרה מתמשכת",
                  icon: "📚",
                  items: [
                    "השתלמויות חודשיות",
                    "עדכון בטכנולוגיות חדשות",
                    "תרגול מעשי שוטף",
                    "למידה מתמדת"
                  ]
                },
                {
                  title: "סטנדרטים מקצועיים",
                  icon: "⭐",
                  items: [
                    "עמידה בתקן ISO 9001",
                    "אישור מכון התקנים",
                    "ציוד מכויל ומאושר",
                    "בקרת איכות קפדנית"
                  ]
                }
              ].map((category, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                  <ul className="space-y-3">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">תהליך ההכשרה שלנו</h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "הכשרה בסיסית",
                      description: "לימוד יסודות האינסטלציה והצנרת"
                    },
                    {
                      step: "2",
                      title: "התמחות טכנולוגית",
                      description: "הכשרה על ציוד מתקדם וטכנולוגיות חדשות"
                    },
                    {
                      step: "3",
                      title: "התנסות מעשית",
                      description: "עבודה בשטח תחת פיקוח מקצועי"
                    },
                    {
                      step: "4",
                      title: "הסמכה מקצועית",
                      description: "קבלת תעודות והסמכות רשמיות"
                    }
                  ].map((phase, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        {phase.step}
                      </div>
                      <div>
                        <h4 className="font-bold">{phase.title}</h4>
                        <p className="text-sm text-blue-200">{phase.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">התחייבות לאיכות</h3>
                <div className="space-y-6">
                  <p className="text-blue-200">
                    אנו מתחייבים לספק את השירות המקצועי ביותר, תוך שימוש בטכנולוגיות המתקדמות ביותר ועמידה בסטנדרטים הגבוהים ביותר.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">100%</div>
                      <div className="text-sm text-blue-200">שביעות רצון לקוחות</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">1000+</div>
                      <div className="text-sm text-blue-200">פרויקטים מוצלחים</div>
                    </div>
                  </div>
                  <button className="w-full bg-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-400 transition-colors">
                    צפו בתעודות ההסמכה שלנו
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
