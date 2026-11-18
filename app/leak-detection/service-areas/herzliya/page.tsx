"use client";

import React, { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// קומפוננטת אנימציה לגלילה
interface ScrollAnimationProps {
  children: ReactNode;
  delay?: number;
}

const ScrollAnimation: React.FC<ScrollAnimationProps> = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 1, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: delay,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  );
};

// קומפוננטת אנימציה להופעה הדרגתית
interface FadeInAnimationProps {
  children: ReactNode;
  delay?: number;
}

const FadeInAnimation: React.FC<FadeInAnimationProps> = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: delay,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  );
};

// קומפוננטת אנימציה לכרטיסיות
interface CardAnimationProps {
  children: ReactNode;
  index?: number;
}

const CardAnimation: React.FC<CardAnimationProps> = ({ children, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 1, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ scale: 1.02 }}
    >
      {children}
    </motion.div>
  );
};

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בהרצליה והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בהרצליה עם מצלמה תרמית וציוד מתקדם',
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
      url: '/images/herzliya-leak-detection.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בהרצליה'
    },
    {
      url: '/images/leak-detection-expert-herzliya.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בהרצליה'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'herzliya',
  name: 'הרצליה',
  nameInEnglish: 'Herzliya',
  region: 'מרכז',
  description: 'הרצליה היא עיר במחוז תל אביב, ישראל. העיר ידועה בחופי הים שלה, באזור התעשייה המפותח ובשכונת הרצליה פיתוח היוקרתית.',
  coordinates: {
    latitude: 32.1646,
    longitude: 34.8447
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
                {
                  question: 'איך מטפלים בנזילות בווילות ובתים פרטיים בהרצליה פיתוח?',
                  answer: 'בווילות ובתים פרטיים בהרצליה פיתוח אנו מבצעים איתור מקיף של מערכות המים, הגינה והבריכה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). השירות כולל בדיקת מערכות השקיה, צנרת הבית, ואיתור נזילות בבריכות. זמן הגעה: בין חצי שעה לשעה.'
                },
                {
                  question: 'יש נזילה בדירת פנטהאוז במגדלי הרצליה - מה לעשות?',
                  answer: 'בדירות יוקרה במגדלים אנו מבצעים איתור עם זהירות מיוחדת לשמירה על עיצוב פנים מתקדם, רצפות שיש ופרקט יקר. אנו משתמשים בשיטות לא הרסניות ומגנים על כל המשטחים והריהוט במהלך העבודה. הדוח שלנו מקובל על כל חברות הביטוח.'
                },
                {
                  question: 'האם אתם מטפלים בנזילות במרינות ובאזור הנמל?',
                  answer: 'כן, אנחנו מתמחים בטיפול בנזילות באזורים החשופים ללחות ומליחות גבוהה כמו מרינת הרצליה והנמל. אנו משתמשים בציוד מותאם לסביבה הימית ומבצעים איתור מדויק למרות התנאים המאתגרים. השירות כולל גם ייעוץ למניעת נזקים עתידיים.'
                },
                {
                  question: 'כמה זמן לוקח לאתר נזילה בהרצליה?',
                  answer: 'ברוב המקרים, איתור הנזילה אורך בין שעה לשעתיים. בווילות גדולות או במערכות מורכבות התהליך עשוי להימשך עד 3-4 שעות. אנו מגיעים לכל רחבי הרצליה בזמן תגובה של חצי שעה עד שעה.'
                },
                {
                  question: 'האם אתם זמינים בשבתות וחגים?',
                  answer: 'כן, אנחנו זמינים 24/7 כולל שבתות וחגים. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מבינים שבווילות ובדירות יוקרה נזילה היא מצב דחוף הדורש טיפול מיידי.'
                }
              ];

export default function HerzliyaLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בהרצליה | מצלמה תרמית | ללא הרס',
    description: 'ריח עובש? נזילה בהרצליה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בהרצליה', 'איתור נזילות הרצליה פיתוח', 'מאתר נזילות בהרצליה', 'חברת איתור נזילות בהרצליה', 'בדיקת נזילות בהרצליה', 'איתור נזילות מים בהרצליה'],
    openGraph: {
      title: 'איתור נזילות בהרצליה | מצלמה תרמית | ללא הרס',
      description: 'ריח עובש? נזילה בהרצליה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/herzliya',
      images: [
        {
          url: '/images/herzliya-leak-detection.jpg',
          alt: 'איתור נזילות בהרצליה'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/herzliya'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בהרצליה',
    subtitle: 'המומחים לאיתור נזילה בהרצליה',
    description: 'שכונות יוקרה בהרצליה פיתוח ובתים פרטיים יוקרתיים — נזילות תת-קרקעיות שגורמות נזק עצום. הקרבה לים מאיצה שחיקת צנרת. מאתרים בדיוק מלא ללא הרס. לא מאתרים — לא משלמים.'
  };

  const heroData = {
    title: 'איתור נזילות בהרצליה',
    subtitle: 'מומחים לאיתור נזילות בהרצליה והסביבה',
    description: 'שכונות יוקרה בהרצליה פיתוח ובתים פרטיים יוקרתיים — נזילות תת-קרקעיות שגורמות נזק עצום. הקרבה לים מאיצה שחיקת צנרת. מאתרים בדיוק מלא ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/herzliya-leak-detection.jpg',
      alt: 'איתור נזילות בהרצליה - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'הרצליה', href: '/leak-detection/service-areas/herzliya' }
    ]
  };

  const expertData = {
    title: 'השירות המקצועי ביותר לאיתור נזילות בהרצליה',
    subtitle: 'מומחים לאיתור נזילות בהרצליה',
    description: 'אנו מספקים שירות מקצועי לאיתור נזילות בהרצליה והסביבה, כולל הרצליה פיתוח, נוף ים, והרצליה ב׳. הצוות שלנו מצויד במיטב הטכנולוגיה לאיתור נזילות מדויק.',
    image: {
      src: '/images/leak-detection-expert-herzliya.jpg',
      alt: 'מומחה לאיתור נזילות בהרצליה'
    },
    features: [
      'מצלמה תרמית FLIR מתקדמת לאיתור מדויק',
      'צוות מקצועי עם ניסיון רב בהרצליה'
    ],
    benefits: [
      'זיהוי מדויק של נזילות',
      'חיסכון בזמן ובעלויות',
      'מניעת נזקים עתידיים',
      'פתרון מקצועי ואמין'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות', href: '#about' },
    { id: 'services', label: 'שירותים', href: '#services' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'prices', label: 'מחירון', href: '#prices' },
    { id: 'leak-map', label: 'מפת נזילות', href: '#leak-map' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'seasonal-tips', label: 'טיפים עונתיים', href: '#seasonal-tips' },
    { id: 'tech-compare', label: 'השוואת טכנולוגיות', href: '#tech-compare' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'building-guide', label: 'מדריך בניינים', href: '#building-guide' },
    { id: 'green-guide', label: 'מדריך ירוק', href: '#green-guide' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'אייל ברק', rating: 5, text: 'שירות פרימיום במחיר הוגן. אתרו נזילה בדירה בהרצליה פיתוח ללא הרס.', location: 'הרצליה פיתוח' },
        { name: 'שירה מנדל', rating: 5, text: 'מקצועיים, מהירים ואדיבים. הגיעו בזמן וסיימו מהר מהצפוי.', location: 'מרכז הרצליה' },
        { name: 'גיל מלכי', rating: 5, text: 'חסכו לי שיפוץ יקר. מצאו את הנזילה בדיוק מטרים ממה שחשבתי.', location: 'שכונת נווה עמל, הרצליה' },
      ]}
    >
      <div className="prose max-w-none">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איתור נזילות מקצועי בהרצליה
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            אנו מתמחים באיתור נזילות מים בהרצליה והסביבה, עם דגש מיוחד על שימוש בטכנולוגיה מתקדמת ומקצועיות ללא פשרות. הצוות המקצועי שלנו מספק שירות מהיר ואמין הכולל איתור נזילות בקירות, איתור נזילות מתחת לריצוף ואיתור נזילות בצנרת.
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="bg-blue-50 rounded-xl p-6 my-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו לאיתור נזילות בהרצליה?</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>זמינות 24/7 לקריאות חירום בכל אזור הרצליה</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>צוות מקצועי עם ניסיון רב באזור הרצליה והסביבה</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>שימוש במצלמה תרמית FLIR מתקדמת לאיתור מדויק</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>מחירים הוגנים ושקופים ללא הפתעות</span>
              </li>
            </ul>
          </div>
        </ScrollAnimation>

        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          אזורי שירות בהרצליה
        </h3>
        
        <p className="text-gray-700 leading-relaxed mb-4">
          אנו מספקים שירותי איתור נזילות בכל רחבי הרצליה, כולל:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-bold text-gray-900 mb-2">הרצליה פיתוח</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>שכונות יוקרה</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>מתחם המרינה</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>אזור העסקים</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-bold text-gray-900 mb-2">הרצליה העיר</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>מרכז העיר</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>נוף ים</span>
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>הרצליה ב׳</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 my-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">שירותי איתור נזילות בהרצליה</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-gray-900 mb-3">איתור נזילות מים</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בצנרת</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקירות</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות מתחת לריצוף</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-3">שירותים נוספים</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>צילום צנרת</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת תקינות צנרת</span>
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שירותי אינסטלציה כלליים</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 my-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">מחירון איתור נזילות בהרצליה</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-200">
              <span className="font-medium text-gray-900">בדיקת נזילות בסיסית</span>
              <span className="text-blue-600 font-bold">החל מ-₪350</span>
            </div>
            <div className="flex items-center justify-between pb-2 border-b border-gray-200">
              <span className="font-medium text-gray-900">איתור נזילות עם מצלמה תרמית</span>
              <span className="text-blue-600 font-bold">החל מ-₪450</span>
            </div>
            <div className="flex items-center justify-between pb-2 border-b border-gray-200">
              <span className="font-medium text-gray-900">צילום צנרת + איתור נזילות</span>
              <span className="text-blue-600 font-bold">החל מ-₪550</span>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              * המחירים עשויים להשתנות בהתאם למורכבות העבודה ומיקום הנזילה
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 my-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות השירות שלנו בהרצליה</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">זמינות מיידית</h4>
              <p className="text-gray-600 text-sm">הגעה בחצי שעה-שעה לכל מקום בהרצליה</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">אחריות מלאה</h4>
              <p className="text-gray-600 text-sm">אחריות על כל עבודה שמבוצעת</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">ציוד מתקדם</h4>
              <p className="text-gray-600 text-sm">שימוש בטכנולוגיה החדישה ביותר</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-600 text-white rounded-xl p-8 my-8">
          <h3 className="text-2xl font-bold mb-4">זקוקים לעזרה באיתור נזילות בהרצליה?</h3>
          <p className="mb-6">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <a
            href="tel:+972524516082"
            className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
          >
            התקשרו עכשיו - 052-4516082
          </a>
        </div>

        {/* מפת נזילות הרצליה */}
        <ScrollAnimation>
          <section id="leak-map" className="my-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מפת נזילות הרצליה
            </h2>
            <motion.div 
              className="bg-white rounded-xl shadow-lg p-6"
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="aspect-w-16 aspect-h-9 mb-6">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27015.13436289931!2d34.8447!3d32.1646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d47c4e8f647c9%3A0x7120c17e041a2b05!2sHerzliya!5e0!3m2!1sen!2sil!4v1234567890"
                      className="w-full h-full rounded-lg"
                      loading="lazy"
                    ></iframe>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-bold text-lg mb-2">אזורים מועדים</h4>
                      <p className="text-sm text-gray-600">מיפוי אזורים בעייתיים בהרצליה</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-bold text-lg mb-2">סטטיסטיקות</h4>
                      <p className="text-sm text-gray-600">נתוני נזילות בשכונות השונות</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">נקודות חמות לנזילות בהרצליה</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-2xl">📍</span>
                      <div>
                        <h4 className="font-bold">הרצליה פיתוח</h4>
                        <p className="text-gray-600">ריכוז גבוה של נזילות בבניינים ישנים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-2xl">📍</span>
                      <div>
                        <h4 className="font-bold">מרכז העיר</h4>
                        <p className="text-gray-600">תשתיות מים ותיקות הדורשות טיפול</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 text-2xl">📍</span>
                      <div>
                        <h4 className="font-bold">אזור התעשייה</h4>
                        <p className="text-gray-600">מערכות מים מורכבות במבני תעשייה</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </section>
        </ScrollAnimation>

        {/* FAQ אינטראקטיבי */}
        <ScrollAnimation>
          <MidPageCTA
          title="חשדו בנזילה בהרצליה?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
          />
          <section
id="faq" className="my-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              שאלות נפוצות על איתור נזילות בהרצליה
            </h2>
            <div className="space-y-4">
              <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
                <motion.details
                  key={index}
                  initial={{ opacity: 1, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm"
                >
                  <summary className="cursor-pointer p-6 font-bold">{item.question}</summary>
                  <div className="px-6 pb-6">
                    <p className="text-gray-700">{item.answer}</p>
                  </div>
                </motion.details>
              ))}
            </div>
          </section>
        </ScrollAnimation>

        {/* מדריך חירום */}
        <ScrollAnimation>
          <section id="emergency" className="my-12 bg-red-50 rounded-xl p-8">
            <motion.div
              initial={{ scale: 0.95, opacity: 1 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                מדריך חירום לנזילות
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">צעדים מיידיים במקרה של נזילה</h3>
                  <ol className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="bg-red-100 rounded-full w-8 h-8 flex items-center justify-center font-bold">1</span>
                      <div>
                        <h4 className="font-bold">סגירת ברז המים הראשי</h4>
                        <p className="text-gray-600">מיקום נפוץ: בכניסה לדירה או בחדר המדרגות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-red-100 rounded-full w-8 h-8 flex items-center justify-center font-bold">2</span>
                      <div>
                        <h4 className="font-bold">ניתוק החשמל באזור הרטוב</h4>
                        <p className="text-gray-600">להימנע ממגע בין מים לחשמל</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-red-100 rounded-full w-8 h-8 flex items-center justify-center font-bold">3</span>
                      <div>
                        <h4 className="font-bold">תיעוד הנזק</h4>
                        <p className="text-gray-600">צילום ותיעוד לצורך ביטוח</p>
                      </div>
                    </li>
                  </ol>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">מספרי חירום חשובים</h3>
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold">מוקד חירום 24/7</h4>
                      <p className="text-xl font-bold text-blue-600">052-4516082</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold">תאגיד המים מי הרצליה</h4>
                      <p className="text-xl font-bold text-blue-600">*9710</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold">מוקד עירוני הרצליה</h4>
                      <p className="text-xl font-bold text-blue-600">106</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </ScrollAnimation>

        {/* טיפים עונתיים */}
        <ScrollAnimation>
          <section id="seasonal-tips" className="my-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              טיפים עונתיים למניעת נזילות
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  season: 'קיץ',
                  icon: '☀️',
                  tips: [
                    'בדיקת מערכת המיזוג',
                    'איטום גגות לפני החום',
                    'בדיקת צנרת בגינה'
                  ]
                },
                {
                  season: 'סתיו',
                  icon: '🍂',
                  tips: [
                    'ניקוי מרזבים',
                    'בדיקת איטום חלונות',
                    'הכנה לחורף'
                  ]
                },
                {
                  season: 'חורף',
                  icon: '🌧️',
                  tips: [
                    'בידוד צנרת חיצונית',
                    'בדיקת דוד שמש',
                    'טיפול במרזבים'
                  ]
                },
                {
                  season: 'אביב',
                  icon: '🌸',
                  tips: [
                    'בדיקת נזקי חורף',
                    'תחזוקת מערכת השקיה',
                    'ניקוי פילטרים'
                  ]
                }
              ].map((season, index) => (
                <CardAnimation key={index}>
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="text-4xl mb-4">{season.icon}</div>
                    <h3 className="text-xl font-bold mb-4">{season.season}</h3>
                    <ul className="space-y-2">
                      {season.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardAnimation>
              ))}
            </div>
          </section>
        </ScrollAnimation>

        {/* מדריך השוואת טכנולוגיות */}
        <ScrollAnimation>
          <section id="tech-compare" className="my-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              השוואת טכנולוגיות לאיתור נזילות
            </h2>
            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 1, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <table className="w-full bg-white rounded-xl shadow-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="p-4 text-right">שיטה</th>
                    <th className="p-4 text-right">יתרונות</th>
                    <th className="p-4 text-right">חסרונות</th>
                    <th className="p-4 text-right">מחיר</th>
                    <th className="p-4 text-right">שימוש מומלץ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-4 font-bold">מצלמה תרמית</td>
                    <td className="p-4">איתור מדויק, ללא הרס</td>
                    <td className="p-4">מחיר גבוה יחסית</td>
                    <td className="p-4">₪₪₪</td>
                    <td className="p-4">קירות ותקרות</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4 font-bold">גז חנקן</td>
                    <td className="p-4">יעיל לצנרת נסתרת</td>
                    <td className="p-4">דורש זמן רב</td>
                    <td className="p-4">₪₪</td>
                    <td className="p-4">צנרת תת קרקעית</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-4 font-bold">מצלמת אינפרא-אדום</td>
                    <td className="p-4">זיהוי מהיר</td>
                    <td className="p-4">דיוק בינוני</td>
                    <td className="p-4">₪₪</td>
                    <td className="p-4">בדיקה ראשונית</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
          </section>
        </ScrollAnimation>

        {/* מדריך ביטוח */}
        <ScrollAnimation>
          <section id="insurance" className="my-12 bg-blue-50 rounded-xl p-8">
            <motion.div
              initial={{ opacity: 1, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                מדריך ביטוח לנזקי נזילות
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">טיפים להתנהלות מול חברת הביטוח</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <h4 className="font-bold">תיעוד מקיף</h4>
                        <p className="text-gray-600">צלמו את כל הנזקים ושמרו קבלות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <h4 className="font-bold">דיווח מיידי</h4>
                        <p className="text-gray-600">פנו לחברת הביטוח בהקדם האפשרי</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <h4 className="font-bold">שמירת מסמכים</h4>
                        <p className="text-gray-600">תעדו כל תקשורת עם חברת הביטוח</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">מסמכים נדרשים לתביעה</h3>
                  <div className="bg-white rounded-lg p-6">
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">📄</span>
                        <span>טופס תביעה מלא</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">📸</span>
                        <span>תמונות של הנזק</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">📝</span>
                        <span>דוח איתור נזילות מקצועי</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">💰</span>
                        <span>הצעות מחיר לתיקון</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">🧾</span>
                        <span>קבלות על הוצאות</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </ScrollAnimation>

        {/* מדריך בניינים */}
        <ScrollAnimation>
          <section id="building-guide" className="my-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              מדריך לאיתור נזילות לפי סוג בניין
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  type: 'בתים פרטיים',
                  icon: '🏠',
                  issues: [
                    'נזילות בגג',
                    'בעיות בצנרת גינה',
                    'נזילות במרתף'
                  ],
                  solutions: 'בדיקה תקופתית של הגג והצנרת החיצונית'
                },
                {
                  type: 'בנייני מגורים',
                  icon: '🏢',
                  issues: [
                    'נזילות בין קומות',
                    'בעיות בצנרת משותפת',
                    'נזילות במעלית'
                  ],
                  solutions: 'תחזוקה שוטפת של מערכות המים המשותפות'
                },
                {
                  type: 'מבני מסחר',
                  icon: '🏪',
                  issues: [
                    'נזילות במערכות מיזוג',
                    'בעיות בצנרת תעשייתית',
                    'נזילות בחניון'
                  ],
                  solutions: 'בדיקות תקופתיות של מערכות המים והמיזוג'
                }
              ].map((building, index) => (
                <CardAnimation key={index}>
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="text-4xl mb-4">{building.icon}</div>
                    <h3 className="text-xl font-bold mb-4">{building.type}</h3>
                    <h4 className="font-bold mb-2">בעיות נפוצות:</h4>
                    <ul className="space-y-2 mb-4">
                      {building.issues.map((issue, issueIndex) => (
                        <li key={issueIndex} className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <span className="text-gray-700">{issue}</span>
                        </li>
                      ))}
                    </ul>
                    <h4 className="font-bold mb-2">פתרון מומלץ:</h4>
                    <p className="text-gray-700">{building.solutions}</p>
                  </div>
                </CardAnimation>
              ))}
            </div>
          </section>
        </ScrollAnimation>

        {/* מדריך ירוק */}
        <ScrollAnimation>
          <section id="green-guide" className="my-12 bg-green-50 rounded-xl p-8">
            <motion.div
              initial={{ opacity: 1, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                מדריך ירוק לאיתור וטיפול בנזילות
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">טיפים לחיסכון במים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 text-2xl">🌱</span>
                      <div>
                        <h4 className="font-bold">התקנת חסכמים</h4>
                        <p className="text-gray-600">חיסכון של עד 50% בצריכת המים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 text-2xl">🌿</span>
                      <div>
                        <h4 className="font-bold">מערכת השקיה חכמה</h4>
                        <p className="text-gray-600">התאמת ההשקיה לתנאי מזג האוויר</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 text-2xl">🌳</span>
                      <div>
                        <h4 className="font-bold">איסוף מי גשמים</h4>
                        <p className="text-gray-600">שימוש חוזר במים לגינה</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">טכנולוגיות ירוקות לאיתור נזילות</h3>
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold">מצלמה תרמית חסכונית</h4>
                      <p className="text-gray-600">איתור נזילות ללא צורך בהרס ופסולת בניין</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold">חיישנים חכמים</h4>
                      <p className="text-gray-600">התראה מוקדמת על נזילות לחיסכון במים</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold">מערכות ניטור מתקדמות</h4>
                      <p className="text-gray-600">בקרה רציפה על צריכת המים</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </ScrollAnimation>
      </div>
      {/* תוכן מקומי */}
      <section id="herzliya-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בהרצליה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            בהרצליה יש שני סוגי מגורים שונים מאוד: הרצליה פיתוח, עם בתים פרטיים וגינות ליד הים, ומרכז העיר והשכונות שסביבו, עם בנייני מגורים ותיקים וחדשים. האיתור בכל אחד מהם מתחיל במקום אחר:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתים פרטיים בהרצליה פיתוח</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית פרטי עם גינה, קו המים הראשי עובר מתחת לאדמה מהמונה אל הבית, ולצידו לעיתים גם קווי השקיה. נזילה בקו כזה יכולה להימשך חודשים בלי סימן גלוי. כשהחשבון קופץ, מתחילים ב<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link> וב<Link href="/leak-detection/pipe-route" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מיפוי תוואי הצנרת</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קרבה לים</h3>
              <p className="text-gray-700 leading-relaxed">
                ליד החוף, האוויר הלח והמלוח מאיץ חלודה בצנרת חשופה, ובחורף הרוח מהים דוחפת גשם אל החזיתות. חלק מהרטיבות בבתים האלה היא{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> או{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>, ולא נזילה מהצנרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בנייני מגורים במרכז העיר</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים במרכז העיר נפוצה צנרת מתכת ישנה בתוך הקירות. בבניינים החדשים הנזילה נמצאת לרוב ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובחיבורים שמתחת לריצוף.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/raanana" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רעננה</Link>,{' '}<Link href="/leak-detection/service-areas/kfar-saba" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כפר סבא</Link> ו<Link href="/leak-detection/service-areas/tel-aviv" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">תל אביב</Link>.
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
