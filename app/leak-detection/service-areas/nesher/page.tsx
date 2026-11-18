"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

const fadeInUp = {
  initial: { opacity: 1, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerChildren = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בנשר ובמדרונות הכרמל באמצעות מצלמה תרמית וציוד אקוסטי מתקדם. ניסיון עשיר מאז 2018, הגעה מהירה 24/7.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בנשר עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית FLIR מתקדמת',
    'ציוד אקוסטי לגילוי נזילות',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה בחצי שעה-שעה',
  ],
  benefits: [
    'איתור מדויק ללא הרס',
    'מניעת נזקי רטיבות בדירות גן ובמרתפים',
    'חיסכון בעלויות תיקון',
    'דוח ממצאים ברור',
  ],
  images: [
    { url: '/images/plumber-nesher-hero.jpg', width: 1200, height: 630, alt: 'איתור נזילות בנשר' },
    { url: '/images/plumber-nesher-team.jpg', width: 800, height: 600, alt: 'צוות איתור נזילות בנשר' },
  ],
  priceRange: '₪₪₪',
};

const cityInfo: CityInfo = {
  id: 'nesher',
  name: 'נשר',
  nameInEnglish: 'Nesher',
  region: 'חיפה',
  description: 'נשר ממוקמת על רכס הכרמל בסמוך לחיפה, עם שילוב של בנייה ותיקה, בנייה מדורגת על מדרונות ושכונות חדשות סביב אזור הטכניון.',
  coordinates: { latitude: 32.765, longitude: 35.049 },
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
                { q: 'איך יודעים אם הרטיבות בדירת הגן היא נזילה או לחות מהקרקע?', a: 'מצלמה תרמית מראה אם הרטיבות מגיעה מנקודה ספציפית (סימן לנזילת צנרת) או מפוזרת לאורך הקיר הפונה למדרון (סימן לחדירת רטיבות מהקרקע). לעיתים בודקים גם את מערכת הניקוז החיצונית.' },
                { q: 'הבניין שלנו ותיק, האם אפשר לבדוק בלי לפרק ריצוף?', a: 'כן, ברוב המקרים מספיקה בדיקה עם מצלמה תרמית וציוד אקוסטי. במקרים של צנרת ביוב אנחנו יכולים להשתמש במצלמת סיב אופטי לבדיקה פנימית ללא פירוק.' },
                { q: 'מי משלם על בדיקת נזילה בצנרת משותפת?', a: 'זו שאלה שתלויה בתקנון הבית המשותף, אבל אנחנו נותנים דוח ברור וניטרלי שמראה איפה בדיוק הבעיה, וזה עוזר לוועד הבית לקבל החלטה מושכלת.' },
                { q: 'האם אתם מגיעים גם לאזור הטכניון והשכונות החדשות?', a: 'כן, אנחנו נותנים שירות בכל שכונות נשר — מהמרכז והמורדות ועד השכונות החדשות סביב הטכניון.' },
              ];

