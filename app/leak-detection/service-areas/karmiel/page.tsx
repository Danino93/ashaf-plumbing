"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import { FaqJsonLd } from '@/app/components/JsonLd';

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 1, y: 20 },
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
  initial: { opacity: 1, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5 }
};

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בכרמיאל והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בכרמיאל עם מצלמה תרמית וציוד מתקדם',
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
      url: '/images/leak-detection-karmiel.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בכרמיאל'
    },
    {
      url: '/images/leak-detection-expert-karmiel.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בכרמיאל'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'karmiel',
  name: 'כרמיאל',
  nameInEnglish: 'Karmiel',
  region: 'צפון',
  description: 'כרמיאל היא עיר במחוז הצפון, ישראל. העיר ממוקמת בלב הגליל התחתון ומשמשת כמרכז תעשייתי ותרבותי חשוב באזור.',
  coordinates: {
    latitude: 32.9167,
    longitude: 35.3
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { q: "אנחנו גרים בשכונה על המדרון, והקיר שצמוד להר רטוב אחרי גשם. זו נזילה?", a: "ברוב המקרים לא. בשכונות שעל המדרונות בכרמיאל מי הגשם זורמים אל הקירות שצמודים להר. אם הרטיבות מופיעה רק אחרי גשם, בודקים קודם את האיטום. אם היא נשארת גם בימים יבשים, מחפשים נזילה בצנרת." },
              { q: "הבניין שלנו מהשנים הראשונות של העיר. כדאי לבדוק את הצנרת לפני שיפוץ?", a: "כן. צנרת מתכת בת עשרות שנים מתאכלת מבפנים, ונזילה קטנה יכולה להימשך זמן רב בלי שרואים אותה. בדיקה לפני שיפוץ מגלה נקודות חלשות לפני שסוגרים קירות וריצוף חדשים." },
              { q: "יש לנו בית פרטי עם גינה. איך יודעים אם הנזילה בהשקיה או בקו של הבית?", a: "סוגרים את ברז ההשקיה ומסתכלים על המונה. אם הוא ממשיך לזוז כשכל הברזים בבית סגורים, הנזילה בקו של הבית, ומאתרים אותה בציוד אקוסטי בלי לחפור את כל החצר." },
              { q: "אתם מגיעים גם ליישובים שליד כרמיאל?", a: "כן, אנחנו נותנים שירות גם בכפר ורדים, במעלות ובנוף הגליל." }
            ];

export default function KarmielLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בכרמיאל | מצלמה תרמית | ללא הרס',
    description: 'חשבון מים גבוה בכרמיאל? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בכרמיאל',
      'איתור נזילות מים בכרמיאל',
      'גילוי נזילות בכרמיאל',
      'בדיקת נזילות בכרמיאל',
      'מכשיר לאיתור נזילה בכרמיאל',
      'חברה לאיתור נזילות בכרמיאל',
      'מאתר נזילות בכרמיאל'
    ],
    openGraph: {
      title: 'איתור נזילות בכרמיאל | מצלמה תרמית | ללא הרס',
      description: 'חשבון מים גבוה בכרמיאל? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/karmiel',
      images: [
        {
          url: '/images/leak-detection-karmiel.jpg',
          alt: 'איתור נזילות בכרמיאל'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/karmiel'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בכרמיאל',
    subtitle: 'המומחים לאיתור נזילה בכרמיאל',
    description: 'נזילות נסתרות בגבעות כרמיאל — גבעה א׳, גבעה ב׳, גבעה ג׳ ורמות. אקלים הצפון עם גשמים כבדים מאיץ שחיקת צנרת. מאתרים בדיוק מלא עם ציוד תרמי ואקוסטי, ללא הרס, לא מאתרים — לא משלמים.'
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בכרמיאל',
    subtitle: 'מומחה מקצועי לאיתור נזילה בכרמיאל',
    description: 'שירות מקצועי לאיתור נזילות בכרמיאל והסביבה עם מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילה בכרמיאל עם הגעה מהירה בחצי שעה-שעה, מחירים הוגנים ושירות 24/7.',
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
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד אקוסטי לגילוי נזילות',
      'צוות מקצועי עם ניסיון רב',
      'שירות 24/7 בכל אזור כרמיאל'
    ],
    benefits: [
      'איתור מדויק של נזילות ללא הרס',
      'חיסכון בזמן ובעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין'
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
      mainTitleData={mainTitleData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      reviews={[
        { name: 'רוני אביב', rating: 5, text: 'גיליתי נזילה מתחת לריצוף בכרמיאל. אשף האינסטלציה הגיע תוך שעה, השתמש בציוד מתקדם ומצא את הבעיה ללא קידוחים מיותרים. מצוין!', location: 'כרמיאל' },
        { name: 'שושנה טל', rating: 5, text: 'גרה בכרמיאל ובדקתי כמה חברות. אשף האינסטלציה היו הכי מקצועיים ומהירים. הנזילה נמצאה ותוקנה ביום אחד. ממליצה בחום.', location: 'כרמיאל' },
        { name: 'נתן קדוש', rating: 5, text: 'חיפשתי שרברב לאיתור נזילות בכרמיאל ומצאתי את אשף האינסטלציה. מחיר הוגן, עבודה מקצועית, ולא השאירו בלגן אחריהם.', location: 'מגדל תפן' },
      ]}
    >
      {customContent}
      {/* תוכן מקומי */}
      <section id="karmiel-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בכרמיאל: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            כרמיאל היא עיר מתוכננת שנבנתה משנות השישים על גבעות בבקעת בית הכרם. השכונות הוותיקות נבנו בשלבים הראשונים של העיר, והשכונות החדשות, כמו רמת רבין, נבנו על המדרונות שמסביב. זה מה שמשפיע כאן:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתים על מדרון</h3>
              <p className="text-gray-700 leading-relaxed">
                בשכונות שעל המדרונות, מי הגשם זורמים אל הקירות שצמודים להר ואל הקומות התחתונות. לא כל רטיבות כזו היא נזילה. לפעמים מדובר ב<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> או ב<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>, וכדאי לבדוק את זה לפני שמחפשים בצנרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים מהשנים הראשונות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים שנבנו בשנות השישים והשבעים, הצנרת המקורית כבר בת עשרות שנים. היא מתאכלת מבפנים, והנזילה מתגלה לרוב כחשבון מים שעולה או ככתם שמתרחב. כאן מאתרים{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילה סמויה</Link> במצלמה תרמית.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/kfar-vradim" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כפר ורדים</Link>,{' '}<Link href="/leak-detection/service-areas/maalot" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מעלות</Link> ו<Link href="/leak-detection/service-areas/nof-hagalil" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נוף הגליל</Link>.
          </p>
        </div>
      </section>

      {/* שאלות נפוצות מקומיות */}
      <section id="faq" className="my-10 scroll-mt-32" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">שאלות נפוצות - איתור נזילות בכרמיאל</h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((f) => (
              <div key={f.q} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.q}</h3>
                <p className="text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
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
