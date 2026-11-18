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
  initial: { opacity: 1, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

const staggerChildren = {
  animate: { transition: { staggerChildren: 0.15 } },
};

const fadeInScale = {
  initial: { opacity: 1, scale: 0.92 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { q: 'האם אתם באמת מגיעים לפתח תקווה, או רק לחיפה והצפון?', a: 'כן, אנחנו נותנים שירות איתור נזילות בפריסה ארצית, כולל פתח תקווה וכל אזור גוש דן. יש לנו צוות ייעודי הפועל באזור המרכז, עם אותו ציוד ואותה מדיניות שירות כמו בשאר הארץ.' },
              { q: 'כמה עולה איתור נזילות בפתח תקווה?', a: 'המחיר משתנה בהתאם לסוג הנזילה והטכנולוגיה הנדרשת. אנו מציעים הצעת מחיר מדויקת לאחר הערכה ראשונית, החל מ-350 ₪ לבדיקה בסיסית.' },
              { q: 'כמה זמן לוקח לאתר נזילה במגדל מגורים?', a: 'בדיקה במגדל מגורים אורכת בדרך כלל שעה עד שעתיים, בהתאם למספר הדירות שצריך לבדוק ולמורכבות מיקום הנזילה.' },
              { q: 'האם יש נזק לקירות בזמן האיתור?', a: 'אנו משתמשים בטכנולוגיות לא הרסניות — מצלמה תרמית, ציוד אקוסטי וסיב אופטי — כדי לאתר את הנזילה במדויק לפני כל פתיחה או תיקון.' },
              { q: 'מי אחראי על נזילה בין דירות בבניין משותף?', a: 'זה תלוי בתקנון הבית ובמיקום המדויק של הנזילה, אבל הדוח שלנו נותן תמונה עובדתית וברורה שעוזרת לוועד הבית ולדיירים להחליט בצורה מושכלת.' },
            ];

export default function PetahTikvaLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בפתח תקווה באמצעות מצלמה תרמית, ציוד אקוסטי וגז עוקב. צוות מומחים עם ניסיון עשיר מאז 2018, זמינות 24/7 ומחירים הוגנים.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בפתח תקווה עם מצלמה תרמית וציוד מתקדם',
    features: [
      'איתור נזילות בקירות ללא הרס',
      'זיהוי מדויק של מיקום הנזילה',
      'מדידת רמת הרטיבות בקירות ובריצוף',
      'צילום פנים הצנרת בסיב אופטי',
    ],
    benefits: [
      'חיסכון בזמן ובעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין',
      'אחריות מלאה על העבודה',
    ],
    images: [
      { url: '/images/leak-detection-petah-tikva.jpg', width: 1200, height: 800, alt: 'איתור נזילות בפתח תקווה - אשף האינסטלציה' },
    ],
    priceRange: '₪₪₪',
  };

  const cityInfo: CityInfo = {
    id: 'petah-tikva',
    name: 'פתח תקווה',
    nameInEnglish: 'Petah Tikva',
    region: 'מרכז',
    description: 'פתח תקווה היא עיר גדולה במרכז הארץ, "אם המושבות", עם שילוב של שכונות ותיקות, מגדלי מגורים חדשים ואזור תעשייה עתיר טכנולוגיה בקריית אריה.',
    coordinates: { latitude: 32.0871, longitude: 34.8878 },
  };

  const seoData = {
    title: 'איתור נזילות בפתח תקווה | מצלמה תרמית | ללא הרס',
    description: 'חשד לנזילה בפתח תקווה? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא שבירת קירות מיותרת. ✓ לא מאתרים לא משלמים ✓ הגעה תוך 30-45 דקות ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בפתח תקווה',
      'איתור נזילה בפתח תקווה',
      'מאתר נזילות פתח תקווה',
      'בדיקת נזילות פתח תקווה',
      'מצלמה תרמית פתח תקווה',
      'חברה לאיתור נזילות בפתח תקווה',
      'איתור נזילות מתחת לריצוף פתח תקווה',
      'איתור נזילות בקירות פתח תקווה',
    ],
    openGraph: {
      title: 'איתור נזילות בפתח תקווה | מצלמה תרמית | ללא הרס',
      description: 'חשד לנזילה בפתח תקווה? מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, ללא שבירת קירות מיותרת.',
      url: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva',
      images: [{ url: '/images/leak-detection-petah-tikva.jpg', alt: 'איתור נזילות בפתח תקווה' }],
    },
    other: { canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/petah-tikva' },
    schema: createServiceSchema(serviceInfo, cityInfo),
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בפתח תקווה',
    subtitle: 'המומחים לאיתור נזילה במרכז הארץ',
    description: 'מבנים ותיקים באם המושבות, מגדלי מגורים חדשים בכפר גנים ובנווה גן, ומתחמי משרדים בקריית אריה — פתח תקווה דורשת בדיקה מותאמת לכל סוג בנייה. מאתרים בדיוק עם מצלמה תרמית וציוד אקוסטי, לא מאתרים — לא משלמים.',
  };

  const heroData = {
    title: 'איתור נזילות בפתח תקווה',
    subtitle: 'שירות מקצועי 24/7',
    description: 'שירות איתור נזילות בפתח תקווה והסביבה עם מצלמה תרמית וציוד אקוסטי מתקדם. חלק משירות ארצי של אשף האינסטלציה, עם ניסיון עשיר מאז 2018 והגעה מהירה לכל שכונות העיר.',
    mainImage: { src: '/images/leak-detection-petah-tikva.jpg', alt: 'איתור נזילות מקצועי בפתח תקווה' },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'פתח תקווה', href: '/leak-detection/service-areas/petah-tikva' },
    ],
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בפתח תקווה',
    subtitle: 'טכנולוגיה מתקדמת ושירות מקצועי',
    description: 'אנו מתמחים באיתור נזילות בכל רחבי פתח תקווה — משכונות המגורים הוותיקות ועד מתחמי המשרדים והתעשייה בקריית אריה. צוות המומחים שלנו משתמש במצלמה תרמית, גלאי רטיבות וציוד אקוסטי לאיתור מדויק ללא הרס.',
    image: { src: '/images/leak-detection-expert.jpg', alt: 'צוות מומחה לאיתור נזילות בפתח תקווה' },
    features: serviceInfo.features,
    benefits: serviceInfo.benefits,
  };

  const navigationData = [
    { id: 'about', label: 'אודות', href: '#about' },
    { id: 'coverage', label: 'שירות ארצי', href: '#coverage' },
    { id: 'advantages', label: 'יתרונות', href: '#advantages' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'service-areas', label: 'שכונות ואזורים', href: '#service-areas' },
    { id: 'high-rise', label: 'מגדלי מגורים', href: '#high-rise' },
    { id: 'old-town', label: 'אם המושבות', href: '#old-town' },
    { id: 'business', label: 'עסקים וקריית אריה', href: '#business' },
    { id: 'building-committee', label: 'מדריך לוועדי בתים', href: '#building-committee' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'insurance', label: 'ביטוח נזקי מים', href: '#insurance' },
    { id: 'buyers-guide', label: 'מדריך לרוכשי דירות', href: '#buyers-guide' },
    { id: 'seasonal-guide', label: 'מדריך עונתי', href: '#seasonal-guide' },
    { id: 'emergency', label: 'שירות חירום', href: '#emergency' },
    { id: 'testimonials', label: 'לקוחות ממליצים', href: '#testimonials' },
    { id: 'water-saving', label: 'חיסכון במים', href: '#water-saving' },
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
        { name: 'אלון ש.', rating: 5, text: 'כתם רטיבות בתקרה בדירה בכפר גנים ג׳. הגיעו עם מצלמה תרמית ומצאו את מקור הנזילה בצנרת הדוד תוך פחות משעה, בלי לפרק את כל הגבס.', location: 'כפר גנים, פתח תקווה' },
        { name: 'מיכל ר.', rating: 5, text: 'מגדל חדש יחסית בנווה גן עם ירידה בלחץ המים. בדקו בקפידה ואיתרו נזילה קטנה בצנרת מתחת לריצוף המרפסת. שירות מקצועי ומסודר.', location: 'נווה גן, פתח תקווה' },
        { name: 'יעקב ב.', rating: 5, text: 'בניין ותיק באם המושבות עם צנרת ישנה. הגיעו מהר, בדקו את כל הקומות בזהירות ונתנו דוח ברור שעזר לוועד הבית להחליט על התיקון.', location: 'אם המושבות, פתח תקווה' },
      ]}
    >
      <motion.div className="space-y-16" initial="initial" animate="animate" variants={staggerChildren}>
        {/* אודות השירות */}
        <motion.section id="about" className="relative overflow-hidden" variants={fadeInUp}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-white to-blue-50 opacity-70"></div>
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-blue-100">
            <div className="relative">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                    שירות איתור נזילות מקצועי בפתח תקווה
                  </h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      חברת <span className="font-semibold text-blue-600">אשף האינסטלציה</span> מספקת שירות מקצועי לאיתור נזילות בפתח תקווה והסביבה. העיר משלבת שלוש תקופות בנייה שונות — הרובע ההיסטורי באם המושבות, שכונות המגורים מהעשורים האחרונים בכפר גנים ובנווה גן, והמגדלים החדשים לצד מתחמי המשרדים בקריית אריה — וכל אחת דורשת גישה אחרת לאיתור נזילות.
                    </p>
                    <div className="bg-blue-50 p-6 rounded-xl mb-6">
                      <h3 className="text-xl font-bold text-blue-800 mb-4">הטכנולוגיה המתקדמת שלנו כוללת:</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { icon: '🔍', text: 'מצלמה תרמית לאיתור נזילות בקירות' },
                          { icon: '📱', text: 'גלאי רטיבות דיגיטליים מתקדמים' },
                          { icon: '📹', text: 'מצלמת סיב אופטי לבדיקת צנרת פנימית' },
                          { icon: '🎯', text: 'ציוד אקוסטי וגז עוקב לנזילות תת-קרקעיות' },
                        ].map((item, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-2xl">{item.icon}</span>
                            </div>
                            <span className="text-gray-700">{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/3">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-xl">
                    <h3 className="text-xl font-bold mb-4">שכונות עיקריות בפתח תקווה</h3>
                    <ul className="space-y-3">
                      {[
                        { name: 'כפר גנים', icon: '🏘️' },
                        { name: 'נווה גן', icon: '🏡' },
                        { name: 'אם המושבות', icon: '🏛️' },
                        { name: 'קריית אריה', icon: '🏢' },
                        { name: 'הדר גנים', icon: '🌳' },
                        { name: 'נאות שקד', icon: '🌆' },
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

        {/* שירות ארצי - חלק מהרחבה */}
        <motion.section id="coverage" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white" variants={fadeInUp}>
          <h2 className="text-3xl font-bold mb-6 text-center">שירות איתור נזילות בפריסה ארצית — כולל פתח תקווה וגוש דן</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-blue-100 leading-relaxed mb-4">
                אשף האינסטלציה החל את דרכו בחיפה והצפון, אבל שירות איתור הנזילות שלנו — מצלמה תרמית, ציוד אקוסטי וגז עוקב — פרוס כיום בכל הארץ, כולל פתח תקווה וכל אזור גוש דן. אותו צוות מיומן, אותו ציוד מתקדם ואותה מדיניות "לא מאתרים — לא משלמים".
              </p>
              <ul className="space-y-3">
                {[
                  'צוות ייעודי לאזור המרכז וגוש דן',
                  'אותו ציוד תרמי ואקוסטי כמו בשאר הארץ',
                  'ניסיון עשיר מאז 2018 באיתור נזילות בכל סוגי הבנייה',
                ].map((s, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span>✓</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">זמני הגעה לפתח תקווה</h3>
              <p className="text-blue-100 mb-3">בזכות צוות אזורי הפועל במרכז הארץ, זמן ההגעה הממוצע לפתח תקווה וגוש דן הוא 30-45 דקות, בהתאם לשעה ולעומס בכבישים.</p>
              <a href="tel:+972524516082" className="inline-block bg-white text-blue-800 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                חייגו עכשיו - 052-4516082
              </a>
            </div>
          </div>
        </motion.section>

        {/* אזורי שירות מפורטים */}
        {/* יתרונות */}
        <motion.section id="advantages" className="grid md:grid-cols-2 gap-8" variants={fadeInUp}>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">למה לבחור בנו?</h3>
            <ul className="space-y-4">
              {[
                { title: 'זמינות 24/7', text: 'צוות מקצועי זמין 24 שעות ביממה, 7 ימים בשבוע' },
                { title: 'ציוד מתקדם', text: 'מצלמה תרמית, ציוד אקוסטי וסיב אופטי' },
                { title: 'מחירים הוגנים', text: 'תמחור שקוף וללא הפתעות' },
              ].map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-blue-600">✓</span>
                  <div>
                    <strong className="block text-gray-900">{a.title}</strong>
                    <p className="text-gray-600">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">התמחויות מיוחדות</h3>
            <ul className="space-y-4">
              {[
                { title: 'מגדלי מגורים חדשים', text: 'ניסיון באיתור נזילות בין דירות ברבי-קומות' },
                { title: 'בנייה ותיקה', text: 'התמחות בצנרת ברזל ישנה באם המושבות' },
                { title: 'עסקים ומשרדים', text: 'שירות מותאם למתחם קריית אריה' },
              ].map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-green-600">✓</span>
                  <div>
                    <strong className="block text-gray-900">{a.title}</strong>
                    <p className="text-gray-600">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.section>

        {/* תהליך העבודה */}
        <motion.section id="process" className="bg-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>תהליך איתור הנזילות שלנו</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'פנייה ראשונית', text: 'קבלת פרטים על הבעיה וקביעת מועד הגעה' },
              { step: '2', title: 'בדיקה בשטח', text: 'שימוש במצלמה תרמית ובציוד אקוסטי לאיתור' },
              { step: '3', title: 'דוח ממצאים', text: 'מסירת דוח ברור עם מיקום הנזילה והמלצות' },
              { step: '4', title: 'תיאום תיקון', text: 'הכוונה לגורם המתאים לביצוע התיקון' },
            ].map((s, i) => (
              <motion.div key={i} variants={fadeInScale} whileHover={{ scale: 1.05 }} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-700">{s.step}</span>
                </div>
                <h3 className="font-bold mb-2 text-gray-900">{s.title}</h3>
                <p className="text-gray-600">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="service-areas" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>אזורי שירות - איתור נזילות בפתח תקווה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">שכונות מגורים</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'כפר גנים', note: 'שכונות א׳-ג׳, בנייה מהעשורים האחרונים' },
                  { name: 'נווה גן', note: 'שכונת מגורים ותיקה יחסית עם צנרת מיושנת' },
                  { name: 'הדר גנים', note: 'בנייה נמוכה וצמודת קרקע' },
                  { name: 'נאות שקד', note: 'שכונה מתפתחת עם בנייה חדשה' },
                ].map((n, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-2">{n.name}</h4>
                    <p className="text-gray-600 text-sm">{n.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">אזורים נוספים</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'אם המושבות', note: 'מרכז העיר ההיסטורי, בנייה ותיקה' },
                  { name: 'קריית אריה', note: 'מתחם משרדים והייטק לצד מגורים' },
                  { name: 'רמת ורבר', note: 'שכונת מגורים במזרח העיר' },
                  { name: 'אזור התעשייה', note: 'פתרונות לעסקים ולמפעלים' },
                ].map((n, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-2">{n.name}</h4>
                    <p className="text-gray-600 text-sm">{n.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* מגדלי מגורים חדשים */}
        <motion.section id="high-rise" className="bg-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>איתור נזילות במגדלי מגורים חדשים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">אתגרים ייחודיים למגדלים</h3>
              <ul className="space-y-3">
                {[
                  'נזילה בדירה אחת שמתגלה רק בדירה מתחתיה',
                  'צנרת מרכזית שעוברת דרך מספר קומות',
                  'איטום מרפסות ו"ממ"דים" בבנייה חדשה',
                  'זיהוי מקור מדויק בבניין רב-קומות בלי לפרק בכל קומה',
                ].map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">איך אנחנו פותרים את זה</h3>
              <ul className="space-y-3">
                {[
                  'מצלמה תרמית שממפה את דפוס הרטיבות בין הדירות',
                  'בדיקה מתואמת עם ועד הבית לגישה לדירות שכנות',
                  'ציוד אקוסטי לאיתור נקודת דליפה בצנרת אנכית',
                  'דוח ברור שמסביר לדיירים מי אחראי לתיקון',
                ].map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* אם המושבות - בנייה ותיקה */}
        <motion.section id="old-town" className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>נזילות בבניינים ותיקים באם המושבות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-blue-600">🏛️</span> מאפייני הרובע ההיסטורי
              </h3>
              <p className="text-gray-600 mb-4">
                אזור אם המושבות הוא הליבה ההיסטורית של פתח תקווה, עם בניינים ותיקים, צנרת ברזל ישנה ותשתיות שעברו כמה שיפוצים לאורך השנים. כאן הבדיקה דורשת ניסיון ספציפי בזיהוי צנרת מיושנת.
              </p>
              <ul className="space-y-3">
                {[
                  'צנרת ברזל ישנה עם קורוזיה פנימית',
                  'שכבות שיפוץ שמסתירות את מקור הבעיה המקורי',
                  'קירות עבים שדורשים ציוד תרמי רגיש יותר',
                ].map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <span className="text-blue-600">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-green-600">✓</span> הגישה שלנו לבנייה ותיקה
              </h3>
              <p className="text-gray-600 mb-4">
                בבניינים ותיקים אנחנו משלבים כמה שיטות בדיקה — מצלמה תרמית לאיתור ראשוני, ציוד אקוסטי לאישור מיקום מדויק, ולעיתים מצלמת סיב אופטי לבדיקת מצב הצנרת הפנימי לפני כל המלצה לתיקון.
              </p>
              <ul className="space-y-3">
                {[
                  'בדיקה משולבת שמצמצמת טעויות אבחון',
                  'התאמה לעובי הקירות ולסוג הבנייה הישן',
                  'המלצה ברורה: תיקון נקודתי או החלפת קטע צנרת',
                ].map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <span className="text-green-600">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* עסקים וקריית אריה */}
        <motion.section id="business" className="bg-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>איתור נזילות לעסקים ומשרדים בקריית אריה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🏢', title: 'משרדים והייטק', services: ['בדיקות תקופתיות למניעת נזק לציוד', 'איתור נזילות במערכות מיזוג ומים', 'זמינות מחוץ לשעות הפעילות'] },
              { icon: '🏭', title: 'מפעלים ותעשייה', services: ['איתור נזילות בצנרת תעשייתית', 'בדיקת מתקני מים גדולים', 'דוח מפורט לצרכי תחזוקה'] },
              { icon: '🏬', title: 'מסחר ולוגיסטיקה', services: ['בדיקות למחסנים ומרכזים לוגיסטיים', 'איתור נזילות בגגות ובתשתיות', 'תיאום עבודה סביב שעות הפעילות'] },
            ].map((b, i) => (
              <motion.div key={i} variants={fadeInScale} className="bg-blue-50 rounded-xl p-6">
                <div className="text-4xl mb-4">{b.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{b.title}</h3>
                <ul className="space-y-3">
                  {b.services.map((s, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-600">✓</span><span>{s}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-gray-600 text-center max-w-3xl mx-auto">
            מתחם קריית אריה משלב בנייני משרדים והייטק לצד אזור מגורים ותיק, ולכן אנחנו מתאימים את הבדיקה לסוג המבנה — ממערכות מיזוג ומים מורכבות במשרדים ועד צנרת ביתית פשוטה יותר בבניינים הוותיקים שסביב.
          </p>
        </motion.section>

        {/* מדריך לוועדי בתים */}
        <motion.section id="building-committee" className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>מדריך לוועדי בתים - איתור וטיפול בנזילות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-blue-600">📋</span> נהלים וזכויות
                </h3>
                <ul className="space-y-3">
                  {[
                    { title: 'אחריות ועד הבית', text: 'הגדרת תחומי אחריות בטיפול בנזילות בשטחים משותפים' },
                    { title: 'זכויות דיירים', text: 'מה מגיע לדיירים במקרה של נזילה בשטח המשותף' },
                    { title: 'חלוקת עלויות', text: 'כיצד מתחלקות העלויות בין הדיירים במגדל או בבניין' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">•</span>
                      <div>
                        <strong className="block text-gray-900">{item.title}</strong>
                        <p className="text-gray-600">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-red-600">⚠️</span> מצבי חירום
                </h3>
                <ul className="space-y-3">
                  {[
                    { title: 'נוהל חירום', text: 'צעדים מיידיים במקרה של נזילה משמעותית בבניין משותף' },
                    { title: 'רשימת אנשי קשר', text: 'מספרי טלפון חיוניים למקרי חירום' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-red-600 mt-1">•</span>
                      <div>
                        <strong className="block text-gray-900">{item.title}</strong>
                        <p className="text-gray-600">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* טכנולוגיה */}
        <motion.section id="technology" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden" variants={fadeInUp}>
          <h2 className="text-3xl font-bold mb-8 relative z-10 text-center">הציוד שלנו לאיתור נזילות בפתח תקווה</h2>
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {[
              { icon: '🔍', title: 'מצלמה תרמית', desc: 'מזהה הפרשי טמפרטורה בקירות וברצפות ללא כל פגיעה במבנה', points: ['איתור מהיר ומדויק', 'ללא הרס', 'מתאים לכל סוגי הבנייה'] },
              { icon: '📡', title: 'ציוד אקוסטי', desc: 'הקשבה לרעשי זרימת מים בצנרת, יעיל במיוחד לצנרת תת-קרקעית', points: ['מדויק לצנרת עמוקה', 'עובד מתחת לריצוף', 'לא דורש חפירה'] },
              { icon: '📹', title: 'מצלמת סיב אופטי', desc: 'בדיקת מצב הצנרת הפנימי בבניינים ותיקים ובצנרת ביוב', points: ['צפייה ישירה בצנרת', 'זיהוי קורוזיה וסדקים', 'ללא פירוק ריצוף'] },
            ].map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
                <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">{t.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{t.title}</h3>
                <p className="text-blue-100 mb-4">{t.desc}</p>
                <ul className="space-y-2 text-blue-100">
                  {t.points.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span>✓</span><span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* מחירון */}
        <motion.section id="pricing" className="bg-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>מחירון שקוף לאיתור נזילות בפתח תקווה</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'בדיקה בסיסית', price: 'החל מ-350 ₪', includes: ['בדיקה ויזואלית', 'גלאי רטיבות', 'דוח ממצאים בסיסי'] },
              { title: 'בדיקה מקיפה', price: 'החל מ-550 ₪', includes: ['מצלמה תרמית', 'בדיקת לחץ מים', 'דוח מפורט עם המלצות'] },
              { title: 'חבילה מורחבת', price: 'החל מ-750 ₪', includes: ['כל הטכנולוגיות', 'בדיקת צנרת בסיב אופטי', 'דוח מקצועי לביטוח'] },
            ].map((p, i) => (
              <motion.div key={i} variants={fadeInScale} className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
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
              </motion.div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <p className="text-gray-600 text-sm">* המחירים עשויים להשתנות בהתאם למורכבות העבודה, גובה הבניין ומיקום הנכס בפתח תקווה</p>
          </div>
        </motion.section>

        <MidPageCTA
          title="חשדתם בנזילה בפתח תקווה?"
          subtitle="מגיעים תוך 30-45 דקות · ציוד תרמי ואקוסטי · מחיר סופי לפני תחילת עבודה"
        />

        {/* ביטוח נזקי מים */}
        <motion.section id="insurance" className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>דוח בדיקה שמתאים גם לחברת הביטוח</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-purple-600">🛡️</span> מה כולל הדוח
                </h3>
                <ul className="space-y-3">
                  {[
                    'תיאור מדויק של מיקום ומקור הנזילה',
                    'תיעוד עם תמונות ממצלמה תרמית',
                    'הבחנה בין נזילה פתאומית לנזק מתמשך',
                    'המלצה ברורה לגורם התיקון הנדרש',
                  ].map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <span className="text-purple-600">•</span><span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-blue-600">📝</span> תהליך מומלץ
                </h3>
                <ol className="space-y-3">
                  {[
                    { step: '1', text: 'תיעוד ראשוני של הנזק וצילום האזור' },
                    { step: '2', text: 'הזמנת בדיקת איתור נזילות מקצועית' },
                    { step: '3', text: 'הגשת הדוח לחברת הביטוח לצד התביעה' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">{item.step}.</span>
                      <span className="text-gray-700">{item.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">חשוב לדעת</h3>
              <p className="mb-4">רוב פוליסות ביטוח מבנה מכסות נזקי נזילה פתאומית, אבל דורשות אבחון מקצועי שמאשר את מקור הנזק ואת מועדו המשוער.</p>
              <p>לכן מומלץ להזמין איתור נזילות מיד עם גילוי כתם רטיבות — לפני תיקון עצמאי שעלול לפגוע בתביעה.</p>
            </div>
          </div>
        </motion.section>

        {/* שירות חירום */}
        {/* מדריך לרוכשי דירות */}
        <motion.section id="buyers-guide" className="bg-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>בדיקת נזילות לפני רכישת דירה בפתח תקווה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">רשימת בדיקות מומלצת</h3>
              <ul className="space-y-3">
                {['בדיקת קירות ותקרות בכל החדרים', 'בדיקת מערכת האינסטלציה הכללית', 'בדיקת חדרים רטובים ומרפסות שירות', 'בדיקת איטום מרפסת ו"ממ"ד"'].map((s, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span><span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים מחשידים</h3>
              <ul className="space-y-3">
                {['כתמי רטיבות מוסתרים מאחורי רהיטים', 'ריח עובש בחדרים רטובים', 'התקלפות צבע או טפט', 'סדקים בקירות סמוכים לצנרת'].map((s, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-red-600">⚠️</span><span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-purple-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לרוכשים בפתח תקווה</h3>
              <ul className="space-y-3">
                {['לבדוק אם הדירה במגדל חדש או בבניין ותיק באם המושבות', 'לשאול שכנים על היסטוריית נזילות בבניין', 'לבקש חוות דעת מקצועית לפני החתימה', 'לבדוק חשבונות מים קודמים אם ניתן'].map((s, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-purple-600">•</span><span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* מדריך עונתי */}
        <motion.section id="seasonal-guide" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>מדריך עונתי לאיתור נזילות בפתח תקווה</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { season: 'חורף', icon: '❄️', checks: ['בדיקת איטום גגות ומרפסות', 'ניקוי מרזבים לפני הגשמים', 'בדיקת חלונות ודלתות'] },
              { season: 'אביב', icon: '🌱', checks: ['בדיקת נזקי החורף', 'תחזוקת מערכת השקיה בגינות', 'בדיקת ברזי חוץ'] },
              { season: 'קיץ', icon: '☀️', checks: ['בדיקת מזגנים וניקוז', 'בדיקת לחץ מים', 'איטום מרפסות שירות'] },
              { season: 'סתיו', icon: '🍂', checks: ['הכנה לחורף', 'בדיקת דוודים ומערכות חימום', 'ניקוי תעלות ניקוז'] },
            ].map((s, i) => (
              <motion.div key={i} variants={fadeInScale} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{s.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{s.season}</h3>
                </div>
                <ul className="space-y-3">
                  {s.checks.map((c, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-gray-600">{c}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="emergency" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8" variants={fadeInUp}>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className={sectionHeaderClasses}>שירות חירום 24/7 בפתח תקווה</h2>
              <p className="text-lg text-gray-700 mb-6">
                בין אם מדובר במגדל חדש בכפר גנים או בבניין ותיק באם המושבות, נזילה לא מחכה לשעות העבודה. אנחנו זמינים 24/7 לכל קריאת חירום בפתח תקווה וגוש דן.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">זמן הגעה</h3>
                    <p className="text-gray-600">30-45 דקות לכל שכונה בפתח תקווה</p>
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
                <h3 className="text-xl font-bold text-gray-900 mb-4">מקרי חירום נפוצים בפתח תקווה</h3>
                <ul className="space-y-3">
                  {[
                    'נזילה בין דירות במגדל מגורים חדש',
                    'כתם רטיבות שחוזר בבניין ותיק באם המושבות',
                    'ירידה פתאומית בלחץ המים',
                    'חשד לנזילה מתחת לריצוף המרפסת',
                  ].map((e, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* חיסכון במים */}
        {/* לקוחות ממליצים */}
        <motion.section id="testimonials" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>לקוחות ממליצים מפתח תקווה</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'אלון ש.', location: 'כפר גנים, פתח תקווה', text: 'מצאו את מקור הנזילה בצנרת הדוד תוך פחות משעה, בלי לפרק את כל הגבס.' },
              { name: 'מיכל ר.', location: 'נווה גן, פתח תקווה', text: 'בדקו בקפידה ואיתרו נזילה קטנה בצנרת מתחת לריצוף המרפסת. שירות מקצועי ומסודר.' },
              { name: 'יעקב ב.', location: 'אם המושבות, פתח תקווה', text: 'בדקו את כל הקומות בזהירות ונתנו דוח ברור שעזר לוועד הבית להחליט על התיקון.' },
            ].map((t, i) => (
              <motion.div key={i} variants={fadeInScale} className="bg-white rounded-xl p-6 shadow-md">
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
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="water-saving" className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>למה כדאי לאתר נזילה מוקדם</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-blue-600">💧</span> חיסכון במים ובכסף
              </h3>
              <ul className="space-y-4">
                {[
                  { title: 'בזבוז מים שקט', text: 'נזילה קטנה ומתמשכת יכולה לבזבז מאות ליטרים בשבוע מבלי שרואים כתם רטיבות' },
                  { title: 'עלייה בחשבון המים', text: 'עלייה חריגה בחשבון היא לרוב הסימן הראשון, עוד לפני נזק ויזואלי' },
                  { title: 'מניעת נזק מתפתח', text: 'איתור מוקדם חוסך תיקוני צבע, טיח וריצוף בהמשך' },
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">{i + 1}.</span>
                    <div>
                      <strong className="block text-gray-900">{tip.title}</strong>
                      <p className="text-gray-600">{tip.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-green-600">📊</span> בדיקה עצמית פשוטה
              </h3>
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
        </motion.section>

        {/* שאלות נפוצות */}
        <motion.section id="faq" className="bg-white rounded-2xl p-8 shadow-lg" variants={fadeInUp}>
          <h2 className={sectionHeaderClasses}>שאלות נפוצות - איתור נזילות בפתח תקווה</h2>
          <div className="grid gap-6 max-w-3xl mx-auto">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((f, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{f.q}</h3>
                <p className="text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* צור קשר */}
        <motion.section id="contact" className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 shadow-lg text-white" variants={fadeInUp}>
          <h2 className="text-3xl font-bold mb-6 text-center">צור קשר - איתור נזילות בפתח תקווה</h2>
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
                  <span>אזור שירות: פתח תקווה וגוש דן</span>
                </p>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4">חשד לנזילה עכשיו?</h3>
              <p className="text-blue-100 mb-4">
                במגדל חדש, בבניין ותיק באם המושבות או בכל שכונה אחרת — התקשרו עכשיו ונגיע תוך 30-45 דקות עם ציוד תרמי ואקוסטי.
              </p>
              <a href="tel:+972524516082" className="inline-block bg-white text-blue-800 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                התקשרו עכשיו
              </a>
            </div>
          </div>
        </motion.section>
      </motion.div>
      {/* תוכן מקומי */}
      <section id="petah-tikva-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בפתח תקווה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            פתח תקווה, "אם המושבות", היא עיר גדולה עם מרכז ותיק, שכונות מגורים מכל התקופות, הרבה מגדלים חדשים ואזורי תעשייה ומסחר גדולים. לכל אזור יש סוג נזילות אחר:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">המרכז הוותיק</h3>
              <p className="text-gray-700 leading-relaxed">
                בבתים ובבניינים הוותיקים במרכז העיר, הצנרת המקורית עוברת בקירות ובריצוף. היא מתאכלת לאט, והנזילה מתגלה לרוב רק כשמופיע כתם או כשהחשבון קופץ. כאן מחפשים{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילה סמויה</Link> במצלמה תרמית.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">מגדלים ושכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                במגדלים, נזילה בקומה אחת יכולה להתגלות כמה קומות למטה, ולכן קודם צריך לאתר את המקור ולא רק את הכתם. הנקודות הנפוצות הן{' '}<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link>, החיבורים שמתחת לריצוף ואיטום המרפסות.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">עסקים ומבני מסחר</h3>
              <p className="text-gray-700 leading-relaxed">
                במשרדים, בחנויות ובמבני תעשייה, נזילה עוצרת עבודה ופוגעת בציוד ובמלאי. איתור{' '}<Link href="/leak-detection/non-destructive" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">ללא הרס</Link> מאפשר לטפל בלי לסגור את המקום לימים, ובמקרה של תביעה מחברת הביטוח מספקים{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">דוח מקצועי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/bnei-brak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בני ברק</Link>,{' '}<Link href="/leak-detection/service-areas/ramat-gan" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת גן</Link> ו<Link href="/leak-detection/service-areas/hod-hasharon" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">הוד השרון</Link>.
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
