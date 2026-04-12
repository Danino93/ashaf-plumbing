"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function LiquidityCertifiedPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'certified-leak-detector',
    name: 'מאתר נזילות מוסמך',
    description: 'שירות מקצועי לאיתור נזילות על ידי מאתר מוסמך עם הסמכה רשמית ו-20 שנות ניסיון',
    priceRange: '₪₪₪',
    images: [
      {
        url: '/images/certified-leak-detector.jpg',
        width: 1200,
        height: 800,
        alt: 'מאתר נזילות מוסמך בעבודה'
      }
    ],
    features: [
      'איתור נזילות מקצועי ומוסמך',
      'שימוש בציוד מתקדם',
      'הסמכה רשמית ממשרד העבודה'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזקי רטיבות',
      'שירות מקצועי ואמין'
    ]
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'israel',
    name: 'ישראל',
    nameInEnglish: 'Israel',
    region: 'כל הארץ',
    description: 'שירות איתור נזילות מקצועי בפריסה ארצית. צוות מומחים זמין 24/7 בכל רחבי הארץ.',
    coordinates: {
      latitude: 31.0461,
      longitude: 34.8516
    }
  };

  // SEO Data
  const seoData = {
    title: 'מאתר נזילות מוסמך | מומחה לאיתור נזילות מים | אשף האינסטלציה',
    description: 'מאתר נזילות מוסמך עם 20 שנות ניסיון ✓ איתור נזילות מקצועי עם ציוד מתקדם ✓ מומחה מוסמך לאיתור נזילות מים ✓ הגעה תוך 30 דקות ✓ שירות 24/7',
    keywords: [
      'מאתר נזילות מוסמך',
      'מאתר נזילות מקצועי',
      'מומחה לאיתור נזילות',
      'איתור נזילות מים מוסמך',
      'בדיקת נזילות מוסמכת',
      'מאתר נזילות מים'
    ],
    openGraph: {
      title: 'מאתר נזילות מוסמך - מומחה מקצועי לאיתור נזילות | אשף האינסטלציה',
      description: 'שירות מקצועי לאיתור נזילות על ידי מאתר נזילות מוסמך. שימוש בטכנולוגיה מתקדמת, מצלמה תרמית וציוד מקצועי. הגעה מהירה לכל אזור בצפון והמרכז.',
      url: 'https://ashaf-d.com/leak-detection/Liquidity-certified',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      image: {
        url: '/images/certified-leak-detector.jpg',
        width: 1200,
        height: 630,
        alt: 'מאתר נזילות מוסמך בעבודה'
      }
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/Liquidity-certified',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Main Title Data
  const mainTitleData = {
    title: 'מאתר נזילות מוסמך',
    subtitle: 'מומחה מקצועי לאיתור נזילות',
    description: 'שירות מקצועי ומוסמך לאיתור נזילות מים עם ציוד מתקדם וניסיון של 20 שנה'
  };

  // Expert Section Data
  const expertData = {
    title: 'למה לבחור במאתר נזילות מוסמך?',
    subtitle: 'המומחים המובילים בתחום',
    description: 'צוות המומחים שלנו מורכב ממאתרי נזילות מוסמכים עם הסמכות רשמיות וניסיון עשיר בתחום. אנו משתמשים בטכנולוגיה המתקדמת ביותר לאיתור מדויק של נזילות.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מאתר נזילות מוסמך עם ציוד מתקדם'
    },
    features: [
      'הסמכה רשמית ממשרד העבודה',
      'ציוד מתקדם לאיתור מדויק',
      '20 שנות ניסיון בתחום'
    ],
    benefits: [
      'איתור מדויק ללא הרס',
      'חיסכון משמעותי בעלויות',
      'שירות מקצועי ואמין'
    ]
  };

  // Hero Section Data
  const heroData = {
    title: 'מאתר נזילות מוסמך',
    subtitle: 'מומחה מקצועי לאיתור נזילות',
    description: 'שירות מקצועי ומוסמך לאיתור נזילות מים עם ציוד מתקדם וניסיון של 20 שנה. הגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה.',
    mainImage: {
      src: '/images/certified-leak-detector.jpg',
      alt: 'מאתר נזילות מוסמך בעבודה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'מאתר נזילות מוסמך', href: '/leak-detection/Liquidity-certified' }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות', href: '#about' },
    { id: 'certification', label: 'הסמכות', href: '#certification' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'mobile-lab', label: 'מעבדה ניידת', href: '#mobile-lab' },
    { id: 'leak-guide', label: 'מדריך נזילות', href: '#leak-guide' },
    { id: 'methods-comparison', label: 'השוואת שיטות', href: '#methods-comparison' },
    { id: 'certifications-specializations', label: 'הסמכות והתמחויות', href: '#certifications-specializations' },
    { id: 'environmental', label: 'אחריות סביבתית', href: '#environmental' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* Main Content Sections */}
      <div className="space-y-16">
        {/* About Section */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מאתר נזילות מוסמך - המומחה שלך לאיתור נזילות
            </h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed">
                כמאתר נזילות מוסמך עם למעלה מ-20 שנות ניסיון, אני מספק שירות מקצועי ואמין לאיתור נזילות בכל רחבי הארץ. 
                השילוב של הסמכה רשמית, ניסיון עשיר וציוד מתקדם מאפשר לי לאתר נזילות במהירות ובדיוק מרבי.
              </p>
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">יתרונות העבודה עם מאתר מוסמך:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>הסמכה רשמית ממשרד העבודה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ציוד מתקדם לאיתור מדויק</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>20 שנות ניסיון בתחום</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">התמחויות מיוחדות:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור נזילות מורכבות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקות מקיפות ללא הרס</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>פתרונות מותאמים אישית</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certification Section */}
        <section id="certification" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              הסמכות ותעודות
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "הסמכת משרד העבודה",
                  icon: "🏆",
                  description: "תעודת הסמכה רשמית לאיתור נזילות"
                },
                {
                  title: "תקן ISO 9001",
                  icon: "📜",
                  description: "עמידה בתקני איכות בינלאומיים"
                },
                {
                  title: "רישיון קבלן רשום",
                  icon: "⭐",
                  description: "קבלן רשום במשרד השיכון"
                }
              ].map((cert, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <div className="text-4xl mb-4">{cert.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                  <p className="text-blue-100">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              הטכנולוגיה המתקדמת ביותר לאיתור נזילות
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "מצלמה תרמית FLIR",
                  description: "איתור מדויק של נזילות סמויות",
                  features: [
                    "רזולוציה גבוהה",
                    "דיוק של 0.05°C",
                    "זיהוי נזילות בקירות"
                  ]
                },
                {
                  title: "מערכת גז חנקן",
                  description: "איתור נזילות בצנרת",
                  features: [
                    "בדיקה ללא הרס",
                    "איתור מדויק",
                    "מתאים לכל סוגי הצנרת"
                  ]
                }
              ].map((tech, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tech.title}</h3>
                  <p className="text-gray-600 mb-4">{tech.description}</p>
                  <ul className="space-y-2">
                    {tech.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              תהליך העבודה המקצועי שלנו
            </h2>
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "אבחון ראשוני",
                  description: "בדיקה מקיפה של האזור החשוד"
                },
                {
                  step: "2",
                  title: "סריקה תרמית",
                  description: "שימוש במצלמה תרמית לאיתור מדויק"
                },
                {
                  step: "3",
                  title: "בדיקות מתקדמות",
                  description: "שימוש בציוד מתקדם לאימות"
                },
                {
                  step: "4",
                  title: "דוח מפורט",
                  description: "הכנת דוח מקיף עם המלצות"
                }
              ].map((step, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile Lab Section */}
        <section id="mobile-lab" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              המעבדה הניידת המתקדמת שלנו
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-800/20" />
                <Image
                  src="/images/mobile-lab.jpg"
                  alt="המעבדה הניידת שלנו"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">ציוד מתקדם</h3>
                  <ul className="space-y-3">
                    {[
                      "מצלמה תרמית FLIR E96",
                      "מערכת גז חנקן מתקדמת",
                      "מכשיר אולטרסאונד",
                      "ציוד מעבדה נייד"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות המעבדה הניידת</h3>
                  <ul className="space-y-3">
                    {[
                      "הגעה מהירה לכל מקום",
                      "כל הציוד הנדרש במקום אחד",
                      "בדיקות מעבדה בשטח",
                      "פתרונות מיידיים"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Leak Guide Section */}
        <section id="leak-guide" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              המדריך האינטראקטיבי לאיתור נזילות
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg bg-white p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">נקודות חמות לנזילות</h3>
                <div className="relative h-full">
                  <Image
                    src="/images/house-diagram.jpg"
                    alt="תרשים בית עם נקודות נזילה"
                    fill
                    className="object-contain"
                  />
                  {/* Interactive Hotspots */}
                  {[
                    { top: "20%", left: "30%", label: "גג" },
                    { top: "40%", left: "60%", label: "קירות" },
                    { top: "70%", left: "40%", label: "רצפה" }
                  ].map((spot, index) => (
                    <div
                      key={index}
                      className="absolute w-4 h-4 bg-red-500 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-150 transition-transform"
                      style={{ top: spot.top, left: spot.left }}
                    >
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-sm">
                        {spot.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">צ'קליסט לבדיקה עצמית</h3>
                  <ul className="space-y-3">
                    {[
                      "בדיקת מד מים",
                      "סימני רטיבות בקירות",
                      "ריח עובש",
                      "ירידה בלחץ המים"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <input type="checkbox" className="w-5 h-5 rounded text-blue-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים למניעה</h3>
                  <ul className="space-y-3">
                    {[
                      "בדיקה תקופתית של צנרת",
                      "תחזוקה שוטפת",
                      "איטום מונע",
                      "ניטור צריכת מים"
                    ].map((tip, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Methods Comparison Section */}
        <section id="methods-comparison" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              השוואת שיטות איתור נזילות
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right">שיטה</th>
                    <th className="p-4">דיוק</th>
                    <th className="p-4">זמן</th>
                    <th className="p-4">יתרונות</th>
                    <th className="p-4">מתי להשתמש</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      method: "מצלמה תרמית",
                      accuracy: "גבוה מאוד",
                      time: "מהיר",
                      advantages: "איתור ללא הרס",
                      whenToUse: "נזילות בקירות ותקרות"
                    },
                    {
                      method: "גז חנקן",
                      accuracy: "גבוה",
                      time: "בינוני",
                      advantages: "איתור מדויק",
                      whenToUse: "נזילות בצנרת תת קרקעית"
                    },
                    {
                      method: "אולטרסאונד",
                      accuracy: "בינוני-גבוה",
                      time: "מהיר",
                      advantages: "זיהוי רעשי נזילה",
                      whenToUse: "נזילות בצנרת גלויה"
                    }
                  ].map((row, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="p-4 font-bold">{row.method}</td>
                      <td className="p-4">{row.accuracy}</td>
                      <td className="p-4">{row.time}</td>
                      <td className="p-4">{row.advantages}</td>
                      <td className="p-4">{row.whenToUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Certifications and Specializations Section */}
        <section id="certifications-specializations" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              הסמכות והתמחויות מקצועיות
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">הסמכות רשמיות</h3>
                  <ul className="space-y-3">
                    {[
                      "תעודת מאתר נזילות מוסמך",
                      "הסמכת משרד העבודה",
                      "תקן ISO 9001",
                      "רישיון קבלן רשום"
                    ].map((cert, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">התמחויות מיוחדות</h3>
                  <ul className="space-y-3">
                    {[
                      "איתור נזילות מורכבות",
                      "צילום תרמי מתקדם",
                      "בדיקות לחץ מקצועיות",
                      "איתור נזילות תת קרקעי"
                    ].map((spec, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">ציר זמן מקצועי</h3>
                  <div className="space-y-4">
                    {[
                      { year: "2003", event: "תחילת העבודה בתחום" },
                      { year: "2008", event: "קבלת הסמכה ראשונה" },
                      { year: "2015", event: "הקמת המעבדה הניידת" },
                      { year: "2023", event: "שדרוג לציוד מתקדם" }
                    ].map((milestone, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="bg-white/20 px-2 py-1 rounded">
                          {milestone.year}
                        </div>
                        <div>{milestone.event}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">חברות באיגודים מקצועיים</h3>
                  <ul className="space-y-3">
                    {[
                      "איגוד מאתרי הנזילות הישראלי",
                      "התאחדות הקבלנים",
                      "פורום מומחי אינסטלציה",
                      "ארגון המהנדסים והאדריכלים"
                    ].map((org, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {org}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Environmental Responsibility Section */}
        <section id="environmental" className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              אחריות סביבתית וחברתית
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">חיסכון במים</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-3xl">💧</span>
                      </div>
                      <div>
                        <div className="font-bold text-2xl text-blue-600">90%</div>
                        <div className="text-gray-600">חיסכון במים בזכות איתור מהיר</div>
                      </div>
                    </div>
                    <p className="text-gray-600">
                      איתור מהיר של נזילות מונע בזבוז של אלפי ליטרים של מים יקרים מדי חודש
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">שימוש בחומרים ידידותיים</h3>
                  <ul className="space-y-3">
                    {[
                      "חומרי איטום אקולוגיים",
                      "ציוד בעל תו תקן ירוק",
                      "שיטות עבודה חוסכות משאבים",
                      "מיחזור חומרים"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">תרומה לקהילה</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "הדרכות חינם",
                        description: "סדנאות למודעות לחיסכון במים"
                      },
                      {
                        title: "תמיכה במוסדות",
                        description: "סיוע למוסדות חינוך וארגונים חברתיים"
                      },
                      {
                        title: "מלגות הכשרה",
                        description: "תכנית חניכה לדור הבא של המקצוע"
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{item.title}</h4>
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">מדיניות קיימות</h3>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      אנו מחויבים לעבודה בת-קיימא ושמירה על הסביבה. כל הפעילות שלנו מתוכננת תוך התחשבות בהשפעה הסביבתית.
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-2xl">🌱</span>
                      </div>
                      <div className="text-gray-600">
                        מחויבים לעתיד ירוק יותר
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* MidPage CTA */}
      <MidPageCTA
        title="זקוקים לאיתור נזילה מקצועי?"
        subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
    </LeakDetectionLayout>
  );
}
