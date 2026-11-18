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

export default function RamatGanLeakDetection() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור וגילוי נזילות ברמת גן. צוות מומחים עם ציוד מתקדם הכולל מצלמה טרמית וציוד חדשני. זמינות 24/7, תגובה מהירה ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות ברמת גן והסביבה',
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
        url: '/images/leak-detection-ramat-gan.jpg',
        width: 1200,
        height: 800,
        alt: 'איתור נזילות ברמת גן - אשף האינסטלציה'
      }
    ],
    priceRange: '₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'ramat-gan',
    name: 'רמת גן',
    nameInEnglish: 'Ramat Gan',
    region: 'מרכז',
    description: 'רמת גן היא עיר במחוז תל אביב, הידועה בפארק הלאומי, מתחם הבורסה ומגוון שכונות מגורים.',
    coordinates: {
      latitude: 32.0684,
      longitude: 34.8248
    }
  };

  const seoData = {
    title: "איתור נזילות ברמת גן | מצלמה תרמית | ללא הרס",
    description: "ריח עובש? נזילה ברמת גן? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082",
    keywords: [
      "איתור נזילות ברמת גן",
      "גילוי נזילות ברמת גן",
      "בדיקת נזילות ברמת גן",
      "חברת איתור נזילות ברמת גן",
      "מומחה לאיתור נזילות ברמת גן",
      "איתור נזילות מים ברמת גן",
      "שירות איתור נזילות ברמת גן",
      "מחיר איתור נזילות ברמת גן"
    ],
    openGraph: {
      title: "איתור נזילות ברמת גן | מצלמה תרמית | ללא הרס",
      description: "ריח עובש? נזילה ברמת גן? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082",
      url: 'https://ashaf-d.com/leak-detection/service-areas/ramat-gan',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [{
        url: '/images/leak-detection-ramat-gan.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות ברמת גן - אשף האינסטלציה'
      }]
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/ramat-gan',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const heroData = {
    title: "איתור נזילות ברמת גן",
    subtitle: "שירות מקצועי 24/7",
    description: "בניינים גבוהים ברמת גן — עיר ותיקה עם תשתיות ישנות ובנייה צפופה. נזילות בצנרת משותפת ופרטית. מאתרים בדיוק מלא ללא הרס בכל שכונות רמת גן. לא מאתרים — לא משלמים.",
    mainImage: {
      src: "/images/leak-detection-ramat-gan.jpg",
      alt: "איתור נזילות ברמת גן - צוות מקצועי עם ציוד מתקדם"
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
        label: "רמת גן",
        href: "/leak-detection/service-areas/ramat-gan"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות ברמת גן",
    subtitle: "טכנולוגיה מתקדמת ושירות מקצועי",
    description: "אנו מתמחים באיתור נזילות בכל רחבי רמת גן, משכונת הגפן ועד תל בנימין. צוות המומחים שלנו משתמש בציוד המתקדם ביותר בשוק, כולל מצלמה טרמית, גלאי רטיבות וציוד חדשני נוסף לאיתור מדויק של נזילות.",
    image: {
      src: "/images/leak-detection-expert.jpg",
      alt: "צוות מומחה לאיתור נזילות ברמת גן"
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

  const mainTitleData = {
    title: "איתור נזילות ברמת גן",
    subtitle: "שירות מקצועי לאיתור נזילה בכל שכונות רמת גן",
    description: "צוות מומחים עם ציוד מתקדם לאיתור נזילות מים בקירות, רצפה וצנרת. זמינות מיידית, מחירים הוגנים ושירות מהיר.",
    mainImage: {
      src: "/images/leak-detection-ramat-gan.jpg",
      alt: "איתור נזילות ברמת גן - אשף האינסטלציה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "איתור נזילות", href: "/leak-detection" },
      { label: "אזורי שירות", href: "/leak-detection/service-areas" },
      { label: "רמת גן", href: "/leak-detection/service-areas/ramat-gan" }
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
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "why-important",
      label: "חשיבות הטיפול",
      href: "#why-important"
    },
    {
      id: "service-areas",
      label: "אזורי שירות",
      href: "#service-areas"
    },
    {
      id: "seasonal-guide",
      label: "מדריך עונתי",
      href: "#seasonal-guide"
    },
    {
      id: "building-guide",
      label: "מדריך לוועדי בתים",
      href: "#building-guide"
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
      id: "insurance",
      label: "ביטוח נזקי מים",
      href: "#insurance"
    },
    {
      id: "buyers-guide",
      label: "מדריך לרוכשי דירות",
      href: "#buyers-guide"
    },
    {
      id: "water-saving",
      label: "חיסכון במים",
      href: "#water-saving"
    },
    {
      id: "maintenance",
      label: "מדריך תחזוקה",
      href: "#maintenance"
    }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'רותם כהן', rating: 5, text: 'גיליתי כתם רטוב בתקרה ברמת גן ולא הבנתי מאיפה. הצוות הגיע תוך שעה, איתר נזילה בצינור מוסתר ותיקן הכל מבלי לפגוע בגבס.', location: 'רמת גן' },
        { name: 'שרה לוי', rating: 5, text: 'שירות מצוין! אחרי שחברה אחרת לא הצליחה לאתר את הנזילה, אשף האינסטלציה מצא אותה בדיוק תוך 20 דקות עם ציוד מתקדם.', location: 'רמת גן' },
        { name: 'דני מזרחי', rating: 5, text: 'צינור פרץ בלילה ברמת גן, התקשרתי וקיבלתי מענה מיידי. הטכנאי הגיע מהר, עצר את הנזילה ותיקן את הצינור. מקצועי ואמין.', location: 'גבעת שמואל' },
      ]}
    >
      <motion.div 
        className="space-y-16"
        initial="initial"
        animate="animate"
        variants={staggerChildren}
      >
        {/* אודות השירות */}
        <motion.section 
          id="about" 
          className="relative overflow-hidden"
          variants={fadeInUp}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-white to-blue-50 opacity-70"></div>
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-blue-100">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full opacity-5 -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-full opacity-5 translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                    שירות איתור נזילות מקצועי ברמת גן
                  </h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      חברת <span className="font-semibold text-blue-600">אשף האינסטלציה</span> מספקת שירות מקצועי ומהיר לאיתור נזילות ברמת גן והסביבה. 
                      אנו מתמחים באיתור נזילות בבתים פרטיים, בנייני מגורים, מבני מסחר ותעשייה.
                    </p>
                    
                    <div className="bg-blue-50 p-6 rounded-xl mb-6">
                      <h3 className="text-xl font-bold text-blue-800 mb-4">הטכנולוגיה המתקדמת שלנו כוללת:</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <li className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">🔍</span>
                          </div>
                          <span className="text-gray-700">מצלמה טרמית לאיתור נזילות בקירות</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">📱</span>
                          </div>
                          <span className="text-gray-700">גלאי רטיבות דיגיטליים מתקדמים</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">📹</span>
                          </div>
                          <span className="text-gray-700">מצלמות אינפרא-אדום לבדיקת צנרת</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">🎯</span>
                          </div>
                          <span className="text-gray-700">ציוד אקוסטי לאיתור נזילות תת-קרקעיות</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="md:w-1/3">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-xl">
                    <h3 className="text-xl font-bold mb-4">אזורי שירות ברמת גן</h3>
                    <ul className="space-y-3">
                      {[
                        { name: "תל בנימין", icon: "🏘️" },
                        { name: "שכונת הגפן", icon: "🌳" },
                        { name: "קריית קריניצי", icon: "🏢" },
                        { name: "רמת חן", icon: "🏡" },
                        { name: "רמת אפעל", icon: "🌆" },
                        { name: "הבורסה", icon: "🏢" }
                      ].map((area, index) => (
                        <li key={index} className="flex items-center gap-3 bg-white/10 rounded-lg p-2 transition-all hover:bg-white/20">
                          <span className="text-xl">{area.icon}</span>
                          <span>{area.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* יתרונות השירות */}
        <motion.section 
          id="advantages"
          className="grid md:grid-cols-2 gap-8"
          variants={fadeInUp}
        >
          <motion.div 
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">למה לבחור בנו?</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-600">✓</span>
                <div>
                  <strong className="block text-gray-900">זמינות 24/7</strong>
                  <p className="text-gray-600">צוות מקצועי זמין 24 שעות ביממה, 7 ימים בשבוע</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600">✓</span>
                <div>
                  <strong className="block text-gray-900">ציוד מתקדם</strong>
                  <p className="text-gray-600">שימוש בטכנולוגיה החדישה ביותר לאיתור נזילות</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600">✓</span>
                <div>
                  <strong className="block text-gray-900">מחירים הוגנים</strong>
                  <p className="text-gray-600">תמחור שקוף וללא הפתעות</p>
                </div>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">התמחויות מיוחדות</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-green-600">✓</span>
                <div>
                  <strong className="block text-gray-900">איתור נזילות בקירות</strong>
                  <p className="text-gray-600">שימוש במצלמה טרמית לאיתור ללא הרס</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600">✓</span>
                <div>
                  <strong className="block text-gray-900">איתור נזילות תת-קרקעיות</strong>
                  <p className="text-gray-600">ציוד אקוסטי מתקדם לאיתור מדויק</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600">✓</span>
                <div>
                  <strong className="block text-gray-900">בדיקת צנרת מקצועית</strong>
                  <p className="text-gray-600">מצלמות מתקדמות לבדיקת מצב הצנרת</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </motion.section>

        {/* תהליך העבודה */}
        <motion.section 
          id="process"
          className="bg-white rounded-2xl p-8 shadow-lg"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך איתור הנזילות שלנו</h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            {[1, 2, 3, 4].map((step, index) => (
              <motion.div 
                key={index}
                className="text-center"
                variants={fadeInScale}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-2xl">{step}</span>
                </motion.div>
                <h3 className="font-bold mb-2">פנייה ראשונית</h3>
                <p className="text-gray-600">קבלת פרטים ראשוניים על הבעיה</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* מידע נוסף */}
        <motion.section 
          id="why-important"
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold mb-6 text-center">למה חשוב לטפל בנזילות מים?</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <div>
              <h3 className="text-xl font-bold mb-4">נזקים אפשריים מנזילות:</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span>⚠️</span>
                  <span>נזק למבנה ולתשתיות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>⚠️</span>
                  <span>התפתחות עובש ופטריות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>⚠️</span>
                  <span>חשבונות מים גבוהים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>⚠️</span>
                  <span>פגיעה בבריאות</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">היתרונות באיתור מוקדם:</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span>✨</span>
                  <span>חיסכון בעלויות תיקון</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✨</span>
                  <span>מניעת נזקים משניים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✨</span>
                  <span>שמירה על בריאות הדיירים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✨</span>
                  <span>חיסכון במים ובכסף</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.section>

        {/* אזורי שירות מפורטים */}
        <motion.section 
          id="service-areas"
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות - איתור נזילות ברמת גן</h2>
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">שכונות רמת גן</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">תל בנימין</h4>
                  <p className="text-gray-600 text-sm">שירות מהיר ומקצועי לאיתור נזילות בתל בנימין</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">שכונת הגפן</h4>
                  <p className="text-gray-600 text-sm">מומחים לאיתור נזילות בשכונת הגפן</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">קריית קריניצי</h4>
                  <p className="text-gray-600 text-sm">שירות איתור נזילות מקצועי בקריית קריניצי</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">רמת חן</h4>
                  <p className="text-gray-600 text-sm">פתרונות איתור נזילות מתקדמים ברמת חן</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">אזורים נוספים</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">רמת אפעל</h4>
                  <p className="text-gray-600 text-sm">שירותי איתור נזילות מקיפים ברמת אפעל</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">הבורסה</h4>
                  <p className="text-gray-600 text-sm">איתור נזילות מקצועי באזור הבורסה</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">מרכז העיר</h4>
                  <p className="text-gray-600 text-sm">שירות מהיר לאיתור נזילות במרכז רמת גן</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-2">אזור התעשייה</h4>
                  <p className="text-gray-600 text-sm">פתרונות איתור נזילות לעסקים ומפעלים</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* לוח זמנים עונתי */}
        <motion.section 
          id="seasonal-guide"
          className="bg-white rounded-2xl p-8 shadow-lg overflow-hidden relative"
          variants={fadeInUp}
        >
          <motion.div 
            className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"></motion.div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך העונתי לאיתור נזילות ברמת גן</h2>
          
          <motion.div 
            className="grid md:grid-cols-4 gap-6"
            variants={staggerChildren}
          >
            {[
              {
                season: "חורף",
                icon: "❄️",
                color: "blue",
                checks: [
                  "בדיקת איטום גגות",
                  "ניקוי מרזבים",
                  "בידוד צנרת חיצונית",
                  "בדיקת חלונות ודלתות"
                ]
              },
              {
                season: "אביב",
                icon: "🌱",
                color: "green",
                checks: [
                  "בדיקת נזקי חורף",
                  "תחזוקת מערכת השקיה",
                  "ניקוי פילטרים",
                  "בדיקת ברזי גינה"
                ]
              },
              {
                season: "קיץ",
                icon: "☀️",
                color: "yellow",
                checks: [
                  "בדיקת מזגנים",
                  "תחזוקת בריכה",
                  "בדיקת לחץ מים",
                  "איטום מרפסות"
                ]
              },
              {
                season: "סתיו",
                icon: "🍂",
                color: "orange",
                checks: [
                  "הכנה לחורף",
                  "בדיקת דוודים",
                  "ניקוי תעלות ניקוז",
                  "בדיקת אטמים"
                ]
              }
            ].map((season, index) => (
              <motion.div 
                key={index} 
                className={`bg-${season.color}-50 rounded-xl p-6`}
                variants={fadeInScale}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{season.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{season.season}</h3>
                </div>
                <ul className="space-y-3">
                  {season.checks.map((check, checkIndex) => (
                    <li key={checkIndex} className="flex items-center gap-2">
                      <span className={`text-${season.color}-600`}>✓</span>
                      <span className="text-gray-600">{check}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* מדריך לוועדי בתים */}
        <motion.section 
          id="building-guide"
          className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך המקיף לוועדי בתים - איתור וטיפול בנזילות</h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-blue-600">📋</span>
                  נהלים וזכויות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">אחריות ועד הבית</strong>
                      <p className="text-gray-600">הגדרת תחומי אחריות בטיפול בנזילות בשטחים משותפים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">זכויות דיירים</strong>
                      <p className="text-gray-600">מה מגיע לדיירים במקרה של נזילות בשטח המשותף</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">חלוקת עלויות</strong>
                      <p className="text-gray-600">כיצד מתחלקות העלויות בין הדיירים</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  המלצות לתחזוקה מונעת
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">בדיקות תקופתיות</strong>
                      <p className="text-gray-600">לוח זמנים מומלץ לבדיקות מונעות</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">תיעוד ומעקב</strong>
                      <p className="text-gray-600">ניהול יומן תחזוקה ותיעוד תקלות</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  מצבי חירום
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">נוהל חירום</strong>
                      <p className="text-gray-600">צעדים מיידיים במקרה של נזילה משמעותית</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">רשימת אנשי קשר</strong>
                      <p className="text-gray-600">מספרי טלפון חיוניים למקרי חירום</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-purple-600">💡</span>
                  טיפים מקצועיים
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">בחירת אנשי מקצוע</strong>
                      <p className="text-gray-600">כיצד לבחור קבלן אמין ומקצועי</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">חיסכון בעלויות</strong>
                      <p className="text-gray-600">טיפים לניהול תקציב תחזוקה אפקטיבי</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* חדשנות באיתור נזילות */}
        <motion.section 
          id="technology"
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden"
          variants={fadeInUp}
        >
          <motion.div 
            className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10"></motion.div>
          
          <h2 className="text-3xl font-bold mb-8 relative z-10 text-center">טכנולוגיות חדשניות באיתור נזילות</h2>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8 relative z-10"
            variants={staggerChildren}
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold mb-4">מצלמה תרמית AI</h3>
              <p className="text-blue-100 mb-4">טכנולוגיית AI מתקדמת המזהה נזילות באמצעות ניתוח תרמי בזמן אמת</p>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>זיהוי מדויק של מיקום הנזילה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>מיפוי תלת מימדי של האזור</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>דוחות מפורטים עם המלצות</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">📡</span>
              </div>
              <h3 className="text-xl font-bold mb-4">חיישנים חכמים</h3>
              <p className="text-blue-100 mb-4">מערכת חיישנים אלחוטית לניטור רציף של מערכת המים</p>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>התראות בזמן אמת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>ניטור 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>חיבור לאפליקציה</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">🤖</span>
              </div>
              <h3 className="text-xl font-bold mb-4">רובוטים לבדיקת צנרת</h3>
              <p className="text-blue-100 mb-4">רובוטים אוטונומיים לבדיקת צנרת וזיהוי נזילות</p>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>צילום HD תת-קרקעי</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>מיפוי מדויק של הצנרת</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span>
                  <span>איתור סדקים מיקרוסקופיים</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            className="mt-12 bg-white/10 backdrop-blur-sm rounded-xl p-6 relative z-10"
            variants={fadeInScale}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">יתרונות הטכנולוגיה המתקדמת</h3>
            <motion.div 
              className="grid md:grid-cols-4 gap-6"
              variants={staggerChildren}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚡</span>
                </div>
                <strong className="block mb-2">מהירות</strong>
                <p className="text-sm text-blue-100">איתור מהיר ומדויק</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🎯</span>
                </div>
                <strong className="block mb-2">דיוק</strong>
                <p className="text-sm text-blue-100">זיהוי מדויק של מיקום הנזילה</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">💰</span>
                </div>
                <strong className="block mb-2">חיסכון</strong>
                <p className="text-sm text-blue-100">הפחתת עלויות תיקון</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🌿</span>
                </div>
                <strong className="block mb-2">ידידותי לסביבה</strong>
                <p className="text-sm text-blue-100">מניעת בזבוז מים</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* שאלות נפוצות */}
        <MidPageCTA
        title="חשדו בנזילה ברמת גן?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
id="faq"
          className="bg-white rounded-2xl p-8 shadow-lg"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות על איתור נזילות ברמת גן</h2>
          {/* סכמת FAQPage: אותן שאלות ותשובות שמוצגות למטה. לשנות כאן יחד עם הטקסט. */}
          <FaqJsonLd items={[
            {
              "q": "איך מטפלים בנזילות במגדלי העסקים ברמת גן?",
              "a": "במגדלי משרדים ומסחר ברמת גן (בורסה, אלון, עזריאלי) אנו מבצעים איתור מהיר ומדויק בשעות הפעילות. המחיר נע בין 1,200-1,800 ₪ (לא כולל מע״מ), והגעה בין חצי שעה לשעה. אנו מתאמים עם הנהלת הבניין ומכינים דוח מפורט לצורכי תביעה."
            },
            {
              "q": "יש נזילה בדירת יוקרה בשכונת מורשה - מה לעשות?",
              "a": "בשכונות היוקרה ברמת גן אנו מבצעים איתור עם זהירות מיוחדת לשמירה על רצפות פרקט, שיש ועיצוב מתקדם. השירות כולל הגנה על הרהיטים והפריטים היקרים, ואיתור ללא פגיעה במראה האסתטי של הבית."
            },
            {
              "q": "האם אתם מטפלים בנזילות בבניינים ישנים בגן העיר?",
              "a": "כן, אנחנו מתמחים בטיפול בבניינים ישנים באזור גן העיר והשכונות הותיקות. הצנרת הישנה דורשת טיפול זהיר ומקצועי. אנו משתמשים בציוד שאינו פוגע במבנה ההיסטורי, ומבצעים איתור מדויק ללא הרס מיותר."
            },
            {
              "q": "כמה זמן לוקח לאתר נזילה ברמת גן?",
              "a": "ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. בבניינים גבוהים או במערכות צנרת מורכבות התהליך עשוי להימשך יותר. אנו מגיעים לכל רחבי רמת גן בזמן תגובה של חצי שעה עד שעה."
            },
            {
              "q": "האם אתם זמינים בשבתות וחגים?",
              "a": "כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מבינים שנזילה היא מצב דחוף ומגיעים במהירות לכל בקשה ברמת גן."
            }
          ]} />
          <motion.div 
            className="grid gap-6"
            variants={staggerChildren}
          >
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">איך מטפלים בנזילות במגדלי העסקים ברמת גן?</h3>
              <p className="text-gray-600">במגדלי משרדים ומסחר ברמת גן (בורסה, אלון, עזריאלי) אנו מבצעים איתור מהיר ומדויק בשעות הפעילות. המחיר נע בין 1,200-1,800 ₪ (לא כולל מע״מ), והגעה בין חצי שעה לשעה. אנו מתאמים עם הנהלת הבניין ומכינים דוח מפורט לצורכי תביעה.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">יש נזילה בדירת יוקרה בשכונת מורשה - מה לעשות?</h3>
              <p className="text-gray-600">בשכונות היוקרה ברמת גן אנו מבצעים איתור עם זהירות מיוחדת לשמירה על רצפות פרקט, שיש ועיצוב מתקדם. השירות כולל הגנה על הרהיטים והפריטים היקרים, ואיתור ללא פגיעה במראה האסתטי של הבית.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">האם אתם מטפלים בנזילות בבניינים ישנים בגן העיר?</h3>
              <p className="text-gray-600">כן, אנחנו מתמחים בטיפול בבניינים ישנים באזור גן העיר והשכונות הותיקות. הצנרת הישנה דורשת טיפול זהיר ומקצועי. אנו משתמשים בציוד שאינו פוגע במבנה ההיסטורי, ומבצעים איתור מדויק ללא הרס מיותר.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">כמה זמן לוקח לאתר נזילה ברמת גן?</h3>
              <p className="text-gray-600">ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. בבניינים גבוהים או במערכות צנרת מורכבות התהליך עשוי להימשך יותר. אנו מגיעים לכל רחבי רמת גן בזמן תגובה של חצי שעה עד שעה.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">האם אתם זמינים בשבתות וחגים?</h3>
              <p className="text-gray-600">כן, אנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מבינים שנזילה היא מצב דחוף ומגיעים במהירות לכל בקשה ברמת גן.</p>
            </div>
          </motion.div>
        </motion.section>

        {/* מדריך ביטוח נזקי מים */}
        <motion.section 
          id="insurance"
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך ביטוח נזקי מים ברמת גן</h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-purple-600">🛡️</span>
                  כיסויים ביטוחיים
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">ביטוח דירה בסיסי</strong>
                      <p className="text-gray-600">מה כולל הכיסוי הבסיסי לנזקי מים</p>
      </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">הרחבות מומלצות</strong>
                      <p className="text-gray-600">כיסויים נוספים שכדאי לשקול</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">נזק לצד ג'</strong>
                      <p className="text-gray-600">כיסוי במקרה של נזק לשכנים</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-blue-600">📝</span>
                  תהליך הגשת תביעה
                </h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">1.</span>
                    <div>
                      <strong className="block text-gray-900">תיעוד הנזק</strong>
                      <p className="text-gray-600">צילום והערכת היקף הנזק</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">2.</span>
                    <div>
                      <strong className="block text-gray-900">דיווח לחברת הביטוח</strong>
                      <p className="text-gray-600">פתיחת תביעה והעברת מסמכים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">3.</span>
                    <div>
                      <strong className="block text-gray-900">טיפול בנזק</strong>
                      <p className="text-gray-600">תיאום עם שרברב הסדר</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">טיפים חשובים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span>💡</span>
                    <p>תמיד לקרוא את האותיות הקטנות בפוליסה</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span>💡</span>
                    <p>לשמור קבלות על כל תיקון או שיפוץ</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span>💡</span>
                    <p>לתעד את הנזק לפני תחילת התיקון</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span>💡</span>
                    <p>להתייעץ עם מומחה לפני חתימה על הסכם</p>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  נקודות חשובות לתשומת לב
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">תקופת אכשרה</strong>
                      <p className="text-gray-600">זמן המתנה מרגע רכישת הפוליסה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">השתתפות עצמית</strong>
                      <p className="text-gray-600">סכומים שיש לשלם בעת תביעה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">חריגים בפוליסה</strong>
                      <p className="text-gray-600">מקרים שאינם מכוסים</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* מדריך לרוכשי דירות */}
        <motion.section 
          id="buyers-guide"
          className="bg-white rounded-2xl p-8 shadow-lg"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך המקיף לבדיקת נזילות לפני רכישת דירה ברמת גן</h2>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerChildren}
          >
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">רשימת בדיקות חובה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת קירות ותקרות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת מערכת אינסטלציה</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת חדרי רטיבות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת איטום מרפסות</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים מחשידים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  <span>כתמי רטיבות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  <span>ריח עובש</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  <span>התקלפות צבע</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-600">⚠️</span>
                  <span>סדקים בקירות</span>
                </li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים מקצועיים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">•</span>
                  <span>לבדוק חשבונות מים קודמים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">•</span>
                  <span>להתייעץ עם דיירים שכנים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">•</span>
                  <span>לבקש חוות דעת מקצועית</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">•</span>
                  <span>לבדוק היסטוריית תיקונים</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            className="mt-8 bg-gray-50 rounded-xl p-6"
            variants={fadeInScale}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">מסמכים נדרשים</h3>
            <motion.div 
              className="grid md:grid-cols-4 gap-6"
              variants={staggerChildren}
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📄</span>
                </div>
                <strong className="block mb-2">דוח בדיקת נזילות</strong>
                <p className="text-sm text-gray-600">בדיקה מקצועית מתועדת</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">💧</span>
                </div>
                <strong className="block mb-2">חשבונות מים</strong>
                <p className="text-sm text-gray-600">היסטוריית צריכה</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔧</span>
                </div>
                <strong className="block mb-2">אישורי תיקונים</strong>
                <p className="text-sm text-gray-600">תיעוד עבודות קודמות</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📝</span>
                </div>
                <strong className="block mb-2">הצהרת מוכר</strong>
                <p className="text-sm text-gray-600">מידע על בעיות ידועות</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* מדריך חיסכון במים */}
        <motion.section 
          id="water-saving"
          className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך לחיסכון במים ואיתור דליפות</h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerChildren}
          >
            <div>
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-blue-600">💧</span>
                  טיפים לחיסכון במים
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">1.</span>
                    <div>
                      <strong className="block text-gray-900">התקנת חסכמים</strong>
                      <p className="text-gray-600">חיסכון של עד 30% בצריכת המים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">2.</span>
                    <div>
                      <strong className="block text-gray-900">תיקון נזילות מיידי</strong>
                      <p className="text-gray-600">מניעת בזבוז מים מיותר</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">3.</span>
                    <div>
                      <strong className="block text-gray-900">השקיה חכמה</strong>
                      <p className="text-gray-600">שימוש במערכות השקיה אוטומטיות</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-green-600">📊</span>
                  מעקב אחר צריכת מים
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">בדיקה שבועית</strong>
                      <p className="text-gray-600">קריאת מונה מים באופן קבוע</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">השוואת חשבונות</strong>
                      <p className="text-gray-600">מעקב אחר שינויים בצריכה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">•</span>
                    <div>
                      <strong className="block text-gray-900">התראות חריגה</strong>
                      <p className="text-gray-600">זיהוי מוקדם של בעיות</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">איתור דליפות נסתרות</h3>
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <strong className="block mb-2">בדיקת מונה מים</strong>
                    <p>סגירת כל הברזים ובדיקת תזוזת המונה</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <strong className="block mb-2">בדיקת אסלות</strong>
                    <p>שימוש בצבע מאכל לזיהוי דליפות</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <strong className="block mb-2">בדיקת ברזים</strong>
                    <p>חיפוש טפטופים וסימני רטיבות</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חיסכון כלכלי</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <strong className="text-2xl block text-blue-600">30%</strong>
                    <span className="text-sm text-gray-600">חיסכון ממוצע</span>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <strong className="text-2xl block text-green-600">₪1,200</strong>
                    <span className="text-sm text-gray-600">חיסכון שנתי</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* מדריך תחזוקה עונתי */}
        <motion.section 
          id="maintenance"
          className="bg-white rounded-2xl p-8 shadow-lg"
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך תחזוקה שנתי למניעת נזילות</h2>
          
          <motion.div 
            className="space-y-8"
            variants={staggerChildren}
          >
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  season: "חורף",
                  icon: "❄️",
                  color: "blue",
                  checks: [
                    "בדיקת איטום גגות",
                    "ניקוי מרזבים",
                    "בידוד צנרת חיצונית",
                    "בדיקת חלונות ודלתות"
                  ]
                },
                {
                  season: "אביב",
                  icon: "🌱",
                  color: "green",
                  checks: [
                    "בדיקת נזקי חורף",
                    "תחזוקת מערכת השקיה",
                    "ניקוי פילטרים",
                    "בדיקת ברזי גינה"
                  ]
                },
                {
                  season: "קיץ",
                  icon: "☀️",
                  color: "yellow",
                  checks: [
                    "בדיקת מזגנים",
                    "תחזוקת בריכה",
                    "בדיקת לחץ מים",
                    "איטום מרפסות"
                  ]
                },
                {
                  season: "סתיו",
                  icon: "🍂",
                  color: "orange",
                  checks: [
                    "הכנה לחורף",
                    "בדיקת דוודים",
                    "ניקוי תעלות ניקוז",
                    "בדיקת אטמים"
                  ]
                }
              ].map((season, index) => (
                <motion.div 
                  key={index} 
                  className={`bg-${season.color}-50 rounded-xl p-6`}
                  variants={fadeInScale}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{season.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900">{season.season}</h3>
                  </div>
                  <ul className="space-y-3">
                    {season.checks.map((check, checkIndex) => (
                      <li key={checkIndex} className="flex items-center gap-2">
                        <span className={`text-${season.color}-600`}>✓</span>
                        <span className="text-gray-600">{check}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">רשימת תיוג שנתית</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">בדיקות חודשיות</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span className="text-gray-600">קריאת מונה מים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span className="text-gray-600">בדיקת ברזים ואסלות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span className="text-gray-600">חיפוש סימני רטיבות</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">בדיקות רבעוניות</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">•</span>
                      <span className="text-gray-600">בדיקת לחץ מים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">•</span>
                      <span className="text-gray-600">ניקוי פילטרים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">•</span>
                      <span className="text-gray-600">בדיקת מערכת חימום</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">בדיקות שנתיות</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-purple-600">•</span>
                      <span className="text-gray-600">בדיקת איטום כללית</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-600">•</span>
                      <span className="text-gray-600">החלפת אטמים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-600">•</span>
                      <span className="text-gray-600">בדיקת מערכת ביוב</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </motion.div>
      {/* תוכן מקומי */}
      <section id="ramat-gan-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות ברמת גן: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            ברמת גן יש הרבה בנייני מגורים מהעשורים הראשונים של המדינה, לצד מגדלים חדשים באזור הבורסה ובשכונות שנבנו מחדש. רבים מהבניינים הוותיקים עברו תמ"א 38 או שיפוץ. זה מה שכדאי לדעת:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים נפוצה צנרת מתכת ישנה בתוך הקירות ומתחת לריצוף. נזילה בה יוצרת כתם שמתפשט או חשבון מים שקופץ, הרבה לפני שרואים מים. במקרה כזה מחפשים{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילה סמויה</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים אחרי תמ"א 38 או שיפוץ</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניין שעבר תמ"א 38 או שיפוץ גדול, מחברים לא פעם צנרת חדשה לצנרת הישנה שנשארה בקירות ובדירות. הנזילה נמצאת הרבה פעמים דווקא בנקודת המעבר בין השתיים, או באיטום של הקומות והמרפסות שנוספו.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">מגדלים חדשים</h3>
              <p className="text-gray-700 leading-relaxed">
                במגדלים הנזילה נמצאת בדרך כלל בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link>, ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובאיטום חדרי הרחצה. נזילה בקומה גבוהה יכולה להופיע כמה קומות למטה.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/tel-aviv" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">תל אביב</Link>,{' '}<Link href="/leak-detection/service-areas/givatayim" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">גבעתיים</Link> ו<Link href="/leak-detection/service-areas/bnei-brak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בני ברק</Link>.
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