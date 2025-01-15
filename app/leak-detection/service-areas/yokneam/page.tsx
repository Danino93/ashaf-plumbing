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

const fadeInScale = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

export default function YokneamLeakDetectionPage() {
  // SEO Data
  const seoData = {
    title: 'איתור נזילות ביקנעם ⭐ מצלמה תרמית | בדיקת נזילות מים | אשף האינסטלציה',
    description: 'מומחים לאיתור נזילות ביקנעם והסביבה 📱 מצלמה תרמית מתקדמת לבדיקת נזילות ✓ שירות 24/7 ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים ✓ איתור נזילות מים ללא הרס ביקנעם עילית ואלונים',
    keywords: 'איתור נזילות ביקנעם, בדיקת נזילות ביקנעם, מצלמה תרמית ביקנעם, איתור נזילה ביקנעם עילית, בדיקת נזילה ביקנעם, איתור נזילות מים ביקנעם, מאתר נזילות ביקנעם, חברת איתור נזילות ביקנעם, איתור נזילות בקירות ביקנעם, איתור נזילות מתחת לריצוף ביקנעם, שירות איתור נזילות ביקנעם',
    ogTitle: 'שירות איתור נזילות מקצועי ביקנעם | מצלמה תרמית לאיתור נזילות',
    ogDescription: 'שירות מקצועי לאיתור נזילות ביקנעם והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף עם מצלמה תרמית FLIR מתקדמת. הגעה מהירה 24/7 ומחירים הוגנים.',
    ogImage: '/images/yokneam-leak-detection.jpg'
  };

  // Schema.org Data
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'אשף האינסטלציה - איתור נזילות ביקנעם',
    description: 'שירות מקצועי לאיתור נזילות מים ביקנעם והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    image: '/images/yokneam-leak-detection.jpg',
    url: 'https://ashaf-insta.co.il/leak-detection/service-areas/yokneam',
    telephone: '052-4516082',
    priceRange: '₪₪₪',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'שירות בכל יקנעם והסביבה',
      addressLocality: 'יקנעם',
      addressRegion: 'חיפה',
      postalCode: '2069200',
      addressCountry: 'IL'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 32.6559,
      longitude: 35.1082
    },
    areaServed: {
      '@type': 'City',
      name: 'יקנעם עילית, אלונים, רמת ישי והסביבה',
      sameAs: 'https://he.wikipedia.org/wiki/יקנעם_עילית'
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '00:00',
      closes: '23:59'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי איתור נזילות ביקנעם',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות במצלמה תרמית',
            description: 'שירות איתור נזילות מקצועי באמצעות מצלמה תרמית FLIR ביקנעם'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'בדיקת נזילות מים',
            description: 'בדיקת נזילות מקצועית ביקנעם עם ציוד מתקדם'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות מתחת לריצוף',
            description: 'איתור נזילות מקצועי מתחת לריצוף ביקנעם ללא הרס'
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
        name: 'יוסי כהן'
      },
      reviewBody: 'שירות מעולה! הגיעו תוך חצי שעה ואיתרו את הנזילה במהירות עם מצלמה תרמית. ממליץ בחום!'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '89',
      bestRating: '5',
      worstRating: '1'
    }
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות ביקנעם',
    subtitle: 'מומחים לאיתור נזילות מים עם מצלמה תרמית',
    description: 'שירות מקצועי לאיתור נזילות ביקנעם והסביבה. צוות מומחים עם מצלמה תרמית FLIR מתקדמת לאיתור נזילות בקירות ומתחת לריצוף. הגעה מהירה 24/7 ומחירים הוגנים.',
    mainImage: {
      src: '/images/yokneam-leak-detection.jpg',
      alt: 'איתור נזילות ביקנעם עם מצלמה תרמית - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'יקנעם', href: '/leak-detection/service-areas/yokneam' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'מומחים לאיתור נזילות ביקנעם',
    subtitle: 'שירות מקצועי עם מצלמה תרמית',
    description: 'צוות המומחים שלנו ביקנעם מצויד במצלמה תרמית FLIR מתקדמת ובטכנולוגיה חדישה לאיתור נזילות. אנו מתמחים באיתור נזילות בקירות, מתחת לריצוף ובצנרת התת-קרקעית.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה לאיתור נזילות ביקנעם עם מצלמה תרמית'
    },
    stats: [
      {
        value: '30',
        label: 'דקות זמן הגעה',
        icon: '⚡'
      },
      {
        value: '100%',
        label: 'שביעות רצון',
        icon: '⭐'
      },
      {
        value: '24/7',
        label: 'זמינות',
        icon: '🕒'
      }
    ],
    features: [
      {
        title: 'מצלמה תרמית FLIR',
        description: 'איתור מדויק של נזילות סמויות'
      },
      {
        title: 'ציוד מתקדם',
        description: 'טכנולוגיה חדישה לבדיקת נזילות'
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'calculator', label: 'מחשבון חיסכון', href: '#calculator' },
    { id: 'emergency', label: 'מידע לשעת חירום', href: '#emergency' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'prevention', label: 'מדריך מניעה', href: '#prevention' },
    { id: 'technology', label: 'טכנולוגיות', href: '#technology' },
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
      {/* Local Content Sections */}
      <motion.section 
        id="about" 
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <motion.div className="prose max-w-none text-center" variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            איתור נזילות מקצועי ביקנעם עם מצלמה תרמית
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            אנו מספקים שירות מקצועי לאיתור נזילות ביקנעם והסביבה, כולל יקנעם עילית, אלונים, רמת ישי והאזור כולו. הצוות המקצועי שלנו מצויד במצלמה תרמית FLIR מתקדמת, מכשור אלקטרוני לבדיקת נזילות וציוד מתקדם נוסף לאיתור מדויק של נזילות מים.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            השירות שלנו מתמחה באיתור נזילות בכל סוגי המבנים ביקנעם - בתים פרטיים, דירות, מבני מסחר ותעשייה. אנו מבצעים בדיקת נזילות מקיפה בקירות, מתחת לריצוף, בצנרת הביוב והמים, ובמערכות האינסטלציה השונות.
          </p>
        </motion.div>

        {/* Local Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            {
              title: "מהירות הגעה",
              description: "הגעה מהירה תוך 30 דקות לכל מקום ביקנעם והסביבה",
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              ),
              color: "blue"
            },
            {
              title: "מצלמה תרמית",
              description: "איתור נזילות מדויק עם מצלמה תרמית FLIR",
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              ),
              color: "green"
            },
            {
              title: "מחירים הוגנים",
              description: "תעריפים הוגנים ושקופים לכל סוגי השירות",
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              ),
              color: "purple"
            }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 }
              }}
              className={`bg-${benefit.color}-50 rounded-xl p-6 hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 bg-${benefit.color}-500 rounded-lg flex items-center justify-center text-white`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {benefit.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-bold">{benefit.title}</h3>
              </div>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Local Services Section */}
      <motion.section 
        id="services" 
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <motion.div 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8"
          variants={fadeInScale}
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השירותים שלנו ביקנעם
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'איתור נזילות בקירות',
                description: 'איתור מדויק של נזילות בקירות באמצעות מצלמה תרמית מתקדמת',
                icon: '🏠'
              },
              {
                title: 'איתור נזילות מתחת לריצוף',
                description: 'זיהוי נזילות תת-רצפתיות ללא צורך בהרס',
                icon: '🔍'
              },
              {
                title: 'איתור נזילות בצנרת',
                description: 'איתור נזילות בצנרת המים והביוב בעזרת ציוד מתקדם',
                icon: '🔧'
              },
              {
                title: 'בדיקת נזילות בגג',
                description: 'איתור ותיקון נזילות בגגות ומרפסות',
                icon: '🏗️'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, x: index % 2 === 0 ? -20 : 20 },
                  animate: { opacity: 1, x: 0 }
                }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{service.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* מחשבון חיסכון */}
      <motion.section 
        id="calculator"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInScale}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            variants={fadeInUp}
          >
            כמה תחסכו בטיפול מהיר בנזילה?
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <motion.div 
              className="bg-blue-50 p-6 rounded-xl"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold mb-4">חישוב עלות נזילה</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">סוג הנזילה:</label>
                  <select className="w-full p-2 border rounded-lg">
                    <option>נזילה קטנה (טפטוף)</option>
                    <option>נזילה בינונית</option>
                    <option>נזילה גדולה</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">סוג הנכס:</label>
                  <select className="w-full p-2 border rounded-lg">
                    <option>דירה</option>
                    <option>בית פרטי</option>
                    <option>עסק</option>
                  </select>
                </div>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  חשב חיסכון
                </button>
              </div>
            </motion.div>
            <motion.div 
              className="bg-green-50 p-6 rounded-xl"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold mb-4">חיסכון צפוי</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <span>חיסכון חודשי במים:</span>
                  <span className="font-bold text-green-600">₪150-300</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span>מניעת נזקי רטיבות:</span>
                  <span className="font-bold text-green-600">₪1000-5000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>חיסכון שנתי מוערך:</span>
                  <span className="font-bold text-green-600">₪2800-8400</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* מרכז מידע חירום */}
      <motion.section 
        id="emergency"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <div className="bg-red-50 rounded-2xl p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מה לעשות במקרה של נזילה דחופה?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="text-xl font-bold mb-4 text-red-600">צ'קליסט חירום</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-red-600">1.</span>
                    <span>סגרו את ברז המים הראשי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600">2.</span>
                    <span>נתקו חשמל באזור הנזילה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600">3.</span>
                    <span>צלמו את הנזק לביטוח</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600">4.</span>
                    <span>התקשרו אלינו לטיפול מיידי</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4">איך לסגור ברז ראשי?</h3>
                <div className="aspect-video bg-gray-100 rounded-lg mb-4">
                  {/* כאן יהיה סרטון הדרכה */}
                </div>
                <p className="text-gray-600">
                  צפו בסרטון ההדרכה הקצר שלנו המסביר איך לאתר ולסגור את ברז המים הראשי בבית
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">מפת ברזים ראשיים נפוצים</h3>
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">בניין דירות</h4>
                  <p className="text-gray-600">בדרך כלל נמצא בארון המים בקומת הכניסה</p>
                </div>
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">בית פרטי</h4>
                  <p className="text-gray-600">בדרך כלל בחזית הבית ליד שעון המים</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">מבנה מסחרי</h4>
                  <p className="text-gray-600">בדרך כלל בחדר אחזקה או בכניסה למבנה</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* שאלות נפוצות אינטראקטיביות */}
      <motion.section 
        id="faq"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            variants={fadeInUp}
          >
            שאלות נפוצות על איתור נזילות
          </motion.h2>
          <div className="space-y-4">
            {[
              {
                question: 'כמה זמן לוקח לאתר נזילה?',
                answer: 'בממוצע, איתור נזילה אורך בין 30-60 דקות, תלוי במורכבות המקרה ובסוג הנזילה. עם המצלמה התרמית שלנו, אנחנו יכולים לאתר את מקור הנזילה במהירות וביעילות.',
                icon: '⏱️'
              },
              {
                question: 'האם חייבים לשבור את הקיר או הרצפה?',
                answer: 'לא! בזכות הטכנולוגיה המתקדמת שלנו, ברוב המקרים אנחנו מאתרים את הנזילה ללא צורך בהרס. המצלמה התרמית מאפשרת לנו לראות את הנזילה מבעד לקירות ולרצפה.',
                icon: '🔨'
              },
              {
                question: 'כמה עולה בדיקת נזילות?',
                answer: 'המחיר משתנה בהתאם לסוג הבדיקה והמורכבות. אנחנו מציעים הצעת מחיר מדויקת לאחר הבנת הצרכים שלכם. התעריף הבסיסי מתחיל מ-₪350.',
                icon: '💰'
              },
              {
                question: 'האם אתם עובדים עם חברות ביטוח?',
                answer: 'כן! אנחנו עובדים עם כל חברות הביטוח המובילות ומספקים את כל המסמכים הנדרשים להגשת תביעה, כולל דוח מפורט ותמונות תרמיות.',
                icon: '📄'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.01 }}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-all"
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{faq.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* מדריך מניעה */}
      <motion.section 
        id="prevention"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            המדריך למניעת נזילות בבית
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">צ'קליסט עונתי</h3>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="font-bold text-lg mb-3">בדיקות סתיו 🍂</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת איטום חלונות וגג</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוי מרזבים ותעלות ניקוז</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="font-bold text-lg mb-3">בדיקות חורף ❄️</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בידוד צנרת מפני קפיאה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת תקינות דוד וצנרת חמה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">טיפים למניעת נזילות</h3>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">מעקב אחר חשבון המים</h4>
                      <p className="text-gray-600">בדקו את חשבון המים מדי חודש. עלייה פתאומית יכולה להעיד על נזילה.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">בדיקת אביזרי אינסטלציה</h4>
                      <p className="text-gray-600">בדקו ברזים, מקלחות ואסלות באופן קבוע לאיתור טפטופים.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">תחזוקה מונעת</h4>
                      <p className="text-gray-600">בצעו בדיקת מערכת האינסטלציה אחת לשנה על ידי איש מקצוע.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* השוואת טכנולוגיות */}
      <motion.section 
        id="technology"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השוואת טכנולוגיות לאיתור נזילות
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'מצלמה תרמית',
                icon: '🔍',
                advantages: [
                  'איתור מדויק ללא הרס',
                  'זיהוי נזילות בקירות ומתחת לריצוף',
                  'תוצאות מיידיות',
                  'תיעוד ויזואלי מקיף'
                ],
                recommended: true
              },
              {
                title: 'בדיקת גז',
                icon: '💨',
                advantages: [
                  'יעיל לצנרת תת-קרקעית',
                  'מתאים לצנרת ארוכה',
                  'איתור נקודתי של הנזילה'
                ],
                recommended: false
              },
              {
                title: 'אולטרסאונד',
                icon: '📡',
                advantages: [
                  'זיהוי רעשי זרימה חריגים',
                  'יעיל לצנרת נגישה',
                  'ללא שימוש בחומרים'
                ],
                recommended: false
              }
            ].map((tech, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.03 }}
                className={`rounded-xl p-6 ${tech.recommended ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50'}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{tech.icon}</span>
                  <h3 className="text-xl font-bold">{tech.title}</h3>
                </div>
                <ul className="space-y-2">
                  {tech.advantages.map((advantage, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{advantage}</span>
                    </li>
                  ))}
                </ul>
                {tech.recommended && (
                  <div className="mt-4 bg-blue-100 rounded-lg p-2 text-center text-blue-800 font-bold">
                    הטכנולוגיה המומלצת ביותר
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Emergency Call Section */}
      <motion.section 
        id="contact"
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInScale}
      >
        <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
          <motion.div 
            className="flex items-center justify-between flex-wrap gap-6"
            whileHover={{ scale: 1.02 }}
          >
            <div>
              <h2 className="text-2xl font-bold text-red-800 mb-2">
                נזילת מים דחופה ביקנעם?
              </h2>
              <p className="text-red-600">
                אל תחכו! צרו קשר עכשיו לטיפול מיידי
              </p>
            </div>
            <a
              href="tel:052-4516082"
              className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              052-4516082
            </a>
          </motion.div>
        </div>
      </motion.section>
    </LeakDetectionLayout>
  );
}
