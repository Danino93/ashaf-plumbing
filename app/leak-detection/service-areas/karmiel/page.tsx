"use client";

import React from 'react';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const slideIn = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5 }
};

export default function KarmielLeakDetectionPage() {
  // SEO Data
  const seoData = {
    title: 'איתור נזילות בכרמיאל | מומחה לאיתור נזילה בכרמיאל 24/7',
    description: 'שירות מקצועי לאיתור נזילות בכרמיאל 24/7 ⭐ מומחים באיתור נזילה בכרמיאל עם מצלמה תרמית ⭐ איתור נזילות מים בכרמיאל ללא הרס ⭐ הגעה תוך 30 דקות ⭐ מחירים הוגנים',
    keywords: 'איתור נזילות בכרמיאל, איתור נזילה בכרמיאל, איתור נזילות מים בכרמיאל, מאתר נזילות בכרמיאל, חברת איתור נזילות בכרמיאל, בדיקת נזילות בכרמיאל, איתור נזילות בקירות כרמיאל, מצלמה תרמית כרמיאל',
    ogTitle: 'איתור נזילות בכרמיאל | מומחה מקצועי לאיתור נזילה',
    ogDescription: 'שירות מקצועי לאיתור נזילות בכרמיאל. מומחים באיתור נזילה בכרמיאל עם מצלמה תרמית וציוד מתקדם. הגעה מהירה 24/7 לכל מקום בכרמיאל.',
    ogImage: '/images/leak-detection-karmiel.jpg'
  };

  // Schema.org Data
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'אשף האינסטלציה - איתור נזילות בכרמיאל',
    description: 'שירות מקצועי לאיתור נזילות בכרמיאל. מומחים באיתור נזילה בכרמיאל עם מצלמה תרמית וציוד מתקדם. שירות 24/7 עם הגעה מהירה.',
    url: 'https://ashaf-insta.co.il/leak-detection/service-areas/karmiel',
    telephone: '052-4516082',
    priceRange: '₪₪₪',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'כרמיאל',
      addressLocality: 'כרמיאל',
      addressRegion: 'צפון',
      postalCode: '2161401',
      addressCountry: 'IL'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 32.9167,
      longitude: 35.3
    },
    areaServed: {
      '@type': 'City',
      name: 'כרמיאל',
      sameAs: 'https://he.wikipedia.org/wiki/כרמיאל'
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
      name: 'שירותי איתור נזילות בכרמיאל',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות במצלמה תרמית בכרמיאל',
            description: 'איתור מדויק של נזילות בכרמיאל באמצעות מצלמה תרמית FLIR מתקדמת'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות מתחת לריצוף בכרמיאל',
            description: 'איתור נזילות בצנרת תת רצפתית בכרמיאל ללא הרס'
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
        name: 'דני כהן'
      },
      reviewBody: 'שירות מעולה ומקצועי. הגיעו תוך חצי שעה ואיתרו את הנזילה במהירות. ממליץ בחום!'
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
    title: 'איתור נזילות בכרמיאל',
    subtitle: 'מומחה מקצועי לאיתור נזילה בכרמיאל',
    description: 'שירות מקצועי לאיתור נזילות בכרמיאל והסביבה עם מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילה בכרמיאל עם הגעה מהירה תוך 30 דקות, מחירים הוגנים ושירות 24/7.',
    mainImage: {
      src: '/images/leak-detection-karmiel.jpg',
      alt: 'איתור נזילות בכרמיאל - שירות מקצועי עם מצלמה תרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'איתור נזילות בכרמיאל', href: '/leak-detection/service-areas/karmiel' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בכרמיאל',
    subtitle: 'שירות מקצועי לאיתור נזילה בכרמיאל',
    description: 'צוות המומחים שלנו בכרמיאל מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות. אנחנו מתמחים באיתור נזילות מים בכרמיאל ללא הרס.',
    image: {
      src: '/images/leak-detection-expert-karmiel.jpg',
      alt: 'מומחה לאיתור נזילות בכרמיאל עם מצלמה תרמית'
    },
    stats: [
      {
        value: '98%',
        label: 'הצלחה באיתור נזילות בכרמיאל',
        icon: '🎯'
      },
      {
        value: '30',
        label: 'דקות הגעה לכל מקום בכרמיאל',
        icon: '⚡'
      },
      {
        value: '24/7',
        label: 'זמינות בכרמיאל',
        icon: '🕒'
      }
    ],
    features: [
      {
        title: 'מצלמה תרמית מתקדמת',
        description: 'איתור מדויק של נזילות סכרמיאל'
      },
      {
        title: 'צוות מקצועי מכרמיאל',
        description: 'מומחים עם ניסיון רב באזור'
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'technology-comparison', label: 'השוואת טכנולוגיות', href: '#technology-comparison' },
    { id: 'diagnostic-questionnaire', label: 'שאלון אבחון', href: '#diagnostic-questionnaire' },
    { id: 'seasonal-guide', label: 'מדריך עונתי', href: '#seasonal-guide' },
    { id: 'innovation', label: 'חדשנות וטכנולוגיה', href: '#innovation' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  // Custom Content for Karmiel
  const customContent = (
    <>
      {/* אודות השירות בכרמיאל */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        id="about"
        className="mb-16"
      >
        <div className="prose max-w-none text-center">
          <motion.h2 
            variants={fadeInUp} 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
          >
            איתור נזילות מקצועי בכרמיאל
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg mb-4 mx-auto">
            אנו מספקים שירות מקצועי לאיתור נזילות בכרמיאל והסביבה, עם דגש על איכות, מקצועיות ושירות אמין.
          </motion.p>
        </div>

        <motion.div
          variants={staggerChildren}
          className="grid md:grid-cols-3 gap-6 mt-8"
        >
          {[
            { icon: '🎯', title: 'מקצועיות', text: 'צוות מומחים לאיתור נזילות בכרמיאל' },
            { icon: '⚡', title: 'זמינות', text: 'שירות איתור נזילה בכרמיאל 24/7' },
            { icon: '💰', title: 'מחיר הוגן', text: 'תעריפים הוגנים לתושבי כרמיאל' }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* השוואת טכנולוגיות */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        id="technology-comparison"
        className="mb-16"
      >
        <motion.h2 
          variants={fadeInUp} 
          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
        >
          השוואת טכנולוגיות איתור נזילות
        </motion.h2>
        <motion.div
          variants={slideIn}
          className="overflow-x-auto"
        >
          <table className="w-full bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <thead className="bg-blue-50">
              <tr>
                <th className="p-4 text-right">טכנולוגיה</th>
                <th className="p-4 text-right">יתרונות</th>
                <th className="p-4 text-right">חסרונות</th>
                <th className="p-4 text-right">מקרים מתאימים</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-4 font-bold">מצלמה תרמית</td>
                <td className="p-4">איתור מדויק, ללא הרס</td>
                <td className="p-4">מחיר גבוה יחסית</td>
                <td className="p-4">נזילות בקירות ותקרות</td>
              </tr>
              <tr className="border-t">
                <td className="p-4 font-bold">גז חנקן</td>
                <td className="p-4">יעיל לצנרת תת-קרקעית</td>
                <td className="p-4">דורש זמן התקנה</td>
                <td className="p-4">נזילות מתחת לריצוף</td>
              </tr>
              <tr className="border-t">
                <td className="p-4 font-bold">מצלמת צנרת</td>
                <td className="p-4">צפייה ישירה בבעיה</td>
                <td className="p-4">מוגבל לצנרת נגישה</td>
                <td className="p-4">סתימות וקורוזיה</td>
              </tr>
            </tbody>
          </table>
        </motion.div>
      </motion.section>

      {/* שאלון אבחון */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        id="diagnostic-questionnaire"
        className="mb-16"
      >
        <motion.h2 
          variants={fadeInUp} 
          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
        >
          שאלון אבחון ראשוני
        </motion.h2>
        <motion.div
          variants={slideIn}
          className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
        >
          <form className="space-y-6">
            <div>
              <label className="block font-bold mb-2">היכן אתם חושדים שיש נזילה?</label>
              <select className="w-full p-3 border rounded-lg">
                <option>בקיר</option>
                <option>בתקרה</option>
                <option>מתחת לריצוף</option>
                <option>בצנרת חיצונית</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-2">האם יש סימני רטיבות נראים לעין?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center">
                  <input type="radio" name="visible-signs" className="ml-2" />
                  <span>כן</span>
                </label>
                <label className="inline-flex items-center">
                  <input type="radio" name="visible-signs" className="ml-2" />
                  <span>לא</span>
                </label>
              </div>
            </div>
            <button type="button" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              קבל המלצה ראשונית
            </button>
          </form>
        </motion.div>
      </motion.section>

      {/* מדריך עונתי */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerChildren}
        id="seasonal-guide"
        className="mb-16"
      >
        <motion.h2 
          variants={fadeInUp} 
          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
        >
          מדריך עונתי לאיתור נזילות
        </motion.h2>
        <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '🌸', season: 'אביב', tasks: ['בדיקת נזקי החורף', 'טיפול במערכת הניקוז', 'בדיקת אטימות הגג'] },
            { icon: '☀️', season: 'קיץ', tasks: ['בדיקת מערכת המיזוג', 'איתור נזילות בצנרת חיצונית', 'טיפול במערכת ההשקיה'] },
            { icon: '🍂', season: 'סתיו', tasks: ['הכנה לחורף', 'ניקוי מרזבים', 'בדיקת בידוד צנרת'] },
            { icon: '❄️', season: 'חורף', tasks: ['מניעת קפיאת צנרת', 'בדיקת דליפות גשם', 'טיפול בלחות'] }
          ].map((season, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{season.icon}</div>
              <h3 className="text-xl font-bold mb-4">{season.season}</h3>
              <ul className="space-y-2">
                {season.tasks.map((task, taskIndex) => (
                  <li key={taskIndex}>• {task}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* חדשנות באיתור נזילות */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        id="innovation"
        className="mb-16"
      >
        <motion.h2 
          variants={fadeInUp} 
          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
        >
          חדשנות באיתור נזילות
        </motion.h2>
        <motion.div
          variants={slideIn}
          className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={staggerChildren}>
              <h3 className="text-2xl font-bold mb-6">טכנולוגיות חדשניות</h3>
              <div className="space-y-4">
                {[
                  {
                    title: 'מערכות AI לזיהוי נזילות',
                    desc: 'שימוש בבינה מלאכותית לניתוח דפוסי צריכת מים וזיהוי חריגות'
                  },
                  {
                    title: 'חיישנים חכמים',
                    desc: 'מערכת ניטור רציפה המתריעה על נזילות בזמן אמת'
                  },
                  {
                    title: 'רחפנים תרמיים',
                    desc: 'שימוש ברחפנים עם מצלמות תרמיות לאיתור נזילות בגגות ומבנים גבוהים'
                  }
                ].map((tech, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow duration-300"
                  >
                    <h4 className="font-bold mb-2">{tech.title}</h4>
                    <p>{tech.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>
    </>
  );

  return (
    <LeakDetectionLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {customContent}
    </LeakDetectionLayout>
  );
}