export default function NesherLeakDetectionPage() {
  const seoData = {
    title: 'איתור נזילות בנשר | מצלמה תרמית | ללא הרס',
    description: 'נזילה בנשר או ברכס הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, כולל התמחות בבנייה מדורגת על מדרון. ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בנשר',
      'איתור נזילה בנשר',
      'מאתר נזילות נשר',
      'בדיקת נזילות נשר',
      'מצלמה תרמית נשר',
      'איתור רטיבות בנשר',
      'נזילה בקיר נשר',
      'איתור נזילות רכס הכרמל',
    ],
    openGraph: {
      title: 'איתור נזילות בנשר | מצלמה תרמית | ללא הרס',
      description: 'נזילה בנשר או ברכס הכרמל? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, כולל התמחות בבנייה מדורגת על מדרון.',
      url: 'https://ashaf-d.com/leak-detection/service-areas/nesher',
      images: [{ url: '/images/plumber-nesher-hero.jpg', alt: 'איתור נזילות בנשר' }],
    },
    other: { canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/nesher' },
    schema: createServiceSchema(serviceInfo, cityInfo),
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בנשר',
    subtitle: 'המומחים לאיתור נזילה על רכס הכרמל',
    description: 'נשר בנויה על מדרגות הכרמל — דירות גן שקולטות רטיבות מהמדרון, בניינים ותיקים ברמות יצחק ובתל חנן עם צנרת ישנה, ושכונות חדשות סביב הטכניון. מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, בלי לשבור לפני שיודעים איפה.',
  };

  const heroData = {
    title: 'איתור נזילות בנשר',
    subtitle: 'בדיקה מקצועית ללא הרס מיותר',
    description: 'שירות איתור נזילות בנשר והסביבה עם מצלמה תרמית וציוד אקוסטי, מותאם לבנייה המדורגת על מורדות הכרמל. ניסיון עשיר מאז 2018, שירות 24/7.',
    mainImage: { src: '/images/plumber-nesher-hero.jpg', alt: 'איתור נזילות מקצועי בנשר' },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'איתור נזילות בנשר', href: '/leak-detection/service-areas/nesher' },
    ],
  };

  const expertData = {
    title: 'מאתר נזילות מומחה בנשר',
    subtitle: 'ניסיון בבנייה מדורגת על מדרון',
    description: 'העיר בנויה בטרסות על מורד הכרמל, כך שלדירות גן ולקומות תחתונות יש חשיפה מיוחדת לרטיבות שחודרת מהקרקע ומקירות תמך. אנחנו בודקים לפי מיקום הדירה במדרון ולפי גיל הבניין.',
    image: { src: '/images/plumber-nesher-team.jpg', alt: 'מומחה לאיתור נזילות בנשר' },
    features: serviceInfo.features,
    benefits: serviceInfo.benefits,
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'slope-guide', label: 'בנייה על מדרון', href: '#slope-guide' },
    { id: 'neighborhoods', label: 'שכונות ואזורים', href: '#neighborhoods' },
    { id: 'technology', label: 'טכנולוגיות איתור', href: '#technology' },
    { id: 'business', label: 'ועדי בית ועסקים', href: '#business' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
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
        { name: 'רועי ש.', rating: 5, text: 'דירת גן ברמות יצחק עם רטיבות בקיר שממנו קשה היה להבין אם זה מהמדרון או מצנרת. עם המצלמה התרמית מצאו תוך זמן קצר שזו נזילה אמיתית, לא לחות מהקרקע.', location: 'רמות יצחק, נשר' },
        { name: 'לימור ד.', rating: 5, text: 'בניין ותיק בתל חנן עם צנרת ישנה. עשו בדיקה מסודרת בכל הקומות ואיתרו בדיוק את הקומה עם הנזילה, בלי לפרק בכל מקום.', location: 'תל חנן, נשר' },
        { name: 'עומר פ.', rating: 5, text: 'עברנו לדירה חדשה באזור הטכניון וגילינו כתם על התקרה. הגיעו מהר, בדקו והתברר שזו בעיה בצנרת של השכן מלמעלה. חסכו לנו הרבה כאב ראש.', location: 'אזור הטכניון, נשר' },
      ]}
    >
      <div className="space-y-16">
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>איתור נזילות מקצועי בנשר</h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                נשר בנויה בטרסות על מורדות הר הכרמל, כשכל שכונה יושבת בגובה אחר. המשמעות המעשית: לדירות הגן ולקומות הנמוכות בבניינים המדורגים יש חשיפה מיוחדת לרטיבות שמקורה בקרקע ובקירות התמך שמחזיקים את המדרון, ולא רק בצנרת פנימית. בשכונות הוותיקות כמו תל חנן ורמות יצחק מצטרפת לכך גם צנרת מים ישנה, ואילו בשכונות החדשות סביב אזור הטכניון עיקר האתגר הוא נזילות נקודתיות בבנייה חדשה יחסית.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                הצוות שלנו מגיע עם מצלמה תרמית וציוד אקוסטי ומתאים את שיטת הבדיקה למיקום הדירה במדרון, לגיל הבניין ולסוג הבעיה — כדי לתת תשובה ברורה לפני כל עבודת פתיחה.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { icon: '⛰️', title: 'התמחות בבנייה מדורגת', description: 'ניסיון בדירות גן ובקירות תמך על מורדות הכרמל' },
                { icon: '🔍', title: 'איתור מדויק', description: 'מצלמה תרמית וציוד אקוסטי ללא פגיעה במבנה' },
                { icon: '🏃‍♂️', title: 'הגעה מהירה', description: 'עד 30 דקות לכל שכונה בנשר' },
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

        <motion.section
          id="slope-guide"
          className="scroll-mt-32"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>אתגרי איתור נזילות בבנייה מדורגת</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">דירות גן וקומות תחתונות</h3>
                <ul className="space-y-3">
                  {[
                    'רטיבות בקירות שמחזיקים אדמה מהמדרון',
                    'נזילות מדוד שכנים בקומות עליונות שמתגלות רק למטה',
                    'צנרת ניקוז חיצונית שנחסמת מעפר ועלים',
                    'צורך בהבחנה בין רטיבות קרקע לנזילת צנרת',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">בניינים ותיקים ברמות יצחק ובתל חנן</h3>
                <ul className="space-y-3">
                  {[
                    'צנרת מתכת ישנה עם קורוזיה פנימית',
                    'נזילות בקירות משותפים בין דירות',
                    'בעיות איטום בגגות ובמרפסות שירות',
                    'צנרת ביוב ישנה שדורשת בדיקה בסיב אופטי',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        <section id="neighborhoods" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>שירות בכל שכונות נשר</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { area: 'המזרח והמרכז', neighborhoods: ['מרכז נשר', 'רמות יצחק', 'רמות כהן'] },
                { area: 'דרום ומורדות', neighborhoods: ['גבעת נשר', 'תל חנן', 'בן דור'] },
                { area: 'סביבת הטכניון', neighborhoods: ['אזור הטכניון', 'גבעת עמוס'] },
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

        <motion.section
          id="technology"
          className="scroll-mt-32"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
        >
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>הציוד שלנו לאיתור נזילות בנשר</h2>
            <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'מצלמה תרמית FLIR', icon: '🎯', description: 'איתור הפרשי טמפרטורה בקירות תמך ובקומות תחתונות ללא חפירה' },
                { title: 'ציוד אקוסטי', icon: '🔊', description: 'הקשבה לרעשי זרימה בצנרת ישנה בבניינים ותיקים' },
                { title: 'מצלמת סיב אופטי', icon: '📹', description: 'בדיקת צנרת ביוב פנימית ללא פירוק ריצוף' },
              ].map((t, i) => (
                <motion.div key={i} variants={fadeInUp} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="text-4xl mb-4">{t.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t.title}</h3>
                  <p className="text-gray-600">{t.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <MidPageCTA
          title="חשדתם בנזילה בנשר?"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי ואקוסטי · מחיר סופי לפני תחילת עבודה"
        />

        <section id="business" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>מידע לוועדי בית ולעסקים באזור נשר</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">ועדי בית בבניינים משותפים</h3>
                <ul className="space-y-3">
                  {[
                    'בדיקת מקור נזילה לפני חלוקת עלות תיקון בין דיירים',
                    'איתור נזילות בצנרת ראשית משותפת',
                    'דוח ברור שעוזר בקבלת החלטה בוועד הבית',
                    'תיאום בדיקות בין קומות שונות',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-purple-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">עסקים ומפעלים באזור התעשייה</h3>
                <ul className="space-y-3">
                  {[
                    'בדיקות תקופתיות למתקני מים תעשייתיים',
                    'איתור נזילות במערכות צנרת מסחריות',
                    'זמינות לבדיקות מחוץ לשעות הפעילות',
                    'דוח מקצועי מותאם לצרכי המפעל',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-purple-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>מחירון שקוף לאיתור נזילות בנשר</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'בדיקה בסיסית', price: '1,200 ₪', includes: ['בדיקה ויזואלית', 'גלאי רטיבות', 'דוח ממצאים בסיסי'] },
                { title: 'בדיקה מקיפה', price: '1,800 ₪', includes: ['מצלמה תרמית', 'בדיקת לחץ מים', 'דוח מפורט עם המלצות'] },
                { title: 'חבילה מורחבת', price: '2,400 ₪', includes: ['כל הטכנולוגיות', 'בדיקת צנרת בסיב אופטי', 'דוח מקצועי מלא'] },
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
              <p className="text-gray-600 text-sm">* המחירים עשויים להשתנות בהתאם למורכבות העבודה, גובה הקומה ומיקום הדירה במדרון</p>
            </div>
          </div>
        </section>

        <motion.section
          id="emergency"
          className="scroll-mt-32"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className={sectionHeaderClasses}>שירות חירום 24/7 בנשר</h2>
                <p className="text-lg text-gray-700 mb-6">
                  בבניין ותיק על מדרון או בדירה חדשה סביב הטכניון — נזילה לא מחכה לשעות העבודה. אנחנו זמינים 24/7 לכל קריאת חירום בנשר.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">זמן הגעה מהיר</h3>
                      <p className="text-gray-600">הגעה בחצי שעה-שעה לכל שכונה בנשר</p>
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
                  <h3 className="text-xl font-bold text-gray-900 mb-4">מקרי חירום נפוצים בנשר</h3>
                  <ul className="space-y-3">
                    {[
                      'רטיבות בדירת גן שממשיכה להתפשט',
                      'כתם על התקרה מדוד השכן מלמעלה',
                      'נזילה בצנרת ראשית משותפת',
                      'ירידה פתאומית בלחץ המים בבניין ותיק',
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
        </motion.section>

        <section id="testimonials" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>לקוחות ממליצים מנשר</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'רועי ש.', location: 'רמות יצחק, נשר', text: 'עם המצלמה התרמית מצאו תוך זמן קצר שזו נזילה אמיתית, לא לחות מהמדרון.' },
                { name: 'לימור ד.', location: 'תל חנן, נשר', text: 'בדקו את כל הקומות בבניין הוותיק ואיתרו בדיוק היכן הבעיה, בלי לפרק בכל מקום.' },
                { name: 'עומר פ.', location: 'אזור הטכניון, נשר', text: 'התברר שזו בעיה בצנרת של השכן מלמעלה. חסכו לנו הרבה כאב ראש.' },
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
            <h2 className={sectionHeaderClasses}>שאלות נפוצות - איתור נזילות בנשר</h2>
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
            <h2 className="text-3xl font-bold mb-6 text-center">צור קשר - איתור נזילות בנשר</h2>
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
                    <span>אזור שירות: נשר והסביבה</span>
                  </p>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4">חשד לנזילה עכשיו?</h3>
                <p className="text-blue-100 mb-4">
                  בדירת גן, בבניין ותיק או בשכונה חדשה — התקשרו עכשיו ונגיע בחצי שעה-שעה עם ציוד תרמי ואקוסטי.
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
      <section id="nesher-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בנשר: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            נשר בנויה על המורדות המזרחיים של הכרמל, בין חיפה לקריות. יש בה שכונות ותיקות כמו תל חנן ובן דור, ושכונות חדשות יותר כמו רמות יצחק. שני דברים משפיעים כאן על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בנייה על מדרון</h3>
              <p className="text-gray-700 leading-relaxed">
                בבית או בבניין שבנוי על מדרון, מי הגשם זורמים אל הקיר שצמוד להר ואל הקומות התחתונות. לכן חלק מהרטיבות בנשר היא{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> או{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>, ולא נזילה מהצנרת. האבחנה בין השתיים חוסכת פתיחת קירות מיותרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות ותיקות מול חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים נפוצה צנרת מתכת ישנה בתוך הקירות, שיוצרת{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות</Link>. בשכונות החדשות הנזילה נמצאת לרוב בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> ובאיטום חדרי הרחצה. בבניין רב-קומות, נזילה בדירה אחת מגיעה לא פעם לתקרה של השכן מלמטה.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            נשר קרובה מאוד אלינו: העסק נמצא בקריית אתא. אנחנו נותנים שירות גם ב<Link href="/leak-detection/service-areas/haifa" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חיפה</Link>, ב<Link href="/leak-detection/service-areas/krayot" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">קריות</Link> וב<Link href="/leak-detection/service-areas/tivon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">טבעון</Link>.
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
