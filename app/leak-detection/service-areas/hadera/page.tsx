"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות איתור נזילות מקצועי בחדרה והסביבה עם ציוד מתקדם: מצלמה טרמית, סיב אופטי ועוד. זיהוי מדויק ומהיר של נזילות מים.',
  shortDescription: 'איתור נזילות מקצועי בחדרה עם ציוד מתקדם',
  features: [
    'שימוש במצלמה טרמית',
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
      url: '/images/leak-detection-hadera.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בחדרה'
    },
    {
      url: '/images/leak-detection-expert.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בחדרה'
    }
  ],
  priceRange: '₪₪'
};

const cityInfo: CityInfo = {
  id: 'hadera',
  name: 'חדרה',
  nameInEnglish: 'Hadera',
  region: 'מרכז',
  description: 'חדרה היא עיר במחוז חיפה, ישראל. העיר ממוקמת לחוף הים התיכון, בין נתניה לחיפה.',
  coordinates: {
    latitude: 32.4419,
    longitude: 34.9197
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: "איך מזהים נזילת מים נסתרת?",
                answer: "נזילת מים נסתרת יכולה להתגלות במספר סימנים: עלייה חריגה בחשבון המים, כתמי רטיבות או עובש על קירות ותקרות, ריח של טחב, ירידה בלחץ המים, או רעשי מים כשאין שימוש במים. במקרה של חשד לנזילה, מומלץ להזמין בדיקה מקצועית עם ציוד מתקדם.",
                icon: "🔍"
              },
              {
                question: "כמה זמן לוקח לאתר נזילה?",
                answer: "משך זמן איתור הנזילה תלוי במספר גורמים: מיקום הנזילה, סוג הנזילה, ומורכבות המבנה. ברוב המקרים, עם הציוד המתקדם שלנו (מצלמה טרמית וגלאים אקוסטיים), נוכל לאתר את הנזילה תוך 30-60 דקות. במקרים מורכבים יותר, התהליך עשוי להימשך עד 3 שעות.",
                icon: "⏱️"
              },
              {
                question: "האם יש צורך לשבור קירות או רצפה?",
                answer: "בזכות השימוש בטכנולוגיה מתקדמת כמו מצלמה טרמית וציוד אקוסטי, ברוב המקרים (כ-90%) נוכל לאתר את הנזילה ללא צורך בהריסה. במקרים בהם נדרשת פתיחה, נבצע זאת בצורה ממוקדת ומינימלית, תוך שימוש בכלים מקצועיים שמאפשרים תיקון נקי.",
                icon: "🔨"
              },
              {
                question: "מה העלות של איתור נזילה?",
                answer: "עלות איתור נזילה נעה בין 400₪ ל-1,200₪, תלוי בסוג הבדיקה והציוד הנדרש. המחיר כולל: שימוש בציוד מתקדם (מצלמה טרמית/גלאים), דוח מפורט, והמלצות לטיפול. במקרים של נזילות מורכבות או צורך בבדיקות נוספות, נספק הצעת מחיר מפורטת מראש.",
                icon: "💰"
              },
              {
                question: "האם הביטוח מכסה איתור וטיפול בנזילות?",
                answer: "רוב פוליסות ביטוח הדירה מכסות נזקי נזילות מים, כולל איתור ותיקון. הכיסוי בדרך כלל כולל: איתור מקור הנזילה, תיקון הנזק הישיר, ותיקון נזקים נלווים. חשוב לבדוק את תנאי הפוליסה שלכם ולתעד את הנזק. אנחנו נסייע בהכנת הדוח והתיעוד הנדרש להגשה לביטוח.",
                icon: "📋"
              },
              {
                question: "כמה זמן לוקח לתקן נזילה?",
                answer: "משך התיקון תלוי בסוג הנזילה ומיקומה. נזילה פשוטה (כמו ברז דולף) יכולה להיות מתוקנת בחצי שעה-שעה. נזילה בצנרת מוסתרת עשויה לקחת 2-4 שעות. במקרים מורכבים הדורשים החלפת צנרת, העבודה יכולה להימשך יום עד יומיים. נספק הערכת זמן מדויקת לאחר האבחון.",
                icon: "🔧"
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנחנו מספקים אחריות מקיפה על כל עבודה: שנה אחריות על איתור נזילות, שנתיים על תיקוני צנרת, ו-3 שנים על החלפת צנרת. האחריות כוללת: בדיקה חוזרת במקרה הצורך, תיקון חוזר אם נדרש, וליווי מקצועי לאורך כל התקופה.",
                icon: "✅"
              },
              {
                question: "מה קורה אם הנזילה חוזרת?",
                answer: "במקרה של הישנות הנזילה במהלך תקופת האחריות, נגיע מיידית לבדיקה חוזרת ללא עלות. נבצע אבחון מקיף כדי לוודא שאין בעיה מערכתית רחבה יותר, ונתקן את הבעיה בהתאם. במקרה שנדרש טיפול מקיף יותר, נציע פתרונות ארוכי טווח עם אחריות מורחבת.",
                icon: "🔄"
              }
            ];

