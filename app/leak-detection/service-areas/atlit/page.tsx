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

const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 1, y: 40 }}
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
  description: 'שירות מקצועי לאיתור נזילות בעתלית ובחוף הכרמל באמצעות מצלמה תרמית וציוד אקוסטי מתקדם. ניסיון עשיר מאז 2018, הגעה מהירה 24/7 ומחירים הוגנים.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בעתלית עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית מתקדמת',
    'ציוד אקוסטי וגז עוקב',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה בחצי שעה-שעה',
  ],
  benefits: [
    'איתור מדויק של נזילות ללא הרס',
    'מניעת נזקי רטיבות ועובש',
    'חיסכון בעלויות תיקון',
    'דוח ממצאים ברור לביטוח',
  ],
  images: [
    { url: '/images/plumber-atlit-hero.jpg', width: 1200, height: 630, alt: 'איתור נזילות בעתלית' },
  ],
  priceRange: '₪₪₪',
};

const cityInfo: CityInfo = {
  id: 'atlit',
  name: 'עתלית',
  nameInEnglish: 'Atlit',
  region: 'חוף הכרמל',
  description: 'עתלית היא יישוב חופי בחוף הכרמל, עם בתים פרטיים, הרחבות ובנייה קרובה לים שמצריכה אבחון רטיבות זהיר בין נזילה לחדירת מי ים ומי גשם.',
  coordinates: { latitude: 32.688, longitude: 34.940 },
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
                { q: 'איך יודעים אם מדובר בנזילה ולא ברטיבות מהים?', a: 'מצלמה תרמית מראה את דפוס הפיזור של הרטיבות — נזילת צנרת מציגה נקודת מקור ברורה, בעוד רטיבות מהאוויר הימי מתפזרת יותר לאורך הקיר. בדיקה משולבת עם מד לחות נותנת תשובה חד משמעית.' },
                { q: 'האם הבדיקה מתאימה גם לבתים פרטיים עם גינה?', a: 'כן, אנחנו בודקים גם צנרת חיצונית ומערכות השקיה בגינה, שהן מקור נפוץ לנזילות בבתים פרטיים בעתלית.' },
                { q: 'כמה זמן לוקחת בדיקת איתור נזילות?', a: 'בדיקה בסיסית אורכת כ-45-60 דקות, ובדיקה מקיפה עם מצלמה תרמית וגלאי רטיבות כשעה וחצי, בהתאם לגודל הבית.' },
                { q: 'האם אתם מגיעים גם ליישובי הסביבה?', a: 'כן, אנחנו נותנים שירות בעתלית ובכל היישובים הסמוכים — עין כרמל, מגדים, מעגן מיכאל, ניר עציון וכפר סיטרין.' },
              ];

