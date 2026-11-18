"use client";

import React from 'react';
import Link from 'next/link';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
            {
              question: "איך מטפלים בנזילות בבניינים ישנים בבת ים?",
              answer: "בבת ים יש הרבה בנ יינים ישנים עם צנרת מתכת מהשנים הראשונות. אנו מתמחים באיתור נזילות בצנרת ישנה באמצעות מצלמה תרמית ותדרי רדיו, ללא פגיעה במבנה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). זמן הגעה: בין חצי שעה לשעה.",
              icon: "🔍"
            },
            {
              question: "יש רטיבות בדירה קרוב לטיילת - זה מהים או נזילה?",
              answer: "דירות קרובות לים בבת ים חשופות ללחות גבוהה ומליחות. אנו מבצעים בדיקה תרמית מקצועית כדי לקבוע אם הרטיבות נובעת מחדירת לחות ימית, מבעיית איטום או מנזילה פנימית. הבדיקה כוללת דוח מפורט והמלצות לפתרון המדויק.",
              icon: "⏱️"
            },
            {
              question: "האם חברת הביטוח מכסה נזקי נזילות בבת ים?",
              answer: "כן, ברוב המקרים פוליסת ביטוח דירה מכסה נזקי נזילות. אנו מספקים דוח מפורט המקובל על כל חברות הביטוח, כולל תיעוד מצלמה תרמית, תמונות ממוקדות והמלצות לתיקון. הדוח שלנו מקל על תהליך התביעה.",
              icon: "📋"
            },
            {
              question: "מה עושים במקרה של נזילה דחופה בשבת בבת ים?",
              answer: "אנחנו מספקים שירות חירום 24/7, כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. במקרה של נזילה דחופה, ניתן להתקשר למוקד החירום שלנו בכל שעה. זמן התגובה בבת ים: בין חצי שעה לשעה.",
              icon: "🚨"
            },
            {
              question: "האם אתם מטפלים בנזילות בפרויקטי התחדשות עירונית?",
              answer: "כן, אנחנו מתמחים בטיפול בנזילות בפרויקטי תמ״א 38 והתחדשות עירונית בבת ים. בבניינים חדשים ומשופצים אנו מאתרים נזילות הנובעות מכשלי בנייה, איטום לקוי או בעיות בצנרת החדשה. הדוח שלנו כולל המלצות למקבלן ולחברת הביטוח.",
              icon: "✅"
            }
          ];

