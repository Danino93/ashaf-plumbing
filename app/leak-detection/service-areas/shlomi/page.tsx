"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// אנימציות בסיסיות
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { question: "חשבון המים עלה, אבל בבית לא רואים כלום. מה בודקים?", answer: "בבתים פרטיים בשלומי קו המים הראשי עובר מתחת לחצר, ונזילה בו נבלעת באדמה. סוגרים את כל הברזים ובודקים אם המונה זז. אם כן, מאתרים את הנזילה בקו שבחצר בציוד אקוסטי." },
              { question: "אחרי סערה יש רטיבות בקיר החיצוני. זו נזילה?", answer: "לרוב לא. בשלומי הגשם והרוח מהים מכים בחזיתות, ורטיבות בקיר החיצוני או בתקרה העליונה היא לעיתים קרובות חדירת מי גשמים דרך איטום ישן. בודקים את זה לפני שמחפשים בצנרת." },
              {
                question: 'האם צריך לשבור את הקיר/רצפה לאיתור נזילה?',
                answer: 'לא בהכרח. אנו משתמשים בטכנולוגיה מתקדמת כמו מצלמה תרמית שמאפשרת לאתר נזילות ללא הרס.'
              }
            ];

export default function LeakDetectionShlomiPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בשלומי. צוות מומחים מקומי עם ציוד מתקדם הכולל מצלמה טרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בשלומי והסביבה',
    features: [
      'איתור נזילות בקירות ללא הרס',
      'זיהוי מדויק של מיקום הנזילה',
      'מדידת רמת הרטיבות בקירות',
      'צילום פנים הצנרת לאיתור בעיות'
    ],
    benefits: [
      'חיסכון בזמן ועלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין',
      'אחריות מלאה על העבודה'
    ],
    images: [
      {
        url: '/images/shlomi-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בשלומי'
      }
    ],
    priceRange: '₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'shlomi',
    name: 'שלומי',
    nameInEnglish: 'Shlomi',
    region: 'צפון',
    description: 'שלומי היא מועצה מקומית בגליל המערבי, המציעה איכות חיים גבוהה ושירותים מתקדמים לתושביה.',
    coordinates: {
      latitude: 33.0721,
      longitude: 35.1447
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בשלומי | מצלמה תרמית | שירות מהיר',
    description: 'חשד לנזילה בשלומי? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בשלומי',
      'איתור נזילות מים בשלומי',
      'מאתר נזילות בשלומי',
      'בדיקת נזילות בשלומי',
      'חברת איתור נזילות בשלומי',
      'שירות איתור נזילות בשלומי',
      'מומחה לאיתור נזילות בשלומי'
    ],
    openGraph: {
      title: 'איתור נזילות בשלומי | מצלמה תרמית | שירות מהיר',
      description: 'חשד לנזילה בשלומי? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      images: [{ url: '/images/shlomi-leak-detection.jpg' }],
      url: 'https://ashaf-d.com/leak-detection/service-areas/shlomi',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/shlomi',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בשלומי',
    subtitle: 'מומחים לאיתור נזילה בשלומי',
    description: 'גבול הצפון — שלומי ואזור הגליל המערבי. גשמים כבדים בחורף וצנרת ישנה בבתים פרטיים גורמים לנזילות קשות לאיתור. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/thermal-imaging.jpg',
      alt: 'איתור נזילות בשלומי עם מצלמה תרמית'
    },
    breadcrumbs: [
      {
        label: 'עמוד הבית',
        href: '/'
      },
      {
        label: 'איתור נזילות',
        href: '/leak-detection'
      },
      {
        label: 'אזורי שירות',
        href: '/leak-detection/service-areas'
      },
      {
        label: 'שלומי',
        href: '/leak-detection/service-areas/shlomi'
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בשלומי',
    subtitle: 'שירות מקצועי לאיתור נזילה בשלומי',
    description: 'צוות המומחים שלנו בשלומי מתמחה באיתור נזילות מים בשלומי ובדיקת נזילות בשלומי. אנו מצוידים במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדשניות.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'צוות איתור נזילות מקצועי בשלומי'
    },
    stats: [
      {
        value: '98%',
        label: 'הצלחה באיתור',
        icon: '🎯'
      },
      {
        value: '30',
        label: 'דקות הגעה',
        icon: '⚡'
      },
      {
        value: '24/7',
        label: 'זמינות',
        icon: '🕒'
      }
    ],
    features: [
      'איתור נזילות בקירות ללא הרס',
      'זיהוי מדויק של מיקום הנזילה',
      'מדידת רמת הרטיבות בקירות',
      'צילום פנים הצנרת לאיתור בעיות'
    ],
    benefits: [
      'חיסכון בזמן ועלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין',
      'אחריות מלאה על העבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: 'about',
      label: 'אודות השירות',
      href: '#about'
    },
    {
      id: 'areas',
      label: 'אזורי שירות',
      href: '#areas'
    },
    {
      id: 'emergency',
      label: 'שירות חירום',
      href: '#emergency'
    },
    {
      id: 'why-us',
      label: 'למה אנחנו',
      href: '#why-us'
    },
    {
      id: 'reviews',
      label: 'המלצות',
      href: '#reviews'
    },
    {
      id: 'emergency-guide',
      label: 'מדריך חירום',
      href: '#emergency-guide'
    },
    {
      id: 'simulator',
      label: 'סימולטור נזילות',
      href: '#simulator'
    },
    {
      id: 'seasonal',
      label: 'התראות עונתיות',
      href: '#seasonal'
    },
    {
      id: 'faq',
      label: 'שאלות ותשובות',
      href: '#faq'
    },
    {
      id: 'technology',
      label: 'טכנולוגיות',
      href: '#technology'
    },
    {
      id: 'insurance',
      label: 'מדריך ביטוח',
      href: '#insurance'
    },
    {
      id: 'green',
      label: 'פתרונות ירוקים',
      href: '#green'
    }
  ];

  const mainTitleData = {
    title: "איתור נזילות בשלומי",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות שלומי",
    description: "צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.",
    mainImage: {
      src: "/images/leak-detection-shlomi.jpg",
      alt: "איתור נזילות בשלומי - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "שלומי", href: "/leak-detection/service-areas/shlomi" }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      heroData={heroData}
      reviews={[
        { name: 'חנה לוינסון', rating: 5, text: 'שלומי — הצוות הגיע עד הצפון הרחוק ועשה עבודה מושלמת. זיהו נזילה בצינור מתחת לרצפה ותיקנו ביסודיות. שירות עם כבוד לתושבי הצפון.', location: 'שלומי' },
        { name: 'יונתן אלון', rating: 5, text: 'גיליתי נזילה בבית בשלומי וחיפשתי עזרה מקצועית. אשף האינסטלציה הגיעו עד אלינו, לא הסתייגו מהמרחק ועשו עבודה מצוינת.', location: 'שלומי' },
        { name: 'לימור כהן', rating: 5, text: 'ממליצה בחום על אשף האינסטלציה לכל תושבי הגליל המערבי. גם בשלומי מגיעים, גם מקצועיים וגם לא גובים ביתר בגלל המרחק.', location: 'עין יעקב' },
      ]}
    >
      {/* Main Content */}
      <div className="space-y-12">
        {/* About Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg transform-gpu hover:scale-[1.02] transition-transform duration-300"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              איתור נזילות מקצועי בשלומי
            </h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                אנו מספקים שירות מקצועי ומקיף לאיתור נזילות בשלומי. הצוות שלנו מתמחה באיתור נזילה בשלומי, איתור נזילות מים בשלומי ובדיקת נזילות בשלומי. אנו מצוידים במיטב הטכנולוגיה המתקדמת, כולל מצלמה תרמית FLIR, מערכות גילוי אלקטרוניות וציוד מתקדם לאיתור נזילות בכל סוגי התשתיות.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                השירות שלנו מתמחה באיתור נזילות בקירות, מרצפות, גגות וצנרת תת קרקעית. אנו מגיעים במהירות לכל מקום בשלומי והסביבה, מבצעים אבחון מקצועי ומספקים פתרונות מדויקים לכל סוגי הנזילות.
              </p>
            </div>

            {/* Service Features Grid */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">שירותי איתור נזילות בשלומי:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילה בשלומי - שירות מהיר ומקצועי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות מים בשלומי - ציוד מתקדם</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת נזילות בשלומי - מומחים מקצועיים</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">השירותים שלנו:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בקירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות מתחת לריצוף</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בצנרת תת קרקעית</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Local Service Areas */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="areas"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אזורי שירות בשלומי והסביבה
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'שלומי מרכז',
              'שכונת הרקפות',
              'שכונת יסמין',
              'אזור התעשייה',
              'גבעת חרוב',
              'שכונת האשקר'
            ].map((area, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 1, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 }
                }}
                className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors duration-300"
              >
                <h3 className="font-bold text-gray-900 mb-2">{area}</h3>
                <p className="text-gray-600">שירות מהיר ומקצועי 24/7</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Emergency Services */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="emergency"
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white transform-gpu hover:scale-[1.02] transition-transform duration-300"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              שירות חירום 24/7 בשלומי
            </h2>
            <p className="text-xl mb-8">
              זיהיתם נזילה? אנחנו כאן בשבילכם 24 שעות ביממה, 7 ימים בשבוע
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו - 052-4516082
              </a>
              <a
                href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
                className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
               target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </motion.section>

        {/* Why Choose Us */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="why-us"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה לבחור בנו?
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'מקצועיות',
                description: 'צוות מומחים עם ניסיון רב באיתור נזילות',
                icon: '🏆'
              },
              {
                title: 'טכנולוגיה מתקדמת',
                description: 'שימוש בציוד החדיש ביותר לאיתור מדויק',
                icon: '🔧'
              },
              {
                title: 'שירות אמין',
                description: 'אחריות מלאה על העבודה ומחירים הוגנים',
                icon: '🤝'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 1, x: -50 },
                  animate: { opacity: 1, x: 0 }
                }}
                className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-all duration-300 transform-gpu hover:scale-105"
              >
                <div className="text-3xl mb-4 animate-bounce">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Customer Reviews */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="reviews"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            לקוחות ממליצים
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'יוסי כהן',
                rating: 5,
                review: 'שירות מעולה ומקצועי! הגיעו תוך חצי שעה ופתרו את הבעיה במהירות.'
              },
              {
                name: 'מירי לוי',
                rating: 5,
                review: 'ממליצה בחום! איתרו את הנזילה בדיוק ובמהירות, חסכו לי המון כסף.'
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 1, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 }
                }}
                className="bg-gray-50 rounded-xl p-6 hover:bg-yellow-50 transition-all duration-300 transform-gpu hover:scale-105"
              >
                <div className="flex items-center gap-2 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 animate-pulse">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">{review.review}</p>
                <p className="font-bold text-gray-900">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Emergency Guide */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="emergency-guide"
          className="bg-red-50 rounded-2xl p-8 shadow-lg transform-gpu hover:scale-[1.02] transition-transform duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום - מה עושים במקרה של נזילה?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">צעדים מיידיים</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="font-bold">1.</span>
                    <p>סגרו מיד את ברז המים הראשי - בדרך כלל נמצא בכניסה לבית או בגינה</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">2.</span>
                    <p>נתקו חשמל מהאזור הרטוב למניעת קצר</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">3.</span>
                    <p>צלמו את הנזק לצורך תיעוד לביטוח</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">4.</span>
                    <p>התקשרו אלינו מיד - 052-4516082</p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדקו את הכיסוי הביטוחי שלכם</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שמרו על תחזוקה שוטפת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>תעדו בדיקות תקופתיות</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Leak Simulator */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="simulator"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            סימולטור נזילות - ראו את הנזק המצטבר
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">נזילה קטנה</h3>
              <div className="space-y-4">
                <p className="text-gray-600">טפטוף איטי מברז</p>
                <div className="bg-blue-100 rounded-lg p-4">
                  <p className="font-bold">נזק מצטבר:</p>
                  <ul className="mt-2 space-y-2">
                    <li>יום: 5 ליטר</li>
                    <li>חודש: 150 ליטר</li>
                    <li>שנה: 1,825 ליטר</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">נזילה בינונית</h3>
              <div className="space-y-4">
                <p className="text-gray-600">זרימה קבועה דקה</p>
                <div className="bg-yellow-100 rounded-lg p-4">
                  <p className="font-bold">נזק מצטבר:</p>
                  <ul className="mt-2 space-y-2">
                    <li>יום: 20 ליטר</li>
                    <li>חודש: 600 ליטר</li>
                    <li>שנה: 7,300 ליטר</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">נזילה גדולה</h3>
              <div className="space-y-4">
                <p className="text-gray-600">זרימה חזקה מצינור</p>
                <div className="bg-red-100 rounded-lg p-4">
                  <p className="font-bold">נזק מצטבר:</p>
                  <ul className="mt-2 space-y-2">
                    <li>יום: 100 ליטר</li>
                    <li>חודש: 3,000 ליטר</li>
                    <li>שנה: 36,500 ליטר</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Seasonal Alert System */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="seasonal"
          className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 text-white transform-gpu hover:scale-[1.02] transition-transform duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            מערכת התראות עונתית - בדיקות מומלצות
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">חורף</h3>
              <ul className="space-y-3">
                <li>בדיקת איטום גג</li>
                <li>בדיקת מרזבים</li>
                <li>בידוד צנרת חיצונית</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">אביב</h3>
              <ul className="space-y-3">
                <li>בדיקת מערכת השקיה</li>
                <li>ניקוי פילטרים</li>
                <li>בדיקת ברזי גינה</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">קיץ</h3>
              <ul className="space-y-3">
                <li>בדיקת מזגנים</li>
                <li>בדיקת צנרת בריכה</li>
                <li>בדיקת מערכת סינון</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">סתיו</h3>
              <ul className="space-y-3">
                <li>הכנה לחורף</li>
                <li>בדיקת דוד שמש</li>
                <li>ניקוי תעלות ניקוז</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* FAQ Forum */}
        <MidPageCTA
          title="חשדו בנזילה בשלומי?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          
