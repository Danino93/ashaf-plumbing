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

const fadeIn = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 }
};

const slideFromRight = {
  initial: { opacity: 1, x: 100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

const slideFromLeft = {
  initial: { opacity: 1, x: -100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

// עדכון סגנון הכותרות בכל הסקשנים
const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center";

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
            {
              question: "האם הטופוגרפיה של טבריה משפיעה על נזילות?",
              answer: "כן, המבנה ההררי של טבריה יוצר לחצי מים שונים באזורים שונים בעיר, מה שיכול להשפיע על הופעת נזילות."
            },
            {
              question: "איך מזהים נזילה בצנרת תת-קרקעית בטבריה?",
              answer: "אנו משתמשים במצלמה תרמית מתקדמת ומכשור אקוסטי לאיתור מדויק של נזילות תת-קרקעיות."
            },
            { question: "יש רטיבות בקיר בזלת בבית ישן בעיר התחתית. אפשר לאתר בלי לשבור?", answer: "כן. בקירות בזלת עבים המים נודדים רחוק לפני שהם נראים, ולכן עובדים במצלמה תרמית ובמכשור אקוסטי, ופותחים רק בנקודה אחת אם בכלל." },
            { question: "יש כתם בתקרה של הקומה העליונה בקיץ. מה הסיבה?", answer: "בחום של טבריה המים בדוד ובצנרת שעל הגג מתחממים מאוד, והחיבורים נשחקים מהר. ברוב המקרים מתחילים בבדיקה של דוד השמש והחיבורים שעל הגג." }
          ];

export default function TiberiasLeakDetectionPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בטבריה. צוות מומחים מקומי עם ציוד מתקדם הכולל מצלמה תרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בטבריה והסביבה',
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
        url: '/images/tiberias-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בטבריה'
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'tiberias',
    name: 'טבריה',
    nameInEnglish: 'Tiberias',
    region: 'צפון',
    description: 'טבריה היא עיר בצפון ישראל השוכנת לחופי הכנרת. העיר מציעה שירותים מתקדמים ואיכות חיים גבוהה לתושביה.',
    coordinates: {
      latitude: 32.7940,
      longitude: 35.5320
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בטבריה | מצלמה תרמית | שירות 24/7',
    description: 'כתמי רטיבות בטבריה? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בטבריה',
      'איתור נזילה בטבריה',
      'מאתר נזילות בטבריה',
      'חברת איתור נזילות בטבריה',
      'איתור נזילות מים בטבריה',
      'איתור נזילות בקירות בטבריה',
      'איתור נזילה מתחת לריצוף בטבריה',
      'מצלמה תרמית טבריה'
    ],
    openGraph: {
      title: 'איתור נזילות בטבריה | מצלמה תרמית | שירות 24/7',
      description: 'כתמי רטיבות בטבריה? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      images: [
        {
          url: '/images/tiberias-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בטבריה'
        }
      ],
      url: 'https://ashaf-d.com/leak-detection/service-areas/tiberias',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/tiberias',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בטבריה',
    subtitle: 'מומחה מקצועי לאיתור נזילה בטבריה',
    description: 'טבריה על שפת הכינרת — לחות גבוהה ובניינים ישנים עם תשתיות מתקופת ההקמה. נזילות בצנרת ישנה שחלחלת לקירות ולרצפות. מאתרים בדיוק ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/tiberias-leak-detection.jpg',
      alt: 'איתור נזילות בטבריה - שירות מקצועי עם מצלמה תרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'טבריה', href: '/leak-detection/service-areas/tiberias' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בטבריה',
    subtitle: 'שירות מקצועי עם מצלמה תרמית',
    description: 'צוות המומחים שלנו בטבריה מצויד במיטב הטכנולוגיה לאיתור נזילות. אנו משתמשים במצלמה תרמית FLIR מתקדמת ומכשור מקצועי לאיתור מדויק של כל סוגי הנזילות בטבריה.',
    image: {
      src: '/images/tiberias-expert.jpg',
      alt: 'מומחה לאיתור נזילות בטבריה עם מצלמה תרמית'
    },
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
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'advantages', label: 'יתרונות השירות', href: '#advantages' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'success-stories', label: 'סיפורי הצלחה', href: '#success-stories' },
    { id: 'professional-info', label: 'מידע מקצועי', href: '#professional-info' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'faq', label: 'שאלות ותשובות', href: '#faq' },
    { id: 'seasonal', label: 'המלצות עונתיות', href: '#seasonal' },
    { id: 'did-you-know', label: 'הידעת?', href: '#did-you-know' },
    { id: 'tech', label: 'מדריך טכנולוגי', href: '#tech' },
    { id: 'green', label: 'פתרונות ירוקים', href: '#green' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "איתור נזילות בטבריה",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות טבריה",
    description: "צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.",
    mainImage: {
      src: "/images/leak-detection-tiberias.jpg",
      alt: "איתור נזילות בטבריה - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "טבריה", href: "/leak-detection/service-areas/tiberias" }
    ]
  };

  // Custom Content for Tiberias
  const customContent = (
    <>
      {/* אודות השירות בטבריה */}
      <motion.section 
        id="about" 
        className="mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <div className="prose max-w-none">
          <h2 className={sectionHeaderClasses}>איתור נזילות מקצועי בטבריה</h2>
          <p className="text-lg mb-4">
            אנו מתמחים באיתור נזילות בטבריה והסביבה, כולל טבריה עילית, שיכון ד׳, קריית משה ועוד. 
            הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה והציוד המתקדם ביותר לאיתור נזילות מים בטבריה.
          </p>
          <p className="text-lg mb-4">
            השירותים שלנו בטבריה כוללים:
          </p>
          <ul className="list-disc list-inside mb-4">
            <li>איתור נזילות בקירות ובתקרות בטבריה</li>
            <li>איתור נזילות מתחת לריצוף בטבריה</li>
            <li>איתור נזילות בצנרת הביוב בטבריה</li>
            <li>איתור נזילות בגגות ומרפסות בטבריה</li>
            <li>בדיקת נזילות בבריכות שחייה בטבריה</li>
          </ul>
        </div>
      </motion.section>

      {/* יתרונות השירות בטבריה */}
      <motion.section 
        id="advantages"
        className="bg-blue-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerChildren}
      >
        <motion.h2 variants={fadeInUp} className={sectionHeaderClasses}>
          למה לבחור בנו לאיתור נזילות בטבריה?
        </motion.h2>
        <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">מומחיות מקומית בטבריה</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>היכרות מעמיקה עם מערכות המים בטבריה</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>ניסיון רב בטיפול במבנים ותיקים בטבריה</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>זמינות גבוהה לכל שכונות טבריה</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">שירות מקצועי בטבריה</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>ציוד מתקדם לאיתור מזילות בטבריה</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>צוות מקצועי ומנוסה בטבריה</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>אחריות מלאה על העבודה בטבריה</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </motion.section>

      {/* אזורי שירות בטבריה */}
      <motion.section 
        id="areas"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <h2 className="text-3xl font-bold mb-6">אזורי שירות לאיתור נזילות בטבריה</h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
          {[
            {
              area: "טבריה עילית",
              services: ["איתור נזילות בדירות בטבריה עילית", "טיפול בנזילות גג", "בדיקת צנרת"]
            },
            {
              area: "מרכז העיר טבריה",
              services: ["איתור נזילות במבנים ישנים", "טיפול במערכות ביוב", "איתור נזילות בקירות"]
            },
            {
              area: "שיכון ד' טבריה",
              services: ["בדיקת נזילות מקיפה", "איתור נזילות מתחת לריצוף", "טיפול בצנרת ראשית"]
            }
          ].map((area, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 1, y: 50 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-xl font-bold mb-4">{area.area}</h3>
              <ul className="space-y-2">
                {area.services.map((service, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {service}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* סיפורי הצלחה */}
      <motion.section 
        id="success-stories"
        className="bg-gray-50 rounded-2xl p-8 mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <h2 className="text-3xl font-bold mb-6">סיפורי הצלחה מאיתור נזילות בטבריה</h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "איתור נזילה ממלון בטבריה",
              description: "איתרנו נזילה מורכבת במלון בטבריה באמצעות מצלמה תרמית, ללא צורך בהרס.",
              result: "חיסכון של אלפי שקלים בחשבון המים"
            },
            {
              title: "טיפול בנזילה תטבריה עילית",
              description: "איתור מדויק של נזילה תת קרקעית בשכונת טבריה עילית.",
              result: "מניעת נזק נרחב לתשתיות"
            }
          ].map((story, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 1, scale: 0.8 },
                animate: { opacity: 1, scale: 1 }
              }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-2">{story.title}</h3>
              <p className="text-gray-600 mb-4">{story.description}</p>
              <div className="flex items-center gap-2 text-green-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-bold">{story.result}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* מידע מקצועי */}
      <motion.section 
        id="professional-info"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <h2 className="text-3xl font-bold mb-6">מידע מקצועי - איתור נזילות בטבריה</h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-8">
          <div className="prose">
            <h3>אתגרים יאיתור נזילות בטבריה</h3>
            <p>
              טבריה, כעיר עתיקה עם תשתיות מגוונות, מציבה אתגרים ייחודיים באיתור נזילות. 
              הצוות שלנו מכיר היטב את המאפיינים המיוחדים של טבריה ומצויד בידע ובכלים המתאימים.
            </p>
            <ul>
              <li>התמודדות עם תשתיות ישנות בטבריה</li>
              <li>טיפול במערכות מים מורכבות בטבריה</li>
              <li>התאמה לתנאי האקלים המיוחדים של טבריה</li>
            </ul>
          </div>
          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">טיפים למניעת נזילות בטבריה</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>בדיקה תקופתית של מערכת המים בטבריה</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>תחזוקה שוטפת של צנרת ואביזרים בטבריה</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>מעקב אחר חשבונות המים בטבריה</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </motion.section>

      {/* מדריך חירום לתושבי טבריה */}
      <motion.section 
        id="emergency"
        className="bg-red-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={slideFromLeft}
      >
        <motion.h2 variants={fadeInUp} className={sectionHeaderClasses}>
          מדריך חירום לתושבי טבריה - איתור וטיפול בנזילות
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4">צ'ק ליסט לזיהוי נזילות בטבריה</h3>
            <ul className="space-y-3">
              {[
                "בדיקת חשבון מים חריג",
                "רטיבות או עובש בקירות",
                "רעשי מים בצנרת",
                "ירידת לחץ מים",
                "ריח לא נעים מהביוב"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4">פעולות ראשונות במקרה חירום</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>סגירת ברז המים הראשי</li>
                <li>צילום המצב לתיעוד</li>
                <li>ניתוק חשמל באזור הרטוב</li>
                <li>התקשרות לשירות חירום</li>
              </ol>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4">מספרי חירום חשובים</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="font-bold">מוקד עירוני טבריה:</span>
                  <span>106</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold">תאגיד המים:</span>
                  <span>1-800-200-119</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* FAQ מותאם לטבריה */}
      <MidPageCTA
      title="חשדו בנזילה בטבריה?‬"
      subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
      <motion.section
id="faq"
        className="mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerChildren}
      >
        <motion.h2 variants={fadeInUp} className={sectionHeaderClasses}>
          שאלות ותשובות נפוצות - איתור נזילות בטבריה
        </motion.h2>
        <motion.div variants={fadeInUp} className="space-y-4">
          <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 1, x: -50 },
                animate: { opacity: 1, x: 0 }
              }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-2">{item.question}</h3>
              <p className="text-gray-600">{item.answer}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* לוח זמנים עונתי */}
      <motion.section 
        id="seasonal"
        className="bg-green-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2 variants={fadeIn} className={sectionHeaderClasses}>
          המלצות עונתיות לאיתור נזילות בטבריה
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-4 gap-6">
          {[
            {
              season: "חורף",
              icon: "❄️",
              checks: [
                "בדיקת איטום גגות",
                "בידוד צנרת חיצונית",
                "ניקוי מרזבים",
                "בדיקת מערכת החימום"
              ]
            },
            {
              season: "אביב",
              icon: "🌸",
              checks: [
                "בדיקת נזקי חורף",
                "ניקוי מסנני מים",
                "בדיקת ברזים חיצוניים",
                "תחזוקת מערכת השקיה"
              ]
            },
            {
              season: "קיץ",
              icon: "☀️",
              checks: [
                "בדיקת מערכת מיזוג",
                "איתור נזילות בבריכה",
                "בדיקת לחץ מים",
                "תחזוקת מקלחות חוץ"
              ]
            },
            {
              season: "סתיו",
              icon: "🍂",
              checks: [
                "הכנה לחורף",
                "בדיקת מרזבים",
                "איטום חלונות",
                "בדיקת צנרת חיצונית"
              ]
            }
          ].map((season, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 1, y: 50 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-center mb-4">
                <span className="text-4xl">{season.icon}</span>
                <h3 className="text-xl font-bold mt-2">{season.season}</h3>
              </div>
              <ul className="space-y-2">
                {season.checks.map((check, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {check}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* מדור "הידעת?" */}
      <motion.section 
        id="did-you-know"
        className="mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={slideFromRight}
      >
        <motion.h2 variants={fadeIn} className={sectionHeaderClasses}>
          הידעת? עובדות מעניינות על מערכת המים בטבריה
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "היסטוריה",
              icon: "📚",
              facts: [
                "מערכת המים העתיקה בטבריה נבנתה לפני אלפי שנים",
                "חלק מהצנרת העתיקה עדיין קיימת בעיר העתיקה",
                "טבריה הייתה מהערים הראשונות בארץ עם מערכת מים מודרנית"
              ]
            },
            {
              title: "טכנולוגיה",
              icon: "🔧",
              facts: [
                "טבריה משתמשת במערכת ניטור מים חכמה",
                "מערכת התראות אוטומטית לנזילות",
                "שימוש בטכנולוגיית IoT לניטור צריכת מים"
              ]
            },
            {
              title: "סטטיסטיקה",
              icon: "📊",
              facts: [
                "כ-20% מהנזילות בטבריה קשורות לתשתיות ישנות",
                "חיסכון של 30% בצריכת המים בזכות איתור מוקדם",
                "זמן ממוצע לאיתור נזילה: 45 דקות"
              ]
            }
          ].map((category, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 1, scale: 0.8 },
                animate: { opacity: 1, scale: 1 }
              }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.facts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* מדריך טכנולוגי */}
      <motion.section 
        id="tech"
        className="bg-gray-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <motion.h2 variants={fadeIn} className={sectionHeaderClasses}>
          הטכנולוגיות המתקדמות שלנו לאיתור נזילות בטבריה
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">מצלמה תרמית FLIR</h3>
            <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות ללא הרס</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>זיהוי מדויק של מיקום הנזילה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תיעוד דיגיטלי של הממצאים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-xl font-bold mb-3">ציוד אקוסטי מתקדם</h4>
              <p className="text-gray-600 mb-4">
                מערכת הקשבה מתקדמת לאיתור נזילות תת-קרקעיות ובצנרת פנימית
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">השוואת שיטות איתור</h3>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-right pb-3">שיטה</th>
                    <th className="text-right pb-3">יתרונות</th>
                    <th className="text-right pb-3">שימוש מומלץ</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-t">
                    <td className="py-2">מצלמה תרמית</td>
                    <td className="py-2">ללא הרס, מדויק</td>
                    <td className="py-2">קירות ותקרות</td>
                  </tr>
                  <tr className="border-t">
                    <td className="py-2">ציוד אקוסטי</td>
                    <td className="py-2">איתור עמוק</td>
                    <td className="py-2">צנרת תת-קרקעית</td>
                  </tr>
                  <tr className="border-t">
                    <td className="py-2">גז מיוחד</td>
                    <td className="py-2">איתור סדקים</td>
                    <td className="py-2">צנרת ביוב</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* אזור ירוק */}
      <motion.section 
        id="green"
        className="bg-green-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={slideFromLeft}
      >
        <motion.h2 variants={fadeIn} className={sectionHeaderClasses}>
          פתרונות ירוקים לחיסכון במים בטבריה
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "טיפים לחיסכון במים",
              icon: "💧",
              facts: [
                "התקנת חסכמים בברזים",
                "שימוש במכשירי חשמל חסכוניים",
                "איתור וטיפול מהיר בנזילות",
                "שימוש במים אפורים להשקיה"
              ]
            },
            {
              title: "התייעלות אנרגטית",
              icon: "🌞",
              facts: [
                "שימוש במערכות חכמות לניטור צריכת מים וחיסכון באנרגיה",
                "מערכות השקיה חכמות",
                "ברזים אוטומטיים",
                "מערכות סולאריות לחימום מים"
              ]
            },
            {
              title: "איכות הסביבה",
              icon: "🌿",
              facts: [
                "פתרונות ידידותיים לסביבה לטיפול בנזילות ותחזוקת מערכות מים",
                "שימוש בחומרים מתכלים",
                "מיחזור מים אפורים",
                "טיפול אקולוגי בפסולת"
              ]
            }
          ].map((category, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 1, y: 30 },
                animate: { opacity: 1, y: 0 }
              }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.facts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <style jsx global>{`
        :root {
          --content-width: min(100%, 75rem);
        }
        @media (min-width: 768px) {
          h2.${sectionHeaderClasses.split(' ').join('.')} {
            font-size: 2.5rem;
            line-height: 1.2;
          }
        }
        @media (min-width: 1024px) {
          h2.${sectionHeaderClasses.split(' ').join('.')} {
            font-size: 3rem;
            line-height: 1.1;
          }
        }
      `}</style>
    </>
  );

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'חיים גלעד', rating: 5, text: 'בעל נכס בטבריה שסבל מנזילה נסתרת זמן רב. אשף האינסטלציה איתר את מקור הבעיה מהר מאוד ותיקן ביסודיות. שירות מקצועי ואדיב.', location: 'טבריה' },
        { name: 'רחל דוד', rating: 5, text: 'הגיעו לטבריה תוך שעתיים מהשיחה. הטכנאי הסביר כל שלב בתהליך ולא הפתיע אותנו בתוספות מחיר. ממליצה בחום לכל תושבי האזור.', location: 'טבריה' },
        { name: 'משה כרמי', rating: 5, text: 'חיפשתי איתור נזילות בטבריה ומצאתי את אשף האינסטלציה. השירות היה מהיר, המחיר הוגן והתוצאה מושלמת. לא צריך לחפש יותר.', location: 'כנרת' },
      ]}
    >
      {customContent}
      {/* תוכן מקומי */}
      <section id="tiberias-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בטבריה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            טבריה יורדת מהמדרונות אל הכנרת, מתחת לגובה פני הים. בעיר התחתית יש בתי אבן בזלת ותיקים, ובחלקים העליונים של העיר שכונות מגורים מכל התקופות. האקלים והבנייה משפיעים כאן על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קיץ חם מאוד</h3>
              <p className="text-gray-700 leading-relaxed">
                בקיץ הארוך והחם של טבריה, המים בצנרת שעל הגג ובדוד מתחממים מאוד, והחיבורים נשחקים מהר. נזילה{' '}<Link href="/water-heaters" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מדוד השמש</Link> או מהצנרת שעל הגג מופיעה בדרך כלל ככתם בתקרה של הקומה העליונה.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתי בזלת בעיר התחתית</h3>
              <p className="text-gray-700 leading-relaxed">
                בקירות בזלת עבים, מים יכולים לנדוד רחוק לפני שהם נראים, ולא כל כתם הוא נזילה מהצנרת. שם עובדים{' '}<Link href="/leak-detection/non-destructive" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בשיטות ללא הרס</Link>, כדי לא לפגוע בקיר שקשה לשקם.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בנייה על מדרון</h3>
              <p className="text-gray-700 leading-relaxed">
                בשכונות שעל המדרונות, מי הגשם זורמים אל הקירות שצמודים להר. חלק מהרטיבות בחורף היא{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link>, ולא נזילה פנימית.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/nof-hagalil" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נוף הגליל</Link> ו<Link href="/leak-detection/service-areas/afula" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">עפולה</Link>.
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