export default function BatYamLeakDetection() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בבת ים והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית מתקדמת.',
    shortDescription: 'איתור מדויק של נזילות מים בבת ים',
    features: [
      'איתור נזילות בקירות',
      'איתור נזילות מתחת לריצוף',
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
        url: '/images/bat-yam-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בבת ים'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'bat-yam',
    name: 'בת ים',
    nameInEnglish: 'Bat Yam',
    region: 'מרכז',
    description: 'בת ים היא עיר חוף במרכז ישראל, הידועה בחופי הים היפים שלה ובמבנים הוותיקים המאפיינים אותה',
    coordinates: {
      latitude: 32.017136,
      longitude: 34.745441
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בבת ים | מצלמה תרמית | ללא שבירה',
    description: 'כתמי רטיבות בבת ים? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בבת ים', 'איתור נזילות מים בבת ים', 'מאתר נזילות בבת ים', 'חברת איתור נזילות בבת ים', 'בדיקת נזילות בבת ים', 'מכשיר לאיתור נזילה בבת ים', 'איתור נזילות מים מתחת לריצוף בבת ים', 'נזילות בבניינים ישנים בבת ים', 'איתור נזילות בדירות בבת ים'],
    openGraph: {
      title: 'איתור נזילות בבת ים | מצלמה תרמית | ללא שבירה',
      description: 'כתמי רטיבות בבת ים? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/bat-yam',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/bat-yam-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בבת ים'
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
    title: 'איתור נזילות בבת ים',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'בניינים גבוהים בבת ים עם תשתיות ישנות ולחות גבוהה מהים — מגבירים נזילות סמויות. מאתרים עם מצלמה תרמית בכל שכונות בת ים. לא מאתרים — לא משלמים.'
  };

  // Schema.org Data
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'אשף האינסטלציה - איתור נזילות בבת ים',
    description: 'שירות מקצועי לאיתור נזילות בבת ים והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית.',
    url: 'https://ashaf-d.com/leak-detection/service-areas/bat-yam',
    telephone: '052-4516082',
    priceRange: '₪₪₪',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'בת ים',
      addressRegion: 'מרכז',
      addressCountry: 'IL'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 32.017136,
      longitude: 34.745441
    },
    areaServed: {
      '@type': 'City',
      name: 'בת ים',
      sameAs: 'https://he.wikipedia.org/wiki/בת_ים'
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
      name: 'שירותי איתור נזילות בבת ים',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות במצלמה תרמית',
            description: 'איתור מדויק של נזילות באמצעות מצלמה תרמית FLIR מתקדמת'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות מתחת לריצוף',
            description: 'איתור נזילות בצנרת תת רצפתית ללא הרס'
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
      reviewBody: 'שירות מעולה ומקצועי! הגיעו בחצי שעה-שעה ואיתרו את הנזילה במהירות. ממליץ בחום!'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.87',
      reviewCount: '782',
      bestRating: '5',
      worstRating: '1'
    }
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בבת ים',
    subtitle: 'המומחים לאיתור נזילות בבת ים והסביבה',
    description: 'שירות מקצועי ומהיר לאיתור נזילות בבת ים, מותאם במיוחד לאתגרים הייחודיים של העיר - מבנים ותיקים, קרבה לים ובעיות רטיבות. צוות מומחים עם ניסיון מעשיר מאז 2018, זמינות 24/7 והגעה מהירה בין חצי שעה לשעה.',
    mainImage: {
      src: '/images/bat-yam-leak-detection.jpg',
      alt: 'איתור נזילות בבת ים - אשף האינסטלציה'
    },
    breadcrumbs: [
      {
        label: 'דף הבית',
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
        label: 'בת ים',
        href: '/leak-detection/service-areas/bat-yam'
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בבת ים',
    subtitle: 'פתרונות מותאמים לאתגרי האינסטלציה בבת ים',
    description: 'אנו מתמחים באיתור נזילות בבת ים, עם התמחות מיוחדת בטיפול בבעיות האופייניות לעיר: מבנים ותיקים, השפעות מי ים, ומערכות אינסטלציה מיושנות. הצוות שלנו מצויד בטכנולוגיה המתקדמת ביותר ומביא ניסיון רב בטיפול באתגרים הייחודיים של האזור.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה לאיתור נזילות בבת ים'
    },
    features: [
      'איתור נזילות באמצעות מצלמה תרמית',
      'בדיקת נזילות ללא הרס',
      'איתור נזילות בקירות',
      'איתור נזילות מתחת לריצוף',
      'שימוש בציוד מתקדם',
      'צוות מקצועי ומיומן'
    ],
    benefits: [
      'הגעה בחצי שעה-שעה',
      'שירות 24/7',
      'אחריות על העבודה',
      'מחירים הוגנים',
      '15 שנות ניסיון',
      'ציוד מתקדם ביותר'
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
      id: 'success-cases',
      label: 'מקרי הצלחה',
      href: '#success-cases'
    },
    {
      id: 'service-areas',
      label: 'אזורי שירות',
      href: '#service-areas'
    },
    {
      id: 'services',
      label: 'שירותים מתקדמים',
      href: '#services'
    },
    {
      id: 'advantages',
      label: 'יתרונות השירות',
      href: '#advantages'
    },
    {
      id: 'tips',
      label: 'טיפים מקצועיים',
      href: '#tips'
    },
    {
      id: 'emergency',
      label: 'מדריך חירום',
      href: '#emergency'
    },
    {
      id: 'technologies',
      label: 'טכנולוגיות',
      href: '#technologies'
    },
    {
      id: 'insurance',
      label: 'מדריך ביטוח',
      href: '#insurance'
    },
    {
      id: 'pipe-quality',
      label: 'מדד איכות צנרת',
      href: '#pipe-quality'
    },
    {
      id: 'solutions',
      label: 'פתרונות חדשניים',
      href: '#solutions'
    },
    {
      id: 'green',
      label: 'בנייה ירוקה',
      href: '#green'
    },
    {
      id: 'faq',
      label: 'שאלות ותשובות',
      href: '#faq'
    },
    {
      id: 'knowledge',
      label: 'מרכז ידע',
      href: '#knowledge'
    },
    {
      id: 'contact',
      label: 'צור קשר',
      href: '#contact'
    }
  ];

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 1, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const fadeIn = {
    initial: { opacity: 1 },
    animate: { opacity: 1 },
    transition: { duration: 0.8 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const slideIn = {
    initial: { x: -60, opacity: 1 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const scaleIn = {
    initial: { scale: 0.8, opacity: 1 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.6 }
  };

  // Main Content
  const mainContent = (
    <div className="prose max-w-none">
      {/* מידע מקומי על בת ים */}
      <motion.div 
        id="about"
        className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-2xl mb-12"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איתור נזילות מקצועי בבת ים</h2>
        <p className="text-lg leading-relaxed mb-6">
          בת ים, עיר החוף התוססת, מציבה אתגרים ייחודיים בתחום איתור הנזילות. הקרבה לים, המבנים הוותיקים ומערכות האינסטלציה המיושנות דורשים מומחיות מיוחדת. אנו באשף האינסטלציה מתמחים באיתור נזילות בבת ים, עם הבנה מעמיקה של האתגרים המקומיים (העסק פעיל מאז 2018).
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-blue-800 mb-4">אתגרי נזילות ייחודיים בבת ים</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🌊</span>
                <span>השפעת מי ים ולחות גבוהה על צנרת</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🏢</span>
                <span>מבנים ותיקים עם תשתיות מיושנות</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🔧</span>
                <span>מערכות אינסטלציה ישנות</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">💧</span>
                <span>בעיות רטיבות ייחודיות לאזור החוף</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-blue-800 mb-4">הפתרונות שלנו</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">📸</span>
                <span>מצלמה תרמית FLIR E96 לאיתור מדויק</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🔍</span>
                <span>ציוד מתקדם לאיתור נזילות תת-קרקעיות</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">👨‍🔧</span>
                <span>צוות מומחים עם ניסיון מקומי</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">⚡</span>
                <span>הגעה מהירה לכל שכונה בבת ים</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* מקרי הצלחה בבת ים */}
      <motion.div 
        id="success-cases"
        className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <motion.h2 variants={fadeIn} className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
          מקרי הצלחה באיתור נזילות בבת ים
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div variants={slideIn} className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl">
                1
              </div>
              <h3 className="text-xl font-bold">רמת הנשיא - בניין רב קומות</h3>
            </div>
            <p className="text-gray-600 mb-4">
              איתרנו נזילה מורכבת בצנרת הראשית של בניין בן 14 קומות. באמצעות מצלמה תרמית ומערכת גז חנקן, זיהינו את מקור הנזילה ללא צורך בהרס.
            </p>
            <div className="flex items-center gap-2 text-blue-600">
              <span>זמן איתור: 45 דקות</span>
              <span>|</span>
              <span>חיסכון: ₪15,000</span>
            </div>
          </motion.div>

          <motion.div variants={slideIn} className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl">
                2
              </div>
              <h3 className="text-xl font-bold">שיכון עמידר - דירת קרקע</h3>
            </div>
            <p className="text-gray-600 mb-4">
              טיפלנו בנזילה תת-רצפתית מורכבת. באמצעות טכנולוגיית סיב אופטי, איתרנו את הנזילה במדויק וחסכנו ללקוח פירוק מיותר של הריצוף.
            </p>
            <div className="flex items-center gap-2 text-blue-600">
              <span>זמן איתור: 60 דקות</span>
              <span>|</span>
              <span>חיסכון: ₪8,000</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* אזורי שירות בבת ים */}
      <motion.div 
        id="service-areas"
        className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-8 mb-12"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={scaleIn}
      >
        <h2 className="text-3xl font-bold mb-8 text-center">אזורי שירות בבת ים</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">מערב העיר</h3>
            <ul className="space-y-2">
              <li>רמת הנשיא</li>
              <li>רמת יוסף</li>
              <li>רמת הנשיא ב׳</li>
              <li>שכונת הים</li>
            </ul>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">מרכז העיר</h3>
            <ul className="space-y-2">
              <li>עמידר</li>
              <li>רמת חנה</li>
              <li>קריית הספורט</li>
              <li>מרכז העיר</li>
            </ul>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">מזרח העיר</h3>
            <ul className="space-y-2">
              <li>נווה ים</li>
              <li>רמת יוסף מזרח</li>
              <li>קריית שרת</li>
              <li>שיכון המזרח</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* שירותים מתקדמים */}
      <motion.div 
        id="services"
        className="bg-gray-50 rounded-2xl p-8 mb-12"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <motion.h2 variants={fadeIn} className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
          שירותי איתור נזילות מתקדמים בבת ים
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "איתור נזילות בקירות",
              description: "איתור מדויק של נזילות בקירות ללא הרס מיותר",
              icon: "🏠"
            },
            {
              title: "איתור נזילות מתחת לריצוף",
              description: "זיהוי נזילות תת-רצפתיות באמצעות טכנולוגיה מתקדמת",
              icon: "🔍"
            },
            {
              title: "איתור נזילות בצנרת",
              description: "איתור נזילות בצנרת ראשית ומשנית",
              icon: "🔧"
            },
            {
              title: "איתור נזילות בגג",
              description: "פתרון לבעיות איטום ונזילות בגגות",
              icon: "🏢"
            },
            {
              title: "איתור נזילות במרפסת",
              description: "טיפול בנזילות ובעיות איטום במרפסות",
              icon: "🌅"
            },
            {
              title: "בדיקת נזילות מקיפה",
              description: "סקר מקיף לאיתור כל הנזילות בנכס",
              icon: "📋"
            }
          ].map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all transform hover:scale-105 duration-300"
            >
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* יתרונות השירות */}
      <div 
        id="advantages"
        className="bg-blue-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">למה לבחור בנו?</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">⚡</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">זמינות מיידית</h3>
                <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בבת ים, 24/7</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">🎯</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">דיוק מרבי</h3>
                <p className="text-gray-600">שימוש בטכנולוגיה המתקדמת ביותר לאיתור מדויק</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">💰</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">מחיר הוגן</h3>
                <p className="text-gray-600">תמחור שקוף וללא הפתעות</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">🏆</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">ניסיון מוכח</h3>
                <p className="text-gray-600">ניסיון עשיר מאז 2018 באיתור נזילות בבת ים</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">🛡️</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">אחריות מלאה</h3>
                <p className="text-gray-600">אחריות על כל עבודה שמבוצעת</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">📱</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">זמינות מלאה</h3>
                <p className="text-gray-600">שירות 24/7 כולל שבתות וחגים</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* מידע מקצועי */}
      <div 
        id="tips"
        className="bg-white rounded-2xl shadow-xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">טיפים מקצועיים למניעת נזילות</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקות תקופתיות מומלצות</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <div>
                  <strong className="block text-gray-900">בדיקת מד מים</strong>
                  <p className="text-gray-600">בדיקה חודשית של קריאת מד המים לאיתור צריכה חריגה</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <div>
                  <strong className="block text-gray-900">בדיקת צנרת גלויה</strong>
                  <p className="text-gray-600">חיפוש סימני קורוזיה או טפטופים</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">✓</span>
                <div>
                  <strong className="block text-gray-900">בדיקת איטום</strong>
                  <p className="text-gray-600">בדיקת איטום בחדרים רטובים ומרפסות</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">סימני אזהרה לנזילות</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-xl">⚠️</span>
                <div>
                  <strong className="block text-gray-900">כתמי רטיבות</strong>
                  <p className="text-gray-600">כתמים על קירות או תקרות</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-xl">⚠️</span>
                <div>
                  <strong className="block text-gray-900">ריח עובש</strong>
                  <p className="text-gray-600">ריח לא נעים או עובש נראה לעין</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-xl">⚠️</span>
                <div>
                  <strong className="block text-gray-900">ירידה בלחץ המים</strong>
                  <p className="text-gray-600">שינויים פתאומיים בלחץ המים</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/*מדריך חירום לנזילות */}
      <div 
        id="emergency"
        className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך חירום לנזילות - מה עושים כשמזהים נזילה?</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-red-600 mb-4">צעדים מיידיים</h3>
            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                <div>
                  <strong className="block text-gray-900">סגירת ברז המים הראשי</strong>
                  <p className="text-gray-600">איתור ברז המים הראשי וסגירתו למניעת נזק נוסף</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                <div>
                  <strong className="block text-gray-900">ניתוק החשמל</strong>
                  <p className="text-gray-600">במקרה של נזילה ליד מכשירי חשמל, נתקו את החשמל מיידית</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                <div>
                  <strong className="block text-gray-900">תיעוד הנזק</strong>
                  <p className="text-gray-600">צילום ותיעוד הנזק לצורך הביטוח והטיפול המקצועי</p>
                </div>
              </li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-red-600 mb-4">ציוד חירום מומלץ</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-xl">🔧</span>
                <div>
                  <strong className="block text-gray-900">ערכת כלים בסיסית</strong>
                  <p className="text-gray-600">מפתח צינורות, פלאייר, מברגים</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-xl">🧰</span>
                <div>
                  <strong className="block text-gray-900">חומרי איטום זמניים</strong>
                  <p className="text-gray-600">סרט טפלון, דבק אפוקסי מהיר</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-xl">📱</span>
                <div>
                  <strong className="block text-gray-900">מספרי חירום</strong>
                  <p className="text-gray-600">רשימת אנשי מקצוע ומספרי חירום</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* השוואת טכנולוגיות איתור */}
      <div 
        id="technologies"
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">טכנולוגיות מתקדמות לאיתור נזילות</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-white">📸</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">מצלמה תרמית</h3>
            <p className="text-gray-600 mb-4">זיהוי הבדלי טמפרטורה לאיתור נזילות</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>איתור ללא הרס</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>דיוק גבוה</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">×</span>
                <span>עלות גבוהה</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-white">🔊</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">גלאי אקוסטי</h3>
            <p className="text-gray-600 mb-4">זיהוי רעשי נזילות בתדר גבוה</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>יעיל לצנרת נסתרת</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>מחיר סביר</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">×</span>
                <span>רגיש לרעשי רקע</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-white">💨</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">בדיקת גז</h3>
            <p className="text-gray-600 mb-4">שימוש בגז חנקן לאיתור דליפות</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>דיוק מרבי</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>מתאים לכל סוגי הצנרת</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">×</span>
                <span>תהליך ארוך יחסית</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* מדריך ביטוח נזקי מים */}
      <div 
        id="insurance"
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך ביטוח נזקי מים - איך לקבל את מה שמגיע לכם</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">צעדים חשובים מול חברת הביטוח</h3>
              <ol className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                  <div>
                    <strong className="block text-gray-900">תיעוד מיידי</strong>
                    <p className="text-gray-600">צילום ותיעוד מפורט של כל הנזקים</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                  <div>
                    <strong className="block text-gray-900">דיווח מהיר</strong>
                    <p className="text-gray-600">פנייה מיידית לחברת הביטוח ופתיחת תביעה</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                  <div>
                    <strong className="block text-gray-900">שמאי מטעמכם</strong>
                    <p className="text-gray-600">שקלו לקחת שמאי פרטי להערכת הנזק</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">זכויות חשובות שחשוב להכיר</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">⚖️</span>
                  <div>
                    <strong className="block text-gray-900">בחירת קבלן</strong>
                    <p className="text-gray-600">זכותכם לבחור את הקבלן המתקן</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">📋</span>
                  <div>
                    <strong className="block text-gray-900">פיצוי מלא</strong>
                    <p className="text-gray-600">זכאות לפיצוי על נזק ישיר ועקיף</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">🏠</span>
                  <div>
                    <strong className="block text-gray-900">דיור חלופי</strong>
                    <p className="text-gray-600">זכאות למגורים חלופיים במקרה הצורך</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* מדד איכות צנרת לפי גיל בניין */}
      <div 
        id="pipe-quality"
        className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדד איכות צנרת בבת ים - לפי תקופת בנייה</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-white">🏗️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">בניינים משנות ה-50-60</h3>
            <div className="mb-4">
              <div className="h-2 bg-red-100 rounded-full">
                <div className="h-2 bg-red-500 rounded-full" style={{width: '30%'}}></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">איכות צנרת: נמוכה</p>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-red-500">⚠️</span>
                <span>צנרת ברזל מתפוררת</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">⚠️</span>
                <span>סיכון גבוה לנזילות</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">💡</span>
                <span>מומלץ: החלפת צנרת</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-white">🏢</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">בניינים משנות ה-70-90</h3>
            <div className="mb-4">
              <div className="h-2 bg-yellow-100 rounded-full">
                <div className="h-2 bg-yellow-500 rounded-full" style={{width: '60%'}}></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">איכות צנרת: בינונית</p>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-yellow-500">⚠️</span>
                <span>צנרת מתכת/פלסטיק</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-yellow-500">⚠️</span>
                <span>סיכון בינוני לנזילות</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">💡</span>
                <span>מומלץ: בדיקות תקופתיות</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-white">🌟</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">בניינים משנות ה-2000</h3>
            <div className="mb-4">
              <div className="h-2 bg-green-100 rounded-full">
                <div className="h-2 bg-green-500 rounded-full" style={{width: '90%'}}></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">איכות צנרת: גבוהה</p>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>צנרת SP/PEX מודרנית</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>סיכון נמוך לנזילות</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-500">💡</span>
                <span>מומלץ: תחזוקה שוטפת</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* קטלוג פתרונות חדשניים */}
      <div 
        id="solutions"
        className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">פתרונות חדשניים לאיתור וטיפול בנזילות</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl text-white">🤖</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">מערכות ניטור חכמות</h3>
              </div>
              <p className="text-gray-600 mb-4">
                מערכות IoT מתקדמות לניטור רציף של צריכת המים ואיתור נזילות בזמן אמת
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">✓</span>
                  <span>התראות בזמן אמת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">✓</span>
                  <span>ניטור 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">✓</span>
                  <span>חיסכון משמעותי</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl text-white">📡</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">טכנולוגיית סיבים אופטיים</h3>
              </div>
              <p className="text-gray-600 mb-4">
                איתור נזילות באמצעות סיבים אופטיים המותקנים לאורך הצנרת
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">✓</span>
                  <span>דיוק מרבי</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">✓</span>
                  <span>ניטור רציף</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">✓</span>
                  <span>התקנה פשוטה</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl text-white">🌡️</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">חיישני טמפרטורה מתקדמים</h3>
              </div>
              <p className="text-gray-600 mb-4">
                חיישנים המזהים שינויי טמפרטורה מזעריים המעידים על נזילות
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>רגישות גבוהה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>התקנה נסתרת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>חיי סוללה ארוכים</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl text-white">🔍</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">מערכות AI לניתוח דפוסים</h3>
              </div>
              <p className="text-gray-600 mb-4">
                בינה מלאכותית המנתחת דפוסי צריכת מים וחוזה נזילות פוטנציאליות
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-pink-500">✓</span>
                  <span>חיזוי מוקדם</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-pink-500">✓</span>
                  <span>למידה מתמדת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-pink-500">✓</span>
                  <span>דוחות מפורטים</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* מדריך בנייה ירוקה */}
      <div 
        id="green"
        className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">בנייה ירוקה ומניעת נזילות</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-green-600 mb-6">עקרונות בנייה ירוקה למניעת נזילות</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                <div>
                  <strong className="block text-gray-900">תכנון מערכות מים חכם</strong>
                  <p className="text-gray-600">תכנון מראש של מערכות המים עם דגש על נגישות ותחזוקה</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                <div>
                  <strong className="block text-gray-900">שימוש בחומרים ידידותיים לסביבה</strong>
                  <p className="text-gray-600">צנרת אקולוגית עמידה לקורוזיה ובעלת חיי מדף ארוכים</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                <div>
                  <strong className="block text-gray-900">מערכות איסוף מי גשמים</strong>
                  <p className="text-gray-600">ניצול מי גשמים וחיסכון במים שפירים</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-teal-600 mb-6">טכנולוגיות חיסכון במים</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-teal-500 text-xl">🚰</span>
                <div>
                  <strong className="block text-gray-900">ברזים חכמים</strong>
                  <p className="text-gray-600">ברזים עם חיישני תנועה וחסכמים מובנים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-teal-500 text-xl">🚽</span>
                <div>
                  <strong className="block text-gray-900">מערכות הדחה דו-כמותיות</strong>
                  <p className="text-gray-600">חיסכון של עד 50% בצריכת המים</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-teal-500 text-xl">♻️</span>
                <div>
                  <strong className="block text-gray-900">מערכות מים אפורים</strong>
                  <p className="text-gray-600">שימוש חוזר במים לגינון והדחת אסלות</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות הבנייה הירוקה</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <span className="text-4xl mb-2 block">💰</span>
              <h4 className="font-bold text-gray-900 mb-2">חיסכון כלכלי</h4>
              <p className="text-gray-600">הפחתה משמעותית בהוצאות המים והאחזקה</p>
            </div>
            <div className="text-center">
              <span className="text-4xl mb-2 block">🌍</span>
              <h4 className="font-bold text-gray-900 mb-2">שמירה על הסביבה</h4>
              <p className="text-gray-600">הפחתת טביעת הרגל האקולוגית</p>
            </div>
            <div className="text-center">
              <span className="text-4xl mb-2 block">⭐</span>
              <h4 className="font-bold text-gray-900 mb-2">איכות חיים</h4>
              <p className="text-gray-600">שיפור איכות החיים ובריאות הדיירים</p>
            </div>
          </div>
        </div>
      </div>

      {/* פורום שאלות ותשובות */}
      <MidPageCTA
        title="חשדו בנזילה בבת ים?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
      <motion.div 
        
