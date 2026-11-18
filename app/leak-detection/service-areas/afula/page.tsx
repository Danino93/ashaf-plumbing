"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import { FaqJsonLd } from '@/app/components/JsonLd';

// נוסיף את האנימציות הבסיסיות שנשתמש בהן
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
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

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
                { question: "יש לנו בית צמוד קרקע בעפולה וחשבון המים קפץ. איפה מתחילים לחפש?", answer: "בבתים צמודי קרקע בעמק הנזילה נמצאת הרבה פעמים בקו המים שעובר מהמונה אל הבית מתחת לחצר, כי אדמת החרסית זזה בין החורף לקיץ ומעמיסה על הצנרת. קודם בודקים אם המונה ממשיך להסתובב כשכל הברזים סגורים, ואז מאתרים את הקו בציוד אקוסטי בלי לחפור את כל החצר." },
                { question: "כתם בתקרה של הקומה העליונה בקיץ. זו נזילה מהדוד?", answer: "זו אחת הסיבות הנפוצות בעפולה. בחום של העמק החיבורים של דוד השמש והצנרת שעל הגג נשחקים מהר. בודקים את הגג ואת החיבורים, ובמצלמה תרמית מוודאים שהמקור לא בצנרת שבתוך התקרה." },
                { question: "אנחנו גרים בבניין חדש בגבעת המורה. גם שם יש נזילות?", answer: "כן, אבל מסוג אחר. בבנייה חדשה הצנרת עצמה בדרך כלל תקינה, והנזילות מגיעות מחיבורים שמתחת לריצוף ומאיטום של חדרי רחצה ומרפסות. האיתור מתמקד בנקודות האלה, בלי לפרק ריצוף." },
                {
                  question: "מה העלות של איתור נזילה?",
                  answer: "העלות משתנה בהתאם לסוג הנזילה ומורכבות האיתור. אנו מציעים הערכת מחיר ללא עלות בטלפון ומחירים הוגנים ושקופים."
                },
                {
                  question: "האם אתם מגיעים מיד במקרה חירום?",
                  answer: "כן! אנחנו מציעים שירות חירום 24/7 עם הגעה בחצי שעה-שעה לכל אזור בעפולה והסביבה."
                }
              ];

