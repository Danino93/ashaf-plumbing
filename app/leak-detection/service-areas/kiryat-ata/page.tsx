"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { leakDetectionCitySeo } from '@/lib/metadata/leakDetectionCities';

const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בקריית אתא. העסק יושב ברחוב זבולון 8, קריית אתא. מצלמה תרמית, ציוד אקוסטי וסיב אופטי. הגעה בין חצי שעה לשעה, דוח לביטוח ותיקון באותו יום.',
  shortDescription: 'מאתר נזילות מקומי בקריית אתא עם מצלמה תרמית',
  features: [
    'מצלמה תרמית מתקדמת',
    'איתור אקוסטי',
    'סיב אופטי וצילום ביוב',
    'דוח מקצועי לביטוח',
    'תיקון באותו יום'
  ],
  benefits: [
    'העסק יושב בקריית אתא',
    'הגעה מהירה תוך שעה',
    'איתור ללא שבירה',
    'דוח מתאים לביטוח ולוועד הבית',
    'אחריות על העבודה'
  ],
  images: [
    {
      url: '/images/leak-detection-kiryat-ata.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בקריית אתא'
    }
  ],
  priceRange: '₪1,200–₪1,800'
};

const cityInfo: CityInfo = {
  id: 'kiryat-ata',
  name: 'קריית אתא',
  nameInEnglish: 'Kiryat Ata',
  region: 'צפון',
  description: 'קריית אתא היא עיר בצפון ישראל, חלק מהקריות במטרופולין חיפה. העסק שלנו ממוקם ברחוב זבולון 8.',
  coordinates: {
    latitude: 32.8043,
    longitude: 35.1047
  }
};

