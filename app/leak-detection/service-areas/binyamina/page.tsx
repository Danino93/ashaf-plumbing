"use client";

import React from 'react';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';

// אנימציות בסיסיות
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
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
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3 }
};

export default function BinyaminaLeakDetectionPage() {
  // SEO Data - מותאם לכל הווריאציות של חיפוש בבנימינה
  const seoData = {
    title: 'איתור נזילות בבנימינה | שירות מקצועי 24/7 | אשף האינסטלציה',
    description: 'מומחים לאיתור נזילות בבנימינה ✓ שירות מקצועי עם מצלמה תרמית ✓ איתור נזילה בבנימינה ללא הרס ✓ מחירים הוגנים ✓ הגעה תוך 30 דקות ✓ מומחים לאיתור נזילות מים בבנימינה',
    keywords: 'איתור נזילות בבנימינה, איתור נזילה בבנימינה, מאתר נזילות בבנימינה, איתור נזילות מים בבנימינה, חברת איתור נזילות בבנימינה, שירות איתור נזילות בבנימינה, בדיקת נזילות בבנימינה, איתור נזילות בקירות בבנימינה, מצלמה טרמית בבנימינה, איתור נזילה מתחת לריצוף בבנימינה',
    ogTitle: 'שירות איתור נזילות מקצועי בבנימינה | מצלמה תרמית | אשף האינסטלציה',
    ogDescription: 'שירות מקצועי לאיתור נזילות בבנימינה והסביבה. מומחים לאיתור נזילות בקירות ומתחת לריצוף עם מצלמה תרמית. הגעה מהירה 24/7 לכל מקום בבנימינה.',
    ogImage: '/images/binyamina-leak-detection.jpg'
  };

  // Schema.org Data - מותאם לבנימינה
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'אשף האינסטלציה - איתור נזילות בבנימינה',
    description: 'שירות מקצועי לאיתור נזילות בבנימינה. מומחים לאיתור נזילות בקירות ומתחת לריצוף עם מצלמה תרמית FLIR מתקדמת.',
    url: 'https://ashaf-insta.co.il/leak-detection/service-areas/binyamina',
    telephone: '052-4516082',
    priceRange: '₪₪₪',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'בנימינה',
      addressLocality: 'בנימינה',
      addressRegion: 'חוף הכרמל',
      postalCode: '3050000',
      addressCountry: 'IL'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 32.5145,
      longitude: 34.9511
    },
    areaServed: {
      '@type': 'City',
      name: 'בנימינה-גבעת עדה',
      sameAs: 'https://he.wikipedia.org/wiki/בנימינה-גבעת_עדה'
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
      ],
      opens: '00:00',
      closes: '23:59'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי איתור נזילות בבנימינה',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות במצלמה תרמית בבנימינה',
            description: 'איתור מדויק של נזילות באמצעות מצלמה תרמית FLIR מתקדמת בבנימינה'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות מתחת לריצוף בבנימינה',
            description: 'איתור נזילות מקצועי מתחת לריצוף ללא הרס בבנימינה'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות בקירות בבנימינה',
            description: 'איתור נזילות בקירות ללא הרס בבנימינה'
          }
        }
      ]
    },
    review: {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5'
      },
      author: {
        '@type': 'Person',
        name: 'רון כהן'
      },
      reviewBody: 'שירות מעולה! הגיעו תוך 20 דקות לבנימינה ואיתרו את הנזילה במהירות. ממליץ בחום על השירות המקצועי!'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '89',
      bestRating: '5',
      worstRating: '1'
    }
  };

  // Hero Section Data - ממוקד בבנימינה
  const heroData = {
    title: 'איתור נזילות בבנימינה',
    subtitle: 'שירות מקצועי לאיתור נזילות בבנימינה',
    description: 'המומחים לאיתור נזילות בבנימינה עם מצלמה תרמית וציוד מתקדם. צוות מקצועי עם 20+ שנות ניסיון, הגעה מהירה תוך 30 דקות לכל מקום בבנימינה ומחירים הוגנים.',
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
    stats: [
      {
        value: '30',
        label: 'דקות הגעה לבנימינה',
        icon: '⚡'
      },
      {
        value: '98%',
        label: 'הצלחה באיתור',
        icon: '🎯'
      },
      {
        value: '24/7',
        label: 'זמינות בבנימינה',
        icon: '🕒'
      }
    ],
    features: [
      {
        title: 'מצלמה תרמית מתקדמת',
        description: 'איתור נזילות מדויק ללא הרס בבנימינה'
      },
      {
        title: 'צוות מקצועי',
        description: 'מומחים עם ניסיון רב בבנימינה'
      }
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
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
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
              השירות שלנו בבנימינה כולל איתור נזילות בקירות, איתור נזילות מתחת לריצוף, איתור נזילות בצנרת וטיפול בכל סוגי הנזילות. אנחנו מגיעים לכל מקום בבנימינה תוך 30 דקות ומספקים שירות מקצועי ואמין.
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
              "הגעה מהירה תוך 30 דקות לכל מקום בבנימינה",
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
            {[
              {
                question: "כמה זמן לוקח להגיע לבנימינה?",
                answer: "אנחנו מגיעים לכל מקום בבנימינה תוך 30 דקות מרגע הקריאה."
              },
              {
                question: "האם יש צורך לשבור קירות בבנימינה?",
                answer: "בזכות השימוש במצלמה תרמית וציוד מתקדם, ברוב המקרים אין צורך בהרס. אנחנו מאתרים את הנזילה בשיטות לא הרסניות."
              },
              {
                question: "האם אתם מכסים את כל שכונות בנימינה?",
                answer: "כן, אנחנו מספקים שירות בכל שכונות בנימינה, כולל שכונות חדשות ואזורי תעשייה."
              }
            ].map((item, index) => (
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
    </LeakDetectionLayout>
  );
}
