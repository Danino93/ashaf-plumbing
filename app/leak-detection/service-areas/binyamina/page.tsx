"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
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

const listItem = {
  initial: { opacity: 1, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3 }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: "כמה זמן לוקח להגיע לבנימינה?",
                answer: "אנחנו מגיעים בחצי שעה-שעה מרגע הקריאה."
              },
              { question: "המונה ממשיך להסתובב, אבל בבית הכול יבש. איפה הנזילה?", answer: "בבתים עם חצר בבנימינה ובגבעת עדה זה סימן מוכר לנזילה בקו המים שעובר מתחת לגינה. קודם סוגרים את ברז ההשקיה ובודקים שוב את המונה. אם הוא עדיין זז, מאתרים את הקו בציוד אקוסטי ובמיפוי של תוואי הצנרת." },
              { question: "האריחים בבית ישן מתרוממים והרצפה חמימה. זו נזילה?", answer: "זה סימן נפוץ לנזילה בצנרת המים החמים שעוברת מתחת לרצפה. מצלמה תרמית מראה איפה החום מתפשט, ואחרי התיקון לפעמים צריך גם ייבוש תת-רצפתי." },
              { question: "אתם נותנים שירות גם בגבעת עדה?", answer: "כן, אנחנו נותנים שירות בבנימינה ובגבעת עדה, גם במושבות הוותיקות וגם בשכונות החדשות." }
            ];

