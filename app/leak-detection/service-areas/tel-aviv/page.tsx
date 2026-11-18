"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// Animation variants
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeInScale = {
  initial: { opacity: 1, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
};

const slideInFromLeft = {
  initial: { opacity: 1, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const slideInFromRight = {
  initial: { opacity: 1, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// עדכון סגנון הכותרות בכל הסקשנים
const sectionTitleClasses = "text-3xl md:text-[2.5rem] lg:text-[4rem] font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center mx-auto leading-[1.1]";

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
                  {
                    question: "האם אתם מטפלים בבניינים גבוהים בתל אביב?",
                    answer: "כן, אנחנו מתמחים באיתור נזילות במגדלי מגורים ומשרדים. אנו משתמשים בציוד מתקדם המותאם לבניינים רבי קומות, כולל בדיקות לחץ מים ואיתור תרמי בקירות משותפים."
                  },
                  {
                    question: "נזילה בדירה בבניין באוהאוס ישן במרכז העיר - מה לעשות?",
                    answer: "בניינים ישנים במרכז תל אביב דורשים טיפול זהיר. אנו מבצעים איתור ללא הרס כדי לשמור על המבנה ההיסטורי. ברוב המקרים הבעיה בצנרת ישנה שניתן לתקן מקומית ללא פגיעה בקירות המקוריים."
                  },
                  {
                    question: "כמה עולה איתור נזילה בתל אביב?",
                    answer: "המחיר נע בין 1,200 ל-1,800 ₪ (לא כולל מע״מ), תלוי בסוג הנזילה ומורכבות העבודה. במגדלים גבוהים או בבניינים עם גישה מורכבת עשוי להיות תוספת. אנו מספקים הערכת מחיר ברורה לפני תחילת העבודה."
                  },
                  {
                    question: "האם אתם זמינים בשבת ובחגים?",
                    answer: "כן, אנחנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. זמן ההגעה בתל אביב הוא בין חצי שעה לשעה."
                  },
                  {
                    question: "יש לי נזילה מהשכן מלמעלה - האם אתם יכולים לעזור?",
                    answer: "בהחלט. אנחנו מבצעים איתור מדויק כדי לקבוע את מקור הנזילה ומכינים דוח מפורט שיכול לסייע בתביעה לביטוח או בתיאום עם השכנים. אנו עובדים עם כל חברות הביטוח בתל אביב."
                  }
                ];

export default function TelAvivLeakDetectionPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בתל אביב. צוות מומחים מקומי עם ציוד מתקדם הכולל מצלמה תרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בתל אביב והסביבה',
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
        url: '/images/tel-aviv-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בתל אביב'
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'tel-aviv',
    name: 'תל אביב',
    nameInEnglish: 'Tel Aviv',
    region: 'מרכז',
    description: 'תל אביב היא העיר השנייה בגודלה בישראל ומרכז כלכלי ותרבותי. העיר מציעה שירותים מתקדמים ואיכות חיים גבוהה לתושביה.',
    coordinates: {
      latitude: 32.0853,
      longitude: 34.7818
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בתל אביב | לא מאתרים לא משלמים | מהיר',
    description: 'חשבון מים גבוה בתל אביב? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בתל אביב',
      'איתור נזילות מים בתל אביב',
      'מאתר נזילות בתל אביב',
      'חברה לאיתור נזילות בתל אביב',
      'איתור נזילות בקירות תל אביב',
      'מצלמה תרמית תל אביב',
      'איתור נזילות מתחת לריצוף תל אביב'
    ],
    openGraph: {
      title: 'איתור נזילות בתל אביב | לא מאתרים לא משלמים | מהיר',
      description: 'חשבון מים גבוה בתל אביב? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      images: [
        {
          url: 'https://ashaf-d.com/images/tel-aviv-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בתל אביב'
        }
      ],
      url: 'https://ashaf-d.com/leak-detection/service-areas/tel-aviv',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/tel-aviv',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בתל אביב',
    subtitle: 'מומחים לאיתור נזילות מים בתל אביב והסביבה',
    description: 'תל אביב — העיר הלבנה עם בניינים ותיקים ובנייה צפופה. נזילות סמויות בקירות ישנים, בצנרת ראשית ובמרתפים. מאתרים ללא הרס בכל שכונות תל אביב. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/tel-aviv-leak-detection.jpg',
      alt: 'איתור נזילות בתל אביב - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'תל אביב', href: '/leak-detection/service-areas/tel-aviv' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'השירות המקצועי ביותר לאיתור נזילות בתל אביב',
    subtitle: 'מומחים לאיתור נזילות בכל שכונות תל אביב',
    description: 'צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בכל רחבי תל אביב. אנו משתמשים בטכנולוגיה המתקדמת ביותר כולל מצלמה תרמית FLIR וציוד מתקדם נוסף לאיתור מדויק של נזילות.',
    image: {
      src: '/images/tel-aviv-expert.jpg',
      alt: 'מומחה לאיתור נזילות בתל אביב'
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
    { id: 'why-us', label: 'למה לבחור בנו', href: '#why-us' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'diy-guide', label: 'מדריך DIY', href: '#diy-guide' },
    { id: 'terms', label: 'מילון מונחים', href: '#terms' },
    { id: 'faq', label: 'שאלות ותשובות', href: '#faq' },
    { id: 'building-guide', label: 'מדריך לוועדי בתים', href: '#building-guide' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'property', label: 'מדריך לבעלי נכסים', href: '#property' },
    { id: 'safety', label: 'מדריך בטיחות', href: '#safety' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "איתור נזילות בתל אביב",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות תל אביב",
    description: "צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.",
    mainImage: {
      src: "/images/tel-aviv-leak-detection.jpg",
      alt: "איתור נזילות בתל אביב - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "תל אביב", href: "/leak-detection/service-areas/tel-aviv" }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'מיכל אברהם', rating: 5, text: 'גרה בדירה בתל אביב עם נזילה כרונית שאף אחד לא הצליח למצוא. אשף האינסטלציה פתר את הבעיה תוך ביקור אחד עם מד לחץ ומצלמה תרמית.', location: 'תל אביב' },
        { name: 'יוסי ברק', rating: 5, text: 'שירות אמין ומקצועי בתל אביב. הגיעו בזמן, עבדו נקי ולא השאירו בלגן. הנזילה באמבטיה תוקנה ב-45 דקות. ממליץ בחום!', location: 'תל אביב - יפו' },
        { name: 'נועה שפירא', rating: 5, text: 'הרצפה שלי התחילה להתנפח ולא הבנתי למה. אחרי שאשף האינסטלציה הגיע הבינו שיש נזילה תת-קרקעית. זיהוי מדויק ותיקון ללא פירוק מיותר.', location: 'לב תל אביב' },
      ]}
    >
      <div className="space-y-16">
        {/* About Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="about"
          className="relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-50" />
          <motion.div variants={fadeInUp} className="relative">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className={sectionTitleClasses}>איתור נזילות מקצועי בתל אביב</h2>
                <p className="text-xl text-gray-600">
                  המומחים שלך לאיתור נזילות בתל אביב והסביבה
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <p className="text-gray-700 leading-relaxed">
                    אנו מספקים שירות מקצועי לאיתור נזילות בתל אביב והסביבה, כולל איתור נזילות בקירות, איתור נזילות מתחת לריצוף ואיתור נזילות בצנרת. הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה המתקדמת, כולל מצלמה תרמית FLIR, מכשור לאיתור נזילות תת קרקעי וציוד מתקדם נוסף.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: "⚡", text: "הגעה בחצי שעה-שעה" },
                      { icon: "🏆", text: "ניסיון עשיר מאז 2018" },
                      { icon: "🔍", text: "ציוד מתקדם" },
                      { icon: "✅", text: "אחריות מלאה" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 bg-blue-50 p-4 rounded-xl">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="text-gray-700 font-medium">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src="/images/leak-detection-expert.jpg"
                      alt="מומחה לאיתור נזילות בתל אביב"
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="bg-blue-600/90 backdrop-blur rounded-lg p-4">
                        <h3 className="font-bold mb-1">ציוד מתקדם לאיתור נזילות</h3>
                        <p className="text-sm text-blue-100">מצלמה תרמית FLIR E96 עם דיוק של 0.05°C</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Why Choose Us Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10" />
          <motion.div variants={fadeInUp} className="relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className={sectionTitleClasses}>למה לבחור בנו לאיתור נזילות בתל אביב?</h2>
              <p className="text-xl text-blue-100">
                הצוות המקצועי והמנוסה ביותר בתל אביב לאיתור נזילות
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "🚀",
                  title: "הגעה מהירה",
                  description: "הגעה בחצי שעה-שעה לכל מקום בתל אביב"
                },
                {
                  icon: "👨‍🔧",
                  title: "צוות מקצועי",
                  description: "צוות מומחים עם ניסיון של למעלה מ-15 שנה"
                },
                {
                  icon: "🔬",
                  title: "טכנולוגיה מתקדמת",
                  description: "שימוש בטכנולוגיה המתקדמת ביותר"
                },
                {
                  icon: "⏰",
                  title: "זמינות 24/7",
                  description: "שירות 24/7 כולל שבתות וחגים"
                },
                {
                  icon: "💰",
                  title: "מחיר הוגן",
                  description: "מחירים הוגנים ושקופים"
                },
                {
                  icon: "✅",
                  title: "אחריות מלאה",
                  description: "אחריות מלאה על העבודה"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6 hover:bg-white/20 transition-colors">
                  <span className="text-4xl mb-4 block">{item.icon}</span>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-blue-100">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Service Areas Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className={sectionTitleClasses}>אזורי שירות בתל אביב</h2>
              <p className="text-xl text-gray-600">
                שירות מקצועי בכל שכונות תל אביב והסביבה
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  area: "צפון תל אביב",
                  neighborhoods: ["הצפון הישן", "הצפון החדש", "רמת אביב", "צהלה", "אפקה"]
                },
                {
                  area: "מרכז תל אביב",
                  neighborhoods: ["לב העיר", "כרם התימנים", "פלורנטין", "נווה צדק"]
                },
                {
                  area: "דרום תל אביב",
                  neighborhoods: ["יפו העתיקה", "יפו החדשה", "שפירא", "התקווה"]
                }
              ].map((area, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{area.area}</h3>
                  <ul className="space-y-2">
                    {area.neighborhoods.map((neighborhood, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {neighborhood}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Services Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className={sectionTitleClasses}>השירותים שלנו בתל אביב</h2>
              <p className="text-xl text-gray-600">
                פתרונות מקצועיים לכל סוגי הנזילות
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: "🔍",
                  title: "איתור נזילות בקירות",
                  description: "איתור מדויק של נזילות בקירות באמצעות מצלמה תרמית",
                  features: ["ללא הרס", "איתור מדויק", "פתרון מהיר"]
                },
                {
                  icon: "🏠",
                  title: "איתור נזילות מתחת לריצוף",
                  description: "איתור נזילות תת רצפתיות ללא צורך בהרס",
                  features: ["טכנולוגיה מתקדמת", "חיסכון בעלויות", "פתרון יסודי"]
                },
                {
                  icon: "🚰",
                  title: "איתור נזילות בצנרת",
                  description: "איתור נזילות בצנרת המים והביוב",
                  features: ["מכשור מתקדם", "פתרון מהיר", "מניעת נזקים"]
                },
                {
                  icon: "🏢",
                  title: "איתור נזילות בגג",
                  description: "איתור וטיפול בנזילות מהגג ואיטום",
                  features: ["בדיקה מקיפה", "פתרון יסודי", "מניעת רטיבות"]
                }
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <span className="text-4xl">{service.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, idx) => (
                          <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Pro Tip Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideInFromLeft}
          className="bg-blue-50 rounded-2xl p-8"
        >
          <div className="max-w-3xl mx-auto">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-4xl">💡</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  טיפ מקצועי לתושבי תל אביב
                </h3>
                <p className="text-blue-800 text-lg">
                  בבניינים רבים בתל אביב, במיוחד באזור המרכז והצפון הישן, הצנרת ישנה ועלולה לסבול מבעיות נזילה. מומלץ לבצע בדיקה תקופתית לאיתור נזילות אחת לשנה כדי למנוע נזקים משמעותיים ועלויות מיותרות.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Fast Service Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInScale}
          className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                שירות מהיר במיוחד לתושבי תל אביב
              </h3>
              <p className="text-lg text-gray-600">
                אנו מבינים את הדחיפות באיתור נזילות, במיוחד בעיר הגדולה והתוססת כמו תל אביב. לכן, אנו מתחייבים להגעה מהירה בחצי שעה-שעה לכל מקום בתל אביב, 24 שעות ביממה, 7 ימים בשבוע.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 text-center">
              {[
                { icon: "⚡", text: "הגעה בחצי שעה-שעה" },
                { icon: "🕒", text: "זמינות 24/7" },
                { icon: "🚗", text: "פריסה בכל תל אביב" }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                  <span className="text-4xl mb-4 block">{item.icon}</span>
                  <span className="font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* DIY Guide Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="diy-guide"
          className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 shadow-lg"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>מדריך איתור נזילות DIY</h2>
                <p className="text-xl text-gray-600">טיפים מקצועיים לזיהוי ראשוני של נזילות בבית</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "סימנים ראשונים",
                    items: [
                      "כתמי רטיבות על הקיר",
                      "ריח עובש",
                      "חשבון מים גבוה",
                      "טפטוף או רעשי מים"
                    ]
                  },
                  {
                    title: "בדיקות פשוטות",
                    items: [
                      "בדיקת מד מים",
                      "בדיקת לחץ מים",
                      "סימון כתמי רטיבות",
                      "צילום וידאו"
                    ]
                  },
                  {
                    title: "מתי להזמין מומחה",
                    items: [
                      "נזילה מתמשכת",
                      "כתמים מתפשטים",
                      "ירידת לחץ",
                      "חשש לנזק מבני"
                    ]
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                    <ul className="space-y-3">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Professional Terms Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="terms"
          className="bg-white rounded-2xl shadow-lg p-8 mt-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>מילון מונחים מקצועי</h2>
                <p className="text-xl text-gray-600">מדריך מקיף למונחים מקצועיים בתחום איתור הנזילות</p>
              </div>
              <div className="grid gap-6">
                {[
                  {
                    term: "מצלמה תרמית",
                    definition: "מכשיר מתקדם המאפשר לראות הבדלי טמפרטורה ולאתר נזילות מים מוסתרות",
                    icon: "🔍"
                  },
                  {
                    term: "גלאי רטיבות",
                    definition: "מכשיר המודד את רמת הלחות בקירות ומתחת לריצוף",
                    icon: "📏"
                  },
                  {
                    term: "בדיקת לחץ",
                    definition: "בדיקה המודדת את לחץ המים במערכת לאיתור נזילות",
                    icon: "⚡"
                  },
                  {
                    term: "צנרת מתועלת",
                    definition: "מערכת צינורות המותקנת בתוך תעלות בקירות או מתחת לרצפה",
                    icon: "🔧"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.term}</h3>
                        <p className="text-gray-700">{item.definition}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* FAQ Section */}
        <MidPageCTA
          title="חשדו בנזילה בתל אביב?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          
id="faq"
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 mt-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>שאלות ותשובות נפוצות</h2>
                <p className="text-xl text-gray-600">תשובות מקצועיות לשאלות הנפוצות ביותר</p>
              </div>
              <div className="space-y-4">
                <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.question}</h3>
                    <p className="text-gray-700">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Building Committee Guide Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="building-guide"
          className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8 mt-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>מדריך לוועדי בתים</h2>
                <p className="text-xl text-gray-600">כל מה שוועד הבית צריך לדעת על טיפול בנזילות</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">אחריות ועד הבית</h3>
                  <ul className="space-y-3">
                    {[
                      "תחזוקה שוטפת של צנרת משותפת",
                      "טיפול מיידי בנזילות בשטחים משותפים",
                      "תיעוד ומעקב אחר תיקונים",
                      "ניהול תקציב לתחזוקה מונעת"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות לתחזוקה מונעת</h3>
                  <ul className="space-y-3">
                    {[
                      "בדיקה תקופתית של צנרת משותפת",
                      "ניקוי מרזבים וניקוזים",
                      "בדיקת איטום גג שנתית",
                      "תיקון סדקים ונזילות קטנות מיד עם הופעתן"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Insurance Guide Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="insurance"
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mt-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>מדריך ביטוח לנזקי נזילות</h2>
                <p className="text-xl text-gray-600">כל מה שצריך לדעת על כיסוי ביטוחי ותביעות</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">כיסוי ביטוחי</h3>
                    <ul className="space-y-3">
                      {[
                        "נזקי צנרת ונזילות",
                        "נזקי הצפה",
                        "נזק לרכוש צד ג'",
                        "עלויות איתור נזילה"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">תהליך התביעה</h3>
                    <ol className="space-y-3">
                      {[
                        "דיווח מיידי לחברת הביטוח",
                        "תיעוד הנזק (צילומים)",
                        "הזמנת איש מקצוע מורשה",
                        "שמירת כל המסמכים והקבלות"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <span className="font-bold text-blue-500">{index + 1}.</span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים להתנהלות מול חברת הביטוח</h3>
                  <div className="space-y-4">
                    {[
                      {
                        tip: "תיעוד מפורט",
                        description: "צלמו את כל הנזקים ושמרו את כל המסמכים הרלוונטיים"
                      },
                      {
                        tip: "דיווח מהיר",
                        description: "דווחו על הנזק מיד עם גילויו לחברת הביטוח"
                      },
                      {
                        tip: "שמירת קבלות",
                        description: "שמרו את כל הקבלות על תיקונים והוצאות נלוות"
                      },
                      {
                        tip: "ייעוץ מקצועי",
                        description: "התייעצו עם אנשי מקצוע מורשים לפני ביצוע תיקונים"
                      }
                    ].map((item, index) => (
                      <div key={index} className="border-b border-gray-200 pb-4">
                        <h4 className="font-bold text-blue-600 mb-2">{item.tip}</h4>
                        <p className="text-gray-700">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Property Owners Guide Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="property"
          className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-8 mt-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>מדריך לבעלי נכסים להשכרה</h2>
                <p className="text-xl text-gray-600">ניהול נכון של נזילות בנכסים מושכרים</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">אחריות משפטית</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: "חובות המשכיר",
                        items: [
                          "תחזוקת צנרת תקינה",
                          "טיפול מיידי בנזילות",
                          "ביטוח מבנה מתאים"
                        ]
                      },
                      {
                        title: "זכויות השוכר",
                        items: [
                          "דיור ראוי למגורים",
                          "טיפול מהיר בתקלות",
                          "פיצוי על נזקים"
                        ]
                      }
                    ].map((category, index) => (
                      <div key={index} className="mb-4">
                        <h4 className="font-bold text-amber-700 mb-2">{category.title}</h4>
                        <ul className="space-y-2">
                          {category.items.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-gray-700">
                              <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקות תקופתיות מומלצות</h3>
                    <ul className="space-y-3">
                      {[
                        "בדיקת צנרת כל 6 חודשים",
                        "בדיקת איטום שנתית",
                        "בדיקת מונה מים חודשית",
                        "סיור נכס רבעוני"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">התמודדות עם דיירים</h3>
                    <div className="space-y-4">
                      {[
                        {
                          title: "תקשורת ברורה",
                          description: "הגדירו נהלים ברורים לדיווח על נזילות"
                        },
                        {
                          title: "תגובה מהירה",
                          description: "טפלו בדיווחים על נזילות מיד עם גילוין למניעת נזקים חמורים"
                        },
                        {
                          title: "תיעוד",
                          description: "שמרו תיעוד של כל התקשורת והטיפולים"
                        }
                      ].map((item, index) => (
                        <div key={index} className="border-b border-gray-200 pb-4">
                          <h4 className="font-bold text-amber-600 mb-2">{item.title}</h4>
                          <p className="text-gray-700">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Safety Guide Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="safety"
          className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8 mt-8"
        >
          <motion.div variants={fadeInUp}>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className={sectionTitleClasses}>מדריך בטיחות</h2>
                <p className="text-xl text-gray-600">מניעת סכנות ושמירה על בטיחות המשפחה</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "סכנות נסתרות",
                    items: [
                      "התחשמלות מנזילות",
                      "עובש מסוכן",
                      "החלשת מבנה",
                      "החלקה על מים"
                    ],
                    icon: "⚠️"
                  },
                  {
                    title: "מניעת עובש",
                    items: [
                      "אוורור תקין",
                      "טיפול מיידי בנזילות",
                      "בדיקות תקופתיות",
                      "שימוש בחומרים מונעי עובש"
                    ],
                    icon: "🧪"
                  },
                  {
                    title: "בטיחות ילדים",
                    items: [
                      "הרחקת חומרי ניקוי",
                      "סימון אזורים רטובים",
                      "הדרכת ילדים",
                      "התקנת מעקות בטיחות"
                    ],
                    icon: "👶"
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="text-center mb-4">
                      <span className="text-4xl mb-2 block">{category.icon}</span>
                      <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                    </div>
                    <ul className="space-y-3">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים לבטיחות</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      tip: "בדיקות תקופתיות",
                      description: "בצעו בדיקות תקופתיות של מערכת המים והצנרת"
                    },
                    {
                      tip: "תגובה מהירה",
                      description: "טפלו בנזילות מיד עם גילוין למניעת נזקים חמורים"
                    },
                    {
                      tip: "שימוש בציוד תקני",
                      description: "השתמשו רק בציוד ואביזרי אינסטלציה תקניים"
                    },
                    {
                      tip: "הדרכת בני הבית",
                      description: "למדו את בני הבית כיצד לזהות ולהגיב לנזילות"
                    }
                  ].map((item, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4">
                      <h4 className="font-bold text-red-600 mb-2">{item.tip}</h4>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="tel-aviv-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בתל אביב: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            בתל אביב חיים יחד כמה דורות של בנייה: בנייני "העיר הלבנה" משנות השלושים, בתי אבן ביפו, בנייני מגורים מכל העשורים ומגדלים חדשים. לכל אחד מהם יש נקודות תורפה משלו:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים במרכז העיר ובדרום, הצנרת המקורית היא לרוב צנרת מתכת שעוברת בתוך הקירות. היא מתאכלת מבפנים ויוצרת{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות</Link>. מצלמה תרמית מאתרת את הנקודה בלי לשבור קיר שלם.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים אחרי תמ"א 38 או שיפוץ</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניין שעבר תמ"א 38 או שיפוץ גדול, מחברים לא פעם צנרת חדשה לצנרת הישנה שנשארה בקירות ובדירות. הנזילה נמצאת הרבה פעמים דווקא בנקודת המעבר בין השתיים, או באיטום של הקומות והמרפסות שנוספו.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">דירה מעל דירה</h3>
              <p className="text-gray-700 leading-relaxed">
                ברוב הבניינים בעיר, נזילה בדירה אחת מגיעה לתקרה של השכן מלמטה. כדי לקבוע אם המקור בדירה, בצנרת המשותפת או באיטום, ולפעמים גם מי אחראי לתיקון, מתעדים את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/ramat-gan" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת גן</Link>,{' '}<Link href="/leak-detection/service-areas/givatayim" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">גבעתיים</Link>,{' '}<Link href="/leak-detection/service-areas/holon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חולון</Link> ו<Link href="/leak-detection/service-areas/bat-yam" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בת ים</Link>.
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