export default function KiryatAtaLeakDetectionPage() {
  const seoData = {
    title: leakDetectionCitySeo['kiryat-ata'].title,
    description: leakDetectionCitySeo['kiryat-ata'].description,
    keywords: [
      'איתור נזילות בקריית אתא',
      'איתור נזילות קרית אתא',
      'מאתר נזילות קריית אתא',
      'איתור נזילות ללא הרס קריית אתא',
      'מצלמה תרמית קריית אתא',
      'רטיבות בתקרה קריית אתא',
      'נזילה מהשכן קריית אתא'
    ],
    openGraph: {
      title: leakDetectionCitySeo['kiryat-ata'].title,
      description: leakDetectionCitySeo['kiryat-ata'].description,
      url: leakDetectionCitySeo['kiryat-ata'].url,
      images: [{
        url: '/images/leak-detection-kiryat-ata.jpg',
        alt: 'איתור נזילות בקריית אתא'
      }]
    },
    other: {
      canonicalUrl: leakDetectionCitySeo['kiryat-ata'].url
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות בקריית אתא – בלי שבירה, מהעסק שיושב בעיר',
    subtitle: 'המומחים לאיתור נזילה בקריית אתא',
    description: 'העסק ברחוב זבולון 8 – הגעה מהירה לכל שכונות קריית אתא. מצלמה תרמית, אקוסטיקה וסיב אופטי. דוח מקצועי לביטוח ותיקון באותו יום.'
  };

  const heroData = {
    title: 'איתור נזילות בקריית אתא',
    subtitle: 'מאתר נזילות מקומי – העסק יושב בעיר',
    description: 'רחוב זבולון 8, קריית אתא. מצלמה תרמית, ציוד אקוסטי וסיב אופטי. מאתרים בדיוק ללא שבירה. הגעה בין חצי שעה לשעה. דוח לביטוח ותיקון באותו יום.',
    mainImage: {
      src: '/images/leak-detection-kiryat-ata.jpg',
      alt: 'איתור נזילות בקריית אתא'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'קריית אתא', href: '/leak-detection/service-areas/kiryat-ata' }
    ]
  };

  const expertData = {
    title: 'מאתר נזילות מקומי בקריית אתא',
    subtitle: 'שירות מקצועי ומהיר',
    description: 'העסק שלנו יושב ברחוב זבולון 8 בקריית אתא, ולכן ההגעה בתוך העיר מהירה מאוד. מצלמה תרמית מתקדמת, ציוד אקוסטי וסיב אופטי לאיתור מדויק ללא שבירה.',
    image: {
      src: '/images/leak-detection-expert-kiryat-ata.jpg',
      alt: 'מומחה לאיתור נזילות בקריית אתא'
    },
    features: [
      'מצלמה תרמית מתקדמת',
      'איתור אקוסטי',
      'סיב אופטי',
      'דוח לביטוח'
    ],
    benefits: [
      'הגעה מהירה מתוך העיר',
      'איתור מדויק ללא שבירה',
      'תיקון באותו יום',
      'דוח מקצועי'
    ]
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'methods', label: 'שיטות איתור', href: '#methods' },
    { id: 'leak-types', label: 'סוגי נזילות', href: '#leak-types' },
    { id: 'neighborhoods', label: 'שכונות', href: '#neighborhoods' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'insurance-report', label: 'דוח לביטוח', href: '#insurance-report' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'why-choose-us', label: 'למה לבחור בנו', href: '#why-choose-us' },
    { id: 'reviews', label: 'המלצות', href: '#reviews' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'nearby-cities', label: 'ערים סמוכות', href: '#nearby-cities' }
  ];

  // FAQPage Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'כמה עולה איתור נזילות בקריית אתא?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'המחיר תלוי בסוג הנזילה, בגודל הנכס ובשיטות שצריך. איתור נזילה בקריית אתא עולה החל מ-1,200 ועד 1,800 ₪ (לא כולל מע״מ). המחיר הסופי נמסר לפני שמתחילים לעבוד, בלי הפתעות. לקריאות לילה, שבת וחג יש תוספת של 50% עד 200%. התיקון עצמו מתומחר בנפרד או בחבילה, לפי מה שסוכם מראש.'
        }
      },
      {
        '@type': 'Question',
        name: 'תוך כמה זמן מגיעים בקריית אתא?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'העסק יושב ברחוב זבולון 8 בקריית אתא, ולכן ההגעה בתוך העיר היא בדרך כלל מהירה מאוד. זמן ההגעה בפועל תלוי בשעה ובעומס, בין חצי שעה לשעה. אנחנו זמינים 24/7, כולל שבתות וחגים, לקריאות חירום כמו פיצוץ צנרת או הצפה.'
        }
      },
      {
        '@type': 'Question',
        name: 'האם צריך לשבור קירות או ריצוף כדי למצוא נזילה?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ברוב המקרים לא. מצלמה תרמית מזהה הפרשי טמפרטורה סביב מים, ציוד אקוסטי שומע את רחש הדליפה בצנרת בלחץ, וסיב אופטי מצלם מבפנים את קווי הביוב. רק אחרי שמאתרים נקודה מדויקת פותחים פתח קטן לתיקון, במקום לשבור קיר שלם או שורת אריחים.'
        }
      },
      {
        '@type': 'Question',
        name: 'כמה זמן לוקחת בדיקה?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ברוב הדירות האיתור לוקח בין חצי שעה לשעה וחצי, תלוי במספר החשודים ובגיל הצנרת. בבתים פרטיים, בחצרות או בבניין משותף זה יכול לקחת יותר. מקצרים את הבדיקה כשמפעילים את הדוד שעתיים לפני כן, כי ככה המצלמה התרמית רואה טוב יותר את צנרת המים החמים.'
        }
      },
      {
        '@type': 'Question',
        name: 'האם הדוח מתאים לחברת הביטוח?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'כן. בסוף הבדיקה מקבלים דוח שיש בו תמונות תרמיות, מיקום מדויק של מקור הנזילה, הסבר מה הגורם והמלצה איך לתקן. חברות ביטוח, שמאים וועדי בית משתמשים בדוח כזה. מומלץ לבדוק מראש בפוליסה אם יש לכם הרחבה לשרברב פרטי או לשרברב בהסדר.'
        }
      },
      {
        '@type': 'Question',
        name: 'יש לי רטיבות בתקרה מהשכן. מה עושים?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'קודם מתעדים בתמונות עם תאריך ומודיעים לשכן בכתב. אחר כך מזמינים איתור מקצועי שיקבע אם המקור בדירה של השכן (אז הוא אחראי) או ברכוש המשותף (אז ועד הבית אחראי). הדוח הוא הבסיס לדרישה מהשכן, מהוועד או מחברת הביטוח. לשאלות משפטיות כדאי לפנות לעורך דין.'
        }
      },
      {
        '@type': 'Question',
        name: 'חשבון המים קפץ. איך יודעים אם יש נזילה?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'סוגרים את כל הברזים, את מכונת הכביסה ואת ההשקיה, ובודקים אם מד המים ממשיך לזוז. אם כן, כנראה יש נזילה סמויה. אחרי שמאתרים ומתקנים אותה, אפשר להגיש לתאגיד המים בקשה להכרה בנזילה, יחד עם אישור על התיקון, ולבקש תעריף מופחת לפי תנאי התאגיד.'
        }
      },
      {
        '@type': 'Question',
        name: 'אתם גם מתקנים, או רק מאתרים?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'גם וגם. אחרי שהנזילה אותרה אפשר לתקן אותה באותו ביקור, כולל החלפת קטע צנרת, איטום וסגירה נקודתית, כך שלא צריך להזמין בעל מקצוע נוסף. כשיש צורך, אנחנו מבצעים גם ייבוש תת-רצפתי. אחרי התיקון בודקים שוב שהנזילה באמת נפסקה, ונותנים אחריות לפי סוג העבודה.'
        }
      }
    ]
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      useServerMetadata
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'דני מקריית אתא', rating: 5, text: 'הגיעו מהר מאוד כי הם בעיר. איתרו את הנזילה ותיקנו באותו יום.', location: 'קריית אתא' },
        { name: 'מירי כהן', rating: 5, text: 'שירות מקצועי. המצלמה התרמית מצאה את הבעיה בלי לשבור כלום.', location: 'נווה אברהם, קריית אתא' },
        { name: 'יוסי לוי', rating: 5, text: 'המחיר היה הוגן והדוח עזר לי מול חברת הביטוח. ממליץ בחום!', location: 'גבעת רם, קריית אתא' },
      ]}
    >
      {/* Schema injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="space-y-16">
        {/* אודות השירות */}
        <AnimatedSection>
          <section id="about" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                מאתר נזילות מקומי בקריית אתא
              </h2>
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  העסק שלנו ממוקם ברחוב זבולון 8, קריית אתא – לא רק משרתים את העיר, אנחנו חלק ממנה. בניגוד למתחרים שמגיעים מרחוק, אנחנו כבר כאן, מה שאומר הגעה מהירה (בין חצי שעה לשעה), היכרות עם השטח ועם המאפיינים המקומיים של הצנרת והבנייה בשכונות השונות.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  אנחנו עובדים בכל שכונות קריית אתא: מרכז העיר, אברמסקי, בית וגן, בן גוריון, גבעה א׳, גבעת תל חי, גבעת הרקפות, גבעת אלונים (צמרת אלונים), גבעת טל, גבעת רם, נווה אברהם, נווה חן, קריית בנימין, קריית נחום, קריית פרוסטיג, קריית שטנד, שיכון סיגעט, שכונת האבוקדו (החדשה), ואזור התעשייה. הניסיון המקומי הזה מאפשר לנו לאתר מהר יותר ולהבין בדיוק איפה הבעיה.
                </p>
                <div className="bg-blue-50 rounded-xl p-6 my-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">היתרונות של עסק מקומי</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>הגעה מהירה בין חצי שעה לשעה – העסק ברחוב זבולון 8</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>היכרות עם המאפיינים המקומיים של כל שכונה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור ותיקון באותו ביקור – לא צריך להמתין</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* שיטות איתור ללא הרס */}
        <AnimatedSection>
          <section id="methods" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                שיטות איתור ללא הרס
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">מצלמה תרמית</h3>
                  <p className="text-gray-700 mb-4">
                    מצלמה תרמית מתקדמת מזהה הפרשי טמפרטורה קטנים סביב מקום הנזילה. המים הקרים יוצרים אזור קריר בקיר או ברצפה, והמצלמה מצלמת את זה ומראה בדיוק איפה הבעיה – בלי לשבור כלום.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>מתאימה לנזילות בקירות ובתקרות</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>עובדת טוב יותר כשהדוד מופעל שעתיים לפני</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>תיעוד ויזואלי מלא עם תמונות</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">איתור אקוסטי</h3>
                  <p className="text-gray-700 mb-4">
                    ציוד אקוסטי רגיש שומע את רעש המים הזורמים דרך החור בצנרת. השיטה הזו יעילה במיוחד כשהנזילה בצנרת שמונחת מתחת לריצוף או בקיר, והמצלמה התרמית לבדה לא מספיקה.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>מתאים לצנרת מים קרים או חמים</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>עובד גם בצנרת תת-קרקעית בחצר</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>איתור מדויק של מקום הנזילה</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">סיב אופטי וצילום ביוב</h3>
                  <p className="text-gray-700 mb-4">
                    כבל עם מצלמה קטנה בקצה שנכנס לתוך הצינור ומצלם מבפנים. השיטה הזו מראה סדקים, שבר, שורשים שנכנסו או חסימה בקו הביוב – בעיות שלא רואים אחרת.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>מתאים לקווי ביוב וניקוז</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>מזהה חסימות, שורשים וסדקים</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>תיעוד וידאו מלא של הצנרת מבפנים</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">גז עקיבה (במקרים מתאימים)</h3>
                  <p className="text-gray-700 mb-4">
                    מזריקים גז בלחץ נמוך לצנרת, והגז יוצא במקום הנזילה. גלאי רגיש למעלה מזהה איפה הגז עולה, ומראה בדיוק את הנקודה. השיטה מתאימה לצנרת סגורה כשהשיטות האחרות לא מספיקות.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>מתאים לנזילות קשות לאיתור</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>בטוח לשימוש</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>דיוק גבוה במיוחד</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* סוגי נזילות שאנחנו פוגשים בקריית אתא */}
        <AnimatedSection>
          <section id="leak-types" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                סוגי נזילות שאנחנו פוגשים בקריית אתא
              </h2>
              
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">צנרת ותיקה בשיכונים הוותיקים</h3>
                  <p className="text-gray-700 mb-4">
                    בשכונות כמו אברמסקי, גבעת הרקפות, נווה אברהם ובן גוריון יש הרבה בניינים ישנים עם צנרת מתכת שמגיעה לסוף חייה. החלודה פוגעת בצינורות מבפנים, והם מתחילים לדלוף. בדיקה עם מצלמה תרמית מראה בדיוק איפה הבעיה לפני שהקיר כולו רטוב.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700"><strong>טיפ:</strong> אם הבניין בן 30 שנה ומעלה, כדאי לשקול החלפה מלאה של הצנרת במקום לתקן רק את הדליפה הנוכחית.</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">רטיבות בתקרה ונזילה מהשכן</h3>
                  <p className="text-gray-700 mb-4">
                    אחת הבעיות הכי נפוצות בקריית אתא: רטיבות בתקרה שמגיעה מהדירה מעל. צריך לברר אם המקור בדירת השכן (צנרת פרטית, מקלחת, שירותים) או ברכוש המשותף (קו ראשי, גג). הדוח המקצועי שלנו קובע בבירור מי אחראי, ומה הצעד הבא.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">נזילות מהמקלחת ומתחת לריצוף</h3>
                  <p className="text-gray-700 mb-4">
                    איטום רע במקלחת או צנרת שנסדקה מתחת לריצוף גורמים למים לחלחל למטה. זה יוצר רטיבות בדירה שמתחת, ואם לא מטפלים – נזק גדול. מצלמה תרמית מאתרת את המקום המדויק, ומשם אפשר לפתוח רק את האזור הנדרש ולתקן.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">חלחול מים בחורף (גג, קירות חיצוניים)</h3>
                  <p className="text-gray-700 mb-4">
                    בקריית אתא, החורפים גשומים, וגגות שלא מטופלים או סדקים בקירות חיצוניים מאפשרים למי גשמים לחדור פנימה. זה לא נזילה מצנרת, אבל השיטות שלנו מאתרות גם את זה – מצלמה תרמית מראה את נתיב החדירה, ואז אפשר לטפל באיטום.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">בניינים חדשים ותמ״א 38 / התחדשות עירונית</h3>
                  <p className="text-gray-700 mb-4">
                    גם בבניינים חדשים ופרויקטי התחדשות יש נזילות – לפעמים כשל באיטום, לפעמים בעיית הרכבה של הצנרת. בקריית אתא יש מספר פרויקטי תמ״א ושכונות חדשות, ואנחנו מכירים את הבעיות הנפוצות שלהם. איתור מוקדם חוסך מריבות עם הקבלן ועם ועד הבית.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* שכונות ואזורי שירות */}
        <AnimatedSection>
          <section id="neighborhoods" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                שכונות ואזורי שירות בקריית אתא
              </h2>
              <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
                אנחנו עובדים בכל שכונות קריית אתא. כל שכונה עם המאפיינים שלה, אבל השירות אותו הדבר: מהיר, מקצועי, ללא שבירה.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">שכונות ותיקות</h3>
                  <p className="text-gray-600 mb-4 text-sm">צנרת ישנה, דורשת בדיקה מדויקת</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>מרכז העיר</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>אברמסקי</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>בן גוריון</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>גבעת הרקפות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>נווה אברהם</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>נווה חן</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      <span>שיכון סיגעט</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">צמודי קרקע ובתים פרטיים</h3>
                  <p className="text-gray-600 mb-4 text-sm">נזילות בחצר, בקו הראשי ובצנרת תת-קרקעית</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>גבעת טל</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>גבעת רם</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>גבעה א׳</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>גבעת תל חי</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>קריית בנימין</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>קריית נחום</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>קריית פרוסטיג</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">•</span>
                      <span>קריית שטנד</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">שכונות חדשות ופרויקטי התחדשות</h3>
                  <p className="text-gray-600 mb-4 text-sm">כשלי איטום ובנייה חדשה</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500">•</span>
                      <span>בית וגן</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500">•</span>
                      <span>גבעת אלונים (צמרת אלונים)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500">•</span>
                      <span>שכונת האבוקדו (בבנייה)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500">•</span>
                      <span>פרויקטי תמ״א 38</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">גם באזור התעשייה</h3>
                <p className="text-gray-700">
                  אנחנו מספקים שירות גם לעסקים באזור התעשייה של קריית אתא – מפעלים, משרדים, מחסנים. איתור נזילות במערכות גדולות, צנרת תעשייתית ומתקני מים מיוחדים.
                </p>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <MidPageCTA
          title="חשדו בנזילה בקריית אתא?"
          subtitle="הגעה בין חצי שעה לשעה מרחוב זבולון 8 · מצלמה תרמית · דוח מלא לביטוח"
        />

        {/* תהליך העבודה */}
        <AnimatedSection>
          <section id="process" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                איך עובד התהליך?
              </h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="font-bold mb-2">שיחה ותיאום</h3>
                  <p className="text-sm text-gray-600">מסבירים מה הבעיה, מתאמים מועד ומחיר משוער</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">2</span>
                  </div>
                  <h3 className="font-bold mb-2">הגעה ואבחון ראשוני</h3>
                  <p className="text-sm text-gray-600">מגיעים בין חצי שעה לשעה, בודקים את האזור</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">3</span>
                  </div>
                  <h3 className="font-bold mb-2">איתור מדויק</h3>
                  <p className="text-sm text-gray-600">מצלמה תרמית, ציוד אקוסטי או סיב אופטי – מה שמתאים</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">4</span>
                  </div>
                  <h3 className="font-bold mb-2">דוח ותיקון</h3>
                  <p className="text-sm text-gray-600">דוח מקצועי עם תמונות, ואפשרות לתקן באותו ביקור</p>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* דוח לביטוח */}
        <AnimatedSection>
          <section id="insurance-report" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                דוח איתור נזילות לביטוח ולוועד הבית
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-lg text-gray-700 mb-6">
                    בסוף הבדיקה אתם מקבלים דוח מקצועי שכולל:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>תמונות תרמיות של הנזילה (אם השתמשנו במצלמה תרמית)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>מיקום מדויק של מקור הנזילה (בקיר, ברצפה, בצנרת)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>הסבר מה הגורם לנזילה (שבר, חלודה, איטום רע וכו׳)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-yellow-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>המלצה לתיקון – מה צריך לעשות</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">למה זה חשוב?</h3>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      <strong>לחברת הביטוח:</strong> הדוח מוכיח שהנזילה אמיתית ומראה את המקור. זה עוזר להם להחליט אם לכסות את התיקון (תלוי בפוליסה שלכם).
                    </p>
                    <p className="text-gray-700">
                      <strong>לוועד הבית:</strong> אם הנזילה ממקור משותף (קו ראשי, גג), הדוח מראה שהוועד אחראי לתקן.
                    </p>
                    <p className="text-gray-700">
                      <strong>לדרישה מהשכן:</strong> אם המקור בדירת השכן, הדוח הוא הבסיס המשפטי לדרישה שלכם.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* מחירון */}
        <AnimatedSection>
          <section id="pricing" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                מחיר איתור נזילות בקריית אתא
              </h2>
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8 mb-6">
                  <div className="text-center">
                    <p className="text-lg text-gray-700 mb-2">איתור נזילה בקריית אתא</p>
                    <p className="text-4xl font-bold text-blue-900 mb-2">1,200 – 1,800 ₪</p>
                    <p className="text-sm text-gray-600">(לא כולל מע״מ)</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">מה משפיע על המחיר?</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span><strong>סוג הנזילה:</strong> נזילה בקיר פשוטה יותר מנזילה בחצר או בצנרת תת-קרקעית</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span><strong>גודל הנכס:</strong> דירה קטנה מול בית פרטי גדול</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span><strong>שיטות האיתור:</strong> מצלמה תרמית בלבד מול שילוב של מספר שיטות</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span><strong>זמן העבודה:</strong> קריאות לילה, שבת וחגים – יש תוספת של 50% עד 200%</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">חשוב לדעת</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">⚠️</span>
                        <span>המחיר הסופי נמסר לפני שמתחילים לעבוד – בלי הפתעות</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">⚠️</span>
                        <span>התיקון עצמו מתומחר בנפרד (או בחבילה, תלוי מה שסוכם)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">⚠️</span>
                        <span>כל המחירים באתר אינם כוללים מע״מ</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* למה לבחור בנו */}
        <AnimatedSection>
          <section id="why-choose-us" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                למה לבחור באשף האינסטלציה?
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">🏠</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">העסק יושב בקריית אתא</h3>
                  <p className="text-gray-600">
                    לא רק משרתים את העיר – אנחנו חלק ממנה. רחוב זבולון 8. הגעה מהירה בין חצי שעה לשעה, בניגוד למתחרים שמגיעים מרחוק.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">איתור ותיקון באותו ביקור</h3>
                  <p className="text-gray-600">
                    מול מתחרים שרק מאתרים וממליצים על בעל מקצוע, אנחנו גם מתקנים – חוסכים לכם זמן והמתנה.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">🔧</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">שלוש שיטות איתור</h3>
                  <p className="text-gray-600">
                    מצלמה תרמית, ציוד אקוסטי וסיב אופטי. משתמשים במה שמתאים למקרה, לא רק בשיטה אחת.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">📄</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">דוח מקצועי</h3>
                  <p className="text-gray-600">
                    עם תמונות תרמיות, מיקום מדויק והסבר. מתאים לביטוח, לוועד הבית ולבית משפט (אם צריך).
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">⏰</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">זמינות 24/7</h3>
                  <p className="text-gray-600">
                    כולל שבתות וחגים. נזילה לא מחכה לשעות הפעילות הרגילות.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">⭐</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">ניסיון מוכח</h3>
                  <p className="text-gray-600">
                    פעילים מאז 2018. דירוג 4.87 מתוך 780 ביקורות באתר המקצוענים (דנינו אינסטלציה). כל בעל הבית בקריית אתא מכיר אותנו.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* שאלות נפוצות */}
        <AnimatedSection>
          <section id="faq" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                שאלות נפוצות
              </h2>
              <div className="space-y-6 max-w-4xl mx-auto">
                {[
                  {
                    q: 'כמה עולה איתור נזילות בקריית אתא?',
                    a: 'המחיר תלוי בסוג הנזילה, בגודל הנכס ובשיטות שצריך. איתור נזילה בקריית אתא עולה החל מ-1,200 ועד 1,800 ₪ (לא כולל מע״מ). המחיר הסופי נמסר לפני שמתחילים לעבוד, בלי הפתעות. לקריאות לילה, שבת וחג יש תוספת של 50% עד 200%. התיקון עצמו מתומחר בנפרד או בחבילה, לפי מה שסוכם מראש.'
                  },
                  {
                    q: 'תוך כמה זמן מגיעים בקריית אתא?',
                    a: 'העסק יושב ברחוב זבולון 8 בקריית אתא, ולכן ההגעה בתוך העיר היא בדרך כלל מהירה מאוד. זמן ההגעה בפועל תלוי בשעה ובעומס, בין חצי שעה לשעה. אנחנו זמינים 24/7, כולל שבתות וחגים, לקריאות חירום כמו פיצוץ צנרת או הצפה.'
                  },
                  {
                    q: 'האם צריך לשבור קירות או ריצוף כדי למצוא נזילה?',
                    a: 'ברוב המקרים לא. מצלמה תרמית מזהה הפרשי טמפרטורה סביב מים, ציוד אקוסטי שומע את רחש הדליפה בצנרת בלחץ, וסיב אופטי מצלם מבפנים את קווי הביוב. רק אחרי שמאתרים נקודה מדויקת פותחים פתח קטן לתיקון, במקום לשבור קיר שלם או שורת אריחים.'
                  },
                  {
                    q: 'כמה זמן לוקחת בדיקה?',
                    a: 'ברוב הדירות האיתור לוקח בין חצי שעה לשעה וחצי, תלוי במספר החשודים ובגיל הצנרת. בבתים פרטיים, בחצרות או בבניין משותף זה יכול לקחת יותר. מקצרים את הבדיקה כשמפעילים את הדוד שעתיים לפני כן, כי ככה המצלמה התרמית רואה טוב יותר את צנרת המים החמים.'
                  },
                  {
                    q: 'האם הדוח מתאים לחברת הביטוח?',
                    a: 'כן. בסוף הבדיקה מקבלים דוח שיש בו תמונות תרמיות, מיקום מדויק של מקור הנזילה, הסבר מה הגורם והמלצה איך לתקן. חברות ביטוח, שמאים וועדי בית משתמשים בדוח כזה. מומלץ לבדוק מראש בפוליסה אם יש לכם הרחבה לשרברב פרטי או לשרברב בהסדר.'
                  },
                  {
                    q: 'יש לי רטיבות בתקרה מהשכן. מה עושים?',
                    a: 'קודם מתעדים בתמונות עם תאריך ומודיעים לשכן בכתב. אחר כך מזמינים איתור מקצועי שיקבע אם המקור בדירה של השכן (אז הוא אחראי) או ברכוש המשותף (אז ועד הבית אחראי). הדוח הוא הבסיס לדרישה מהשכן, מהוועד או מחברת הביטוח. לשאלות משפטיות כדאי לפנות לעורך דין.'
                  },
                  {
                    q: 'חשבון המים קפץ. איך יודעים אם יש נזילה?',
                    a: 'סוגרים את כל הברזים, את מכונת הכביסה ואת ההשקיה, ובודקים אם מד המים ממשיך לזוז. אם כן, כנראה יש נזילה סמויה. אחרי שמאתרים ומתקנים אותה, אפשר להגיש לתאגיד המים בקשה להכרה בנזילה, יחד עם אישור על התיקון, ולבקש תעריף מופחת לפי תנאי התאגיד.'
                  },
                  {
                    q: 'אתם גם מתקנים, או רק מאתרים?',
                    a: 'גם וגם. אחרי שהנזילה אותרה אפשר לתקן אותה באותו ביקור, כולל החלפת קטע צנרת, איטום וסגירה נקודתית, כך שלא צריך להזמין בעל מקצוע נוסף. כשיש צורך, אנחנו מבצעים גם ייבוש תת-רצפתי. אחרי התיקון בודקים שוב שהנזילה באמת נפסקה, ונותנים אחריות לפי סוג העבודה.'
                  }
                ].map((faq, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.q}</h3>
                    <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* ערים סמוכות */}
        <AnimatedSection>
          <section id="nearby-cities" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>
                גם בערים הסמוכות
              </h2>
              <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
                אנחנו מספקים שירות איתור נזילות גם בכל הערים הסמוכות לקריית אתא
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'קריית ביאליק', href: '/leak-detection/service-areas/krayot' },
                  { name: 'קריית מוצקין', href: '/leak-detection/service-areas/kiryat-motzkin' },
                  { name: 'קריית ים', href: '/leak-detection/service-areas/krayot' },
                  { name: 'חיפה', href: '/leak-detection/service-areas/haifa' },
                  { name: 'נשר', href: '/leak-detection/service-areas/nesher' },
                  { name: 'טבעון', href: '/leak-detection/service-areas/tivon' },
                  { name: 'רכסים', href: '/leak-detection/service-areas/ramat-yishai' },
                  { name: 'כפר חסידים', href: '/leak-detection/service-areas/kfar-vradim' }
                ].map((city, index) => (
                  <a
                    key={index}
                    href={city.href}
                    className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
                  >
                    <span className="text-gray-900 font-semibold">{city.name}</span>
                  </a>
                ))}
              </div>
              <div className="mt-8 text-center">
                <a
                  href="/leak-detection/service-areas"
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                >
                  כל אזורי השירות
                </a>
              </div>
            </div>
          </section>
        </AnimatedSection>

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
              href="/blog/leak-detection/hidden-leaks"
              className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
            >
              <h3 className="font-bold text-blue-800">איתור נזילות נסתרות: מדריך מקיף לזיהוי וטיפול</h3>
              <p className="mt-2 text-sm text-gray-600">סימנים מחשידים, שיטות איתור מתקדמות ופתרונות לנזילות נסתרות בבית.</p>
            </a>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
