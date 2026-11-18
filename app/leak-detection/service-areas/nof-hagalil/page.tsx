"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 1, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerChildren = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 1, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5
    }
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: "כמה זמן לוקח לאתר נזילה בקיר?",
                answer: "בעזרת המצלמה התרמית המתקדמת שלנו, איתור נזילה בקיר לוקח בין 15-30 דקות בממוצע. הזמן המדויק תלוי בגודל האזור הנבדק ומורכבות הנזילה."
              },
              {
                question: "האם חייבים לשבור את הקיר כדי לאתר נזילה?",
                answer: "לא! הטכנולוגיה המתקדמת שלנו מאפשרת לנו לאתר נזילות ללא הרס כלל. המצלמה התרמית מזהה את מיקום הנזילה המדויק מבלי לפגוע בקיר או בריצוף."
              },
              {
                question: "כמה עולה בדיקת נזילות בנוף הגליל?",
                answer: "עלות הבדיקה מתחילה מ-350 ש״ח ותלויה בגודל הנכס והיקף הבדיקה. אנחנו מציעים הצעת מחיר מדויקת לאחר הבנת צרכי הלקוח."
              },
              {
                question: "האם אתם עובדים גם בסופי שבוע?",
                answer: "כן, אנחנו מספקים שירות 24/7, כולל סופי שבוע וחגים. במקרי חירום אנחנו מגיעים בחצי שעה-שעה לכל מקום בנוף הגליל."
              }
            ];