id="faq"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות ותשובות נפוצות
          </h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Technology Comparison */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="technology"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית</h3>
              <div className="space-y-4">
                <p className="text-gray-600">איתור נזילות באמצעות זיהוי הבדלי טמפרטורה</p>
                <div className="space-y-2">
                  <p className="font-bold">יתרונות:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>איתור מדויק</li>
                    <li>ללא הרס</li>
                    <li>תוצאות מיידיות</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">גז חנקן</h3>
              <div className="space-y-4">
                <p className="text-gray-600">איתור נזילות באמצעות הזרמת גז בצנרת</p>
                <div className="space-y-2">
                  <p className="font-bold">יתרונות:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>יעיל לצנרת תת קרקעית</li>
                    <li>מדויק מאוד</li>
                    <li>בטוח לשימוש</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמת צנרת</h3>
              <div className="space-y-4">
                <p className="text-gray-600">צילום פנים הצנרת באמצעות מצלמה מיוחדת</p>
                <div className="space-y-2">
                  <p className="font-bold">יתרונות:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>זיהוי בעיות נוספות</li>
                    <li>תיעוד מצולם</li>
                    <li>איתור סתימות</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Insurance Guide */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="insurance"
          className="bg-white rounded-2xl p-8 shadow-lg transform-gpu hover:scale-[1.02] transition-transform duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך ביטוח - התמודדות עם נזקי נזילות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">צעדים לטיפול בתביעה</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="font-bold">1.</span>
                    <p>תעדו את הנזק - צלמו תמונות וסרטונים</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">2.</span>
                    <p>דווחו מיד לחברת הביטוח</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">3.</span>
                    <p>שמרו את כל המסמכים והקבלות</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">4.</span>
                    <p>קבלו הצעות מחיר לתיקון</p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדקו את הכיסוי הביטוחי שלכם</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שמרו על תחזוקה שוטפת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>תעדו בדיקות תקופתיות</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Green Area */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="green"
          className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 text-white transform-gpu hover:scale-[1.02] transition-transform duration-300"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            אזור ירוק - פתרונות ידידותיים לסביבה
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">חיסכון במים</h3>
              <ul className="space-y-3">
                <li>התקנת חסכמים</li>
                <li>מערכות השקיה חכמות</li>
                <li>איסוף מי גשמים</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">שימוש חוזר במים</h3>
              <ul className="space-y-3">
                <li>מערכות מים אפורים</li>
                <li>טיהור מים ביתי</li>
                <li>גינון חסכוני במים</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">טכנולוגיה ירוקה</h3>
              <ul className="space-y-3">
                <li>חיישני נזילות חכמים</li>
                <li>ברזים אוטומטיים</li>
                <li>מערכות ניטור מתקדמות</li>
              </ul>
            </div>
          </div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="shlomi-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בשלומי: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            שלומי היא יישוב קטן בגליל המערבי, קרוב לגבול ולחוף. רוב המבנים בה הם בניינים נמוכים ובתים פרטיים, חלקם ותיקים מהשנים הראשונות של היישוב וחלקם בשכונות חדשות. כך זה משפיע על האיתור:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתים פרטיים וצנרת בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית פרטי, קו המים הראשי עובר מתחת לחצר עד הבית. כשהוא דולף, המים נבלעים באדמה וקשה לראות משהו. אם החשבון עולה והמונה זז גם כשהכול סגור, ממשיכים ל<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">גשמים ורוח</h3>
              <p className="text-gray-700 leading-relaxed">
                בחורף, גשם ורוח מהים מכים בחזיתות ובגגות. רטיבות בקיר החיצוני או בתקרה העליונה היא לעיתים קרובות{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> דרך איטום שהתיישן, ולא נזילה מהצנרת.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/nahariya" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נהריה</Link> ו<Link href="/leak-detection/service-areas/maalot" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מעלות</Link>.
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
