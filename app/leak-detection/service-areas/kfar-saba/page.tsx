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
  description: 'שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בכפר סבא עם מצלמה תרמית וציוד מתקדם',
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
      url: '/images/leak-detection-kfar-saba.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בכפר סבא'
    },
    {
      url: '/images/leak-detection-expert-kfar-saba.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בכפר סבא'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'kfar-saba',
  name: 'כפר סבא',
  nameInEnglish: 'Kfar Saba',
  region: 'השרון',
  description: 'כפר סבא היא עיר במחוז המרכז, ישראל. העיר ממוקמת באזור השרון ומהווה מרכז עירוני חשוב באזור.',
  coordinates: {
    latitude: 32.175,
    longitude: 34.907
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                q: 'איך מטפלים בנזילות באזורי הווילות בכפר סבא?',
                a: 'באזורי הווילות והבתים הפרטיים בכפר סבא (שיכון ותיקים, רמת גנים ועוד) אנו מבצעים איתור מקיף של מערכות המים, הגינה והבריכה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). השירות כולל בדיקת מערכות השקיה ואיתור נזילות בבריכות.'
              },
              {
                q: 'נזילה בדירה בשכונת כפר גנים/נוה מכבים - מה לעשות?',
                a: 'בשכונות החדשות של כפר סבא רבות מהנזילות נובעות מכשלי בנייה ואיטום לקוי. אנו מבצעים איתור מדויק עם מצלמה תרמית, מכינים דוח מפורט למקבלן ולחברת הביטוח. זמן הגעה: בין חצי שעה לשעה לכל רחבי כפר סבא.'
              },
              {
                q: 'האם אתם מטפלים בנזילות בפארק עסקים A ובאזורי התעשייה?',
                a: 'כן, אנחנו מתמחים בטיפול בנזילות במשרדים, מפעלים ומחסנים באזורי התעשייה של כפר סבא. אנו מבצעים איתור מהיר שלא משבש את הפעילות העסקית, ומספקים דוח מקצועי לביטוח ולנהלת הבניין.'
              },
              {
                q: 'האם אתם מגיעים בשבתות וחגים לכפר סבא?',
                a: 'כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מכסים את כל כפר סבא והסביבה, עם זמן תגובה מהיר.'
              },
              {
                q: 'מה ההבדל בין נזילה פנימית לחדירת מים מבחוץ?',
                a: 'נזילה פנימית נובעת מתקלה בצנרת או באיטום פנימי, בעוד שחדירת מים מבחוץ נובעת מגשם, ניקוז לקוי או עליית מי תהום. אנו מבצעים בדיקה תרמית ואקוסטית מקצועית כדי לקבוע את מקור הבעיה במדויק.'
              },
            ];

