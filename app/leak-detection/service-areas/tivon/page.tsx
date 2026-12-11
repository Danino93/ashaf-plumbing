"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// אנימציות בסיסיות
const fadeInUp = {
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

const scaleIn = {
  hidden: { opacity: 1, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const slideInRight = {
  hidden: { opacity: 1, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      type: "spring",
      damping: 20
    }
  }
};

export default function TivonLeakDetectionPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בטבעון. צוות מומחים מקומי עם ציוד מתקדם הכולל מצלמה תרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בטבעון והסביבה',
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
        url: '/images/tivon-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בטבעון'
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'tivon',
    name: 'טבעון',
    nameInEnglish: 'Tivon',
    region: 'צפון',
    description: 'קרית טבעון היא מועצה מקומית בצפון ישראל. העיר מציעה איכות חיים גבוהה ושירותים מתקדמים לתושביה.',
    coordinates: {
      latitude: 32.7227,
      longitude: 35.1308
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בטבעון | ללא הרס | לא מאתרים לא משלמים',
    description: 'ריח עובש? נזילה בטבעון? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בטבעון',
      'איתור נזילות בקרית טבעון',
      'איתור נזילות מים בטבעון',
      'מאתר נזילות בטבעון',
      'בדיקת נזילות בטבעון',
      'חברת איתור נזילות בטבעון',
      'איתור נזילות בקירות טבעון',
      'איתור נזילות מתחת לריצוף טבעון'
    ],
    openGraph: {
      title: 'איתור נזילות בטבעון | ללא הרס | לא מאתרים לא משלמים',
      description: 'ריח עובש? נזילה בטבעון? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      images: [
        {
          url: 'https://ashaf-d.com/images/tivon-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בטבעון'
        }
      ],
      url: 'https://ashaf-d.com/leak-detection/service-areas/tivon',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/tivon',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'advantages', label: 'היתרונות שלנו', href: '#advantages' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'tech', label: 'טכנולוגיה מתקדמת', href: '#tech' },
    { id: 'prevention', label: 'מדריך מניעה', href: '#prevention' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'emergency', label: 'שירותי חירום', href: '#emergency' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "איתור נזילות בטבעון",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות טבעון",
    description: "בתים פרטיים יוקרתיים בטבעון עם גינות גדולות ומערכות השקייה — נזילות בצנרת חיצונית ותת-קרקעית. מאתרים בדיוק מלא ללא הרס לגינה ולרצפה. לא מאתרים — לא משלמים.",
    mainImage: {
      src: "/images/leak-detection-tivon.jpg",
      alt: "איתור נזילות בטבעון - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "טבעון", href: "/leak-detection/service-areas/tivon" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'השירות המקצועי ביותר לאיתור נזילות בטבעון',
    subtitle: 'מומחים באיתור נזילות בקריית טבעון למעלה מ-15 שנה',
    description: 'אנו מספקים שירות מקצועי לאיתור נזילות בטבעון והסביבה, תוך שימוש בטכנולוגיה המתקדמת ביותר. הצוות שלנו מצויד במצלמה תרמית FLIR, מכשור מתקדם לאיתור נזילות וציוד מקצועי נוסף לשירות מושלם בקריית טבעון.',
    image: {
      src: '/images/tivon-expert.jpg',
      alt: 'מומחה לאיתור נזילות בטבעון'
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

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'אורית שלום', rating: 5, text: 'גרה בתבור ובדקתי הרבה חברות. אשף האינסטלציה הם הטובים ביותר - הגיעו מהר, אבחנו נזילה בצינור קיר ותיקנו עם נזק מינימלי.', location: 'קריית טבעון' },
        { name: 'בני פרידמן', rating: 5, text: 'גילינו עלייה חדה במד המים בטבעון. הצוות הגיע, ביצע בדיקה מקצועית ומצא נזילה בגינה שלא ידענו עליה. חסכו לנו הרבה כסף.', location: 'נוף הגליל' },
        { name: 'ליאת כץ', rating: 5, text: 'מעולה! שירות אמין ומהיר בטבעון. ידעו בדיוק מה לעשות, לא עשו עבודות מיותרות ותיקנו ביסודיות. מומלץ מאוד.', location: 'קריית טבעון' },
      ]}
    >
      <article id="about" className="prose max-w-none mb-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 mx-auto">
            איתור נזילות מקצועי בקריית טבעון והסביבה
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            אנו מתמחים באיתור נזילות מים בטבעון והסביבה, עם דגש מיוחד על שימוש בטכנולוגיה מתקדמת ושיטות עבודה חדשניות. הצוות המקצועי שלנו מצויד במיטב הכלים והציוד לאיתור מדויק של נזילות בכל מקום - בקירות, מתחת לריצוף, בצנרת התת-קרקעית ובמערכות האינסטלציה בקריית טבעון.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            בקריית טבעון, עם המבנים הייחודיים והתשתיות הוותיקות, נדרשת מומחיות מיוחדת באיתור נזילות. אנו מכירים היטב את מאפייני האזור ומספקים פתרונות מותאמים אישית לכל בעיה. השירות שלנו מכסה את כל שכונות קריית טבעון והיישובים הסמוכים.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8" id="advantages">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">היתרונות שלנו:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>זמינות 24/7 לקריאות חירום בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>הגעה מהירה בחצי שעה-שעה לכל מקום בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ציוד מתקדם לאיתור מדויק</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">השירותים שלנו בטבעון:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקירות בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות מתחת לריצוף בטבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בצנרת תת-קרקעית בטבעון</span>
                </li>
              </ul>
            </div>
          </div>

          {/* אזורי שירות בטבעון */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8" id="areas">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">אזורי שירות בקריית טבעון והסביבה:</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קריית טבעון מרכז</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קריית עמל</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קריית חרושת</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רמת טבעון</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אלוני אבא</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>אלרואי</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בית זייד</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כפר יהושע</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>נופית</span>
                </li>
              </ul>
            </div>
          </div>

          {/* מידע נוסף */}
          <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 rounded-lg mb-8">
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-3 text-center">
              חשוב לדעת על איתור נזילות בטבעון!
            </h3>
            <p className="text-yellow-800">
              נזילת מים קטנה יכולה לבזבז עד 90 ליטר מים ביום! איתור מוקדם של נזילות יכול לחסוך אלפי שקלים בחשבון המים ולמנוע נזקים חמורים למבנה. אנחנו באשף האינסטלציה מספקים שירות מהיר ומקצועי לתושבי טרית טבעון והסביבה, עם מומחיות מיוחדת במבנים האופייניים לאזור.
            </p>
          </div>

          {/* סקשן FAQ */}
          <MidPageCTA
            title="חשדו בנזילה בטבעון?"
            subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
          />
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8" id="faq">
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שאלות נפוצות על איתור נזילות בטבעון
            </h3>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "כמה עולה איתור נזילות בטבעון?",
              "a": "עלות איתור נזילות בטבעון נעה בדרך כלל בין 1,200 ל-2,400 ש\"ח, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). המחיר הסופי תלוי בסוג הנזילה, מיקומה ומורכבות האיתור. אנו מציעים הצעת מחיר מדויקת לאחר הערכה ראשונית."
            },
            {
              "q": "כמה זמן לוקח לאתר נזילה בטבעון?",
              "a": "ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. אנו מגיעים בחצי שעה-שעה לכל מקום בקריית טבעון."
            },
            {
              "q": "האם אתם עובדים עם חברות ביטוח בטבעון?",
              "a": "כן, אנחנו עובדים עם כל חברות הביטוח בטבעון ומספקים את כל המסמכים הנדרשים להגשת התביעה."
            }
          ]} />
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-lg mb-2">כמה עולה איתור נזילות בטבעון?</h4>
                <p className="text-gray-700">עלות איתור נזילות בטבעון נעה בדרך כלל בין 1,200 ל-2,400 ש"ח, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). המחיר הסופי תלוי בסוג הנזילה, מיקומה ומורכבות האיתור. אנו מציעים הצעת מחיר מדויקת לאחר הערכה ראשונית.</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">כמה זמן לוקח לאתר נזילה בטבעון?</h4>
                <p className="text-gray-700">ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. אנו מגיעים בחצי שעה-שעה לכל מקום בקריית טבעון.</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">האם אתם עובדים עם חברות ביטוח בטבעון?</h4>
                <p className="text-gray-700">כן, אנחנו עובדים עם כל חברות הביטוח בטבעון ומספקים את כל המסמכים הנדרשים להגשת התביעה.</p>
              </div>
            </div>
          </div>

          {/* סקשן טכנולוגיה מתקדמת */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
            id="tech"
          >
            <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              הטכנולוגיה המתקדמת ביותר לאיתור נזילות בטבעון
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "📸",
                  title: "מצלמה תרמית FLIR",
                  description: "מאתרת נזילות נסתרות בקירות ובתקרות באמצעות טכנולוגיית הדמיה תרמית מתקדמת."
                },
                {
                  icon: "🔍",
                  title: "גלאי לחות דיגיטלי",
                  description: "מודד את רמת הלחות במבנה ומאפשר זיהוי מוקדם של נזילות."
                },
                {
                  icon: "🎧",
                  title: "מכשור אקוסטי",
                  description: "מזהה נזילות בצנרת תת-קרקעית באמצעות חיישנים אקוסטיים רגישים."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05 }}
                  className="bg-blue-50 rounded-lg p-6 transition-shadow hover:shadow-lg"
                >
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-gray-700">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* סקשן מדריך מניעה */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-green-50 rounded-xl p-8 mb-8"
            id="prevention"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מדריך למניעת נזילות בטבעון
            </h3>
            <motion.div
              variants={staggerChildren}
              className="space-y-6"
            >
              {[
                {
                  icon: "⚠️",
                  title: "סימנים מחשידים לנזילה",
                  items: [
                    "כתמי רטיבות או עובש על הקירות",
                    "חשבון מים גבוה מהרגיל",
                    "ירידת לחץ מים פתאומית",
                    "רעשי מים כשאין שימוש במים",
                    "סדקים בקירות או ברצפה"
                  ]
                },
                {
                  icon: "📋",
                  title: "בדיקות תקופתיות מומלצות",
                  items: [
                    "בדיקת מד מים כל חודש",
                    "בדיקת צנרת גלויה כל 3 חודשים",
                    "בדיקת איטום גג שנתית",
                    "בדיקת מערכת ניקוז לפני החורף"
                  ]
                }
              ].map((section, index) => (
                <motion.div
                  key={index}
                  variants={slideInRight}
                  className="flex gap-4 items-start"
                >
                  <div className="text-2xl">{section.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{section.title}</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      {section.items.map((item, i) => (
                        <motion.li
                          key={i}
                          variants={fadeInUp}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* סקשן השוואת מחירים */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
            id="prices"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מחירון שירותי איתור נזילות בטבעון
            </h3>
            <motion.div
              variants={staggerChildren}
              className="overflow-x-auto"
            >
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <motion.th variants={fadeInUp} className="px-6 py-3 text-right font-semibold">סוג השירות</motion.th>
                    <motion.th variants={fadeInUp} className="px-6 py-3 text-right font-semibold">מחיר</motion.th>
                    <motion.th variants={fadeInUp} className="px-6 py-3 text-right font-semibold">מה כלול?</motion.th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    {
                      service: "בדיקה בסיסית",
                      price: "1,200 ₪",
                      includes: "בדיקה ויזואלית, בדיקת לחץ מים, גלאי לחות"
                    },
                    {
                      service: "בדיקה מקיפה",
                      price: "1,800 ₪",
                      includes: "כולל מצלמה תרמית, בדיקה אקוסטית, מיפוי מלא"
                    },
                    {
                      service: "חבילת פרימיום",
                      price: "2,400 ₪",
                      includes: "בדיקה מקיפה + צילום צנרת + דוח מפורט"
                    }
                  ].map((row, index) => (
                    <motion.tr
                      key={index}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-4">{row.service}</td>
                      <td className="px-6 py-4 font-bold text-blue-600">{row.price}</td>
                      <td className="px-6 py-4">{row.includes}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>

          {/* סקשן שירותי חירום */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-red-50 rounded-xl p-8 mb-8"
            id="emergency"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שירותי חירום 24/7 בטבעון
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div variants={slideInRight}>
                <h4 className="font-bold text-lg mb-4">זמני תגובה לפי אזורים:</h4>
                <motion.ul variants={staggerChildren} className="space-y-3">
                  {[
                    { area: "קריית טבעון מרכז", time: "15-20 דקות" },
                    { area: "קריית עמל", time: "20-25 דקות" },
                    { area: "קריית חרושת", time: "25-30 דקות" }
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      variants={fadeInUp}
                      className="flex items-center justify-between hover:bg-red-100 p-2 rounded-lg transition-colors"
                    >
                      <span>{item.area}</span>
                      <span className="font-bold">{item.time}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
              <motion.div
                variants={scaleIn}
                className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h4 className="font-bold text-lg mb-4">מספרי חירום:</h4>
                <motion.div variants={staggerChildren} className="space-y-4">
                  {[
                    { icon: "📞", label: "טלפון ראשי", number: "052-4516082" },
                    { icon: "💬", label: "וואטסאפ", number: "052-4516082" }
                  ].map((contact, index) => (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-4 cursor-pointer"
                    >
                      <div className="text-2xl">{contact.icon}</div>
                      <div>
                        <div className="font-bold">{contact.label}</div>
                        <div className="text-xl text-blue-600">{contact.number}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* סקשן מדריך ביטוח */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-purple-50 rounded-xl p-8 mb-8"
            id="insurance"
          >
            <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מדריך לעבודה מול חברות ביטוח בטבעון
            </h3>
            <motion.div variants={staggerChildren} className="space-y-6">
              {[
                {
                  title: "מסמכים נדרשים להגשת תביעה",
                  items: [
                    "דוח איתור נזילות מפורט",
                    "תמונות של הנזק והנזילה",
                    "הצעת מחיר לתיקון",
                    "חשבוניות וקבלות",
                    "טופס תביעה מלא"
                  ]
                },
                {
                  title: "תהליך העבודה",
                  items: [
                    "פתיחת קריאה בחברת הביטוח",
                    "תיאום ביקור שמאי",
                    "ביצוע בדיקת איתור נזילות",
                    "הכנת דוח מפורט",
                    "הגשת התביעה",
                    "מעקב עד לקבלת האישור"
                  ]
                }
              ].map((section, index) => (
                <motion.div key={index} variants={slideInRight}>
                  <h4 className="font-bold text-lg mb-3">{section.title}</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {section.items.map((item, i) => (
                      <motion.li
                        key={i}
                        variants={fadeInUp}
                        whileHover={{ x: 10 }}
                        className="hover:text-purple-600 transition-colors"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              <motion.div
                variants={scaleIn}
                className="bg-white rounded-lg p-6"
              >
                <h4 className="font-bold text-lg mb-3">חברות ביטוח שאנו עובדים איתן:</h4>
                <motion.div
                  variants={staggerChildren}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                  {[
                    "הראל", "מגדל", "כלל", "הפניקס",
                    "מנורה", "איילון", "ביטוח ישיר", "AIG"
                  ].map((company, index) => (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      whileHover={{ scale: 1.1 }}
                      className="text-center p-4 bg-purple-100 rounded-lg hover:bg-purple-200 transition-colors cursor-pointer"
                    >
                      {company}
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

        </motion.div>
      </article>

      {/* תהליך העבודה */}
      <motion.section
        id="process"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-8 text-center">
            תהליך איתור הנזילה בטבעון — שלב אחר שלב
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { step: '01', title: 'שיחת טלפון', desc: 'תיאור הבעיה וקביעת עדיפות. הטכנאי שלנו מייעץ מרחוק.' },
              { step: '02', title: 'הגעה לטבעון', desc: 'הגעה בחצי שעה-שעה לכל נקודה בקריית טבעון ובסביבה.' },
              { step: '03', title: 'בדיקה מקיפה', desc: 'מצלמה תרמית, גלאי אקוסטי ומד לחץ — איתור ללא הרס.' },
              { step: '04', title: 'תיקון ואחריות', desc: 'הצעת מחיר שקופה, תיקון מיידי ואחריות בכתב על העבודה.' },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="text-5xl font-black text-blue-300 mb-3">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* שאלות נפוצות */}
      <motion.section
        id="faq-more"
        className="mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
          >
            שאלות נפוצות — איתור נזילות בטבעון
          </motion.h2>
          <motion.div variants={staggerChildren} className="space-y-4">
            {[
              { q: 'כמה עולה איתור נזילות בטבעון?', a: 'עלות האיתור נעה בין 1,200 ל-2,400 ש"ח, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). הצעת מחיר סופית ניתנת לפני תחילת העבודה ללא הפתעות.' },
              { q: 'האם מגיעים לכל שכונות טבעון?', a: 'כן — אנו מספקים שירות לכל שכונות קריית טבעון: שכונת תל עדשים, שכונת הגפן, שכונת החורש וכל שאר אזורי העיר.' },
              { q: 'מה קורה אם הנזילה מגיעה מהשכן?', a: 'אנו מספקים דוח מקצועי המוכיח את מקור הנזילה. הדוח מסייע בתביעה מהשכן דרך ועד הבית או דרך עורך דין.' },
              { q: 'האם יש לכם אחריות על העבודה?', a: 'כן — כל תיקון מגיע עם אחריות בכתב. אם הנזילה חוזרת מאותו מקום — מתקנים מחדש ללא עלות נוספת.' },
              { q: 'כמה זמן אחרי הגשם יש לבדוק את הגג?', a: 'בטבעון, לאחר גשמי החורף הכבדים — מומלץ לבדוק את הגג, גגון המרפסת ואת הקירות החיצוניים בתוך שבוע מהגשם.' },
            ].map((item, i) => (
              <motion.details key={i} variants={fadeInUp} className="border border-gray-200 rounded-xl overflow-hidden">
                <summary className="p-5 font-bold text-blue-800 cursor-pointer hover:bg-blue-50 transition-colors">
                  {item.q}
                </summary>
                <p className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-3">{item.a}</p>
              </motion.details>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* אזורי שירות */}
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
            variants={fadeInUp}
            className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900"
          >
            אזורי שירות — טבעון וסביבה
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'קריית טבעון', 'שכונת תל עדשים', 'שכונת הגפן', 'שכונת החורש',
              'נוף הגליל', 'יוקנעם עילית', 'רמת ישי', 'חיפה',
              'קריות', 'נשר', 'טירת כרמל', 'עספיא',
            ].map((area, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm text-sm font-medium text-gray-700"
              >
                <span className="text-blue-500">✓</span>
                {area}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
      {/* תוכן מקומי */}
      <section id="tivon-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בטבעון: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            קריית טבעון היא יישוב ירוק, ורוב הבתים בו צמודי קרקע עם גינה ועצים גבוהים. הבנייה הזו מביאה איתה נזילות שבדירה כמעט לא קיימות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שורשי עצים</h3>
              <p className="text-gray-700 leading-relaxed">
                שורשים של עצים ותיקים מחפשים מים, ונכנסים לסדקים קטנים בצנרת ובקווי הביוב. עם השנים הם מרחיבים את הסדק עד לנזילה או לסתימה. כשיש סתימה שחוזרת או רטיבות בחצר ליד עץ, כדאי לבדוק{' '}<Link href="/plumbing/blockages/blockage-roots" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">סתימה משורשים</Link> ולעשות{' '}<Link href="/leak-detection/sewer-inspection" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">צילום קווי ביוב</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קו המים בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                קו המים הראשי עובר מהמונה אל הבית מתחת לגינה. נזילה בו נבלעת באדמה ויכולה להימשך חודשים. הסימנים הם חשבון מים שקופץ, כתם רטוב קבוע בגינה, או מונה שממשיך להסתובב כשכל הברזים סגורים. אז צריך{' '}<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>.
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
            אנחנו נותנים שירות גם ב<Link href="/leak-detection/service-areas/nesher" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נשר</Link>, ב<Link href="/leak-detection/service-areas/yokneam" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">יוקנעם</Link> וב<Link href="/leak-detection/service-areas/ramat-yishai" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת ישי</Link>.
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