export default function AfulaLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בעפולה והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית',
    shortDescription: 'איתור מדויק של נזילות מים בעפולה',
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
        url: '/images/afula-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בעפולה'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'afula',
    name: 'עפולה',
    nameInEnglish: 'Afula',
    region: 'עמק יזרעאל',
    description: 'עפולה היא עיר במחוז הצפון, המכונה "בירת העמק" בשל מיקומה המרכזי בעמק יזרעאל',
    coordinates: {
      latitude: 32.6078,
      longitude: 35.2897
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בעפולה | לא מאתרים לא משלמים | מהיר',
    description: 'חשד לנזילה בעפולה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בעפולה', 'איתור נזילות מים בעפולה', 'מאתר נזילות בעפולה', 'בדיקת נזילות בעפולה', 'חברת איתור נזילות בעפולה', 'איתור נזילות מים בעמק יזרעאל'],
    openGraph: {
      title: 'איתור נזילות בעפולה | לא מאתרים לא משלמים | מהיר',
      description: 'חשד לנזילה בעפולה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/afula',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/afula-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בעפולה'
        }
      ]
    },
    other: {
      'format-detection': 'telephone=yes',
      'revisit-after': '7 days'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בעפולה',
    subtitle: 'מומחים לאיתור נזילה באמבטיה, בקירות ומתחת לריצוף',
    description: 'עפולה — מרכז עמק יזרעאל עם תשתיות ישנות ובניינים רבים. נזילות בצנרת ראשית ובצנרת פרטית שלא נראות לעין. ניסיון עשיר מאז 2018, מאתרים ללא הרס. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/afula-leak-detection.jpg',
      alt: 'איתור נזילות בעפולה - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'עפולה', href: '/leak-detection/service-areas/afula' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בעפולה',
    subtitle: 'מומחים לכל סוגי הנזילות - באמבטיה, בקירות ומתחת לריצוף',
    description: 'צוות המומחים שלנו בעפולה מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות. מתמחים באיתור נזילות באמבטיה, בדיקת נזילות בקירות ואיתור נזילות מתחת לריצוף.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'צוות איתור נזילות מקצועי בעפולה'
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
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'bathroom-leaks', label: 'נזילות באמבטיה', href: '#bathroom-leaks' },
    { id: 'wall-leaks', label: 'נזילות בקירות', href: '#wall-leaks' },
    { id: 'floor-leaks', label: 'נזילות ברצפה', href: '#floor-leaks' },
    { id: 'tech', label: 'טכנולוגיה מתקדמת', href: '#tech' },
    { id: 'success-stories', label: 'סיפורי הצלחה', href: '#success-stories' },
    { id: 'professional-info', label: 'מידע מקצועי', href: '#professional-info' },
    { id: 'faq', label: 'שאלות ותשובות', href: '#faq' },
    { id: 'tech-comparison', label: 'השוואת טכנולוגיות', href: '#tech-comparison' },
    { id: 'emergency-guide', label: 'מדריך חירום', href: '#emergency-guide' },
    { id: 'leak-simulator', label: 'סימולטור נזילות', href: '#leak-simulator' },
    { id: 'equipment-catalog', label: 'קטלוג ציוד', href: '#equipment-catalog' },
    { id: 'safety-guide', label: 'מדריך בטיחות', href: '#safety-guide' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  // Custom Content Sections
  const CustomContent = () => {
    return (
      <>
        {/* אודות השירות בעפולה */}
        <section id="about" className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              איתור נזילות מקצועי בעפולה והסביבה
            </h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                אנו מספקים שירות מקצועי ומקיף לאיתור נזילות בעפולה והסביבה, כולל עפולה עילית, גבעת המורה ושכונות נוספות. הצוות שלנו מתמחה באיתור נזילות באמבטיה, בדיקת נזילות בקירות ואיתור נזילות מתחת לריצוף. אנו מצוידים במיטב הטכנולוגיה המתקדמת ביותר לאיתור נזילות, כולל מצלמה תרמית FLIR, מערכות גילוי אלקטרוניות וציוד מתקדם נוסף.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 my-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">למה לבחור בנו?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מומחים לאיתור נזילה באמבטיה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת נזילות בקירות ללא הרס</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור נזילות מתחת לריצוף</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>זמינות 24/7 לקריאות חירום</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">אזורי שירות בעפולה</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>עפולה עילית</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>גבעת המורה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>כל שכונות עפולה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* שזילות באמבטיה */}
        <section id="bathroom-leaks" className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              איתור נזילה באמבטיה בעפולה
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  פתרונות מקצועיים לנזילות באמבטיה
                </h3>
                <p className="text-gray-700 mb-6">
                  מתמחים באיתור נזילות באמבטיה, כולל נזילות במקלחון, ברז דולף, או נזילה בצנרת המוסתרת. צוות המומחים שלנו משתמש בטכנולוגיה מתקדמת לאיתור מדויק של הנזילה ללא צורך בהרס מיותר.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות במקלחון</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>טיפול בברזים דולפים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בצנרת נסתרת</span>
                  </li>
                </ul>
              </div>
              <div className="relative h-[300px] rounded-xl overflow-hidden">
                <Image
                  src="/images/bathroom-leak-detection.jpg"
                  alt="איתור נזילה באמבטיה בעפולה"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* נזילות בקירות */}
        <section id="wall-leaks" className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              בדיקת נזילות בקירות בעפולה
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative h-[300px] rounded-xl overflow-hidden">
                <Image
                  src="/images/wall-leak-detection.jpg"
                  alt="בדיקת נזילות בקירות בעפולה"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  איתור מדויק של נזילות בקירות
                </h3>
                <p className="text-gray-700 mb-6">
                  מומחים באיתור נזילות בקירות ללא הרס. באמצעות מצלמה תרמית מתקדמת, אנו מאתרים במדויק את מקור הנזילה ומונעים נזק מיותר לקירות ביתכם.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בצנרת פנימית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זיהוי רטיבות בקירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>פתרונות ללא הרס</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* נזילות מתחת לריצוף */}
        <section id="floor-leaks" className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              איתור נזילות מתחת לריצוף בעפולה
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "🏠",
                  title: "בתים פרטיים",
                  description: "איתור נזילות בבתים פרטיים בעפולה עם ציוד מתקדם"
                },
                {
                  icon: "🏢",
                  title: "בנייני מגורים",
                  description: "פתרונות מותאמים לבנייני מגורים ומשותפים"
                },
                {
                  icon: "🏭",
                  title: "מבנים מסחריים",
                  description: "שירות מקצועי למבנים מסחריים ותעשייתיים"
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* טכנולוגיה מתקדמת */}
        <section id="tech" className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              הטכנולוגיה המתקדמת ביותר לאיתור נזילות בעפולה
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="relative h-[300px] rounded-xl overflow-hidden mb-6">
                  <Image
                    src="/images/thermal-camera.jpg"
                    alt="מצלמה תרמית לאיתור נזילות"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  מצלמה תרמית FLIR E96
                </h3>
                <p className="text-gray-600">
                  המצלמה התרמית המתקדמת ביותר בשוק, מאפשרת איתור מדויק של נזילות סמויות ללא צורך בהרס.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    יתרונות הטכנולוגיה
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold text-gray-900">דיוק מרבי</span>
                        <p className="text-gray-600 text-sm mt-1">איתור נזילות בדיוק של 0.05°C</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold text-gray-900">ללא הרס</span>
                        <p className="text-gray-600 text-sm mt-1">איתור נזילות ללא צורך בפתיחת קירות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold text-gray-900">תיעוד מקיף</span>
                        <p className="text-gray-600 text-sm mt-1">דוח מפורט עם תמונות תרמיות</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סיפורי הצלחה */}
        <section id="success-stories" className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              סיפורי הצלחה מעפולה
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "איתור נזילה מורכבת בגבעת המורה",
                  description: "איתרנו נזילה מורכבת בבית פרטי בגבעת המורה שגרמה לנזק משמעותי. באמצעות המצלמה התרמית אותרה הנזילה במדויק וטופלה ללא הרס מיותר.",
                  image: "/images/success-story-1.jpg"
                },
                {
                  title: "פתרון מהיר בבניין משותף",
                  description: "טיפלנו בנזילה בבניין משותף בעפולה עילית שהציקה לדיירים במשך חודשים. בתוך שעה אותרה הנזילה והבעיה נפתרה.",
                  image: "/images/success-story-2.jpg"
                }
              ].map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl overflow-hidden"
                >
                  <div className="relative h-48">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{story.title}</h3>
                    <p className="text-gray-600">{story.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* מידע מקצועי */}
        <section id="professional-info" className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
              מידע מקצועי - איתור נזילות בעפולה
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    סימנים לנזילות נסתרות
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>כתמי רטיבות על הקירות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>עלייה חריגה בחשבון המים</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    טיפים למניעת נזילות
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקה תקופתית של צנרת</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>תחזוקה שוטפת של ברזים</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  נתונים מעניינים
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "90%", label: "מהנזילות ניתנות לאיתור ללא הרס" },
                    { value: "30", label: "דקות זמן תגובה ממוצע" },
                    { value: "98%", label: "דיוק באיתור נזילות" },
                    { value: "24/7", label: "זמינות לקריאות חירום" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-blue-50 rounded-xl">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* שאלות ותשובות נפוצות */}
        <section id="faq" className="mb-16">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            >
              שאלות ותשובות נפוצות - איתור נזילות בעפולה
            </motion.h2>
            
            <div className="space-y-6">
              <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.question}</h3>
                  <p className="text-gray-700">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* השוואת טכנולוגיות */}
        <section id="tech-comparison" className="mb-16">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            >
              השוואת טכנולוגיות לאיתור נזילות
            </motion.h2>
            
            <motion.div 
              variants={scaleIn}
              className="overflow-x-auto"
            >
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="p-4 text-right">שיטה</th>
                    <th className="p-4 text-right">יתרונות</th>
                    <th className="p-4 text-right">דיוק</th>
                    <th className="p-4 text-right">זמן איתור</th>
                    <th className="p-4 text-right">מתאים במיוחד ל</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-bold">מצלמה תרמית FLIR</td>
                    <td className="p-4">איתור ללא הרס, דיוק מרבי</td>
                    <td className="p-4">98%</td>
                    <td className="p-4">30-60 דקות</td>
                    <td className="p-4">נזילות בקירות ומתחת לריצוף</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-bold">גז חנקן</td>
                    <td className="p-4">יעיל לצנרת תת קרקעית</td>
                    <td className="p-4">95%</td>
                    <td className="p-4">60-90 דקות</td>
                    <td className="p-4">צנרת ביוב וניקוז</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-bold">אולטרה-סאונד</td>
                    <td className="p-4">זיהוי רעשי נזילות</td>
                    <td className="p-4">90%</td>
                    <td className="p-4">45-60 דקות</td>
                    <td className="p-4">צנרת גלויה ונזילות פעילות</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        </section>

        {/* מדריך חירום */}
        <section id="emergency-guide" className="mb-16">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            >
              מדריך חירום - מה עושים כשמגלים נזילה?
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                variants={slideIn}
                className="space-y-6"
              >
                <div className="bg-red-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-red-900 mb-4">צעדים מיידיים</h3>
                  <ol className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-red-900 font-bold">1</span>
                      <div>
                        <span className="font-bold block">סגרו את המים</span>
                        <p className="text-sm text-gray-600">אתרו את ברז המים הראשי וסגרו אותו</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-red-900 font-bold">2</span>
                      <div>
                        <span className="font-bold block">נתקו חשמל</span>
                        <p className="text-sm text-gray-600">אם יש מים בקרבת נקודות חשמל</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-red-900 font-bold">3</span>
                      <div>
                        <span className="font-bold block">תעדו את הנזק</span>
                        <p className="text-sm text-gray-600">צלמו את הנזילה והנזק שנגרם</p>
                      </div>
                    </li>
                  </ol>
                </div>
              </motion.div>
              
              <motion.div 
                variants={slideIn}
                className="space-y-6"
              >
                <div className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>הרחיקו חפצים יקרי ערך מאזור הנזילה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>אספו מים במיכלים במידת הצורך</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>שמרו על אוורור האזור</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* סימולטור נזילות */}
        <section id="leak-simulator" className="mb-16">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            >
              סימולטור נזילות - למדו לזהות סימני נזילה
            </motion.h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  stage: "התחלתי",
                  signs: ["כתמי רטיבות קלים", "ריח לחות"],
                  risk: "נמוך",
                  action: "מעקב ובדיקה מקצועית",
                  image: "/images/leak-stage-1.jpg"
                },
                {
                  stage: "מתקדם",
                  signs: ["כתמים כהים", "התקלפות צבע", "עובש"],
                  risk: "בינוני",
                  action: "הזמנת איתור נזילות דחוף",
                  image: "/images/leak-stage-2.jpg"
                },
                {
                  stage: "קריטי",
                  signs: ["נזילה פעילה", "רטיבות בקירות", "נזק למבנה"],
                  risk: "גבוה",
                  action: "טיפול חירום מיידי",
                  image: "/images/leak-stage-3.jpg"
                }
              ].map((stage, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-48">
                    <Image
                      src={stage.image}
                      alt={`שלב ${stage.stage} של נזילה`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">שלב {stage.stage}</h3>
                    <ul className="space-y-2 mb-4">
                      {stage.signs.map((sign, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {sign}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold">רמת סיכון:</span>
                      <span className={`px-2 py-1 rounded-full text-sm ${
                        stage.risk === "נמוך" ? "bg-green-100 text-green-800" :
                        stage.risk === "בינוני" ? "bg-yellow-100 text-yellow-800" :
                        "bg-red-100 text-red-800"
                      }`}>{stage.risk}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="font-bold">פעולה נדרשת:</span> {stage.action}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* קטלוג ציוד */}
        <section id="equipment-catalog" className="mb-16">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            >
              הציוד המתקדם שלנו לאיתור נזילות
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  name: "מצלמה תרמית FLIR E96",
                  description: "מצלמה תרמית מתקדמת המאפשרת איתור נזילות מדויק ללא הרס",
                  specs: [
                    "רזולוציה תרמית: 640x480",
                    "רגישות תרמית: 0.03°C",
                    "טווח טמפרטורה: -20°C עד 120°C"
                  ],
                  image: "/images/flir-camera.jpg"
                },
                {
                  name: "גלאי גז חנקן",
                  description: "מערכת מתקדמת לאיתור נזילות בצנרת תת קרקעית",
                  specs: [
                    "רגישות גבוהה לדליפות",
                    "מתאים לכל סוגי הצנרת",
                    "תוצאות מדויקות תוך דקות"
                  ],
                  image: "/images/nitrogen-detector.jpg"
                }
              ].map((equipment, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64">
                    <Image
                      src={equipment.image}
                      alt={equipment.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{equipment.name}</h3>
                    <p className="text-gray-600 mb-4">{equipment.description}</p>
                    <div className="space-y-2">
                      <h4 className="font-bold text-gray-900">מפרט טכני:</h4>
                      <ul className="space-y-1">
                        {equipment.specs.map((spec, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                            </svg>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* מדריך בטיחות */}
        <section id="safety-guide" className="mb-16">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerChildren}
            className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center"
            >
              מדריך בטיחות - מניעת נזקי מים
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                variants={slideIn}
                className="space-y-6"
              >
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    המלצות למניעת נזילות
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold">בדיקה תקופתית</span>
                        <p className="text-sm text-gray-600">בצעו בדיקה חזותית של צנרת גלויה אחת לחודש</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <span className="font-bold">תחזוקה שוטפת</span>
                        <p className="text-sm text-gray-600">החליפו אטמים ובדקו ברזים באופן קבוע</p>
                      </div>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    סימני אזהרה
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>ירידה בלחץ המים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>רעשים מהצנרת</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div 
                variants={slideIn}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  ציוד חירום מומלץ
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "ערכת כלים בסיסית",
                      items: ["מפתח צינורות", "פלאייר", "סרט טפלון"]
                    },
                    {
                      name: "אמצעי איטום זמניים",
                      items: ["סרט בידוד", "חומר איטום מהיר", "טפטפות"]
                    },
                    {
                      name: "ציוד בטיחות",
                      items: ["כפפות גומי", "משאבה ידנית", "דליים"]
                    }
                  ].map((kit, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-bold text-gray-900 mb-2">{kit.name}</h4>
                      <ul className="space-y-1">
                        {kit.items.map((item, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </>
    );
  };

  const mainTitleData = {
    title: 'איתור נזילות בעפולה',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'צוות המומחים שלנו בעפולה מספק שירות מקצועי לאיתור נזילות בבתים, בניינים ועסקים. אנו משתמשים בטכנולוגיה המתקדמת ביותר לאיתור מדויק של נזילות.'
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'דוד בן דוד', rating: 5, text: 'שירות מהיר ומקצועי, הגיעו בתוך שעה ואיתרו את הנזילה מיד ללא הרס.', location: 'מרכז עפולה' },
        { name: 'שרה כהן', rating: 5, text: 'אחרי שאחרים לא הצליחו, הם מצאו את הנזילה תוך 40 דקות. מדהים!', location: 'שכונת הגפן, עפולה' },
        { name: "ג'ו לחמן", rating: 5, text: 'עבודה נקייה ומקצועית. המחיר היה שקוף מראש ולא היו הפתעות.', location: 'שכונת אגמים, עפולה' },
      ]}
    >
      <CustomContent />
      {/* תוכן מקומי */}
      <section id="afula-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בעפולה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            עפולה יושבת בלב עמק יזרעאל, עם שכונות ותיקות במרכז העיר ושכונות חדשות שנבנו סביבן, כמו גבעת המורה. התנאים בעמק משפיעים על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">אדמת העמק</h3>
              <p className="text-gray-700 leading-relaxed">
                אדמת החרסית הכבדה של העמק מתנפחת בחורף ומתכווצת בקיץ. התזוזה הזו מעמיסה על צנרת שעוברת באדמה, ולכן נזילות בקו המים{' '}<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שבחצר</Link> או מתחת לבית נפוצות יותר בבתים צמודי קרקע.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קיץ חם</h3>
              <p className="text-gray-700 leading-relaxed">
                בקיץ החם של העמק, המים בדוד ובצנרת על הגג מתחממים מאוד, וחיבורים ישנים נשחקים מהר יותר. נזילה{' '}<Link href="/water-heaters" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מדוד השמש</Link> או מהצנרת שעל הגג מופיעה בדרך כלל ככתם בתקרה של הקומה העליונה.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">ותיק מול חדש</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים במרכז העיר נפוצה צנרת מתכת ישנה בתוך הקירות, שיוצרת{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות</Link>. בשכונות החדשות הנזילה נמצאת לרוב בחיבורים שמתחת לריצוף ובאיטום.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/migdal-haemek" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מגדל העמק</Link>,{' '}<Link href="/leak-detection/service-areas/nof-hagalil" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נוף הגליל</Link> ו<Link href="/leak-detection/service-areas/ramat-yishai" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת ישי</Link>.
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