export default function KfarSabaLeakDetection() {
  const seoData = {
    title: 'איתור נזילות בכפר סבא | ללא הרס | שירות מהיר',
    description: 'חשד לנזילה בכפר סבא? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בכפר סבא',
      'איתור נזילות מים בכפר סבא',
      'גילוי נזילות בכפר סבא',
      'בדיקת נזילות בכפר סבא',
      'מכשיר לאיתור נזילה בכפר סבא',
      'חברה לאיתור נזילות בכפר סבא',
      'מאתר נזילות בכפר סבא'
    ],
    openGraph: {
      title: 'איתור נזילות בכפר סבא | ללא הרס | שירות מהיר',
      description: 'חשד לנזילה בכפר סבא? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/kfar-saba',
      images: [
        {
          url: '/images/leak-detection-kfar-saba.jpg',
          alt: 'איתור נזילות בכפר סבא'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/kfar-saba'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בכפר סבא',
    subtitle: 'המומחים לאיתור נזילה בכפר סבא',
    description: 'שכונות ותיקות וחדשות בכפר סבא, בתים פרטיים עם גינות — נזילות בצנרת ישנה ובצנרת חיצונית. מאתרים בדיוק ללא הרס בכל אזורי כפר סבא. לא מאתרים — לא משלמים.'
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - איתור נזילות בכפר סבא",
    "description": "שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. צוות מומחים עם ציוד מתקדם לגילוי נזילות מים, ביוב וגז.",
    "url": "https://ashaf-d.com/leak-detection/service-areas/kfar-saba",
    "telephone": "052-4516082",
    "priceRange": "₪₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "כפר סבא",
      "addressRegion": "השרון",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.175,
      "longitude": 34.907
    },
    "areaServed": {
      "@type": "City",
      "name": "כפר סבא",
      "sameAs": "https://he.wikipedia.org/wiki/כפר_סבא"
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
            "description": "שירות מקצועי לאיתור נזילות מים בכפר סבא עם ציוד מתקדם"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "גילוי נזילות בקירות",
            "description": "איתור נזילות בקירות ללא הרס עם מצלמה טרמית"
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
        "name": "דני כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי. הגיעו במהירות ופתרו את הבעיה. ממליץ בחום!"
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
    title: "איתור נזילות בכפר סבא",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. אנו משתמשים בטכנולוגיה המתקדמת ביותר כולל מצלמה טרמית וציוד מתקדם לאיתור מדויק של נזילות.",
    mainImage: {
      src: "/images/leak-detection-hero.jpg",
      alt: "איתור נזילות בכפר סבא - צוות מקצועי"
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
        label: "כפר סבא",
        href: "/leak-detection/service-areas/kfar-saba"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות בכפר סבא",
    subtitle: "טכנולוגיה מתקדמת",
    description: "אנו מתמחים באיתור נזילות בכפר סבא תוך שימוש בציוד המתקדם ביותר בשוק. הצוות שלנו מצויד במצלמה טרמית, גלאי רטיבות, מכשור אקוסטי וציוד נוסף המאפשר איתור מדויק של נזילות ללא הרס.",
    image: {
      src: "/images/leak-detection-expert.jpg",
      alt: "צוות מומחה לאיתור נזילות"
    },
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד אקוסטי לגילוי נזילות',
      'צוות מקצועי עם ניסיון רב',
      'שירות 24/7 בכל אזור כפר סבא'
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
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "benefits",
      label: "יתרונות",
      href: "#benefits"
    },
    {
      id: "problems",
      label: "בעיות נפוצות",
      href: "#problems"
    },
    {
      id: "technology",
      label: "טכנולוגיה",
      href: "#technology"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "seasonal-guide",
      label: "מדריך עונתי",
      href: "#seasonal-guide"
    },
    {
      id: "technology-comparison",
      label: "השוואת טכנולוגיות",
      href: "#technology-comparison"
    },
    {
      id: "qa-forum",
      label: "פורום שאלות",
      href: "#qa-forum"
    },
    {
      id: "maintenance-guide",
      label: "מדריך תחזוקה",
      href: "#maintenance-guide"
    },
    {
      id: "insurance-guide",
      label: "מדריך ביטוח",
      href: "#insurance-guide"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    }
  ];

  const fadeInUpVariant = {
    hidden: { opacity: 1, y: 20 },
    visible: { opacity: 1, y: 0 }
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

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 1 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const listItemVariants = {
    hidden: { x: -10, opacity: 1 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      reviews={[
        { name: 'תמר גל', rating: 5, text: 'נזילה בכפר סבא שגרמה לנזק ברצפה. הצוות הגיע מהר, אבחן את המקור המדויק ותיקן ביסודיות. שמחה שמצאתי מקצוענים אמיתיים.', location: 'כפר סבא' },
        { name: 'זיו ברנשטיין', rating: 5, text: 'חשבון מים גבוה בכפר סבא הוביל אותי לפנות לאשף האינסטלציה. מצאו נזילה בצינור תת-קרקעי שלא ידעתי עליה. שירות יוצא דופן.', location: 'כפר סבא' },
        { name: 'ורד ניר', rating: 5, text: 'מומלץ בחום! איתור נזילות בכפר סבא עם מד לחץ ומצלמה תרמית. הטכנאי הסביר כל דבר ולא הפתיע אותי בחשבון. שירות שקוף ומקצועי.', location: 'רעננה' },
      ]}
    >
      {/* סקשן אודות */}
      <motion.section
        id="about"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.h2
            variants={fadeInUpVariant}
            className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center"
          >
            איתור נזילות מקצועי בכפר סבא
          </motion.h2>
          <motion.div variants={fadeInUpVariant} className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              כפר סבא היא עיר ותיקה ומפותחת באזור השרון, עם למעלה מ-100,000 תושבים ומגוון רחב של מבנים — החל מבתים פרטיים בשכונות ותיקות, דרך בנייני מגורים משנות ה-70 וה-80, ועד פרויקטים חדשניים בשכונות המתפתחות. ריבוי סוגי הבנייה יוצר מגוון רחב של אתגרים בתחום האינסטלציה.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              אחת הבעיות הנפוצות ביותר בכפר סבא היא נזילות בצנרת ישנה. בתים רבים שנבנו בשנות ה-50 עד ה-80 עדיין מחוברים לצנרת פלדה או נחושת שחצתה את גיל השימוש שלה. בחודשי הקיץ החמים, כאשר הצינורות מתרחבים מהחום, ובחורף כאשר הם מתכווצים — הלחץ על חיבורים ישנים עלול לגרום לנזילות שמתפתחות לאט לאט בתוך הקירות.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              צוות אשף האינסטלציה מספק שירות איתור נזילות בכפר סבא עם הגעה מהירה לכל אזורי העיר: מרכז כפר סבא, שכונת מוריה, שכונת נווה ירק, שכונת הצבי, שכונת נחל גנים ועוד. אנו פועלים 24/7, כולל שישי ושבת ובחגים, ומגיעים תוך 30–45 דקות מזמן הקריאה.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* סקשן: סימנים לנזילה */}
      <motion.section
        id="problems"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <motion.h2
          variants={fadeInUpVariant}
          className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
        >
          סימנים שיכולים להעיד על נזילה בבית
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-6">
          {[
            { title: 'עלייה חדה בחשבון המים', desc: 'אם חשבון המים שלכם עלה ב-30% ומעלה ללא שינוי בצריכה — ייתכן שיש נזילה נסתרת. בכפר סבא, בשל הצנרת הישנה בחלק מהשכונות, מקרים כאלה שכיחים.' },
            { title: 'כתמי רטיבות בקירות או תקרה', desc: 'כתמים צהובים, חומים או אפורים בקיר, לעתים עם ריח עובש — סימן קלאסי לנזילה מתמשכת. גם אם הכתם "יבש" לכאורה, הרטיבות ממשיכה בתוך הקיר.' },
            { title: 'קול זרימת מים ללא שימוש', desc: 'אם אתם שומעים צליל זרימה או טפטוף כאשר כל ברזי הבית סגורים — זהו אות אדום ברור. אל תתעלמו מהסימן הזה.' },
            { title: 'ריצוף מתנפח או מוגבה', desc: 'בריצוף קרמיקה או פרקט, נזילה תת-רצפתית גורמת ללחץ מתחת לאריחים ומעלה אותם. בבתים ישנים בכפר סבא, בעיה זו שכיחה מאוד.' },
            { title: 'עובש ריח עובש מתמשך', desc: 'ריח לחות ועובש שלא נעלם גם לאחר אוורור — ייתכן שמקורו בנזילה כרונית שגורמת לגדילה של עובש מאחורי הגבס.' },
            { title: 'מד המים מסתובב בלי שימוש', desc: 'סגרו את כל ברזי הבית ובדקו אם מד המים ממשיך לזוז — בדיקה פשוטה שיכולה לחסוך אלפי שקלים.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
            >
              <h3 className="text-lg font-bold text-blue-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* סקשן: תהליך העבודה */}
      <motion.section
        id="process"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <motion.h2 variants={fadeInUpVariant} className="text-3xl font-bold mb-8 text-center">
            איך עובד תהליך איתור הנזילה?
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'שיחת טלפון', desc: 'תארו את הבעיה. הטכנאי שלנו יסייע לאבחן מרחוק ולקבוע עדיפות.' },
              { step: '02', title: 'הגעה לשטח', desc: 'הגעה תוך 30–45 דקות לכל אזור בכפר סבא עם ציוד מלא.' },
              { step: '03', title: 'אבחון ואיתור', desc: 'שימוש במצלמה תרמית, גלאי אקוסטי ומד לחץ לאיתור מדויק.' },
              { step: '04', title: 'דיווח ותיקון', desc: 'הצגת ממצאים, הצעת מחיר שקופה ותיקון מיידי בהסכמתכם.' },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUpVariant} className="text-center">
                <div className="text-5xl font-black text-blue-300 mb-3">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* סקשן: טכנולוגיה */}
      <motion.section
        id="technology"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <motion.h2
          variants={fadeInUpVariant}
          className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
        >
          ציוד מתקדם לאיתור נזילות בכפר סבא
        </motion.h2>
        <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
          {[
            { icon: '🌡️', title: 'מצלמה תרמית FLIR', desc: 'מאתרת שינויי טמפרטורה זעירים בתוך הקיר, שמעידים על נוכחות מים. מדויקת עד 0.05 מעלות. אידיאלית לנזילות בקירות ותקרות.' },
            { icon: '🔊', title: 'גלאי אקוסטי', desc: 'מקשיב לצליל הייחודי של נזילת מים בתוך צינור. יכול לאתר נזילה מתחת לריצוף ובקירות בטון מבלי לפגוע בריצוף.' },
            { icon: '📊', title: 'מד לחץ דיגיטלי', desc: 'מודד את לחץ המים ברשת הביתית ומאתר נפילות לחץ שמעידות על נזילה. בדיקה מהירה וחד-משמעית.' },
            { icon: '💧', title: 'חיישני רטיבות', desc: 'חיישנים דיגיטליים שמאתרים ריכוז לחות בתוך קירות ומתחת לרצפות. משלימים את המצלמה התרמית במקומות קשים לגישה.' },
            { icon: '🔬', title: 'גז עקב (טרייסר גז)', desc: 'גז בלתי מזיק שמוזרק לצנרת ועולה למעלה דרך סדקים בצינור. שיטה מדויקת ביותר לנזילות קטנות ומוסתרות.' },
            { icon: '📹', title: 'מצלמת אנדוסקופ', desc: 'מצלמה זעירה שמוחדרת לתוך הצינור ומצלמת מבפנים. מגלה סדקים, חלודה ופגמים שלא ניתן לאתר מבחוץ.' },
          ].map((item, i) => (
            <motion.div key={i} variants={cardVariants} className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-bold text-blue-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* סקשן: שאלות נפוצות */}
      <MidPageCTA
      title="חשדו בנזילה בכפר סבא?‬"
      subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
      <motion.section
id="faq"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.h2
            variants={fadeInUpVariant}
            className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
          >
            שאלות נפוצות — איתור נזילות בכפר סבא
          </motion.h2>
          <motion.div variants={staggerChildren} className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, i) => (
              <motion.details key={i} variants={fadeInUpVariant} className="border border-gray-200 rounded-xl overflow-hidden">
                <summary className="p-5 font-bold text-blue-800 cursor-pointer hover:bg-blue-50 transition-colors">
                  {item.q}
                </summary>
                <p className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-3">{item.a}</p>
              </motion.details>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* סקשן: אזורי שירות */}
      <motion.section
        id="areas"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 shadow-lg">
          <motion.h2
            variants={fadeInUpVariant}
            className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
          >
            אזורי שירות — כפר סבא וסביבה
          </motion.h2>
          <motion.p variants={fadeInUpVariant} className="text-center text-gray-600 mb-8">
            אנו מספקים שירות איתור נזילות לכל שכונות כפר סבא ולערים הסמוכות
          </motion.p>
          <motion.div variants={staggerChildren} className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'מרכז כפר סבא', 'שכונת מוריה', 'שכונת נווה ירק', 'שכונת הצבי',
              'נחל גנים', 'שכונת אפק', 'שכונת נאות אפק', 'שכונת אלון',
              'רעננה', 'הוד השרון', 'כפר מל"ל', 'נורדיה',
              'תל מונד', 'רוש העין', 'פתח תקווה', 'נתניה',
            ].map((area, i) => (
              <motion.div
                key={i}
                variants={listItemVariants}
                className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm text-sm font-medium text-gray-700"
              >
                <span className="text-blue-500">✓</span>
                {area}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* סקשן: מדריך עונתי */}
      <motion.section
        id="seasonal-guide"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.h2
            variants={fadeInUpVariant}
            className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
          >
            מדריך עונתי — מתי נזילות שכיחות בכפר סבא?
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-2 gap-6">
            {[
              {
                season: '☀️ קיץ (יוני–ספטמבר)',
                items: [
                  'צינורות מתרחבים מהחום ועלולים לסדוק',
                  'עלייה בצריכת מים חושפת נזילות קטנות',
                  'נזילות בגינה ובמערכת ההשקיה',
                  'ממליצים לבדוק את מד המים לפני החופש',
                ]
              },
              {
                season: '🌧️ חורף (נובמבר–מרץ)',
                items: [
                  'קרח בצינורות חיצוניים (נדיר אך קיים גם בשרון)',
                  'לחץ גשמים ומי תהום עלול לגלות סדקים',
                  'נזילות גג ורטיבות מחלחלת לקירות',
                  'הצנרת מתכווצת בקור — נקודות חולשה נחשפות',
                ]
              },
              {
                season: '🌸 אביב (מרץ–מאי)',
                items: [
                  'תחילת עונת ההשקיה — בדקו את מערכת הגינה',
                  'עלייה בלחץ המים העירוני עלולה לגלות נזילות',
                  'הזמן הטוב ביותר לבדיקת מניעה שנתית',
                ]
              },
              {
                season: '🍂 סתיו (ספטמבר–נובמבר)',
                items: [
                  'גשמים ראשונים חושפים נזילות גג שנוצרו בקיץ',
                  'לפני החורף — מומלץ לבדוק את הצנרת החיצונית',
                  'בדיקת ניקוז וסילוק עלים מהגגות',
                ]
              },
            ].map((item, i) => (
              <motion.div key={i} variants={cardVariants} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">{item.season}</h3>
                <ul className="space-y-2">
                  {item.items.map((li, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="text-blue-400 mt-0.5">•</span>
                      {li}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
      {/* תוכן מקומי */}
      <section id="kfar-saba-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בכפר סבא: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            כפר סבא היא עיר ירוקה. בשכונות הוותיקות יש הרבה בתים פרטיים ובניינים נמוכים עם גינות ועצים בוגרים, ובשכונות החדשות עומדים בנייני מגורים גבוהים. לכל סוג יש בעיות משלו:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">עצים בוגרים ליד הבית</h3>
              <p className="text-gray-700 leading-relaxed">
                שורשי עצים נמשכים ללחות, ונכנסים לכל סדק קטן בקו המים או בקו הביוב שעובר לידם. עם השנים השורש מרחיב את הסדק עד לנזילה או לסתימה שחוזרת. כשהבעיה חוזרת שוב ושוב, כדאי לעשות{' '}<Link href="/leak-detection/sewer-inspection" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">צילום של קו הביוב</Link> ולבדוק{' '}<Link href="/plumbing/blockages/blockage-roots" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">סתימה משורשים</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צנרת מתחת לגינה</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית עם חצר, נזילה בקו המים הראשי נבלעת באדמה ונראית לכל היותר כפינה ירוקה במיוחד בדשא. מאתרים אותה בשיטות אקוסטיות, ולעיתים קודם{' '}<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ממפים את תוואי הצנרת</Link>, כדי לחפור רק במקום אחד.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים חדשים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הגבוהים בשכונות החדשות, הנזילה נמצאת בדרך כלל ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link>, בחיבורים שמתחת לריצוף ובאיטום המרפסות.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/raanana" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רעננה</Link>,{' '}<Link href="/leak-detection/service-areas/hod-hasharon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הוד השרון</Link> ו<Link href="/leak-detection/service-areas/herzliya" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הרצליה</Link>.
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
