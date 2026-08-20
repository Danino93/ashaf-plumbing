"use client";

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

const AnimatedCard = ({ children, index = 0 }: { children: ReactNode; index?: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בטירת הכרמל באמצעות מצלמה תרמית וציוד אקוסטי מתקדם. 15+ שנות ניסיון, הגעה מהירה 24/7.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בטירת הכרמל עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית מתקדמת',
    'ציוד אקוסטי לגילוי נזילות',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה תוך 30 דקות',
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

export default function TiratCarmelLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בטירת הכרמל | מצלמה תרמית | 24/7',
    description: 'חשד לנזילה בטירת הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא הרס מיותר. ✓ הגעה תוך 30 דקות ✓ שירות 24/7 ✓ דוח ברור. 052-4516082',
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
    description: 'שירות איתור נזילות בטירת הכרמל והסביבה עם מצלמה תרמית וציוד אקוסטי, מותאם לשילוב הייחודי של קרבה לים ולמורדות הכרמל. 15+ שנות ניסיון, שירות 24/7.',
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
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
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
          subtitle="מגיעים תוך 30 דקות · ציוד תרמי ואקוסטי · מחיר סופי לפני תחילת עבודה"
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
                { title: 'בדיקה בסיסית', price: 'החל מ-350 ₪', includes: ['בדיקה ויזואלית', 'גלאי רטיבות', 'דוח ממצאים בסיסי'] },
                { title: 'בדיקה מקיפה', price: 'החל מ-550 ₪', includes: ['מצלמה תרמית', 'בדיקת לחץ מים', 'דוח מפורט עם המלצות'] },
                { title: 'חבילה מורחבת', price: 'החל מ-750 ₪', includes: ['כל הטכנולוגיות', 'בדיקת תשתיות מקיפה', 'דוח מקצועי מלא'] },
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

        <section id="faq" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>שאלות נפוצות - איתור נזילות בטירת הכרמל</h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              {[
                { q: 'איך מבדילים בין נזילה ללחות ים בבניין קרוב לחוף?', a: 'מצלמה תרמית מראה את דפוס הרטיבות. נזילת צנרת מציגה נקודת מקור ברורה, ואילו לחות מהאוויר הימי מתפזרת בצורה אחידה יותר לאורך הקיר הפונה לים.' },
                { q: 'הבניין שלנו על מדרון ליד הכרמל, האם זה משנה את הבדיקה?', a: 'כן, בבניינים על מדרון אנחנו בודקים גם את קירות התמך ואת מערכת הניקוז החיצונית, כדי לא לבלבל בין רטיבות שמקורה בקרקע לנזילת צנרת אמיתית.' },
                { q: 'מי אחראי על נזילה בצנרת ראשית בבניין משותף?', a: 'זה תלוי בתקנון הבית, אבל הדוח שלנו נותן תמונה עובדתית וברורה על מיקום הבעיה, מה שעוזר לוועד הבית להחליט בצורה מושכלת.' },
                { q: 'האם אתם נותנים שירות גם בגלי כרמל ובאזור התעשייה?', a: 'כן, אנחנו נותנים שירות בכל שכונות טירת הכרמל — מהמרכז הוותיק ועד גלי כרמל, שכונת החותרים ואזור התעשייה.' },
              ].map((f, i) => (
                <div key={i} className="border-b border-gray-200 pb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{f.q}</h3>
                  <p className="text-gray-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