export default function NofHagilLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בנוף הגליל והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בנוף הגליל עם מצלמה תרמית וציוד מתקדם',
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד מתקדם לאיתור נזילות',
      'צוות מקצועי ומיומן',
      'שירות 24/7',
      'הגעה מהירה בחצי שעה-שעה'
    ],
    benefits: [
      'איתור נזילות ללא הרס וקידוחים מיותרים',
      'חיסכון בזמן וכסף על ידי איתור מדויק של הנזילה',
      'מניעת נזקי רטיבות ועובש לטווח ארוך',
      'שקט נפשי עם אחריות מלאה על העבודה'
    ],
    images: [
      {
        url: '/images/leak-detection-nof-hagalil.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בנוף הגליל'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'nof-hagalil',
    name: 'נוף הגליל',
    nameInEnglish: 'Nof HaGalil',
    region: 'צפון',
    description: 'נוף הגליל היא עיר בצפון ישראל, המשלבת שכונות חדשות וותיקות. העיר מאופיינת במגוון סוגי בנייה ומערכות אינסטלציה.',
    coordinates: {
      latitude: 32.7023,
      longitude: 35.3333
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בנוף הגליל | ללא הרס | שירות 24/7',
    description: 'חשבון מים גבוה בנוף הגליל? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בנוף הגליל',
      'איתור נזילה בנוף הגליל',
      'מאתר נזילות נוף הגליל',
      'חברה לאיתור נזילות בנוף הגליל',
      'בדיקת נזילות בנוף הגליל',
      'איתור נזילות בקירות נוף הגליל',
      'איתור נזילות מתחת לריצוף נוף הגליל',
      'מצלמה תרמית נוף הגליל'
    ],
    openGraph: {
      title: 'איתור נזילות בנוף הגליל | ללא הרס | שירות 24/7',
      description: 'חשבון מים גבוה בנוף הגליל? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/nof-hagalil',
      images: [
        {
          url: '/images/leak-detection-nof-hagalil.jpg',
          alt: 'איתור נזילות בנוף הגליל'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/nof-hagalil'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בנוף הגליל',
    subtitle: 'שירות מקצועי לאיתור נזילה בכל שכונות נוף הגליל',
    description: 'בניינים ישנים מתקופת הקמת נוף הגליל — שכונת ספיר ואזורי מגורים צפופים. נזילות בצנרת ישנה שחלחלת לקירות ולרצפות. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/leak-detection-nof-hagalil.jpg',
      alt: 'איתור נזילות מקצועי בנוף הגליל - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'נוף הגליל', href: '/leak-detection/service-areas/nof-hagalil' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בנוף הגליל',
    subtitle: 'שירות מקצועי בכל שכונות נוף הגליל',
    description: 'צוות המומחים שלנו מתמחה באיתור נזילות בכל רחבי נוף הגליל. אנו מציעים שירות מקצועי עם מצלמה תרמית FLIR וציוד מתקדם לאיתור מדויק של נזילות בקירות ומתחת לריצוף בכל שכונות העיר.',
    image: {
      src: '/images/leak-detection-expert-nof-hagalil.jpg',
      alt: 'צוות איתור נזילות מקצועי בנוף הגליל'
    },
    features: [
      'שימוש במצלמה תרמית FLIR מתקדמת',
      'איתור נזילות בקירות ומתחת לריצוף',
      'שירות מקצועי 24/7',
      'הגעה מהירה בחצי שעה-שעה',
      'צוות מומחים עם ניסיון עשיר מאז 2018',
      'מחירים הוגנים וללא הפתעות'
    ],
    benefits: [
      'איתור נזילות ללא הרס וקידוחים מיותרים',
      'חיסכון בזמן וכסף על ידי איתור מדויק של הנזילה',
      'מניעת נזקי רטיבות ועובש לטווח ארוך',
      'שקט נפשי עם אחריות מלאה על העבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'emergency', label: 'שירות חירום', href: '#emergency' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'reviews', label: 'המלצות', href: '#reviews' },
    { id: 'seasonal-guide', label: 'מדריך עונתי', href: '#seasonal-guide' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'tech-comparison', label: 'השוואת טכנולוגיות', href: '#tech-comparison' },
    { id: 'emergency-guide', label: 'מדריך חירום', href: '#emergency-guide' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  // Main Title Data
  const mainTitleData = {
    title: 'איתור נזילות בנוף הגליל',
    subtitle: 'שירות מקצועי לאיתור נזילה בכל שכונות נוף הגליל',
    description: 'בניינים ישנים מתקופת הקמת נוף הגליל — שכונת ספיר ואזורי מגורים צפופים. נזילות בצנרת ישנה שחלחלת לקירות ולרצפות. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/leak-detection-nof-hagalil.jpg',
      alt: 'איתור נזילות מקצועי בנוף הגליל - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'נוף הגליל', href: '/leak-detection/service-areas/nof-hagalil' }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'ג׳מאל מנסור', rating: 5, text: 'שירות מקצועי בנוף הגליל. הגיעו מהר ואיתרו נזילה נסתרת ללא פגיעה בריצוף.', location: 'מרכז נוף הגליל' },
        { name: 'אסתר בנימין', rating: 5, text: 'מקצועיים, ישרים ואמינים. הסבירו הכל לפני ואחרי העבודה.', location: 'שכונת הנחל, נוף הגליל' },
        { name: 'רמי לוי', rating: 5, text: 'ממליץ בחום! תוצאות מצוינות עם מינימום נזק לבית.', location: 'נוף הגליל' },
      ]}
    >
      {/* Main Content */}
      <div className="space-y-12">
        {/* About Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            איתור נזילות מקצועי בנוף הגליל
          </motion.h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מספקים שירות מקצועי ומקיף לאיתור נזילות בכל שכונות נוף הגליל. הצוות שלנו מצויד במיטב הטכנולוגיה המתקדמת, כולל מצלמה תרמית FLIR לאיתור נזילות בקירות, מערכת סיב אופטי לאיתור נזילות בצנרת, וציוד מתקדם לאיתור נזילות מתחת לריצוף.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מתמחים באיתור נזילות בכל אזורי נוף הגליל, כולל: הר יונה א׳, ב׳ וג׳, רמת יזרעאל, רמות יצחק, דרך החטיבות ומרכז העיר. השירות שלנו זמין 24/7 לכל תושבי נוף הגליל, עם הגעה מהירה בחצי שעה-שעה ומחירים הוגנים.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">למה לבחור בנו לאיתור נזילות בנוף הגליל?</h3>
            <ul className="list-none space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>מומחים לאיתור נזילות בכל שכונות נוף הגליל</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>ציוד מתקדם לאיתור נזילות בקירות ומתחת לריצוף</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>זמינות 24/7 לקריאות חירום בכל רחבי נוף הגליל</span>
              </li>
            </ul>
          </div>

          {/* Service Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              {
                icon: "🔍",
                title: "איתור מדויק",
                description: "טכנולוגיה מתקדמת לאיתור נזילות ללא הרס"
              },
              {
                icon: "⚡",
                title: "הגעה מהירה",
                description: "זמן הגעה של עד 30 דקות לכל מקום בנוף הגליל"
              },
              {
                icon: "💰",
                title: "מחיר הוגן",
                description: "תמחור שקוף וללא הפתעות"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-blue-50 rounded-xl p-6">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Local Service Areas */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white"
          id="areas"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            אזורי שירות בנוף הגליל
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold mb-4">שכונות בנוף הגליל</h3>
              <ul className="space-y-2">
                {[
                  "הר יונה א'",
                  "הר יונה ב'",
                  "הר יונה ג'",
                  "רמת יזרעאל",
                  "רמות יצחק",
                  "דרך החטיבות",
                  "מרכז העיר",
                  "קריית חרושת"
                ].map((area, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">אזורים נוספים בסביבה</h3>
              <ul className="space-y-2">
                {[
                  "אזור התעשייה",
                  "מרכז מסחרי",
                  "שכונות חדשות",
                  "אזור בתי המלון",
                  "פארק תעשייה ציפורית",
                  "אזור המכללות",
                  "שכונת המוסכים",
                  "אזור בתי הספר"
                ].map((area, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Emergency Services Section */}
        <section className="bg-red-50 rounded-2xl p-8 border-2 border-red-200" id="emergency">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0 w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">שירות חירום 24/7 בנוף הגליל</h2>
              <p className="text-gray-700 mb-6">
                נזילת מים יכולה להתרחש בכל שעה. אנחנו זמינים 24/7 לקריאות חירום בכל רחבי נוף הגליל והסביבה.
                צוות המומחים שלנו יגיע אליכם בחצי שעה-שעה עם כל הציוד הנדרש.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+972524516082" className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  חייגו עכשיו: 052-4516082
                </a>
                <button className="inline-flex items-center gap-2 bg-white text-red-500 px-6 py-3 rounded-lg border-2 border-red-500 hover:bg-red-50 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  מידע נוסף
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="bg-white rounded-2xl p-8 shadow-lg" id="technology">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "מצלמה תרמית FLIR E96",
                description: "מצלמה תרמית מתקדמת לאיתור נזילות בקירות ומתחת לריצוף",
                features: [
                  "רזולוציה תרמית גבוהה",
                  "דיוק של 0.05°C",
                  "זיהוי נזילות ללא הרס",
                  "תיעוד מלא של הבדיקה"
                ]
              },
              {
                title: "מערכת סיב אופטי",
                description: "מערכת מתקדמת לאיתור נזילות בצנרת תת קרקעית",
                features: [
                  "איתור מדויק של נזילות",
                  "צילום וידאו HD",
                  "מיפוי תלת מימדי",
                  "פתרון ללא חפירה"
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
        </section>

        {/* Customer Reviews */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8" id="reviews">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            לקוחות ממליצים בנוף הגליל
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "יוסי כהן",
                location: "הר יונה",
                rating: 5,
                text: "הגיעו תוך 20 דקות, איתרו את הנזילה במהירות ובמקצועיות. ממליץ בחום!"
              },
              {
                name: "מירי לוי",
                location: "רמת יזרעאל",
                rating: 5,
                text: "שירות מעולה ומקצועי. המצלמה התרמית איתרה את הנזילה ללא צורך בהרס."
              },
              {
                name: "דוד ישראלי",
                location: "מרכז העיר",
                rating: 5,
                text: "מחיר הוגן, שירות מקצועי ואדיב. פתרו את הבעיה במהירות."
              }
            ].map((review, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{review.text}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-gray-900">{review.name}</span>
                  <span className="text-gray-500">{review.location}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-blue-600 rounded-2xl p-8 text-white" id="contact">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              צריכים עזרה עם נזילה?
            </h2>
            <p className="text-xl mb-8">
              אנחנו כאן בשבילכם 24/7. צוות המומחים שלנו יגיע אליכם בחצי שעה-שעה לכל מקום בנוף הגליל.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו
              </a>
              <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors" target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Guide Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 shadow-lg"
          id="seasonal-guide"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מדריך עונתי למניעת נזילות בנוף הגליל
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                season: "חורף",
                icon: "❄️",
                title: "הגנה מפני קפיאה",
                tips: [
                  "בידוד צנרת חיצונית",
                  "בדיקת דוד שמש",
                  "ניקוי מרזבים",
                  "בדיקת איטום גג"
                ],
                bgColor: "bg-blue-100"
              },
              {
                season: "אביב",
                icon: "🌸",
                title: "תחזוקת אביב",
                tips: [
                  "בדיקת נזקי חורף",
                  "ניקוי מסנני מים",
                  "בדיקת אטמים",
                  "תחזוקת מערכת השקיה"
                ],
                bgColor: "bg-pink-100"
              },
              {
                season: "קיץ",
                icon: "☀️",
                title: "הגנה מחום",
                tips: [
                  "בדיקת צנרת מזגן",
                  "איתור סדקים",
                  "בדיקת לחץ מים",
                  "תחזוקת ברזים"
                ],
                bgColor: "bg-yellow-100"
              },
              {
                season: "סתיו",
                icon: "🍂",
                title: "הכנה לחורף",
                tips: [
                  "הכנת צנרת לחורף",
                  "בדיקת גג",
                  "ניקוי תעלות",
                  "בדיקת בידוד"
                ],
                bgColor: "bg-orange-100"
              }
            ].map((season, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.03 }}
                className={`${season.bgColor} rounded-xl p-6 hover:shadow-lg transition-shadow`}
              >
                <div className="text-4xl mb-4">{season.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{season.season}</h3>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">{season.title}</h4>
                <ul className="space-y-2">
                  {season.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FAQ Section */}
        <MidPageCTA
          title="חשדו בנזילה בנוף הגליל?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl p-8 shadow-lg"
          
id="faq"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            שאלות נפוצות על נזילות בנוף הגליל
          </motion.h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ x: 10 }}
                className="border-b border-gray-200 pb-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Technology Comparison Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 shadow-lg"
          id="tech-comparison"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </motion.h2>
          <motion.div
            variants={scaleIn}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-6 py-4 text-right">שיטה</th>
                  <th className="px-6 py-4 text-right">יתרונות</th>
                  <th className="px-6 py-4 text-right">מתאים במיוחד ל</th>
                  <th className="px-6 py-4 text-right">דיוק</th>
                  <th className="px-6 py-4 text-right">זמן איתור</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    method: "מצלמה תרמית FLIR",
                    advantages: ["איתור ללא הרס", "זיהוי מדויק", "תיעוד ויזואלי"],
                    bestFor: "נזילות בקירות ותקרות",
                    accuracy: "98%",
                    time: "15-30 דקות"
                  },
                  {
                    method: "בדיקת גז",
                    advantages: ["יעיל לצנרת סמויה", "מדויק מאוד", "ללא הרס"],
                    bestFor: "צנרת מים ראשית",
                    accuracy: "95%",
                    time: "30-60 דקות"
                  },
                  {
                    method: "סיב אופטי",
                    advantages: ["צילום פנים הצנרת", "איתור סדקים", "תיעוד מלא"],
                    bestFor: "ביוב וניקוז",
                    accuracy: "97%",
                    time: "20-40 דקות"
                  }
                ].map((tech, index) => (
                  <tr key={index} className="bg-white">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{tech.method}</div>
                    </td>
                    <td className="px-6 py-4">
                      <ul className="list-disc list-inside">
                        {tech.advantages.map((adv, idx) => (
                          <li key={idx} className="text-gray-700">{adv}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{tech.bestFor}</td>
                    <td className="px-6 py-4 text-gray-700">{tech.accuracy}</td>
                    <td className="px-6 py-4 text-gray-700">{tech.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.section>

        {/* Emergency Guide Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-red-50 rounded-2xl p-8 border-2 border-red-200"
          id="emergency-guide"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מדריך חירום לנזילות
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-2xl font-bold text-red-600 mb-4">צעדים מיידיים במקרה של נזילה</h3>
              <ol className="space-y-4">
                {[
                  {
                    step: "סגירת ברז ראשי",
                    description: "מיקום הברז הראשי בבניינים בנוף הגליל נמצא בדרך כלל בארון המים בקומת הכניסה או בחצר הבניין"
                  },
                  {
                    step: "ניתוק חשמל",
                    description: "אם יש חשש שהמים הגיעו למערכת החשמל, נתקו מיד את החשמל בלוח הראשי"
                  },
                  {
                    step: "תיעוד ראשוני",
                    description: "צלמו את הנזק ואספו מים במיכל נקי לצורך בדיקת איכות אם נדרש"
                  },
                  {
                    step: "התקשרו למומחה",
                    description: "צרו קשר עם הצוות שלנו לקבלת סיוע מיידי - 052-4516082"
                  }
                ].map((item, index) => (
                  <li key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.step}</h4>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg mb-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">מספרי חירום חשובים</h3>
                <ul className="space-y-4">
                  {[
                    { name: "אשף האינסטלציה - חירום", number: "052-4516082" },
                    { name: "תאגיד המים נוף הגליל", number: "1-800-800-880" },
                    { name: "מוקד עירוני נוף הגליל", number: "106" },
                    { name: "כיבוי אש", number: "102" }
                  ].map((contact, index) => (
                    <li key={index} className="flex items-center justify-between">
                      <span className="text-gray-700">{contact.name}</span>
                      <a href={`tel:${contact.number}`} className="text-blue-600 font-bold hover:text-blue-800">
                        {contact.number}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
                <ul className="space-y-3">
                  {[
                    "שמרו על קור רוח - פעולה מהירה ומחושבת חשובה",
                    "הרחיקו חפצים יקרי ערך מאזור הנזילה",
                    "אווררו את האזור למניעת עובש",
                    "תעדו הכל לצורך הביטוח"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Contact CTA */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={scaleIn}
          className="bg-blue-600 rounded-2xl p-8 text-white"
          id="contact"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              צריכים עזרה עם נזילה?
            </h2>
            <p className="text-xl mb-8">
              אנחנו כאן בשבילכם 24/7. צוות המומחים שלנו יגיע אליכם בחצי שעה-שעה לכל מקום בנוף הגליל.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו
              </a>
              <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors" target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="nof-hagalil-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בנוף הגליל: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            נוף הגליל (לשעבר נצרת עילית) בנויה על הרים מעל עמק יזרעאל. יש בה שיכונים ותיקים מהעשורים הראשונים של העיר, ולצידם שכונות חדשות כמו הר יונה. שני דברים משפיעים כאן על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">גובה וחורף</h3>
              <p className="text-gray-700 leading-relaxed">
                בעיר הררית החורף קר יותר, וצנרת חשופה על הגגות סובלת מהבדלי טמפרטורה גדולים בין יום ללילה. החיבורים של{' '}<Link href="/water-heaters" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">דוד השמש</Link> והצנרת שעל הגג נשחקים מהר יותר, ונזילה שם מופיעה ככתם בתקרה של הקומה העליונה.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שיכונים מול שכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בשיכונים הוותיקים הצנרת עוברת בקירות ומשותפת לכל הבניין, ונזילה בדירה אחת מגיעה לשכנים. כשצריך לקבוע מקור ואחריות, מתעדים את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>. בשכונות החדשות הבעיות מתרכזות ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובאיטום.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/afula" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">עפולה</Link>,{' '}<Link href="/leak-detection/service-areas/migdal-haemek" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מגדל העמק</Link> ו<Link href="/leak-detection/service-areas/ramat-yishai" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת ישי</Link>.
          </p>
        </div>
      </section>
      {/* מאמרים מקצועיים */}
      <section className="my-10 rounded-xl bg-blue-50 border border-blue-100 p-6" dir="rtl">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">מדריכים מקצועיים לאיתור נזילות</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="/blog/leak-detection/thermal-camera-leak-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות במצלמה תרמית: המדריך המלא</h3>
            <p className="mt-2 text-sm text-gray-600">המדריך המלא לאיתור נזילות ללא הרס באמצעות מצלמה תרמית — יתרונות, עלויות ומתי זה משתלם.</p>
          </a>
          <a
            href="/blog/leak-detection/wall-leaks"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות בקירות: מדריך מקיף לזיהוי וטיפול</h3>
            <p className="mt-2 text-sm text-gray-600">סימנים מחשידים, שיטות איתור מתקדמות ופתרונות לנזילות בקירות.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