id="faq"
        className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8 mb-12"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerChildren}
      >
        <motion.h2 variants={fadeIn} className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
          שאלות נפוצות על נזילות בבת ים
        </motion.h2>
        
        <div className="space-y-6">
          <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
            <motion.div
              key={index}
              variants={slideIn}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all transform hover:scale-102 duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* מרכז ידע מקצועי */}
      <div 
        id="knowledge"
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 mb-12"
      >
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מרכז ידע מקצועי - איתור נזילות</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-blue-800 mb-6">מאמרים מקצועיים</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">📚</span>
                  <div>
                    <h4 className="font-bold text-gray-900">השפעת מי ים על מערכות אינסטלציה</h4>
                    <p className="text-gray-600">מחקר מקיף על השפעת הקרבה לים על תשתיות מים</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">📊</span>
                  <div>
                    <h4 className="font-bold text-gray-900">סטטיסטיקות נזילות בבת ים</h4>
                    <p className="text-gray-600">ניתוח נתונים של מקרי נזילות בעיר בשנים האחרונות</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">🔬</span>
                  <div>
                    <h4 className="font-bold text-gray-900">חידושים בתחום איתור נזילות</h4>
                    <p className="text-gray-600">סקירת טכנולוגיות חדשות ושיטות מתקדמות</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-blue-800 mb-6">מדריכים טכניים</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">📝</span>
                  <div>
                    <h4 className="font-bold text-gray-900">מדריך לתחזוקת צנרת</h4>
                    <p className="text-gray-600">הנחיות מפורטות לתחזוקה מונעת של מערכות מים</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">🛠️</span>
                  <div>
                    <h4 className="font-bold text-gray-900">פרוטוקול בדיקות תקופתיות</h4>
                    <p className="text-gray-600">רשימת בדיקות מומלצות לביצוע באופן שוטף</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">⚡</span>
                  <div>
                    <h4 className="font-bold text-gray-900">מדריך לטיפול בחירום</h4>
                    <p className="text-gray-600">צעדים מיידיים לביצוע במקרה של נזילה</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-blue-800 mb-6">מחקרים וחדשנות</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">🔬</span>
                  <div>
                    <h4 className="font-bold text-gray-900">מחקר: השפעת אקלים על צנרת</h4>
                    <p className="text-gray-600">ממצאים חדשים על השפעת תנאי מזג אוויר על מערכות אינסטלציה</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">🤖</span>
                  <div>
                    <h4 className="font-bold text-gray-900">AI באיתור נזילות</h4>
                    <p className="text-gray-600">שימושי בינה מלאכותית בזיהוי ומניעת נזילות</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">🌡️</span>
                  <div>
                    <h4 className="font-bold text-gray-900">התפתחויות בתחום התרמוגרפיה</h4>
                    <p className="text-gray-600">טכנולוגיות חדשות בתחום הצילום התרמי</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-blue-800 mb-6">סטטיסטיקות ונתונים</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">התפלגות סוגי נזילות בבת ים</h4>
                  <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{width: '45%'}}></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>נזילות בצנרת ראשית</span>
                    <span>45%</span>
                  </div>
                </div>
                <div>
                  <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{width: '30%'}}></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>נזילות במרפסות וגגות</span>
                    <span>30%</span>
                  </div>
                </div>
                <div>
                  <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{width: '25%'}}></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>נזילות בחדרים רטובים</span>
                    <span>25%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'מרים אזולאי', rating: 5, text: 'איתרו נזילה מתחת לריצוף ללא הרס. חסכתי אלפי שקלים בשיפוץ מיותר!', location: 'מרכז בת ים' },
        { name: 'ראובן שמש', rating: 5, text: 'מגיעים בזמן, עובדים מסודרים ומנקים אחרי עצמם. ממליץ בחום!', location: 'שכונת רמת יוסף, בת ים' },
        { name: 'נחמה פרץ', rating: 5, text: 'טיפלו בנזילה כרונית שגרמה לנזקי רטיבות. מקצוענים אמיתיים.', location: 'שכונת קריית שרת, בת ים' },
      ]}
    >
      {mainContent}
      {/* תוכן מקומי */}
      <section id="bat-yam-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בבת ים: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            בת ים היא עיר חוף צפופה. לאורך הטיילת ובשכונות הוותיקות עומדים בנייני מגורים ותיקים, וחלק גדול מהם נמצא בתהליכי התחדשות עירונית. אלה הדברים שמשפיעים כאן על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">הים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים שקרובים לחוף, האוויר הלח והמלוח מאכל צנרת חשופה, חיבורים שעל הגג ומעקות. בחורף הרוח מהים דוחפת גשם אל החזיתות, ולכן חלק מהקריאות כאן הן בעצם{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> דרך סדקים ואיטום שהתיישן.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים נפוצה צנרת מתכת ישנה בתוך הקירות ומתחת לריצוף. נזילה בה מתגלה בדרך כלל ככתם בתקרה של השכן או כחשבון מים גבוה, הרבה לפני שרואים מים. כאן מחפשים{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילה סמויה</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">לפני התחדשות או אחריה</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניין שמחכה להתחדשות, דיירים מעדיפים לפעמים תיקון נקודתי ולא החלפת צנרת. איתור מדויק{' '}<Link href="/leak-detection/non-destructive" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ללא הרס</Link> מאפשר לתקן רק את המקום שדולף.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/holon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חולון</Link> ו<Link href="/leak-detection/service-areas/tel-aviv" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">תל אביב</Link>.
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
            href="/blog/leak-detection/under-floor-moisture"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">רטיבות מתחת לריצוף? כל הסימנים ואיך מתמודדים</h3>
            <p className="mt-2 text-sm text-gray-600">כתמים סביב הפאנלים? אדמה קרה ורטובה? מדריך לזיהוי ותיקון רטיבות תת רצפתית.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}