"use client";

import React from 'react';
import Link from 'next/link';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בהוד השרון והסביבה. מומחים בגילוי נזילות מים, ביוב וגז עם ציוד מתקדם וטכנולוגיה חדישה.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בהוד השרון עם ציוד מתקדם',
  features: [
    'מצלמה תרמית FLIR מתקדמת',
    'ציוד מתקדם לאיתור נזילות',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה בחצי שעה-שעה'
  ],
  benefits: [
    'איתור מדויק של נזילות',
    'מניעת נזקי רטיבות',
    'חיסכון בעלויות תיקון',
    'שירות מקצועי ואמין',
    'אחריות על העבודה'
  ],
  images: [
    {
      url: '/images/leak-detection-hod-hasharon.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בהוד השרון'
    },
    {
      url: '/images/leak-detection-expert.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בהוד השרון'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'hod-hasharon',
  name: 'הוד השרון',
  nameInEnglish: 'Hod HaSharon',
  region: 'השרון',
  description: 'הוד השרון היא עיר במחוז המרכז, ישראל. העיר ממוקמת בלב אזור השרון, בין כפר סבא לרמת השרון.',
  coordinates: {
    latitude: 32.1590,
    longitude: 34.8934
  }
};

export default function HodHasharonLeakDetection() {
  const seoData = {
    title: 'איתור נזילות בהוד השרון | לא מאתרים לא משלמים',
    description: 'חשבון מים גבוה בהוד השרון? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בהוד השרון', 'גילוי נזילות בהוד השרון', 'בדיקת נזילות בהוד השרון', 'איתור נזילות מים בהוד השרון', 'חברת איתור נזילות בהוד השרון', 'איתור נזילות בקירות הוד השרון', 'איתור נזילות מתחת לריצוף הוד השרון', 'מומחה לאיתור נזילות בהוד השרון', 'שירות איתור נזילות בהוד השרון', 'חברה לגילוי נזילות בהוד השרון'],
    openGraph: {
      title: 'איתור נזילות בהוד השרון | לא מאתרים לא משלמים',
      description: 'חשבון מים גבוה בהוד השרון? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/hod-hasharon',
      images: [
        {
          url: '/images/leak-detection-hod-hasharon.jpg',
          alt: 'איתור נזילות בהוד השרון'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/hod-hasharon'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בהוד השרון',
    subtitle: 'המומחים לאיתור נזילה בהוד השרון',
    description: 'בתים פרטיים בהוד השרון עם גינות גדולות — נזילות בצנרת חיצונית ותת-קרקעית שלא נראות לעין. מאתרים בדיוק ללא הרס לגינה ולמבנה. לא מאתרים — לא משלמים.'
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - איתור נזילות בהוד השרון",
    "description": "שירות מקצועי לאיתור נזילות בהוד השרון והסביבה. מומחים בגילוי נזילות מים, ביוב וגז עם ציוד מתקדם וטכנולוגיה חדישה.",
    "url": "https://ashaf-d.com/leak-detection/service-areas/hod-hasharon",
    "telephone": "052-4516082",
    "priceRange": "₪₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "הוד השרון",
      "addressRegion": "השרון",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.1590,
      "longitude": 34.8934
    },
    "areaServed": {
      "@type": "City",
      "name": "הוד השרון",
      "sameAs": "https://he.wikipedia.org/wiki/הוד_השרון"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי איתור נזילות",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור נזילות מים",
            "description": "שירות מקצועי לאיתור נזילות מים בבתים ובעסקים בהוד השרון"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "גילוי נזילות בצנרת",
            "description": "איתור מדויק של נזילות בצנרת המים והביוב"
          }
        }
      ]
    },
    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "רון כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי. הגיעו במהירות ואיתרו את הנזילה בדיוק רב. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.87",
      "reviewCount": "782",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const heroData = {
    title: "איתור נזילות בהוד השרון",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בהוד השרון והסביבה. אנו משתמשים בטכנולוגיה המתקדמת ביותר כדי לאתר נזילות ביעילות ובמהירות.",
    mainImage: {
      src: "/images/leak-detection-hero.jpg",
      alt: "איתור נזילות בהוד השרון"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "איתור נזילות",
        href: "/leak-detection"
      },
      {
        label: "אזורי שירות",
        href: "/leak-detection/service-areas"
      },
      {
        label: "הוד השרון",
        href: "/leak-detection/service-areas/hod-hasharon"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות בהוד השרון",
    subtitle: "טכנולוגיה מתקדמת ושירות מקצועי",
    description: "אנו מתמחים באיתור נזילות בהוד השרון תוך שימוש בציוד המתקדם ביותר בשוק, כולל מצלמה טרמית, גלאי רטיבות דיגיטליים וציוד אקוסטי מתקדם.",
    image: {
      src: "/images/leak-detection-expert.jpg",
      alt: "צוות המומחים שלנו לאיתור נזילות"
    },
    features: [
      'מצלמה תרמית מתקדמת לאיתור מדויק',
      'ציוד אקוסטי לזיהוי נזילות',
      'צוות מקצועי עם ניסיון רב בהוד השרון',
      'שירות 24/7 בכל אזור הוד השרון'
    ],
    benefits: [
      'איתור מדויק של נזילות ללא הרס',
      'חיסכון בזמן ובעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין'
    ]
  };

  const navigationData = [
    {
      id: "about",
      label: "אודות",
      href: "#about"
    },
    {
      id: "advantages",
      label: "יתרונות",
      href: "#advantages"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "testimonials",
      label: "המלצות",
      href: "#testimonials"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    },
    {
      id: "technology",
      label: "טכנולוגיות",
      href: "#technology"
    },
    {
      id: "maintenance",
      label: "מדריך תחזוקה",
      href: "#maintenance"
    },
    {
      id: "green",
      label: "קהילה ירוקה",
      href: "#green"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 1, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerChildren = {
    initial: { opacity: 1 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  const slideIn = {
    initial: { opacity: 1, x: -60 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const scaleIn = {
    initial: { opacity: 1, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      reviews={[
        { name: 'גלית מור', rating: 5, text: 'נזילה בקיר הסלון בהוד השרון — שלחו טכנאי תוך שעה. זיהה את הצינור הפגוע בדיוק, תיקן בלי לפגוע בריצוף. שירות יוצא דופן.', location: 'הוד השרון' },
        { name: 'אמיר שגב', rating: 5, text: 'הצינור הראשי שלנו נזל בגינה. אשף האינסטלציה הגיע לבית בהוד השרון, איתר את הנזילה בדיוק ותיקן ביום אחד. מקצוען אמיתי.', location: 'הוד השרון' },
        { name: 'דינה פלד', rating: 5, text: 'ממליצה בחום על אשף האינסטלציה. חיפשתי איתור נזילות בהוד השרון וקיבלתי שירות ברמה הגבוהה ביותר - מהיר, מדויק ובמחיר הוגן.', location: 'כפר סירקין' },
      ]}
    >
      <div className="space-y-16">
        {/* סקשן אודות */}
        <motion.section 
          {...fadeInUp}
          id="about" 
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">איתור נזילות מקצועי בהוד השרון</h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <motion.p variants={slideIn}>
              אנו מספקים שירות מקצועי ומהיר לאיתור נזילות בהוד השרון והסביבה. צחברה מובילה בתחום איתור הנזילות בהוד השרון, אנו מתמחים בגילוי נזילות מים בכל רחבי העיר - מרמת הדר ועד גיל עמל, מנווה נאמן ועד מגדיאל.
            </motion.p>
            <motion.p variants={slideIn}>
              צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר בתחום, כולל מצלמות טרמיות, גלאי רטיבות דיגיטליים וציוד אקוסטי מתקדם. אנו מתמחים באיתור נזילות בקירות, איתור נזילות מתחת לריצוף, ואיתור נזילות בצנרת המים והביוב.
            </motion.p>
            <motion.p variants={slideIn}>
              הניסיון הרב שלנו באיתור נזילות בהוד השרון מאפשר לנו להגיע במהירות לכל נקודה בעיר ולספק פתרונות מדויקים. אנו מכירים היטב את מערכות האינסטלציה בבניינים הוותיקים במרכז העיר, כמו גם בשכונות החדשות כמו הוד השרון הירוקה.
            </motion.p>
          </motion.div>
        </motion.section>

        {/* סקשן יתרונות */}
        <motion.div 
          variants={staggerChildren}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
          id="advantages"
        >
          <motion.div 
            variants={scaleIn}
            whileHover={{ scale: 1.05 }}
            className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition-colors"
          >
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">זמינות מיידית בהוד השרון</h3>
            <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בהוד השרון והסביבה</p>
          </motion.div>
          <motion.div 
            variants={scaleIn}
            whileHover={{ scale: 1.05 }}
            className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition-colors"
          >
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">מומחיות מקומית</h3>
            <p className="text-gray-600">היכרות מעמיקה עם מערכות האינסטלציה בהוד השרון</p>
          </motion.div>
          <motion.div 
            variants={scaleIn}
            whileHover={{ scale: 1.05 }}
            className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition-colors"
          >
            <div className="text-4xl mb-4">💪</div>
            <h3 className="text-xl font-bold mb-2">ניסיון מוכח</h3>
            <p className="text-gray-600">אלפי לקוחות מרוצים בהוד השרון והסביבה</p>
          </motion.div>
        </motion.div>

        {/* סקשן שירותים */}
        <motion.section 
          {...fadeInUp}
          id="services" 
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שירותי איתור נזילות בהוד השרון</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold">איתור נזילות מים בהוד השרון</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>איתור נזילות בצנרת המים בבתים פרטיים</li>
                <li>גילוי נזילות בקירות בבנייני מגורים</li>
                <li>איתור נזילות מתחת לריצוף בדירות</li>
                <li>טיפול בנזילות בגגות ובמרפסות</li>
                <li>איתור נזילות בחדרי אמבטיה ומטבחים</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold">שירותים מקצועיים נוספים</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>בדיקת נזילות גז במבנים</li>
                <li>איתור נזילות ביוב וניקוז</li>
                <li>צילום צנרת מתקדם בטכנולוגיית HD</li>
                <li>איתור נזילות בבריכות שחייה</li>
                <li>פתרונות לנזילות במערכות השקיה</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/*סקשן אזורי שירות */}
        <motion.section 
          {...fadeInUp}
          id="areas"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אזורי שירות בהוד השרון</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold mb-2">מרכז העיר</h3>
              <ul className="text-gray-600 space-y-1">
                <li>רחוב הבנים ומרכז העיר</li>
                <li>דרך רמתיים וסביבתה</li>
                <li>רחוב השקמים והסביבה</li>
                <li>אזור העירייה</li>
                <li>מתחם התחנה המרכזית</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold mb-2">שכונות צפוניות</h3>
              <ul className="text-gray-600 space-y-1">
                <li>גיל עמל א׳ וב׳</li>
                <li>נווה נאמן הוותיקה והחדשה</li>
                <li>רמת הדר החדשה</li>
                <li>הוד השרון הירוקה</li>
                <li>מתחם 1200</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold mb-2">שכונות דרומיות</h3>
              <ul className="text-gray-600 space-y-1">
                <li>מגדיאל</li>
                <li>נווה הדר</li>
                <li>גני צבי</li>
                <li>רמות מנחם</li>
                <li>פארק תעשיות נווה נאמן</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-xl font-bold mb-4">למה לבחור בנו לאיתור נזילות בהוד השרון?</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>זמינות מיידית בכל רחבי הוד השרון</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>ציוד מתקדם לאיתור נזילות ללא הרס</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>מומחים מוסמכים עם ניסיון רב</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>מחירים הוגנים ושקיפות מלאה</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>שירות אדיב ומקצועי 24/7</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>אחריות מלאה על העבודה</span>
              </li>
            </ul>
          </div>
        </motion.section>

        {/*סקשן י שאלות נפוצות */}
        <MidPageCTA
          title="חשדו בנזילה בהוד השרון?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section 
          {...fadeInUp}
          
id="faq"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שאלות נפוצות על איתור נזילות בהוד השרון</h2>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "איך מטפלים בנזילות בווילות בהוד השרון הירוקה?",
              "a": "בשכונות הווילות החדשות (הוד השרון הירוקה, אזור הכפר הירוק) אנו מבצעים איתור מקיף של מערכות המים, הגינה, הבריכה ומערכות השקיה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). זמן הגעה: בין חצי שעה לשעה."
            },
            {
              "q": "נזילה בדירה בשכונות הותיקות (מגדיאל, רמת הדר) - מה לעשות?",
              "a": "בשכונות הותיקות של הוד השרון הצנרת בת עשרות שנים. אנו מבצעים איתור מדויק ללא פגיעה במבנה, באמצעות מצלמה תרמית וציוד אקוסטי. הדוח כולל המלצות למניעת נזילות עתידיות וייעוץ לגבי חידוש צנרת."
            },
            {
              "q": "מה העלות של איתור נזילה בהוד השרון?",
              "a": "המחיר נע בין 1,200 ל-1,800 ₪ (לא כולל מע״מ), תלוי במורכבות העבודה. בווילות גדולות או במערכות מורכבות עשוי להיות תוספת קלה. אנו מספקים הערכת מחיר ברורה לפני תחילת העבודה."
            },
            {
              "q": "האם אתם זמינים בשבתות וחגים בהוד השרון?",
              "a": "כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מכסים את כל הוד השרון והסביבה, עם זמן תגובה מהיר."
            }
          ]} />
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">איך מטפלים בנזילות בווילות בהוד השרון הירוקה?</h3>
              <p className="text-gray-600">
                בשכונות הווילות החדשות (הוד השרון הירוקה, אזור הכפר הירוק) אנו מבצעים איתור מקיף של מערכות המים, הגינה, הבריכה ומערכות השקיה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). זמן הגעה: בין חצי שעה לשעה.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">נזילה בדירה בשכונות הותיקות (מגדיאל, רמת הדר) - מה לעשות?</h3>
              <p className="text-gray-600">
                בשכונות הותיקות של הוד השרון הצנרת בת עשרות שנים. אנו מבצעים איתור מדויק ללא פגיעה במבנה, באמצעות מצלמה תרמית וציוד אקוסטי. הדוח כולל המלצות למניעת נזילות עתידיות וייעוץ לגבי חידוש צנרת.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">מה העלות של איתור נזילה בהוד השרון?</h3>
              <p className="text-gray-600">
                המחיר נע בין 1,200 ל-1,800 ₪ (לא כולל מע״מ), תלוי במורכבות העבודה. בווילות גדולות או במערכות מורכבות עשוי להיות תוספת קלה. אנו מספקים הערכת מחיר ברורה לפני תחילת העבודה.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">האם אתם זמינים בשבתות וחגים בהוד השרון?</h3>
              <p className="text-gray-600">
                כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מכסים את כל הוד השרון והסביבה, עם זמן תגובה מהיר.
              </p>
            </div>
          </div>
        </motion.section>

        {/*סקשן המלצות */}
        <motion.section 
          {...fadeInUp}
          id="testimonials"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מה הלקוחות שלנו אומרים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                  👤
                </div>
                <div>
                  <h3 className="font-bold">רון כהן</h3>
                  <div className="text-yellow-400">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-600">
                "הגיעו במהירות, איתרו את הנזילה בדיוק רב ופתרו את הבעיה. מקצועיים ואדיבים מאוד!"
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                  👤
                </div>
                <div>
                  <h3 className="font-bold">מיכל לוי</h3>
                  <div className="text-yellow-400">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-600">
                "שירות מעולה! איתרו נזילה מתחת לריצוף ללא צורך בהרס. ממליצה בחום!"
              </p>
            </div>
          </div>
        </motion.section>

        {/*סקשן י צור קשר */}
        <motion.section 
          {...fadeInUp}
          id="contact" 
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">צור קשר</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <h4 className="font-bold">טלפון</h4>
                    <a href="tel:+972524516082" className="text-blue-600 hover:underline">052-4516082</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-2xl">📧</span>
                  <div>
                    <h4 className="font-bold">אימייל</h4>
                    <a href="mailto:danino93@gmail.com" className="text-blue-600 hover:underline">
                      danino93@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-2xl">🕒</span>
                  <div>
                    <h4 className="font-bold">שעות פעילות</h4>
                    <p className="text-gray-600">זמינים 24/7 לקריאות חירום</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">אזורי שירות נוספים</h3>
              <ul className="grid grid-cols-2 gap-2 text-gray-600">
                <li>כפר סבא</li>
                <li>רעננה</li>
                <li>הרצליה</li>
                <li>רמת השרון</li>
                <li>פתח תקווה</li>
                <li>תל אביב</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/*סקשן י מדריך תירום */}
        <motion.section 
          {...fadeInUp}
          id="emergency"
          className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך חירום לטיפול בנזילות</h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <motion.div 
              variants={slideIn}
              className="space-y-6"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-red-500 text-2xl">🚨</span>
                  צעדים מיידיים במקרה של נזילה
                </h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center font-bold">1</span>
                    <div>
                      <h4 className="font-bold">סגירת ברז המים הראשי</h4>
                      <p className="text-gray-600">מיקום נפוץ: ליד שעון המים בכניסה לבית או בארון השירות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center font-bold">2</span>
                    <div>
                      <h4 className="font-bold">ניתוק החשמל באזור הרטוב</h4>
                      <p className="text-gray-600">הורדת המפסק הראשי בארון החשמל אם יש חשש להתחשמלות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center font-bold">3</span>
                    <div>
                      <h4 className="font-bold">תיעוד ראשוני</h4>
                      <p className="text-gray-600">צילום הנזק והאזור הרטוב לצורך תביעת ביטוח</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center font-bold">4</span>
                    <div>
                      <h4 className="font-bold">התקשרות לשירות חירום</h4>
                      <p className="text-gray-600">חייגו 052-4516082 לשירות 24/7</p>
                    </div>
                  </li>
                </ol>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-yellow-500 text-2xl">⚠️</span>
                  פעולות מניעה מומלצות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת לחץ מים תקופתית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>ניטור חשבון המים החודשי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת אטימות סביב כיורים ואמבטיות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>תחזוקה שוטפת של מערכת הניקוז</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן השוואת טכנולוגיות */}
        <motion.section 
          {...fadeInUp}
          id="technology"
          className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">השוואת טכנולוגיות לאיתור נזילות</h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div 
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="text-4xl mb-4">🌡️</div>
                <h3 className="text-xl font-bold mb-2">מצלמה תרמית</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-green-600">יתרונות</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• איתור נזילות ללא הרס</li>
                      <li>• זיהוי מדויק של מיקום</li>
                      <li>• יעיל לקירות וגגות</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600">חסרונות</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• עלות גבוהה יחסית</li>
                      <li>• מוגבל בעומק הסריקה</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="text-4xl mb-4">🔊</div>
                <h3 className="text-xl font-bold mb-2">ציוד אקוסטי</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-green-600">יתרונות</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• מדויק מאוד בצנרת</li>
                      <li>• יעיל לעומקים גדולים</li>
                      <li>• זיהוי נזילות קטנות</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600">חסרונות</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• רגיש לרעשי רקע</li>
                      <li>• דורש מומחיות רבה</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="text-4xl mb-4">📹</div>
                <h3 className="text-xl font-bold mb-2">צילום וידאו</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-green-600">יתרונות</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• תיעוד מלא של המצב</li>
                      <li>• זיהוי בעיות נוספות</li>
                      <li>• יעיל לצנרת ביוב</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600">חסרונות</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• דורש גישה ישירה</li>
                      <li>• לא מתאים לכל סוגי הצנרת</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
            <motion.div 
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
              className="bg-purple-50 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4">הטכנולוגיה שלנו</h3>
              <p className="text-gray-700">
                אנו משתמשים בשילוב של כל הטכנולוגיות המתקדמות ביותר, מותאמות לכל מקרה ומקרה. הציוד שלנו מכויל ומתוחזק באופן קבוע להבטחת דיוק מרבי.
              </p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן מדריך תחזוקה עונתי */}
        <motion.section 
          {...fadeInUp}
          id="maintenance"
          className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך תחזוקה עונתי למניעת נזילות</h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <motion.div 
              variants={scaleIn}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <div className="text-4xl mb-4">🌸</div>
              <h3 className="text-xl font-bold mb-4">אביב</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת מרזבים וניקוז מי גשמים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ניקוי פילטרים במערכת המים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת אטימות חלונות וגג</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={scaleIn}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <div className="text-4xl mb-4">☀️</div>
              <h3 className="text-xl font-bold mb-4">קיץ</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת מערכת ההשקיה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>טיפול במזגנים ומערכת הניקוז</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת צנרת חיצונית</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={scaleIn}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <div className="text-4xl mb-4">🍂</div>
              <h3 className="text-xl font-bold mb-4">סתיו</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>הכנה לחורף - בדיקת איטום</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>ניקוי מרזבים מעלים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת דוד שמש ואיטום</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={scaleIn}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <div className="text-4xl mb-4">❄️</div>
              <h3 className="text-xl font-bold mb-4">חורף</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בידוד צנרת מפני קפיאה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>בדיקת תקינות גג וניקוז</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>טיפול במערכת החימום</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
          <motion.div 
            variants={scaleIn}
            whileHover={{ scale: 1.05 }}
            className="mt-8 bg-green-50 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">טיפים לתחזוקה שוטפת</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold mb-2">בדיקות חודשיות</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• קריאת מונה מים וניטור צריכה</li>
                  <li>• בדיקת לחץ מים בברזים</li>
                  <li>• חיפוש סימני רטיבות</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2">בדיקות שנתיות</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• בדיקת תקינות צנרת ראשית</li>
                  <li>• ניקוי מקצועי של ביוב</li>
                  <li>• בדיקת איטום כללית</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* סקשן קהילה ירוקה */}
        <motion.section 
          {...fadeInUp}
          id="green"
          className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">קהילה ירוקה - חיסכון במים בהוד השרון</h2>
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <motion.div 
              variants={slideIn}
              className="space-y-6"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-emerald-500 text-2xl">💧</span>
                  טיפים לחיסכון במים
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-emerald-100 text-emerald-600 rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                      <span className="text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-bold">התקנת חסכמים</h4>
                      <p className="text-gray-600">חיסכון של עד 30% בצריכת המים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-emerald-100 text-emerald-600 rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                      <span className="text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-bold">גינון חסכוני במים</h4>
                      <p className="text-gray-600">שימוש בצמחייה מותאמת לאקלים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-emerald-100 text-emerald-600 rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                      <span className="text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-bold">מערכות השקיה חכמות</h4>
                      <p className="text-gray-600">תכנון לפי מזג אוויר וצרכי הגינה</p>
                    </div>
                  </li>
                </ul>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-emerald-500 text-2xl">📊</span>
                  נתוני חיסכון
                </h3>
                <div className="space-y-4">
                  <div className="relative pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block text-emerald-600">
                          חיסכון ממוצע למשק בית
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-emerald-600">
                          30%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-emerald-100">
                      <div className="w-[30%] shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
                    </div>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block text-emerald-600">
                          חיסכון בגינון
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-emerald-600">
                          50%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-emerald-100">
                      <div className="w-[50%] shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            <motion.div 
              variants={slideIn}
              className="space-y-6"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-emerald-500 text-2xl">💧🌱</span>
                  תוכניות עירוניות
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <h4 className="font-bold">מבצע החלפת ראשי מקלחת</h4>
                    <p className="text-gray-600">בשיתוף עיריית הוד השרון - החלפת ראשי מקלחת לדגמים חסכוניים</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <h4 className="font-bold">גינון בר-קיימא</h4>
                    <p className="text-gray-600">ייעוץ מקצועי לתכנון גינות חסכוניות במים</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <h4 className="font-bold">ניטור צריכה חכם</h4>
                    <p className="text-gray-600">התקנת מערכות ניטור מים חכמות בבתים משותפים</p>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-emerald-50 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-4">הצטרפו למהפכה הירוקה</h3>
                <p className="text-gray-700 mb-4">
                  אנו מזמינים אתכם להצטרף לקהילת החיסכון במים של הוד השרון. קבלו עדכונים, טיפים והטבות ייחודיות.
                </p>
                <button className="w-full bg-emerald-500 text-white py-3 rounded-lg font-bold hover:bg-emerald-600 transition-colors">
                  הצטרפו לקהילה הירוקה
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* אנימציה לכפתורי פעולה */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <a
            href="tel:+972524516082"
            className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
          >
            <motion.span
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              📞
            </motion.span>
            התקשרו עכשיו
          </a>
        </motion.div>

      </div>
      {/* תוכן מקומי */}
      <section id="hod-hasharon-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בהוד השרון: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            הוד השרון קמה מאיחוד של מושבות ותיקות, ביניהן מגדיאל ורמתיים. עד היום רוב הבתים בה צמודי קרקע או בניינים נמוכים עם חצר, לצד שכונות חדשות. בבית עם חצר הנזילה יכולה להיות במקומות שבדירה לא קיימים:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קו המים בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                קו המים הראשי עובר מהמונה אל הבית מתחת לגינה. נזילה בו נבלעת באדמה ויכולה להימשך חודשים. הסימנים הם חשבון מים שקופץ, כתם רטוב קבוע בגינה, או מונה שממשיך להסתובב כשכל הברזים סגורים. אז צריך{' '}<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>, ולפעמים קודם{' '}<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מיפוי של תוואי הצנרת</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">השקיה או בית?</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים עם גינה, חלק מהחשבון הגבוה מגיע ממערכת ההשקיה. בדיקה פשוטה היא לסגור את ברז ההשקיה ולבדוק אם המונה עדיין זז. אם כן, הנזילה בקו של הבית.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים הוותיקים הצנרת עוברת לעיתים קרובות מתחת לרצפה. נזילה שם מורגשת כרצפה חמימה או כאריחים שמתרוממים, ואחרי התיקון לפעמים צריך גם{' '}<Link href="/leak-detection/underfloor-drying" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ייבוש תת-רצפתי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/kfar-saba" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כפר סבא</Link>,{' '}<Link href="/leak-detection/service-areas/raanana" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רעננה</Link> ו<Link href="/leak-detection/service-areas/petah-tikva" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">פתח תקווה</Link>.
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