export default function AtlitLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בעתלית | מצלמה תרמית | ללא הרס מיותר',
    description: 'חשד לנזילה בעתלית ובחוף הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא שבירת קירות מיותרת. ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בעתלית',
      'איתור נזילה בעתלית',
      'מאתר נזילות עתלית',
      'בדיקת נזילות עתלית',
      'מצלמה תרמית עתלית',
      'איתור רטיבות בעתלית',
      'נזילה בקיר עתלית',
      'חברה לאיתור נזילות בחוף הכרמל',
    ],
    openGraph: {
      title: 'איתור נזילות בעתלית | מצלמה תרמית | ללא הרס מיותר',
      description: 'חשד לנזילה בעתלית ובחוף הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא שבירת קירות מיותרת.',
      url: 'https://ashaf-d.com/leak-detection/service-areas/atlit',
      images: [{ url: '/images/plumber-atlit-hero.jpg', alt: 'איתור נזילות בעתלית' }],
    },
    other: { canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/atlit' },
    schema: createServiceSchema(serviceInfo, cityInfo),
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בעתלית',
    subtitle: 'המומחים לאיתור נזילה בחוף הכרמל',
    description: 'בתים פרטיים קרובים לים, הרחבות עם צנרת חדשה ובנייה ותיקה במרכז היישוב — בעתלית צריך לדעת להבדיל בין נזילת צנרת אמיתית לבין חדירת רטיבות מהאוויר הימי. מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא הרס מיותר.',
  };

  const heroData = {
    title: 'איתור נזילות בעתלית',
    subtitle: 'בדיקה מקצועית ללא הרס מיותר',
    description: 'שירות מקצועי לאיתור נזילות בעתלית ובחוף הכרמל, עם דגש על אבחון מדויק בין נזילת מים לחדירת רטיבות מהים. ניסיון עשיר מאז 2018, הגעה מהירה 24/7.',
    mainImage: { src: '/images/plumber-atlit-hero.jpg', alt: 'איתור נזילות מקצועי בעתלית' },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'איתור נזילות בעתלית', href: '/leak-detection/service-areas/atlit' },
    ],
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בעתלית',
    subtitle: 'אבחון מדויק לבתים קרובים לים',
    description: 'צוות המומחים שלנו מכיר את האתגרים הייחודיים של בנייה קרובה לחוף — מליחות באוויר, קורוזיה מואצת בצנרת מתכת וחדירת מי גשם דרך קירות חיצוניים. הבדיקה מותאמת לסוג המבנה ולמיקומו ביחס לים.',
    image: { src: '/images/plumber-atlit-expert.jpg', alt: 'מומחה לאיתור נזילות בעתלית' },
    features: serviceInfo.features,
    benefits: serviceInfo.benefits,
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'coastal-guide', label: 'נזילה או רטיבות ים?', href: '#coastal-guide' },
    { id: 'neighborhoods', label: 'שכונות ואזורים', href: '#neighborhoods' },
    { id: 'technology', label: 'טכנולוגיות איתור', href: '#technology' },
    { id: 'insurance', label: 'דוח לביטוח', href: '#insurance' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'maintenance', label: 'מדריך תחזוקה', href: '#maintenance' },
    { id: 'emergency', label: 'שירות חירום', href: '#emergency' },
    { id: 'testimonials', label: 'לקוחות ממליצים', href: '#testimonials' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'contact', label: 'צור קשר', href: '#contact' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'איתי מ.', rating: 5, text: 'הבית שלנו קרוב לים ולא היינו בטוחים אם זו נזילה או פשוט לחות מהים. הגיעו עם מצלמה תרמית והראו בדיוק מאיפה זה מגיע. חסכו לנו שבירה מיותרת בקיר.', location: 'סמוך לחוף, עתלית' },
        { name: 'דורית ק.', rating: 5, text: 'נזילה מתחת לריצוף בהרחבה. עבדו נקי ומסודר, נתנו דוח ברור שהעברנו לביטוח. שירות אמין.', location: 'הרחבות עתלית' },
        { name: 'אבי ר.', rating: 5, text: 'כתמי רטיבות בקיר חיצוני שחזרו כמה פעמים אחרי צביעה. הפעם מצאו את המקור האמיתי במקום לצבוע שוב.', location: 'מרכז עתלית' },
      ]}
    >
      <div className="space-y-16">
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>מתי מזמינים איתור נזילות בעתלית?</h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                עתלית משלבת מרכז יישוב ותיק, הרחבות עם בנייה חדשה יחסית, ובתים פרטיים הסמוכים ממש לחוף. בכל אחד מהמקרים הבדיקה שונה: בבתים הקרובים לים חשוב להבדיל בין נזילת צנרת לבין רטיבות שמקורה באוויר הימי הלח ובמי גשם שחודרים דרך סדקים בקירות חיצוניים. בהרחבות, לרוב מדובר בנזילות נקודתיות בצנרת חדשה יחסית — לפעמים כתוצאה מעבודות שיפוץ או הרחבה שפגעו בקו מים.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                אנחנו מגיעים עם מצלמה תרמית וציוד אקוסטי, בודקים את הסימנים בפועל — כתמי רטיבות, ריח עובש, ירידה בלחץ המים או עלייה בחשבון — וממפים את מקור הבעיה לפני שממליצים על כל עבודת פתיחה או תיקון.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { icon: '🏖️', title: 'התמחות בבנייה חופית', description: 'ניסיון בהבדלה בין נזילה לרטיבות ים בבתים קרובים לחוף' },
                { icon: '🔍', title: 'איתור ללא הרס', description: 'מצלמה תרמית וציוד אקוסטי לפני כל פתיחה של קיר או ריצוף' },
                { icon: '📋', title: 'דוח ברור', description: 'מסמך ממצאים שמתאים גם להגשה לחברת הביטוח' },
              ].map((f, i) => (
                <div key={i} className="bg-blue-50 rounded-xl p-6">
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-600">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AnimatedSection>
          <section id="coastal-guide" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>נזילת צנרת או רטיבות מהים? איך מבדילים</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים לנזילת צנרת</h3>
                  <ul className="space-y-3">
                    {[
                      'כתם רטיבות שמתפשט בהדרגה מנקודה אחת',
                      'עלייה בחשבון המים ללא הסבר אחר',
                      'ירידה בלחץ המים בברזים',
                      'רטיבות שממשיכה גם בימים ללא גשם',
                    ].map((s, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים לרטיבות מהאוויר הימי</h3>
                  <ul className="space-y-3">
                    {[
                      'רטיבות שמופיעה בעיקר בקירות פונים לים',
                      'החמרה בעונות עם רוחות ים חזקות',
                      'קילופי צבע וקורוזיה בברזלים חיצוניים',
                      'ללא שינוי בחשבון המים',
                    ].map((s, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-6 text-gray-700 leading-relaxed">
                לפעמים שני הגורמים פועלים יחד, וזה בדיוק המקום שבו מצלמה תרמית עוזרת: היא מראה את דפוס הרטיבות בזמן אמת ומאפשרת להבדיל בין מקור נקודתי (צנרת) למקור מפוזר לאורך קיר שלם (חדירת רטיבות מהסביבה).
              </p>
            </div>
          </section>
        </AnimatedSection>

        <section id="neighborhoods" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>שירות בכל אזורי עתלית והסביבה</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { area: 'מרכז ועתלית הישנה', neighborhoods: ['מרכז עתלית', 'עתלית הישנה', 'שכונת הגנים'] },
                { area: 'קרוב לחוף ולהרחבות', neighborhoods: ['סמוך לחוף', 'הרחבות עתלית', 'נווה ים'] },
                { area: 'יישובי הסביבה', neighborhoods: ['עין כרמל', 'מגדים', 'מעגן מיכאל', 'ניר עציון', 'כפר סיטרין'] },
              ].map((region, i) => (
                <div key={i} className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{region.area}</h3>
                  <ul className="space-y-2">
                    {region.neighborhoods.map((n, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AnimatedSection>
          <section id="technology" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>הציוד שלנו לאיתור נזילות בעתלית</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: 'מצלמה תרמית', icon: '🎯', description: 'מאתרת הפרשי טמפרטורה בקירות ובריצוף ומסמנת נקודות חשודות ללא כל פגיעה במבנה' },
                  { title: 'ציוד אקוסטי', icon: '🔊', description: 'הקשבה לרעשי זרימת מים בצנרת, יעיל במיוחד לצנרת תת-קרקעית בבתים פרטיים' },
                  { title: 'גלאי רטיבות', icon: '📱', description: 'מדידת רמת לחות בטיח ובבטון, עוזר לאתר גם רטיבות שמקורה בחדירה מבחוץ' },
                ].map((t, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                    <div className="text-4xl mb-4">{t.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{t.title}</h3>
                    <p className="text-gray-600">{t.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <MidPageCTA
            title="חשדתם בנזילה בעתלית או בחוף הכרמל?"
            subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי ואקוסטי · מחיר סופי לפני תחילת עבודה"
          />
        </AnimatedSection>

        <section id="insurance" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>דוח בדיקה שמתאים גם לחברת הביטוח</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  נזקי רטיבות ונזילה בבתים קרובים לים מגיעים לא פעם לתביעת ביטוח. בסיום הבדיקה אתם מקבלים דוח כתוב שכולל את מיקום הנזילה, השיטה שבה אותרה והמלצה לתיקון — מסמך שאפשר לצרף ישירות לתביעה.
                </p>
                <ul className="space-y-3">
                  {[
                    'תיאור מדויק של מיקום ומקור הנזילה',
                    'תיעוד עם תמונות ממצלמה תרמית',
                    'הבחנה בין נזילת צנרת לנזקי מזג אוויר',
                    'המלצה ברורה לגורם התיקון הנדרש',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חשוב לדעת</h3>
                <p className="text-gray-700 mb-4">רוב פוליסות הביטוח למבנה מכסות נזקי נזילה פתאומית, אבל דורשות אבחון מקצועי שמאשר את מקור הנזק ואת המועד המשוער שלו.</p>
                <p className="text-gray-700">לכן מומלץ להזמין איתור נזילות מיד עם גילוי כתם רטיבות — לפני שמתחילים בתיקון עצמאי שעלול לפגוע בתביעה.</p>
              </div>
            </div>
          </div>
        </section>

        <AnimatedSection>
          <section id="pricing" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className={sectionHeaderClasses}>מחירון שקוף לאיתור נזילות בעתלית</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: 'בדיקה בסיסית', price: '1,200 ₪', includes: ['בדיקה ויזואלית', 'גלאי רטיבות', 'דוח ממצאים בסיסי'] },
                  { title: 'בדיקה מקיפה', price: '1,800 ₪', includes: ['מצלמה תרמית', 'בדיקת לחץ מים', 'דוח מפורט עם המלצות'] },
                  { title: 'חבילה מורחבת', price: '2,400 ₪', includes: ['כל הטכנולוגיות', 'בדיקת צנרת חיצונית', 'דוח מקצועי לביטוח'] },
                ].map((p, i) => (
                  <div key={i} className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{p.title}</h3>
                    <p className="text-2xl font-bold text-blue-600 mb-4">{p.price}</p>
                    <ul className="space-y-3">
                      {p.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-sm">* המחירים עשויים להשתנות בהתאם למורכבות העבודה ומיקום הנכס בעתלית ובחוף הכרמל</p>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <section id="maintenance" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>מדריך תחזוקה לבתים קרובים לים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות עונתיות</h3>
                <div className="space-y-4">
                  {[
                    { season: 'חורף', tips: ['בדיקת איטום קירות פונים לים', 'ניקוי מרזבים לפני הגשמים', 'בדיקת סדקים בטיח חיצוני'] },
                    { season: 'קיץ', tips: ['בדיקת צנרת השקיה בגינה', 'ניטור לחות בקירות פונים לים', 'בדיקת מד המים כשאין צריכה'] },
                  ].map((s, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                      <h4 className="text-lg font-bold text-gray-900 mb-3">{s.season}</h4>
                      <ul className="space-y-2">
                        {s.tips.map((tip, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקות מומלצות לבתים פרטיים</h3>
                <ul className="space-y-4">
                  {[
                    { interval: 'חודשי', tasks: ['בדיקת מד מים', 'חיפוש כתמי רטיבות בקירות חיצוניים'] },
                    { interval: 'שנתי', tasks: ['בדיקת איטום גג ומרפסות', 'בדיקת צנרת חיצונית וגינה'] },
                  ].map((c, i) => (
                    <div key={i}>
                      <h4 className="font-bold text-gray-900 mb-2">{c.interval}</h4>
                      <ul className="space-y-2">
                        {c.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <AnimatedSection>
          <section id="emergency" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <h2 className={sectionHeaderClasses}>שירות חירום 24/7 בעתלית וחוף הכרמל</h2>
                  <p className="text-lg text-gray-700 mb-6">
                    נזילה יכולה להתגלות בכל שעה, בין אם מדובר בבית פרטי קרוב לים או בהרחבה חדשה. אנחנו זמינים 24/7 לכל קריאת חירום באזור עתלית ויישובי הסביבה.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">זמן הגעה מהיר</h3>
                        <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בעתלית ובחוף הכרמל</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">זמינות מלאה</h3>
                        <p className="text-gray-600">שירות 24/7 כולל שבתות וחגים</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <a href="tel:+972524516082" className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                      חייגו עכשיו - 052-4516082
                    </a>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">מקרי חירום נפוצים בעתלית</h3>
                    <ul className="space-y-3">
                      {[
                        'נזילה מתחת לריצוף בבית פרטי',
                        'כתם רטיבות מתפשט בקיר חיצוני',
                        'ירידה פתאומית בלחץ המים',
                        'חשד לנזילה בצנרת גינה או השקיה',
                        'רטיבות שמופיעה רק בימי סערה',
                      ].map((emergency, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          {emergency}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        <section id="testimonials" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>לקוחות ממליצים מעתלית וחוף הכרמל</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'איתי מ.', location: 'סמוך לחוף, עתלית', rating: 5, text: 'הגיעו עם מצלמה תרמית והראו בדיוק מאיפה מגיעה הרטיבות. חסכו לנו שבירה מיותרת בקיר.' },
                { name: 'דורית ק.', location: 'הרחבות עתלית', rating: 5, text: 'עבדו נקי ומסודר, נתנו דוח ברור שהעברנו לביטוח. שירות אמין.' },
                { name: 'נעם ב.', location: 'עין כרמל', rating: 5, text: 'הגיעו מהר גם ליישוב מחוץ לעתלית עצמה. מקצועיים ומחיר הוגן.' },
              ].map((t, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <svg key={idx} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{t.text}"</p>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-gray-500">{t.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>שאלות נפוצות - איתור נזילות בעתלית</h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((f, i) => (
                <div key={i} className="border-b border-gray-200 pb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{f.q}</h3>
                  <p className="text-gray-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-32">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 shadow-lg text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">צור קשר - איתור נזילות בעתלית</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">פרטי התקשרות</h3>
                <div className="space-y-3">
                  <p className="flex items-center gap-2">
                    <span>📞</span>
                    <a href="tel:+972524516082" className="hover:text-blue-200">052-4516082</a>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>🕒</span>
                    <span>זמינות: 24/7 כולל שבתות וחגים</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>📍</span>
                    <span>אזור שירות: עתלית וחוף הכרמל</span>
                  </p>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4">חשד לנזילה עכשיו?</h3>
                <p className="text-blue-100 mb-4">
                  אל תחכו שהכתם יתפשט. התקשרו עכשיו ונגיע בחצי שעה-שעה עם ציוד תרמי ואקוסטי לאבחון מדויק.
                </p>
                <a href="tel:+972524516082" className="inline-block bg-white text-blue-800 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                  התקשרו עכשיו
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* תוכן מקומי */}
      <section id="atlit-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בעתלית: מה מיוחד ביישוב</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            עתלית היא יישוב חוף מדרום לחיפה. רוב הבתים בו צמודי קרקע, ותיקים לצד שכונות חדשות. הקרבה לים והבתים הפרטיים קובעים איפה מחפשים:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">אוויר ים</h3>
              <p className="text-gray-700 leading-relaxed">
                האוויר הלח והמלוח מאיץ חלודה בברזים חיצוניים, בצנרת חשופה ובחיבורים שעל הגג. בחורף הרוח דוחפת גשם אל הקירות, ולכן חלק מהרטיבות בבתים כאן היא{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link>, ולא נזילה מהצנרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">קו המים בחצר</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית פרטי, נזילה בקו הראשי שבחצר נבלעת באדמה החולית ולא משאירה סימן. הדרך לגלות אותה היא המונה: אם הוא זז כשהכול סגור, צריך{' '}<Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילה בחצר</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ב<Link href="/leak-detection/service-areas/tirat-carmel" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">טירת הכרמל</Link>, ב<Link href="/leak-detection/service-areas/haifa" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חיפה</Link> וב<Link href="/leak-detection/service-areas/caesarea" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">קיסריה</Link>.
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