export default function BinyaminaLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בבנימינה. מומחים לאיתור נזילות בקירות ומתחת לריצוף עם מצלמה תרמית FLIR מתקדמת.',
    shortDescription: 'איתור מדויק של נזילות מים בבנימינה',
    features: [
      'איתור נזילות בקירות',
      'גילוי נזילות תת רצפתי',
      'שימוש במצלמה תרמית',
      'איתור נזילות בצנרת',
      'בדיקת נזילות ללא הרס',
      'שירות מקצועי 24/7'
    ],
    benefits: [
      'הגעה בין חצי שעה לשעה',
      'מחירים הוגנים',
      'ניסיון עשיר מ-2018',
      'ציוד מתקדם'
    ],
    images: [
      {
        url: '/images/leak-detection-binyamina.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בבנימינה'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'binyamina',
    name: 'בנימינה',
    nameInEnglish: 'Binyamina',
    region: 'חוף הכרמל',
    description: 'בנימינה היא מושבה במועצה המקומית בנימינה-גבעת עדה, הידועה באיכות החיים הגבוהה ובתשתיות העירוניות המתקדמות',
    coordinates: {
      latitude: 32.5145,
      longitude: 34.9511
    }
  };

  const seoData = {
    title: 'איתור נזילות בבנימינה | לא מאתרים לא משלמים',
    description: 'ריח עובש? נזילה בבנימינה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בבנימינה', 'איתור נזילה בבנימינה', 'מאתר נזילות בבנימינה', 'איתור נזילות מים בבנימינה', 'חברת איתור נזילות בבנימינה', 'שירות איתור נזילות בבנימינה', 'בדיקת נזילות בבנימינה', 'איתור נזילות בקירות בבנימינה', 'מצלמה טרמית בבנימינה', 'איתור נזילה מתחת לריצוף בבנימינה'],
    openGraph: {
      title: 'איתור נזילות בבנימינה | לא מאתרים לא משלמים',
      description: 'ריח עובש? נזילה בבנימינה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/binyamina',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/leak-detection-binyamina.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בבנימינה'
        }
      ]
    },
    other: {
      'format-detection': 'telephone=yes',
      'revisit-after': '7 days'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות בבנימינה',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'יישוב קהילתי בנימינה עם בתים פרטיים וגינות גדולות — נזילות בצנרת חיצונית ותת-קרקעית קשות לאיתור. מאתרים בדיוק ללא הרס לגינה. לא מאתרים — לא משלמים.'
  };

  // Hero Section Data - ממוקד בבנימינה
  const heroData = {
    title: 'איתור נזילות בבנימינה',
    subtitle: 'שירות מקצועי לאיתור נזילות בבנימינה',
    description: 'המומחים לאיתור נזילות בבנימינה עם מצלמה תרמית וציוד מתקדם. צוות מקצועי עם ניסיון עשיר מאז 2018, הגעה מהירה בחצי שעה-שעה לכל מקום בבנימינה ומחירים הוגנים.',
    mainImage: {
      src: '/images/binyamina-leak-detection.jpg',
      alt: 'איתור נזילות בבנימינה - שירות מקצועי עם מצלמה תרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'בנימינה', href: '/leak-detection/service-areas/binyamina' }
    ]
  };

  // Expert Section Data - ממוקד בבנימינה
  const expertData = {
    title: 'המומחים לאיתור נזילות בבנימינה',
    subtitle: 'שירות מקצועי ואמין בבנימינה',
    description: 'צוות המומחים שלנו בבנימינה מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות. אנחנו מתמחים באיתור נזילות בכל רחבי בנימינה.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה לאיתור נזילות בבנימינה עם מצלמה תרמית'
    },
    features: [
      'מצלמה תרמית מתקדמת',
      'גלאי רטיבות דיגיטליים',
      'ציוד אקוסטי חדיש',
      'מערכת סיבים אופטיים',
      'ציוד לאיתור נזילות גז',
      'מכשור לבדיקת לחץ מים'
    ],
    benefits: [
      'דיוק מרבי באיתור',
      'הגעה בחצי שעה-שעה',
      'זמינות 24/7',
      'שירות מקצועי',
      'מחירים הוגנים',
      'אחריות מלאה'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'why-us', label: 'למה לבחור בנו', href: '#why-us' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'methods', label: 'שיטות איתור', href: '#methods' },
    { id: 'prevention', label: 'מניעת נזילות', href: '#prevention' },
    { id: 'old-houses', label: 'בתים ותיקים', href: '#old-houses' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'building-committee', label: 'ועדי בתים', href: '#building-committee' },
    { id: 'green-guide', label: 'מדריך ירוק', href: '#green-guide' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'יעקב זיו', rating: 5, text: 'הגיעו מהר, עבדו מקצועית ונקו אחרי עצמם. שירות של רמה אחרת.', location: 'מרכז בנימינה' },
        { name: 'רות כץ', rating: 5, text: 'איתרו נזילה בצנרת ישנה ללא הרס. חסכו לי שיפוץ יקר מאוד.', location: 'גבעת עדה, בנימינה' },
        { name: 'אלי שפיר', rating: 5, text: 'שירות מקצועי ואמין. הסבירו לי כל שלב בתהליך. ממליץ!', location: 'בנימינה גבעת עדה' },
      ]}
    >
      <div className="prose max-w-none">
        <motion.div 
          id="about"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-blue-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שירות איתור נזילות מקצועי בבנימינה
          </h3>
          <motion.div 
            variants={staggerChildren}
            className="text-gray-700 leading-relaxed space-y-4"
          >
            <motion.p variants={listItem}>
              אנו מספקים שירות מקצועי לאיתור נזילות בבנימינה. הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה המתקדמת לאיתור נזילות, כולל מצלמה תרמית FLIR, מערכות גילוי אלקטרוניות וציוד מתקדם נוסף.
            </motion.p>
            <motion.p variants={listItem}>
              השירות שלנו בבנימינה כולל איתור נזילות בקירות, איתור נזילות מתחת לריצוף, איתור נזילות בצנרת וטיפול בכל סוגי הנזילות. אנחנו מגיעים בחצי שעה-שעה ומספקים שירות מקצועי ואמין.
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div 
          id="why-us"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה לבחור בנו לאיתור נזילות בבנימינה?
          </h3>
          <motion.ul variants={staggerChildren} className="space-y-3">
            {[
              "הגעה מהירה בחצי שעה-שעה לכל מקום בבנימינה",
              "שימוש במצלמה תרמית FLIR מתקדמת לאיתור מדויק",
              "צוות מקצועי עם ניסיון רב בבנימינה",
              "מחירים הוגנים ושקופים לתושבי בנימינה"
            ].map((item, index) => (
              <motion.li 
                key={index}
                variants={listItem}
                className="flex items-center gap-3"
              >
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div 
          id="services"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="grid md:grid-cols-2 gap-8 my-8"
        >
          <motion.div 
            variants={listItem}
            className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שירותי איתור נזילות בבנימינה
            </h3>
            <motion.ul variants={staggerChildren} className="space-y-3">
              {[
                "איתור נזילות בקירות בבנימינה",
                "איתור נזילות מתחת לריצוף בבנימינה",
                "איתור נזילות בצנרת בבנימינה",
                "איתור נזילות בגג בבנימינה"
              ].map((service, index) => (
                <motion.li 
                  key={index}
                  variants={listItem}
                  className="flex items-center gap-3"
                >
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{service}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div 
            variants={listItem}
            className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שכונות בבנימינה בהן אנו פועלים
            </h3>
            <motion.ul variants={staggerChildren} className="space-y-3">
              {[
                "מרכז בנימינה",
                "שכונת הפרחים",
                "שכונת היין",
                "אזור התעשייה"
              ].map((area, index) => (
                <motion.li 
                  key={index}
                  variants={listItem}
                  className="flex items-center gap-3"
                >
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{area}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>

        <MidPageCTA
          title="חשדו בנזילה בבנימינה?"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.div 
          
id="pricing"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מחירון איתור נזילות בבנימינה
          </h3>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-6">
            <motion.div 
              variants={listItem}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">₪250</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">קריאת שירות בסיסית בבנימינה</h4>
              <p className="text-gray-600 text-sm">כולל הגעה ובדיקה ראשונית בבנימינה</p>
            </motion.div>
            <motion.div 
              variants={listItem}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-lg"
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">₪450</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">איתור נזילה מלא בבנימינה</h4>
              <p className="text-gray-600 text-sm">כולל שימוש במצלמה תרמית ואיתור מדויק</p>
            </motion.div>
          </motion.div>
          <motion.p 
            variants={listItem}
            className="text-sm text-gray-600 mt-4"
          >
            * המחירים עשויים להשתנות בהתאם למורכבות העבודה
          </motion.p>
        </motion.div>

        <motion.div 
          id="faq"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-gray-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות נפוצות - איתור נזילות בבנימינה
          </h3>
          <motion.div variants={staggerChildren} className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
              <motion.div 
                key={index}
                variants={listItem}
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h4 className="font-bold text-gray-900 mb-2">{item.question}</h4>
                <p className="text-gray-600">{item.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          id="methods"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות איתור נזילות
          </h3>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "מצלמה תרמית",
                pros: ["איתור מדויק", "ללא הרס", "מהיר ויעיל"],
                cons: ["עלות גבוהה יותר"]
              },
              {
                title: "בדיקת גז",
                pros: ["יעיל לצנרת", "מדויק מאוד"],
                cons: ["זמן ארוך יותר", "מחייב תנאים מסוימים"]
              },
              {
                title: "בדיקה אקוסטית",
                pros: ["לא פולשני", "מחיר נוח"],
                cons: ["פחות מדויק", "מוגבל בתנאים מסוימים"]
              }
            ].map((method, index) => (
              <motion.div 
                key={index}
                variants={listItem}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h4 className="text-lg font-bold text-gray-900 mb-4">{method.title}</h4>
                <ul className="space-y-3">
                  {method.pros.map((pro, i) => (
                    <motion.li 
                      key={i}
                      variants={listItem}
                      className="text-green-600"
                    >
                      ✓ {pro}
                    </motion.li>
                  ))}
                  {method.cons.map((con, i) => (
                    <motion.li 
                      key={i}
                      variants={listItem}
                      className="text-red-600"
                    >
                      ✗ {con}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div 
          id="prevention"
          className="bg-blue-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך מניעת נזילות בבנימינה
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">טיפים למניעת נזילות</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקה תקופתית של צנרת המים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ניטור חשבונות המים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תחזוקה שוטפת של אביזרי אינסטלציה</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">סימנים מחשידים</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>עלייה חריגה בחשבון המים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>כתמי רטיבות או עובש</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>רעשים חריגים בצנרת</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div 
          id="old-houses"
          className="bg-blue-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך לבתים ותיקים בבנימינה
          </h3>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">
              בתים ותיקים בבנימינה מצריכים תשומת לב מיוחדת בכל הנוגע לאיתור וטיפול בנזילות. הצנרת הישנה והמערכות המיושנות דורשות התייחסות מקצועית ומותאמת.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="text-lg font-bold text-gray-900 mb-4">אתגרים בבתים ותיקים</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>צנרת ישנה ומתכלה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>מערכות אינסטלציה מיושנות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>חיבורים ואביזרים לא תקניים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="text-lg font-bold text-gray-900 mb-4">פתרונות מותאמים</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שימוש בטכנולוגיה מתקדמת לאיתור</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>פתרונות שימור לצנרת ישנה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שדרוג מערכות תוך שמירה על המבנה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div 
          id="emergency"
          className="bg-red-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך חירום לנזילות בבנימינה
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">צעדים מיידיים</h4>
              <ol className="space-y-3 list-decimal list-inside">
                <li>סגירת ברז המים הראשי</li>
                <li>ניקוי וייבוש האזור</li>
                <li>תיעוד הנזק בתמונות</li>
                <li>יצירת קשר עם מומחה</li>
              </ol>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">ציוד חירום מומלץ</h4>
              <ul className="space-y-3">
                <li>מטליות ספיגה</li>
                <li>כלי עבודה בסיסיים</li>
                <li>פנס חירום</li>
                <li>מספרי טלפון חירום</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">מספרי חירום</h4>
              <ul className="space-y-3">
                <li>מוקד עירוני: 106</li>
                <li>תאגיד המים: 1-800-800-800</li>
                <li>אשף האינסטלציה: 052-4516082</li>
              </ul>
            </div>
          </div>
        </div>

        <div 
          id="building-committee"
          className="bg-green-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך לוועדי בתים בבנימינה
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">אחריות ועד הבית</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקות תקופתיות של צנרת משותפת</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תחזוקה מונעת</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>טיפול בתלונות דיירים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">המלצות לוועד</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ביצוע סקר תשתיות שנתי</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שמירת קשר עם אנשי מקצוע</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ניהול תקציב חירום</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div 
          id="green-guide"
          className="bg-blue-50 rounded-xl p-8 my-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מדריך ירוק לחיסכון במים בבנימינה
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">טיפים לחיסכון</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>התקנת חסכמים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תיקון נזילות קטנות</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שימוש במים אפורים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">חיסכון כספי</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>חיסכון של עד 30% בחשבון</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>החזר השקעה תוך חודשים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מניעת נזקים עתידיים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-900 mb-4">פתרונות ירוקים</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מערכות השקיה חכמות</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מיחזור מים אפורים</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ברזים חכמים</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* תוכן מקומי */}
      <section id="binyamina-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בבנימינה-גבעת עדה: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            בנימינה וגבעת עדה הן מושבות ותיקות. רוב הבתים בהן צמודי קרקע עם חצר, לצד שכונות חדשות של בתים ודירות. בבית עם חצר הנזילה יכולה להיות במקומות שבדירה לא קיימים:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קו המים בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                קו המים הראשי עובר מהמונה אל הבית מתחת לגינה. נזילה בקו כזה נבלעת באדמה ויכולה להימשך חודשים בלי שרואים אותה. הסימנים הם חשבון מים שקופץ, כתם רטוב קבוע בגינה, או מונה שממשיך להסתובב כשכל הברזים סגורים. במקרה כזה צריך{' '}<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>, ולפעמים קודם{' '}<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מיפוי של תוואי הצנרת</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">השקיה או בית?</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים עם גינה גדולה, חלק מהחשבון הגבוה מגיע ממערכת ההשקיה. בדיקה פשוטה היא לסגור את ברז ההשקיה ולבדוק אם המונה עדיין זז. אם כן, הנזילה בקו של הבית.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים ותיקים הצנרת עוברת לעיתים קרובות מתחת לרצפה. נזילה שם מורגשת כרצפה חמימה או כאריחים שמתרוממים. אחרי האיתור והתיקון, לפעמים צריך גם{' '}<Link href="/leak-detection/underfloor-drying" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ייבוש תת-רצפתי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/or-akiva" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">אור עקיבא</Link>,{' '}<Link href="/leak-detection/service-areas/caesarea" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">קיסריה</Link> ו<Link href="/leak-detection/service-areas/hadera" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדרה</Link>.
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
            href="/blog/leak-detection/water-pipe-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור צנרת מים: טכנולוגיות ושיטות מתקדמות</h3>
            <p className="mt-2 text-sm text-gray-600">טכנולוגיות ושיטות מקצועיות לאיתור נזילות בצנרת המים.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
