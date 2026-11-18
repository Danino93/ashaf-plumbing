"use client";

import React, { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

const AnimatedCard = ({ children, index = 0 }: { children: ReactNode; index?: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.92 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בטירת הכרמל באמצעות מצלמה תרמית וציוד אקוסטי מתקדם. ניסיון עשיר מאז 2018, הגעה מהירה 24/7.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בטירת הכרמל עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית מתקדמת',
    'ציוד אקוסטי לגילוי נזילות',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה בחצי שעה-שעה',
  ],
  benefits: [
    'איתור מדויק ללא הרס',
    'מניעת נזקי רטיבות ועובש',
    'חיסכון בעלויות תיקון',
    'דוח ממצאים ברור',
  ],
  images: [
    { url: '/images/plumber-tirat-carmel-hero.jpg', width: 1200, height: 630, alt: 'איתור נזילות בטירת הכרמל' },
  ],
  priceRange: '₪₪₪',
};

const cityInfo: CityInfo = {
  id: 'tirat-carmel',
  name: 'טירת הכרמל',
  nameInEnglish: 'Tirat Carmel',
  region: 'חוף הכרמל',
  description: 'טירת הכרמל משלבת בנייה ותיקה, פרויקטים חדשים וקרבה גם לים וגם למורדות הכרמל, מה שמצריך אבחון מדויק בין נזילה, לחות ים וחדירת רטיבות מהמדרון.',
  coordinates: { latitude: 32.761, longitude: 34.971 },
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
                { q: 'איך מבדילים בין נזילה ללחות ים בבניין קרוב לחוף?', a: 'מצלמה תרמית מראה את דפוס הרטיבות. נזילת צנרת מציגה נקודת מקור ברורה, ואילו לחות מהאוויר הימי מתפזרת בצורה אחידה יותר לאורך הקיר הפונה לים.' },
                { q: 'הבניין שלנו על מדרון ליד הכרמל, האם זה משנה את הבדיקה?', a: 'כן, בבניינים על מדרון אנחנו בודקים גם את קירות התמך ואת מערכת הניקוז החיצונית, כדי לא לבלבל בין רטיבות שמקורה בקרקע לנזילת צנרת אמיתית.' },
                { q: 'מי אחראי על נזילה בצנרת ראשית בבניין משותף?', a: 'זה תלוי בתקנון הבית, אבל הדוח שלנו נותן תמונה עובדתית וברורה על מיקום הבעיה, מה שעוזר לוועד הבית להחליט בצורה מושכלת.' },
                { q: 'האם אתם נותנים שירות גם בגלי כרמל ובאזור התעשייה?', a: 'כן, אנחנו נותנים שירות בכל שכונות טירת הכרמל — מהמרכז הוותיק ועד גלי כרמל, שכונת החותרים ואזור התעשייה.' },
              ];

export default function TiratCarmelLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בטירת הכרמל | מצלמה תרמית | 24/7',
    description: 'חשד לנזילה בטירת הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא הרס מיותר. ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7 ✓ דוח ברור. 052-4516082',
    keywords: [
      'איתור נזילות בטירת הכרמל',
      'איתור נזילה בטירת הכרמל',
      'מאתר נזילות טירת הכרמל',
      'בדיקת נזילות טירת הכרמל',
      'מצלמה תרמית טירת הכרמל',
      'איתור רטיבות בטירת הכרמל',
      'נזילה בקיר טירת כרמל',
      'חברה לאיתור נזילות בחוף הכרמל',
    ],
    openGraph: {
      title: 'איתור נזילות בטירת הכרמל | מצלמה תרמית | 24/7',
      description: 'חשד לנזילה בטירת הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא הרס מיותר.',
      url: 'https://ashaf-d.com/leak-detection/service-areas/tirat-carmel',
      images: [{ url: '/images/plumber-tirat-carmel-hero.jpg', alt: 'איתור נזילות בטירת הכרמל' }],
    },
    other: { canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/tirat-carmel' },
    schema: createServiceSchema(serviceInfo, cityInfo),
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בטירת הכרמל',
    subtitle: 'המומחים לאיתור נזילה בין הים לכרמל',
    description: 'טירת הכרמל יושבת בין קו החוף לרגלי הכרמל — בניינים ותיקים במרכז העיר, בנייה חדשה בגלי כרמל, וקרבה כפולה שמייצרת גם לחות ים וגם רטיבות מהמדרון. מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, לא מאתרים — לא משלמים.',
  };

  const heroData = {
    title: 'איתור נזילות בטירת הכרמל',
    subtitle: 'בדיקה מקצועית ללא הרס מיותר',
    description: 'שירות איתור נזילות בטירת הכרמל והסביבה עם מצלמה תרמית וציוד אקוסטי, מותאם לשילוב הייחודי של קרבה לים ולמורדות הכרמל. ניסיון עשיר מאז 2018, שירות 24/7.',
    mainImage: { src: '/images/plumber-tirat-carmel-hero.jpg', alt: 'איתור נזילות מקצועי בטירת הכרמל' },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'איתור נזילות בטירת הכרמל', href: '/leak-detection/service-areas/tirat-carmel' },
    ],
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בטירת הכרמל',
    subtitle: 'אבחון מדויק בין ים לכרמל',
    description: 'הצוות שלנו מכיר את שני הפרופילים של העיר: הבניינים הוותיקים במרכז עם צנרת ישנה, והשכונות החדשות בגלי כרמל ובאזור התעשייה. הבדיקה תמיד מתחילה בהבחנה בין נזילת צנרת אמיתית לבין רטיבות שמקורה בסביבה.',
    image: { src: '/images/plumber-tirat-carmel-expert.jpg', alt: 'מומחה לאיתור נזילות בטירת הכרמל' },
    features: serviceInfo.features,
    benefits: serviceInfo.benefits,
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'dual-challenge', label: 'ים וכרמל', href: '#dual-challenge' },
    { id: 'neighborhoods', label: 'שכונות ואזורים', href: '#neighborhoods' },
    { id: 'apartments', label: 'בתים משותפים', href: '#apartments' },
    { id: 'technology', label: 'טכנולוגיות איתור', href: '#technology' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'water-saving', label: 'חיסכון במים', href: '#water-saving' },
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
        { name: 'שירה א.', rating: 5, text: 'גרים במרכז טירת הכרמל בבניין ותיק, וכתם רטיבות חזר כמה פעמים אחרי צביעה. הפעם מצאו את הצנרת הישנה שהייתה הבעיה האמיתית, לא רק סימפטום.', location: 'מרכז טירת הכרמל' },
        { name: 'יובל כ.', rating: 5, text: 'בדירה חדשה בגלי כרמל היה חשד לנזילה מתחת לריצוף. הגיעו עם מצלמה תרמית, בדקו הכל בזהירות ומצאו נקודה קטנה בלי לפרק את כל הריצוף.', location: 'גלי כרמל' },
        { name: 'משה ט.', rating: 5, text: 'עבודה מסודרת בבניין משותף עם נזילה בצנרת ראשית. נתנו דוח ברור שעזר לוועד הבית להחליט מי מטפל בתיקון.', location: 'שכונת החותרים, טירת הכרמל' },
      ]}
    >
      <div className="space-y-16">
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>איתור נזילות מקצועי בטירת הכרמל</h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                טירת הכרמל בנויה על הרצועה שבין החוף למורדות הכרמל, ולכן הבעיות שאנחנו פוגשים בעיר מגוונות במיוחד. במרכז העיר הוותיק יש צנרת ישנה ובניינים משותפים עם היסטוריית תיקונים, בשכונת גלי כרמל ובבנייה החדשה עיקר האתגר הוא נזילות נקודתיות בצנרת חדשה, ובקרבת החוף מתווספת גם לחות מהאוויר הימי שצריך להבדיל אותה מנזילה אמיתית.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                אנחנו מגיעים עם מצלמה תרמית וציוד אקוסטי, ומתאימים את הבדיקה למיקום הבניין ולגילו — כדי לתת אבחנה ברורה לפני כל עבודת פתיחה או תיקון.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { icon: '🌊', title: 'התמחות בבנייה חופית', description: 'הבחנה בין נזילה ללחות ים בבניינים קרובים לחוף' },
                { icon: '⛰️', title: 'התמחות במורדות הכרמל', description: 'בדיקה מותאמת לבניינים על המדרון ולקירות תמך' },
                { icon: '🔍', title: 'איתור ללא הרס', description: 'מצלמה תרמית וציוד אקוסטי לפני כל פתיחה' },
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

        <section id="dual-challenge" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>עיר בין שני עולמות: ים וכרמל</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'קרוב לחוף',
                  issues: [
                    'לחות מהאוויר הימי בקירות פונים לים',
                    'קורוזיה מואצת בצנרת מתכת ישנה',
                    'חדירת מי גשם בבניינים ותיקים ליד החוף',
                    'הבחנה בין נזילה לרטיבות עונתית',
                  ],
                },
                {
                  title: 'קרוב למורדות הכרמל',
                  issues: [
                    'רטיבות בקירות תמך ובדירות גן',
                    'צנרת ניקוז חיצונית שנחסמת מעפר',
                    'נזילות שמוסוות כחדירת רטיבות מהקרקע',
                    'צורך בבדיקה נפרדת לכל קומה בבניין מדורג',
                  ],
                },
              ].map((section, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.issues.map((issue, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="neighborhoods" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>שירות בכל שכונות טירת הכרמל</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { area: 'מרכז העיר', neighborhoods: ['מרכז טירת הכרמל', 'רחוב הרצל'] },
                { area: 'קרוב לחוף', neighborhoods: ['גלי כרמל', 'סמוך לחוף הכרמל'] },
                { area: 'דרום ותעשייה', neighborhoods: ['שכונת החותרים', 'אזור התעשייה'] },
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

        <MidPageCTA
          title="חשדתם בנזילה בטירת הכרמל?"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי ואקוסטי · מחיר סופי לפני תחילת עבודה"
        />

        <section id="apartments" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>מרכז מידע לבתים משותפים בטירת הכרמל</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <AnimatedCard index={0}>
                <div className="bg-white rounded-xl p-6 shadow-md h-full">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">מתי הבעיה משותפת?</h3>
                  <ul className="space-y-3">
                    {[
                      'נזילה בצנרת ראשית שעוברת דרך כמה דירות',
                      'רטיבות בקיר משותף בין דירות סמוכות',
                      'בעיה בגג המשותף או בקולט הביוב הראשי',
                      'נזילה שמקורה בדירה אחת ומשפיעה על השכנה',
                    ].map((s, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-purple-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedCard>
              <AnimatedCard index={1}>
                <div className="bg-white rounded-xl p-6 shadow-md h-full">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">איך הבדיקה עוזרת לוועד הבית</h3>
                  <ul className="space-y-3">
                    {[
                      'דוח ניטרלי שמראה מי אחראי לנזילה',
                      'מניעת ויכוחים בין דיירים על מקור הבעיה',
                      'תיעוד שאפשר לצרף להצעת מחיר לתיקון',
                      'המלצה האם מדובר בתחזוקה משותפת או פרטית',
                    ].map((s, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-purple-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedCard>
            </div>
          </div>
        </section>

        <section id="technology" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>הציוד שלנו לאיתור נזילות בטירת הכרמל</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'מצלמה תרמית', icon: '🎯', description: 'מאתרת נזילות סמויות בקירות וברצפות ללא כל פגיעה במבנה' },
                { title: 'ציוד אקוסטי', icon: '🔊', description: 'הקשבה לרעשי זרימת מים, יעיל לצנרת תת-קרקעית ולגינות' },
                { title: 'גז עוקב', icon: '💨', description: 'שיטה יעילה במיוחד לאיתור נזילות בצנרת מתחת לריצוף' },
              ].map((t, i) => (
                <AnimatedCard key={i} index={i}>
                  <div className="bg-white rounded-xl p-6 shadow-md h-full">
                    <div className="text-4xl mb-4">{t.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{t.title}</h3>
                    <p className="text-gray-600">{t.description}</p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>מחירון שקוף לאיתור נזילות בטירת הכרמל</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'בדיקה בסיסית', price: '1,200 ₪', includes: ['בדיקה ויזואלית', 'גלאי רטיבות', 'דוח ממצאים בסיסי'] },
                { title: 'בדיקה מקיפה', price: '1,800 ₪', includes: ['מצלמה תרמית', 'בדיקת לחץ מים', 'דוח מפורט עם המלצות'] },
                { title: 'חבילה מורחבת', price: '2,400 ₪', includes: ['כל הטכנולוגיות', 'בדיקת תשתיות מקיפה', 'דוח מקצועי מלא'] },
              ].map((p, i) => (
                <AnimatedCard key={i} index={i}>
                  <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md h-full">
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
                </AnimatedCard>
              ))}
            </div>
            <div className="mt-8 p-4 bg-gray-50 rounded-xl">
              <p className="text-gray-600 text-sm">* המחירים עשויים להשתנות בהתאם למורכבות העבודה ומיקום הנכס בטירת הכרמל</p>
            </div>
          </div>
        </section>

        <section id="water-saving" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>למה כדאי לאתר נזילה מוקדם</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חיסכון במים ובכסף</h3>
                <div className="space-y-4">
                  {[
                    { title: 'בזבוז מים שקט', content: 'נזילה קטנה ומתמשכת יכולה לבזבז מאות ליטרים בשבוע מבלי שרואים כתם רטיבות' },
                    { title: 'עלייה בחשבון המים', content: 'עלייה חריגה בחשבון היא לרוב הסימן הראשון, עוד לפני שרואים נזק ויזואלי' },
                    { title: 'מניעת נזק מתפתח', content: 'איתור מוקדם חוסך תיקוני צבע, טיח וריצוף בהמשך' },
                  ].map((tip, i) => (
                    <div key={i} className="border-b pb-3 last:border-0">
                      <h4 className="font-bold text-gray-900 mb-1">{tip.title}</h4>
                      <p className="text-gray-600 text-sm">{tip.content}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקה עצמית פשוטה</h3>
                <ul className="space-y-3">
                  {[
                    'בדקו את מד המים בערב ובבוקר בלי לפתוח ברז בלילה',
                    'עקבו אחרי חשבון המים מול תקופות מקבילות',
                    'בדקו כתמים סביב חדרים רטובים ומרפסות שירות',
                    'שימו לב לריח עובש גם ללא כתם נראה לעין',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="emergency" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className={sectionHeaderClasses}>שירות חירום 24/7 בטירת הכרמל</h2>
                <p className="text-lg text-gray-700 mb-6">
                  בין אם מדובר בבניין ותיק במרכז העיר או בדירה חדשה בגלי כרמל, נזילת מים לא בוחרת שעה. אנחנו זמינים 24/7 לכל קריאת חירום.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">זמן הגעה מהיר</h3>
                      <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בטירת הכרמל</p>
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
                  <h3 className="text-xl font-bold text-gray-900 mb-4">מקרי חירום נפוצים בטירת הכרמל</h3>
                  <ul className="space-y-3">
                    {[
                      'נזילה בצנרת ראשית בבניין משותף',
                      'כתם רטיבות שחוזר אחרי כל צביעה',
                      'חשד לנזילה מתחת לריצוף בדירה חדשה',
                      'ירידה פתאומית בלחץ המים',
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

        <section id="testimonials" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>לקוחות ממליצים מטירת הכרמל</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'שירה א.', location: 'מרכז טירת הכרמל', text: 'מצאו את הצנרת הישנה שהייתה הבעיה האמיתית, לא רק סימפטום.' },
                { name: 'יובל כ.', location: 'גלי כרמל', text: 'בדקו הכל בזהירות ומצאו נקודה קטנה בלי לפרק את כל הריצוף.' },
                { name: 'משה ט.', location: 'שכונת החותרים', text: 'נתנו דוח ברור שעזר לוועד הבית להחליט מי מטפל בתיקון.' },
              ].map((t, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    {Array.from({ length: 5 }).map((_, idx) => (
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
            <h2 className={sectionHeaderClasses}>שאלות נפוצות - איתור נזילות בטירת הכרמל</h2>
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
            <h2 className="text-3xl font-bold mb-6 text-center">צור קשר - איתור נזילות בטירת הכרמל</h2>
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
                    <span>אזור שירות: טירת הכרמל והסביבה</span>
                  </p>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4">חשד לנזילה עכשיו?</h3>
                <p className="text-blue-100 mb-4">
                  במרכז העיר, בגלי כרמל או בכל שכונה אחרת — התקשרו עכשיו ונגיע בחצי שעה-שעה עם ציוד תרמי ואקוסטי.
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
      <section id="tirat-carmel-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בטירת הכרמל: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            טירת הכרמל יושבת בין רכס הכרמל לים, מדרום לחיפה. לצד שיכונים ותיקים מהשנים הראשונות של העיר נבנו בה שכונות חדשות, ובכל אחת מהן מחפשים במקום אחר:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שיכונים ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים הצנרת ישנה, וחלק ממנה משותף לכל הבניין. נזילה בדירה אחת מגיעה לא פעם לתקרה של השכן מלמטה, וצריך לקבוע אם המקור בדירה, בצנרת המשותפת או באיטום. כשיש מחלוקת, מתעדים את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבנייה החדשה הצנרת עצמה בדרך כלל תקינה, והבעיות מתרכזות בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link>, ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובאיטום המרפסות.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">רוח ולחות מהים</h3>
              <p className="text-gray-700 leading-relaxed">
                הרוח המערבית מהים מביאה לחות, ובחורף גם גשם שמכה בחזיתות. לא כל כתם רטיבות הוא נזילה מהצנרת, ולכן לפני שפותחים קיר כדאי{' '}<Link href="/leak-detection/moisture" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">לאתר את מקור הרטיבות</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ב<Link href="/leak-detection/service-areas/haifa" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חיפה</Link>, ב<Link href="/leak-detection/service-areas/nesher" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נשר</Link> וב<Link href="/leak-detection/service-areas/atlit" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">עתלית</Link>.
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