export default function LeakDetectionHadera() {
  const seoData = {
    title: 'איתור נזילות בחדרה | לא מאתרים לא משלמים | מהיר',
    description: 'חשד לנזילה בחדרה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בחדרה', 'בדיקת נזילות בחדרה', 'גילוי נזילות בחדרה', 'תיקון נזילות בחדרה'],
    openGraph: {
      title: 'איתור נזילות בחדרה | לא מאתרים לא משלמים | מהיר',
      description: 'חשד לנזילה בחדרה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/hadera',
      images: [
        {
          url: '/images/leak-detection-hadera.jpg',
          alt: 'איתור נזילות בחדרה'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/hadera'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בחדרה',
    subtitle: 'שירות 24/7 בכל חדרה והסביבה',
    description: 'חדרה — עיר עם שכונות ותיקות וחדשות, תשתיות מגוונות. נזילות בצנרת ישנה ובצנרת חדשה כאחד. מאתרים בדיוק ללא הרס בכל אזורי חדרה. לא מאתרים — לא משלמים.'
  };

  const heroData = {
    title: 'איתור נזילות מקצועי בחדרה',
    subtitle: 'שירות 24/7 בכל חדרה והסביבה',
    description: 'חדרה — עיר עם שכונות ותיקות וחדשות, תשתיות מגוונות. נזילות בצנרת ישנה ובצנרת חדשה כאחד. מאתרים בדיוק ללא הרס בכל אזורי חדרה. לא מאתרים — לא משלמים.',
    mainImage: {
      src: '/images/leak-detection-hero.jpg',
      alt: 'איתור נזילות בחדרה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'חדרה', href: '/leak-detection/service-areas/hadera' }
    ]
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בחדרה',
    subtitle: 'טכנולוגיה מתקדמת',
    description: 'צוות המומחים שלנו משתמש בציוד המתקדם ביותר לאיתור נזילות',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה איתור נזילות בחדרה'
    },
    features: [
      'מצלמה תרמית לאיתור נזילות נסתרות',
      'סיב אופטי לצילום צנרת מתקדם'
    ],
    benefits: [
      'זיהוי מדויק של נזילות',
      'חיסכון בזמן ובעלויות',
      'מניעת נזקים עתידיים',
      'פתרון מקצועי ואמין'
    ]
  };

  const navigationData = [
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'guide', label: 'מדריך זיהוי נזילות', href: '#guide' },
    { id: 'technology', label: 'טכנולוגיות', href: '#technology' },
    { id: 'savings', label: 'חיסכון במים', href: '#savings' },
    { id: 'why-us', label: 'למה אנחנו', href: '#why-us' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'tech-details', label: 'הטכנולוגיה שלנו', href: '#tech-details' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' },
    { id: 'maintenance', label: 'מדריך תחזוקה', href: '#maintenance' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'אבי שמואלי', rating: 5, text: 'שירות מהיר ומקצועי. איתרו נזילה בחדרה תוך שעה וחצי ממועד ההזמנה.', location: 'מרכז חדרה' },
        { name: 'מיכל גיל', rating: 5, text: 'עבדו בשקט ובנקיון, הסבירו הכל בפירוט. מאוד שביעת רצון.', location: 'שכונת גבעת אולגה, חדרה' },
        { name: 'שלום בן לולו', rating: 5, text: 'מקצוענים עם ציוד מתקדם. מצאו נזילה שאף אחד אחר לא הצליח.', location: 'שכונת רמות חפר, חדרה' },
      ]}
    >
      {/* אודות השירות */}
      <section id="about" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אודות שירות איתור הנזילות שלנו</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <span className="text-3xl">🎯</span>
                  המומחיות שלנו
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  צוות המומחים שלנו מתמחה באיתור וטיפול בנזילות מים, עם 15+ שנות ניסיון. אנחנו משלבים ניסיון מעשי עם טכנולוגיה מתקדמת כדי לספק את הפתרון המדויק והיעיל ביותר עבור כל סוג של נזילה.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <span className="text-3xl">💪</span>
                  היתרון שלנו
                </h3>
                <ul className="space-y-3">
                  {[
                    "צוות מקצועי ומנוסה עם הסמכות מתקדמות",
                    "ציוד טכנולוגי מהמתקדמים בשוק",
                    "זמינות 24/7 לקריאות חירום",
                    "שירות אדיב ומקצועי ללא פשרות",
                    "אחריות מלאה על כל עבודה"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-4xl mb-4">📊</div>
                  <h4 className="text-xl font-bold mb-2">98%</h4>
                  <p className="text-gray-600">אחוזי הצלחה באיתור נזילות</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-4xl mb-4">⚡</div>
                  <h4 className="text-xl font-bold mb-2">30 דקות</h4>
                  <p className="text-gray-600">זמן תגובה ממוצע</p>
                </div>
              </div>

              <div className="space-y-6 mt-12">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-4xl mb-4">👥</div>
                  <h4 className="text-xl font-bold mb-2">1000+</h4>
                  <p className="text-gray-600">לקוחות מרוצים</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-4xl mb-4">🏆</div>
                  <h4 className="text-xl font-bold mb-2">פעיל מ-2018</h4>
                  <p className="text-gray-600">ניסיון עשיר בתחום</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-center">תהליך העבודה שלנו</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  icon: "📞",
                  title: "יצירת קשר",
                  description: "פנייה ראשונית והערכת מצב מהירה"
                },
                {
                  icon: "🔍",
                  title: "אבחון מקצועי",
                  description: "שימוש בטכנולוגיה מתקדמת לאיתור מדויק"
                },
                {
                  icon: "🛠️",
                  title: "טיפול מקצועי",
                  description: "תיקון הנזילה באופן יסודי ומקצועי"
                },
                {
                  icon: "✅",
                  title: "בקרת איכות",
                  description: "בדיקה חוזרת ומתן אחריות"
                }
              ].map((step, index) => (
                <div key={index} className="text-center relative">
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/4 right-0 w-full border-t-2 border-dashed border-blue-200" />
                  )}
                  <div className="relative">
                    <div className="text-4xl mb-4">{step.icon}</div>
                    <h4 className="text-lg font-bold mb-2">{step.title}</h4>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* שירותים מובילים */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השירותים המובילים שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔍",
                title: "איתור נזילות מתקדם",
                description: "שימוש במצלמה תרמית וציוד מתקדם לאיתור מדויק של נזילות",
                features: [
                  "מצלמה תרמית חדישה",
                  "גלאי לחות דיגיטליים",
                  "מערכת סיב אופטי",
                  "דיוק של 98%"
                ],
                price: "החל מ-400 ₪",
                time: "30-60 דקות"
              },
              {
                icon: "🏠",
                title: "בדיקת נזילות מקיפה",
                description: "סריקה מקיפה של כל מערכת המים בבית או בעסק",
                features: [
                  "בדיקת כל נקודות המים",
                  "איתור נזילות נסתרות",
                  "מיפוי מערכת המים",
                  "דוח מפורט"
                ],
                price: "החל מ-800 ₪",
                time: "60-120 דקות"
              },
              {
                icon: "🛠️",
                title: "תיקון נזילות מקצועי",
                description: "פתרונות מקצועיים ומהירים לכל סוגי הנזילות",
                features: [
                  "תיקון ללא הרס מיותר",
                  "שימוש בחומרים איכותיים",
                  "אחריות לשנה",
                  "תיקון באותו יום"
                ],
                price: "בהתאם לסוג התיקון",
                time: "60-180 דקות"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{service.price}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{service.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* מדריך איתור נזילות ביתי */}
      <section id="guide" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך לזיהוי ראשוני של נזילות</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">👂</div>
              <h3 className="text-xl font-bold mb-4">סימנים קוליים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  טפטוף או רעשי מים בקירות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  רעשי זרימה כשאין שימוש במים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  אסלה ממשיכה "לרוץ" אחרי ההדחה
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">👀</div>
              <h3 className="text-xl font-bold mb-4">סימנים ויזואליים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  כתמי רטיבות בקירות או בתקרה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  התקלפות צבע או טפטים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  עובש או פטריות על הקירות
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-4">סימנים מדידים</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  עלייה חריגה בחשבון המים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  מד מים מסתובב ללא שימוש
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  לחץ מים נמוך מהרגיל
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* השוואת טכנולוגיות */}
      <section id="technology" className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השוואת טכנולוגיות לאיתור נזילות</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "מצלמה תרמית",
                image: "/images/thermal-camera.jpg",
                description: "טכנולוגיה מתקדמת המזהה הבדלי טמפרטורה זעירים",
                successRate: 98,
                advantages: ["איתור מדויק", "ללא הרס", "מהירות גבוהה"],
                disadvantages: ["עלות גבוהה", "מוגבל בעומק"],
                bestFor: ["נזילות בקירות", "נזילות מתחת לריצוף", "נזילות בתקרות"],
                icon: "🌡️"
              },
              {
                name: "גלאי אקוסטי",
                image: "/images/acoustic-detector.jpg",
                description: "מערכת המזהה רעשי זרימת מים חריגים",
                successRate: 85,
                advantages: ["יעיל לצנרת תת-קרקעית", "מדויק מאוד", "ללא הרס"],
                disadvantages: ["רגיש לרעשי רקע", "דורש מומחיות"],
                bestFor: ["צנרת ראשית", "צנרת ביוב", "צנרת גינה"],
                icon: "🔊"
              },
              {
                name: "מערכת לחץ",
                image: "/images/pressure-system.jpg",
                description: "בדיקת לחצים מתקדמת לאיתור דליפות",
                successRate: 90,
                advantages: ["בדיקה מקיפה", "מדויק מאוד", "מתאים לכל סוגי הצנרת"],
                disadvantages: ["זמן בדיקה ארוך", "דורש ניתוק מים"],
                bestFor: ["מערכות מים מורכבות", "בדיקות תקופתיות", "איתור נזילות מרובות"],
                icon: "📊"
              }
            ].map((tech, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative h-48 bg-blue-100">
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    {tech.icon}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{tech.name}</h3>
                    <div className="flex items-center">
                      <span className="text-2xl font-bold text-blue-600">{tech.successRate}%</span>
                      <span className="text-sm text-gray-500 ml-1">הצלחה</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6">{tech.description}</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-green-600 mb-2">יתרונות</h4>
                      <ul className="space-y-1">
                        {tech.advantages.map((adv, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-sm">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-red-600 mb-2">חסרונות</h4>
                      <ul className="space-y-1">
                        {tech.disadvantages.map((dis, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span className="text-sm">{dis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-blue-600 mb-2">מתאים במיוחד ל:</h4>
                      <ul className="space-y-1">
                        {tech.bestFor.map((use, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm">{use}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-center">השוואת עלויות ויעילות</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right">טכנולוגיה</th>
                    <th className="p-4 text-right">עלות ממוצעת</th>
                    <th className="p-4 text-right">זמן איתור</th>
                    <th className="p-4 text-right">דיוק</th>
                    <th className="p-4 text-right">שימוש נפוץ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-bold">מצלמה תרמית</td>
                    <td className="p-4">₪600-1200</td>
                    <td className="p-4">30-60 דקות</td>
                    <td className="p-4">98%</td>
                    <td className="p-4">נזילות נסתרות</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-bold">גלאי אקוסטי</td>
                    <td className="p-4">₪400-800</td>
                    <td className="p-4">60-120 דקות</td>
                    <td className="p-4">85%</td>
                    <td className="p-4">צנרת תת-קרקעית</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">מערכת לחץ</td>
                    <td className="p-4">₪500-1000</td>
                    <td className="p-4">90-180 דקות</td>
                    <td className="p-4">90%</td>
                    <td className="p-4">בדיקה מקיפה</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* חסכון במים */}
      <section id="savings" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">המדריך לחיסכון במים ומניעת נזילות</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">🚰</div>
              <h3 className="text-xl font-bold mb-4">בדיקות תקופתיות</h3>
              <ul className="space-y-2 text-gray-600">
                <li>בדיקת ברזים חודשית</li>
                <li>ניטור מד מים שבועי</li>
                <li>בדיקת אטימות שנתית</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-4">תחזוקה מונעת</h3>
              <ul className="space-y-2 text-gray-600">
                <li>החלפת אטמים שחוקים</li>
                <li>ניקוי מסננים</li>
                <li>כיול ווסתי לחץ</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">💧</div>
              <h3 className="text-xl font-bold mb-4">טיפים לחיסכון</h3>
              <ul className="space-y-2 text-gray-600">
                <li>התקנת חסכמים</li>
                <li>שימוש בברזים חכמים</li>
                <li>מיחזור מי מזגנים</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-4">טכנולוגיה חכמה</h3>
              <ul className="space-y-2 text-gray-600">
                <li>חיישני הצפה</li>
                <li>מערכות ניטור</li>
                <li>ברזים אוטומטיים</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* יתרונות */}
      <section id="why-us" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">למה לבחור בנו?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">זמינות 24/7</h3>
              <p>שירות זמין בכל שעה, כולל שבתות וחגים</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">דיוק מרבי</h3>
              <p>שימוש בטכנולוגיה מתקדמת לאיתור מדויק</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">מחירים הוגנים</h3>
              <p>תמחור שקוף ללא הפתעות</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-2">ניסיון רב</h3>
              <p>צוות מקצועי עם שנים של ניסיון</p>
            </div>
          </div>
        </div>
      </section>

      {/* תהליך העבודה */}
      <section id="process" className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תהליך העבודה שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="relative">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <div className="text-2xl font-bold mb-4">1</div>
                <h3 className="text-xl font-bold mb-2">יצירת קשר</h3>
                <p>פנייה ראשונית והערכת מצב ראשונית</p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <div className="text-2xl font-bold mb-4">2</div>
                <h3 className="text-xl font-bold mb-2">אבחון</h3>
                <p>שימוש בציוד מתקדם לאיתור הנזילה</p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <div className="text-2xl font-bold mb-4">3</div>
                <h3 className="text-xl font-bold mb-2">פתרון</h3>
                <p>תיקון מקצועי של הנזילה</p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <div className="text-2xl font-bold mb-4">4</div>
                <h3 className="text-xl font-bold mb-2">מעקב</h3>
                <p>בדיקה חוזרת ווידוא פתרון מלא</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* טכנולוגיה */}
      <section id="tech-details" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">הטכנולוגיה המתקדמת שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">מצלמה תרמית מתקדמת</h3>
              <p className="mb-6">איתור נזילות באמצעות טכנולוגיית הדמיה תרמית מתקדמת המאפשרת לזהות נזילות נסתרות</p>
              <ul className="list-disc list-inside space-y-2">
                <li>זיהוי מדויק של מיקום הנזילה</li>
                <li>ללא צורך בהריסת קירות מיותרת</li>
                <li>חיסכון בזמן ובעלויות</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">מערכת סיב אופטי</h3>
              <p className="mb-6">שימוש בטכנולוגיית סיב אופטי לבדיקת צנרת ואיתור נזילות בקווי מים</p>
              <ul className="list-disc list-inside space-y-2">
                <li>צילום וידאו באיכות HD</li>
                <li>איתור סדקים ונזקים בצנרת</li>
                <li>פתרון מהיר ויעיל</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* אזורי שירות */}
      <section id="areas" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזורי שירות בחדרה והסביבה</h2>
          
          {/* מפה אינטראקטיבית */}
          <div className="bg-white p-6 rounded-xl shadow-lg mb-12">
            <div className="aspect-w-16 aspect-h-9 mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27044.011837842657!2d34.901721!3d32.437016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d13375ee6d125%3A0x5c1b5c155a9b2c2f!2sHadera!5e0!3m2!1sen!2sil!4v1647887324558!5m2!1sen!2sil"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="rounded-lg"
              ></iframe>
            </div>
            <p className="text-center text-gray-600 mb-4">אנחנו מספקים שירות מהיר בחצי שעה-שעה בכל האזורים המסומנים</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "גבעת אולגה",
                description: "שכונת מגורים מרכזית בחדרה",
                response_time: "20-30 דקות",
                common_issues: ["נזילות בצנרת ישנה", "בעיות איטום במרפסות", "סתימות בקווי ביוב"],
                icon: "🏘️"
              },
              {
                name: "בית אליעזר",
                description: "שכונה ותיקה עם תשתיות מתחדשות",
                response_time: "15-25 דקות",
                common_issues: ["נזילות בצנרת גג", "בעיות במערכת הסולארית", "נזילות מתחת לריצוף"],
                icon: "🏡"
              },
              {
                name: "חדרה מרכז",
                description: "אזור עסקים ומגורים מעורב",
                response_time: "10-20 דקות",
                common_issues: ["נזילות במערכות מסחריות", "בעיות בקווים ראשיים", "נזילות בחניונים"],
                icon: "🏢"
              },
              {
                name: "שכונת ויצמן",
                description: "שכונה חדשה עם בנייה מודרנית",
                response_time: "20-30 דקות",
                common_issues: ["נזילות במערכות חדשות", "בעיות בצנרת חמים", "נזילות במערכות מיזוג"],
                icon: "🏗️"
              },
              {
                name: "נווה חיים",
                description: "שכונת מגורים משפחתית",
                response_time: "15-25 דקות",
                common_issues: ["נזילות בגינות", "בעיות במערכות השקיה", "נזילות בחדרי רחצה"],
                icon: "🌳"
              },
              {
                name: "פארק התעשייה",
                description: "אזור תעשייה ומסחר",
                response_time: "20-35 דקות",
                common_issues: ["נזילות במערכות תעשייתיות", "בעיות בקווי אספקה", "נזילות במערכות כיבוי אש"],
                icon: "🏭"
              }
            ].map((area, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{area.icon}</span>
                  <h3 className="text-xl font-bold">{area.name}</h3>
                </div>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-blue-600 mb-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">זמן הגעה: {area.response_time}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">בעיות נפוצות באזור:</h4>
                  <ul className="space-y-1">
                    {area.common_issues.map((issue, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4 text-center">שירות זמין גם באזורים נוספים</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white p-3 rounded-lg shadow">אור עקיבא</div>
              <div className="bg-white p-3 rounded-lg shadow">קיסריה</div>
              <div className="bg-white p-3 rounded-lg shadow">פרדס חנה</div>
              <div className="bg-white p-3 rounded-lg shadow">בנימינה</div>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך חירום */}
      <section id="emergency" className="py-20 bg-red-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך חירום לטיפול בנזילות</h2>
          
          {/* כרטיסיות מצבי חירום */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-xl shadow-lg border-r-4 border-red-500">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-4xl">⚡</div>
                <div>
                  <h3 className="text-xl font-bold mb-4">פעולות מיידיות</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "סגירת ברז ראשי",
                        description: "מיקום הברז הראשי בדרך כלל בכניסה לבית או בגינה",
                        icon: "🚰",
                        steps: [
                          "זהו את הברז הראשי לפי השילוט",
                          "סובבו את הידית עד הסוף נגד כיוון השעון",
                          "וודאו שאין זרימת מים בברזים"
                        ]
                      },
                      {
                        title: "ניתוק חשמל",
                        description: "במקרה של נזילה ליד נקודות חשמל",
                        icon: "⚡",
                        steps: [
                          "הורידו את המפסק הראשי בלוח החשמל",
                          "התרחקו מאזורים רטובים",
                          "אל תיגעו במכשירי חשמל רטובים"
                        ]
                      }
                    ].map((action, index) => (
                      <div key={index} className="border-b pb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{action.icon}</span>
                          <h4 className="font-bold">{action.title}</h4>
                        </div>
                        <p className="text-gray-600 mb-3">{action.description}</p>
                        <ul className="space-y-2">
                          {action.steps.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-red-500 font-bold mt-1">{idx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border-r-4 border-yellow-500">
              <div className="flex items-start gap-4">
                <div className="text-4xl">🛠️</div>
                <div>
                  <h3 className="text-xl font-bold mb-4">פתרונות זמניים</h3>
                  <div className="space-y-6">
                    {[
                      {
                        title: "איטום זמני",
                        items: [
                          "שימוש בסרט טפלון לעטיפת חיבורים דולפים",
                          "הנחת דלי או מיכל לאיסוף המים",
                          "שימוש בחומר איטום מהיר התקשות"
                        ],
                        warning: "פתרונות אלו הם זמניים בלבד ודורשים טיפול מקצועי בהקדם"
                      },
                      {
                        title: "ייבוש ראשוני",
                        items: [
                          "שימוש במגבות וסמרטוטים לספיגת המים",
                          "הפעלת מאווררים לייבוש האזור",
                          "פתיחת חלונות לאוורור"
                        ],
                        warning: "יש לטפל בנזילה עצמה במקביל לייבוש"
                      }
                    ].map((solution, index) => (
                      <div key={index}>
                        <h4 className="font-bold mb-3">{solution.title}</h4>
                        <ul className="space-y-2 mb-3">
                          {solution.items.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                              </svg>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="text-sm text-yellow-600 bg-yellow-50 p-2 rounded">{solution.warning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* מידע חיוני לדיווח */}
          <div className="bg-white p-8 rounded-xl shadow-lg mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">מידע חיוני לדיווח</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "פרטי הנזילה",
                  icon: "📝",
                  items: [
                    "מיקום מדויק של הנזילה",
                    "משך זמן הנזילה",
                    "עוצמת הנזילה",
                    "צבע המים",
                    "ריח חריג"
                  ]
                },
                {
                  title: "נזקים נלווים",
                  icon: "🏠",
                  items: [
                    "נזק לקירות/תקרה",
                    "נזק לרהיטים",
                    "נזק למערכת החשמל",
                    "סימני עובש",
                    "רטיבות בשטיחים"
                  ]
                },
                {
                  title: "מידע טכני",
                  icon: "🔧",
                  items: [
                    "גיל הבניין",
                    "סוג הצנרת",
                    "שיפוצים אחרונים",
                    "בעיות קודמות",
                    "לחץ המים"
                  ]
                }
              ].map((category, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{category.icon}</span>
                    <h4 className="text-xl font-bold">{category.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* טיפים מקצועיים */}
          <div className="bg-blue-100 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-6 text-center">טיפים מקצועיים</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  tip: "צלמו את הנזק",
                  description: "תיעוד חשוב לביטוח ולמעקב",
                  icon: "📸"
                },
                {
                  tip: "שמרו קבלות",
                  description: "חשוב לתביעת ביטוח",
                  icon: "🧾"
                },
                {
                  tip: "רשמו זמנים",
                  description: "תעדו מתי התחילה הנזילה",
                  icon: "⏰"
                },
                {
                  tip: "בדקו מד מים",
                  description: "צלמו את הקריאה הנוכחית",
                  icon: "📊"
                }
              ].map((tip, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">{tip.icon}</div>
                  <h4 className="font-bold mb-1">{tip.tip}</h4>
                  <p className="text-sm text-gray-600">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* השוואת ביטוחים */}
      <section id="insurance" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך לכיסוי ביטוחי בנזקי נזילות</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-3xl mb-6">📋</div>
              <h3 className="text-xl font-bold mb-4">סוגי כיסוי נפוצים</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <span className="font-bold block">נזקי צנרת</span>
                    <span className="text-gray-600">כיסוי לנזקי מים מצנרת הבניין</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <span className="font-bold block">נזקי הצפה</span>
                    <span className="text-gray-600">נזקים מהצפת מים לרכוש</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <div>
                    <span className="font-bold block">איתור נזילות</span>
                    <span className="text-gray-600">כיסוי לעלות איתור הנזילה</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-3xl mb-6">⚠️</div>
              <h3 className="text-xl font-bold mb-4">חריגים נפוצים</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">×</span>
                  <div>
                    <span className="font-bold block">נזק הדרגתי</span>
                    <span className="text-gray-600">נזילות שהתפתחו לאורך זמן</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">×</span>
                  <div>
                    <span className="font-bold block">תחזוקה לקויה</span>
                    <span className="text-gray-600">נזקים עקב הזנחה</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">×</span>
                  <div>
                    <span className="font-bold block">נזקי חלודה</span>
                    <span className="text-gray-600">בלאי טבעי של צנרת</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-3xl mb-6">💡</div>
              <h3 className="text-xl font-bold mb-4">טיפים להתנהלות מול הביטוח</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">1.</span>
                  תעדו את הנזק בתמונות וסרטונים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">2.</span>
                  שמרו קבלות על כל הוצאה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">3.</span>
                  דווחו מיידית לחברת הביטוח
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">4.</span>
                  קבלו הצעות מחיר לתיקון
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold">5.</span>
                  התייעצו עם שמאי מטעמכם
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך תחזוקה */}
      <section id="maintenance" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך תחזוקה למערכת המים הביתית</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-4">בדיקות תקופתיות</h3>
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <span className="font-bold block">חודשי:</span>
                  <ul className="text-gray-600 list-disc list-inside">
                    <li>בדיקת ברזים</li>
                    <li>ניקוי מסננים</li>
                    <li>בדיקת לחץ מים</li>
                  </ul>
                </div>
                <div>
                  <span className="font-bold block">שנתי:</span>
                  <ul className="text-gray-600 list-disc list-inside">
                    <li>בדיקת צנרת ראשית</li>
                    <li>ניקוי מיכל אגירה</li>
                    <li>בדיקת אטימות</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold mb-4">תחזוקה מונעת</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  החלפת אטמים שחוקים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  טיפול באבנית
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  שימון חלקים נעים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  כיול מערכות בקרה
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">⚙️</div>
              <h3 className="text-xl font-bold mb-4">ציוד מומלץ</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  מד לחץ מים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  ערכת כלי עבודה בסיסית
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  חומרי איטום
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  חיישני הצפה
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-4">מעקב ותיעוד</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  יומן תחזוקה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  תיעוד קריאות מד מים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  מעקב אחר תיקונים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">•</span>
                  תזכורות לטיפולים
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* קריאה לפעולה */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">זקוקים לשירות איתור נזילות בחדרה?</h2>
          <p className="text-xl mb-8">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-50 transition">
            צרו קשר עכשיו
          </button>
        </div>
      </section>

      {/* FAQ */}
      <MidPageCTA
      title="חשדו בנזילה בחדרה?‬"
      subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
      />
      <section
id="faq" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שאלות נפוצות</h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3">{item.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* תוכן מקומי */}
      <section id="hadera-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בחדרה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            חדרה היא מהמושבות הוותיקות בארץ. לצד מרכז העיר הוותיק יש בה שכונות ומגדלים חדשים, וגם שכונות חוף כמו גבעת אולגה. בכל אחד מהאזורים האלה מחפשים במקום אחר:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">מרכז העיר הוותיק</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים ובבניינים הוותיקים נפוצה צנרת מתכת ישנה בתוך הקירות ומתחת לרצפה. צנרת כזו מתאכלת מבפנים, ויוצרת{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות</Link> שמתגלות לרוב דרך חשבון מים גבוה או כתם שמתפשט.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות ומגדלים חדשים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבנייה חדשה הנזילה נמצאת בדרך כלל בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link>, ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובאיטום חדרי הרחצה והמרפסות. במגדל, נזילה בדירה אחת יכולה להגיע כמה קומות למטה.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">גבעת אולגה ושכונות החוף</h3>
              <p className="text-gray-700 leading-relaxed">
                קרוב לים, האוויר הלח והמלוח מאיץ חלודה בצנרת חשופה, וסערות החורף מכות בחזיתות. חלק מהרטיבות כאן היא{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> או{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>, ולא נזילה מהצנרת.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/or-akiva" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">אור עקיבא</Link>,{' '}<Link href="/leak-detection/service-areas/caesarea" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">קיסריה</Link> ו<Link href="/leak-detection/service-areas/binyamina" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בנימינה</Link>.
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
