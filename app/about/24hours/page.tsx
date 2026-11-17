'use client';

import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';


// Animation variants
const fadeInUp = {
  hidden: { opacity: 1, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerChildren = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const fadeInScale = {
  hidden: { opacity: 1, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

// Animated Section Component
const AnimatedSection = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerChildren}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export default function TwentyFourHoursPage() {
  return (
    <DarkGradientLayout
      title="שירותי אינסטלציה 24 שעות"
      subtitle="זמינות מיידית בכל שעה, בכל מקום"
      description="צוות מקצועי זמין 24/7 לכל קריאת שירות. הגעה מהירה תוך 30 דקות, מחירים הוגנים וציוד מתקדם לפתרון מיידי."
    >
      {/* Hero Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="flex items-center space-x-4 mb-8">
                <div className="relative">
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-ping absolute"></div>
                  <div className="w-4 h-4 bg-green-500 rounded-full relative"></div>
                </div>
                <span className="text-green-400 font-bold">פעילים כעת באזורך</span>
                <div className="bg-blue-500/10 px-3 py-1 rounded-full text-blue-300 text-sm flex items-center">
                  <span className="text-lg ml-1">⚡</span>
                  הגעה תוך 30 דקות
                </div>
              </div>

              <h2 className="text-4xl font-bold text-blue-100">
                שירות אינסטלציה מקצועי
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
                  24 שעות ביממה, 7 ימים בשבוע
                </span>
                <div className="text-xl mt-2 text-blue-300">
                  כולל שבתות וחגים | זמינות מיידית | פריסה ארצית
                </div>
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "⚡", text: "הגעה תוך 30 דקות" },
                  { icon: "💰", text: "מחירים הוגנים וקבועים" },
                  { icon: "🛠️", text: "ציוד מתקדם ומקצועי" },
                  { icon: "🛡️", text: "אחריות כפולה על כל תיקון" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-2 bg-blue-900/30 p-4 rounded-lg"
                    variants={fadeInScale}
                  >
                    <span className="text-2xl ml-2">{item.icon}</span>
                    <span className="text-blue-200">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <motion.a
                  href="tel:1800-800-800"
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl ml-2">📞</span>
                  חייג עכשיו
                </motion.a>
                <motion.button
                  className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-blue-300 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl ml-2">💬</span>
                  צ׳אט מיידי
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-blue-500/20 rounded-2xl p-6 border border-blue-500/20 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-6 flex items-center">
                <span className="text-3xl ml-2">🏆</span>
                למה לבחור בנו?
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "זמינות מלאה",
                    desc: "24/7 כולל שבתות וחגים",
                    icon: "🕒",
                    stat: "98% זמינות שנתית"
                  },
                  {
                    title: "צוות מקצועי",
                    desc: "15+ שנות ניסיון בתחום",
                    icon: "👨‍🔧",
                    stat: "1000+ תיקונים בחודש"
                  },
                  {
                    title: "ציוד מתקדם",
                    desc: "טכנולוגיה חדישה לאיתור ותיקון",
                    icon: "🔧",
                    stat: "השקעה של 500K בציוד"
                  },
                  {
                    title: "שביעות רצון",
                    desc: "המלצות חמות מלקוחות מרוצים",
                    icon: "⭐",
                    stat: "דירוג 4.87 ב-Google"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-4 bg-blue-900/30 p-4 rounded-lg"
                    variants={fadeInScale}
                  >
                    <span className="text-3xl ml-4">{item.icon}</span>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-blue-100">{item.title}</h4>
                      <p className="text-blue-300">{item.desc}</p>
                    </div>
                    <div className="bg-blue-500/10 px-3 py-1 rounded-full text-blue-300 text-sm">
                      {item.stat}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            שירותי אינסטלציה 24/7
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🚨",
                title: "שירותי חירום 24/7",
                time: "תוך 30 דקות",
                price: "תוספת 50₪ בלבד",
                warranty: "אחריות כפולה",
                success: "98% הצלחה בביקור ראשון",
                desc: "טיפול מיידי בכל בעיות האינסטלציה הדחופות",
                features: [
                  "זמינות מיידית 24/7",
                  "הגעה תוך 30 דקות",
                  "ציוד מקצועי בניידת",
                  "פתרון מיידי במקום"
                ],
                stats: [
                  { label: "זמן הגעה ממוצע", value: "25 דקות" },
                  { label: "זמינות", value: "24/7" },
                  { label: "שיעור הצלחה", value: "98%" }
                ],
                gradient: "from-red-500/20 via-orange-400/20 to-yellow-500/20"
              },
              {
                icon: "💧",
                title: "פתיחת סתימות",
                time: "תוך 30 דקות",
                price: "החל מ-250 ₪",
                warranty: "שנה אחריות",
                success: "95% הצלחה בביקור ראשון",
                desc: "פתיחת סתימות בכיורים, אסלות וביוב",
                features: [
                  "קפיץ חשמלי מקצועי עם מצלמה",
                  "לחץ מים גבוה עד 200 בר",
                  "פתרון שורש הבעיה",
                  "ניקוי יסודי של המערכת"
                ],
                stats: [
                  { label: "זמן טיפול ממוצע", value: "45 דקות" },
                  { label: "מניעת הישנות", value: "92%" },
                  { label: "שיעור הצלחה", value: "95%" }
                ],
                gradient: "from-blue-500/20 via-blue-400/20 to-cyan-500/20"
              },
              {
                icon: "🔍",
                title: "איתור נזילות",
                time: "תוך 30 דקות",
                price: "החל מ-300 ₪",
                warranty: "שנתיים אחריות",
                success: "98% דיוק באיתור",
                desc: "איתור וטיפול בנזילות נסתרות",
                features: [
                  "מצלמה תרמית מתקדמת",
                  "מכשור אלקטרוני מדויק",
                  "איתור ללא הרס מיותר",
                  "תיקון מיידי במקום"
                ],
                stats: [
                  { label: "דיוק איתור", value: "98%" },
                  { label: "חיסכון בהרס", value: "85%" },
                  { label: "זמן איתור", value: "20 דקות" }
                ],
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                icon: "🚰",
                title: "תיקוני צנרת",
                time: "תוך 30 דקות",
                price: "החל מ-200 ₪",
                warranty: "3 שנים אחריות",
                success: "97% שביעות רצון",
                desc: "תיקון והחלפת צנרת מכל הסוגים",
                features: [
                  "ציוד ריתוך מתקדם",
                  "חומרים באיכות גבוהה",
                  "עבודה נקייה ומקצועית",
                  "בדיקת לחץ בסיום"
                ],
                stats: [
                  { label: "אחריות", value: "3 שנים" },
                  { label: "חיסכון", value: "40%" },
                  { label: "זמן תיקון", value: "60 דקות" }
                ],
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${service.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)" }}
              >
                <span className="text-4xl mb-4 block">{service.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{service.title}</h3>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full inline-flex items-center">
                    <span className="text-lg ml-1">⏱</span>
                    {service.time}
                  </div>
                  <div className="bg-green-500/10 text-green-300 px-3 py-1 rounded-full inline-flex items-center">
                    <span className="text-lg ml-1">💰</span>
                    {service.price}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full inline-flex items-center">
                    <span className="text-lg ml-1">🛡️</span>
                    {service.warranty}
                  </div>
                  <div className="bg-yellow-500/10 text-yellow-300 px-3 py-1 rounded-full inline-flex items-center">
                    <span className="text-lg ml-1">✨</span>
                    {service.success}
                  </div>
                </div>

                <p className="text-blue-200 mb-4">{service.desc}</p>
                
                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">יתרונות השירות</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">נתוני ביצוע</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {service.stats.map((stat, sIndex) => (
                      <div key={sIndex} className="text-center">
                        <div className="text-xl font-bold text-blue-100">{stat.value}</div>
                        <div className="text-sm text-blue-300">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Common Issues Guide Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            מדריך תקלות נפוצות באינסטלציה
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "💧",
                title: "נזילות וטפטופים",
                urgency: "דחיפות בינונית-גבוהה",
                signs: ["טפטוף מברזים", "כתמי רטיבות", "עובש על הקירות"],
                solution: "בדיקת אטמים והחלפת חלקים",
                warning: "עלול לגרום לנזקי רטיבות משמעותיים",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                icon: "🚽",
                title: "סתימות וגלישות",
                urgency: "דחיפות גבוהה",
                signs: ["ניקוז איטי", "מים עולים באסלה", "ריחות רעים"],
                solution: "שימוש בלחץ מים או קפיץ מקצועי",
                warning: "עלול לגרום להצפות ונזקים תברואתיים",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                icon: "🔧",
                title: "בעיות לחץ מים",
                urgency: "דחיפות בינונית",
                signs: ["זרם מים חלש", "שינויים בלחץ", "רעשים בצנרת"],
                solution: "בדיקת ווסת לחץ ומסננים",
                warning: "עלול לגרום נזק למכשירי חשמל",
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((issue, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${issue.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <span className="text-4xl mb-4 block">{issue.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{issue.title}</h3>
                
                <div className="bg-red-500/10 text-red-300 px-3 py-1 rounded-full inline-flex items-center mb-4">
                  <span className="text-lg ml-1">⚠️</span>
                  {issue.urgency}
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">סימנים מזהים</h4>
                  <ul className="space-y-2">
                    {issue.signs.map((sign, sIndex) => (
                      <li key={sIndex} className="flex items-center text-blue-300">
                        <span className="text-yellow-400 ml-2">•</span>
                        {sign}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">פתרון מומלץ</h4>
                  <p className="text-blue-300">{issue.solution}</p>
                </div>

                <div className="bg-red-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-300 mb-2">⚠️ אזהרות חשובות</h4>
                  <ul className="space-y-2">
                    {[
                      "אין לנסות לתקן בעיות מורכבות או מסוכנות ללא איש מקצוע",
                      "במקרה של נזילת גז או חשש לקצר חשמלי - התקשרו מיד למוקד החירום",
                      "אם אין שיפור תוך 5 דקות - הפסיקו ופנו לעזרה מקצועית",
                      "שימו לב לסימני אזהרה: ריח חריף, רעשים חזקים, או שינוי בצבע המים"
                    ].map((warning, wIndex) => (
                      <li key={wIndex} className="flex items-center text-red-300">
                        <span className="text-red-500 ml-2">⚠️</span>
                        {warning}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-yellow-300 mb-2">🚫 מתי לא לנסות לבד?</h4>
                  <ul className="space-y-2">
                    {[
                      "בעיות בצנרת ראשית או ביוב מרכזי",
                      "תקלות במערכת החימום או הדוד",
                      "נזילות מהקירות או מהתקרה",
                      "סתימות עמוקות שלא נפתרות בקלות"
                    ].map((situation, sIndex) => (
                      <li key={sIndex} className="flex items-center text-yellow-300">
                        <span className="text-yellow-500 ml-2">🚫</span>
                        {situation}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Pricing Table Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
            מחירון שירותים - שקיפות מלאה
          </h2>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "שירותי חירום",
                services: [
                  { name: "פתיחת סתימה דחופה", price: "250-350 ₪", note: "כולל ציוד מקצועי" },
                  { name: "תיקון פיצוץ צינור", price: "350-500 ₪", note: "כולל חלקים בסיסיים" },
                  { name: "איתור נזילה", price: "300-400 ₪", note: "כולל ציוד מתקדם" }
                ],
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                category: "תיקונים שוטפים",
                services: [
                  { name: "החלפת ברז", price: "200-300 ₪", note: "לא כולל ברז" },
                  { name: "תיקון ניאגרה", price: "200-350 ₪", note: "כולל חלקים" },
                  { name: "החלפת אטמים", price: "150-200 ₪", note: "כולל חומרים" }
                ],
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                category: "התקנות",
                services: [
                  { name: "התקנת דוד", price: "800-1200 ₪", note: "לא כולל דוד" },
                  { name: "התקנת אסלה", price: "500-700 ₪", note: "לא כולל אסלה" },
                  { name: "התקנת כיור", price: "400-600 ₪", note: "לא כולל כיור" }
                ],
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${category.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-6">{category.category}</h3>
                <div className="space-y-4">
                  {category.services.map((service, sIndex) => (
                    <div key={sIndex} className="bg-blue-900/30 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-blue-200 font-bold">{service.name}</span>
                        <span className="text-green-400 font-bold">{service.price}</span>
                      </div>
                      <p className="text-blue-300 text-sm">{service.note}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeInScale}
            className="max-w-2xl mx-auto mt-8 bg-blue-900/30 rounded-lg p-6"
          >
            <h4 className="text-xl font-bold text-blue-100 mb-4">הערות חשובות:</h4>
            <ul className="space-y-2">
              <li className="flex items-center text-blue-300">
                <span className="text-yellow-400 ml-2">•</span>
                המחירים כוללים מע"מ
              </li>
              <li className="flex items-center text-blue-300">
                <span className="text-yellow-400 ml-2">•</span>
                קריאת שירות בסיסית: 150 ₪
              </li>
              <li className="flex items-center text-blue-300">
                <span className="text-yellow-400 ml-2">•</span>
                תוספת 50% בשבתות וחגים
              </li>
              <li className="flex items-center text-blue-300">
                <span className="text-yellow-400 ml-2">•</span>
                אחריות מלאה על כל העבודות
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* DIY Guide Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            מדריך DIY - תיקונים פשוטים שתוכלו לעשות בעצמכם
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "פתיחת סתימות קלות",
                tools: ["פומפה", "חומר לפתיחת סתימות", "כפפות גומי"],
                steps: [
                  "הסירו שאריות נראות לעין",
                  "השתמשו בפומפה בתנועות חזקות",
                  "שפכו מים רותחים",
                  "במידת הצורך השתמשו בחומר לפתיחת סתימות"
                ],
                warnings: [
                  "אין לערבב חומרי ניקוי",
                  "יש להשתמש בכפפות מגן",
                  "אם הסתימה לא משתחררת, יש להזמין איש מקצוע"
                ],
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "תיקון ברז מטפטף",
                tools: ["מברג", "מפתח צינורות", "אטמים חדשים"],
                steps: [
                  "סגרו את המים הראשיים",
                  "פרקו את ידית הברז",
                  "החליפו אטמים בלויים",
                  "הרכיבו מחדש בזהירות"
                ],
                warnings: [
                  "יש לוודא שהמים סגורים לחלוטין",
                  "שמרו על סדר הרכבה נכון",
                  "אם יש נזילה לאחר התיקון, יש להזמין איש מקצוע"
                ],
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              }
            ].map((guide, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${guide.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-6">{guide.title}</h3>

                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">כלים נדרשים</h4>
                  <ul className="space-y-2">
                    {guide.tools.map((tool, tIndex) => (
                      <li key={tIndex} className="flex items-center text-blue-300">
                        <span className="text-yellow-400 ml-2">🔧</span>
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">שלבי ביצוע</h4>
                  <ul className="space-y-2">
                    {guide.steps.map((step, sIndex) => (
                      <li key={sIndex} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">{sIndex + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-red-300 mb-2">⚠️ אזהרות חשובות</h4>
                  <ul className="space-y-2">
                    {[
                      "אין לנסות לתקן בעיות מורכבות או מסוכנות ללא איש מקצוע",
                      "במקרה של נזילת גז או חשש לקצר חשמלי - התקשרו מיד למוקד החירום",
                      "אם אין שיפור תוך 5 דקות - הפסיקו ופנו לעזרה מקצועית",
                      "שימו לב לסימני אזהרה: ריח חריף, רעשים חזקים, או שינוי בצבע המים"
                    ].map((warning, wIndex) => (
                      <li key={wIndex} className="flex items-center text-red-300">
                        <span className="text-red-500 ml-2">⚠️</span>
                        {warning}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-yellow-300 mb-2">🚫 מתי לא לנסות לבד?</h4>
                  <ul className="space-y-2">
                    {[
                      "בעיות בצנרת ראשית או ביוב מרכזי",
                      "תקלות במערכת החימום או הדוד",
                      "נזילות מהקירות או מהתקרה",
                      "סתימות עמוקות שלא נפתרות בקלות"
                    ].map((situation, sIndex) => (
                      <li key={sIndex} className="flex items-center text-yellow-300">
                        <span className="text-yellow-500 ml-2">🚫</span>
                        {situation}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Plumber Selection Guide */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            המדריך המקיף לבחירת אינסטלטור מקצועי
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "רישיונות והסמכות",
                items: [
                  "רישיון קבלן רשום",
                  "תעודת מקצוע ממשרד העבודה",
                  "ביטוח אחריות מקצועית",
                  "חבר בארגון בעלי המקצוע"
                ],
                icon: "📜",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "ניסיון ומוניטין",
                items: [
                  "ותק של 5+ שנים בתחום",
                  "דירוג Google מעל 4.5",
                  "תיק עבודות מוכח",
                  "המלצות מלקוחות קודמים"
                ],
                icon: "⭐",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                title: "שירות ומקצועיות",
                items: [
                  "זמינות 24/7 לקריאות חירום",
                  "הצעת מחיר מראש",
                  "אחריות בכתב על העבודה",
                  "מוקד שירות לקוחות"
                ],
                icon: "🛠️",
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${category.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <span className="text-4xl mb-4 block">{category.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-4">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, iIndex) => (
                    <li key={iIndex} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Preventive Maintenance Guide */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
            מדריך לתחזוקה מונעת
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "בדיקות חודשיות",
                tasks: [
                  "בדיקת לחץ מים",
                  "ניקוי מסננים",
                  "בדיקת נזילות נראות",
                  "ניקוי סיפונים"
                ],
                savings: "חיסכון של 20% בהוצאות מים",
                icon: "📅",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "בדיקות רבעוניות",
                tasks: [
                  "בדיקת תקינות ברזים",
                  "ניקוי מרזבים",
                  "בדיקת צנרת חיצונית",
                  "בדיקת אטימות"
                ],
                savings: "מניעת 80% מהנזילות",
                icon: "🔍",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                title: "בדיקות שנתיות",
                tasks: [
                  "צילום צנרת מקיף",
                  "בדיקת דוד שמש",
                  "ניקוי מקצועי של הביוב",
                  "החלפת אטמים"
                ],
                savings: "הארכת חיי המערכת ב-50%",
                icon: "📊",
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((check, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${check.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <span className="text-4xl mb-4 block">{check.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-4">{check.title}</h3>
                
                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">משימות לביצוע</h4>
                  <ul className="space-y-2">
                    {check.tasks.map((task, tIndex) => (
                      <li key={tIndex} className="flex items-center text-blue-300">
                        <span className="text-yellow-400 ml-2">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-green-300">תועלת צפויה</h4>
                  <p className="text-green-300">{check.savings}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Emergency Guide */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-500">
            מדריך חירום - מה לעשות עד הגעת האינסטלטור
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "פיצוץ צינור",
                immediate: [
                  "סגירת ברז מים ראשי",
                  "ניקוז מים עומדים",
                  "צילום הנזק לביטוח",
                  "אוורור האזור"
                ],
                dont: [
                  "אין לנסות תיקון עצמי",
                  "אין להפעיל מכשירי חשמל",
                  "אין להשאיר מים עומדים"
                ],
                icon: "💧",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "סתימה חמורה",
                immediate: [
                  "הפסקת שימוש באסלות",
                  "מניעת שימוש בכיורים",
                  "פתיחת חלונות לאוורור",
                  "פינוי אזור הסתימה"
                ],
                dont: [
                  "אין לשפוך חומרים כימיים",
                  "אין להשתמש בלחץ גבוה",
                  "אין לפתוח מכסי ביוב"
                ],
                icon: "🚽",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                title: "דליפת גז",
                immediate: [
                  "סגירת ברז גז ראשי",
                  "פתיחת חלונות ודלתות",
                  "פינוי הבית מאנשים",
                  "התרחקות מהאזור"
                ],
                dont: [
                  "אין להדליק אורות",
                  "אין להשתמש בטלפון",
                  "אין להפעיל מכשירי חשמל"
                ],
                icon: "⚠️",
                gradient: "from-red-500/20 via-orange-400/20 to-yellow-500/20"
              }
            ].map((emergency, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${emergency.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <span className="text-4xl mb-4 block">{emergency.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-4">{emergency.title}</h3>
                
                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">פעולות מיידיות</h4>
                  <ul className="space-y-2">
                    {emergency.immediate.map((action, aIndex) => (
                      <li key={aIndex} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">✓</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-300 mb-2">אזהרות</h4>
                  <ul className="space-y-2">
                    {emergency.dont.map((warning, wIndex) => (
                      <li key={wIndex} className="flex items-center text-red-300">
                        <span className="text-red-400 ml-2">⛔</span>
                        {warning}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Materials Comparison */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            השוואת חומרים - המדריך המקצועי
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "צנרת מים",
                types: [
                  {
                    name: "SP",
                    pros: ["עמידות גבוהה", "אורך חיים 50 שנה"],
                    cons: ["מחיר גבוה", "התקנה מורכבת"],
                    price: "80-100 ₪ למטר"
                  },
                  {
                    name: "PPR",
                    pros: ["מחיר נוח", "קל להתקנה"],
                    cons: ["רגיש לשמש", "אורך חיים קצר יותר"],
                    price: "40-60 ₪ למטר"
                  }
                ],
                icon: "🔧",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "צנרת ביוב",
                types: [
                  {
                    name: "PVC",
                    pros: ["מחיר משתלם", "קל להתקנה"],
                    cons: ["רגיש לשמש", "חוזק מכני בינוני"],
                    price: "50-70 ₪ למטר"
                  },
                  {
                    name: "HDPE",
                    pros: ["עמידות גבוהה", "חוזק מכני גבוה"],
                    cons: ["מחיר גבוה", "דורש ריתוך מיוחד"],
                    price: "90-120 ₪ למטר"
                  }
                ],
                icon: "🚰",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                title: "אביזרי אינסטלציה",
                types: [
                  {
                    name: "ברזים",
                    pros: ["איכות גבוהה", "אחריות יצרן"],
                    cons: ["מחיר גבוה", "זמן התקנה ארוך"],
                    price: "200-1000 ₪ ליחידה"
                  },
                  {
                    name: "מחברים",
                    pros: ["התקנה מהירה", "גמישות בחיבור"],
                    cons: ["אורך חיים קצר", "מחיר גבוה יחסית"],
                    price: "50-200 ₪ ליחידה"
                  }
                ],
                icon: "🔨",
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${category.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <span className="text-4xl mb-4 block">{category.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-4">{category.title}</h3>
                
                {category.types.map((type, tIndex) => (
                  <div key={tIndex} className="bg-blue-900/30 rounded-lg p-4 mb-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">{type.name}</h4>
                    
                    <div className="space-y-2 mb-2">
                      <p className="text-green-300 font-bold">יתרונות:</p>
                      <ul className="space-y-1">
                        {type.pros.map((pro, pIndex) => (
                          <li key={pIndex} className="flex items-center text-green-300">
                            <span className="text-green-400 ml-2">✓</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 mb-2">
                      <p className="text-red-300 font-bold">חסרונות:</p>
                      <ul className="space-y-1">
                        {type.cons.map((con, cIndex) => (
                          <li key={cIndex} className="flex items-center text-red-300">
                            <span className="text-red-400 ml-2">⚠</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-2">
                      <p className="text-blue-300">
                        <span className="font-bold">מחיר: </span>
                        {type.price}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Warranty and Service */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            אחריות ושירות - המחויבות שלנו
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "אחריות מקיפה",
                details: [
                  "שנה אחריות על כל עבודה",
                  "אחריות יצרן על חלקים",
                  "ביטוח צד ג'",
                  "החלפה ללא עלות במקרה של כשל"
                ],
                icon: "🛡️",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "שירות לקוחות",
                details: [
                  "מוקד 24/7",
                  "מענה תוך 5 דקות",
                  "מעקב אחר קריאות",
                  "משוב ובקרת איכות"
                ],
                icon: "👥",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                title: "הטבות ללקוחות",
                details: [
                  "10% הנחה בהזמנה חוזרת",
                  "בדיקה שנתית חינם",
                  "ייעוץ מקצועי ללא עלות",
                  "תכנית חיסכון לעסקים"
                ],
                icon: "🎁",
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${service.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <span className="text-4xl mb-4 block">{service.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-4">{service.title}</h3>
                
                <ul className="space-y-3">
                  {service.details.map((detail, dIndex) => (
                    <li key={dIndex} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Coverage Areas Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren} className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            אזורי שירות - זמינות 24/7
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                region: "מרכז",
                cities: ["תל אביב", "רמת גן", "גבעתיים", "בני ברק", "פתח תקווה", "הרצליה"],
                time: "20-30 דקות",
                icon: "🌆",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                region: "שרון",
                cities: ["רעננה", "כפר סבא", "הוד השרון", "רמת השרון", "נתניה", "טירה"],
                time: "25-35 דקות",
                icon: "🌉",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                region: "שפלה",
                cities: ["ראשון לציון", "רחובות", "נס ציונה", "רמלה", "לוד", "יבנה"],
                time: "25-35 דקות",
                icon: "🌅",
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              },
              {
                region: "דן",
                cities: ["חולון", "בת ים", "אזור", "אור יהודה", "יהוד", "קריית אונו"],
                time: "20-30 דקות",
                icon: "🌇",
                gradient: "from-red-500/20 via-orange-400/20 to-yellow-500/20"
              }
            ].map((area, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${area.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)" }}
              >
                <div className="flex items-center mb-4">
                  <span className="text-3xl ml-2">{area.icon}</span>
                  <h3 className="text-xl font-bold text-blue-100">{area.region}</h3>
                </div>

                <div className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full inline-flex items-center mb-4">
                  <span className="text-lg ml-1">⏱</span>
                  זמן הגעה: {area.time}
                </div>

                <ul className="space-y-2">
                  {area.cities.map((city, cIndex) => (
                    <li key={cIndex} className="flex items-center text-blue-300">
                      <span className="text-yellow-400 ml-2">•</span>
                      {city}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Call to Action Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div
          variants={fadeInScale}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-8 border border-blue-500/20"
        >
          <h2 className="text-3xl font-bold text-blue-100 mb-4">
            צריכים אינסטלטור עכשיו?
          </h2>
          <p className="text-xl text-blue-300 mb-8">
            אנחנו זמינים 24/7 לכל קריאה, כולל שבתות וחגים.
            <br />
            צוות מקצועי יגיע אליכם תוך 30 דקות!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:1800-800-800"
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">📞</span>
              חייג עכשיו
            </motion.a>
            <motion.button
              className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-blue-300 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">💬</span>
              צ׳אט מיידי
            </motion.button>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            שאלות נפוצות
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "מה עושים במקרה של הצפה דחופה?",
                answer: "במקרה של הצפה יש לסגור מיד את ברז המים הראשי ולהתקשר אלינו. אנחנו מגיעים תוך 30 דקות לכל מקום."
              },
              {
                question: "האם אתם עובדים בשבת?",
                answer: "כן, אנחנו זמינים 24/7 כולל שבתות וחגים. במקרי חירום אנחנו תמיד כאן בשבילכם."
              },
              {
                question: "כמה עולה קריאת שירות דחופה?",
                answer: "קריאת שירות דחופה עולה 150₪ + 50₪ תוספת חירום. המחיר הסופי תלוי בסוג התיקון הנדרש."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנחנו נותנים אחריות כפולה על כל עבודה. במקרה של בעיה אנחנו חוזרים ומתקנים ללא עלות נוספת."
              },
              {
                question: "איך אני יודע אם זה באמת מקרה חירום?",
                answer: "אם יש הצפה, נזילה משמעותית, או סתימה שמשביתה את השימוש בשירותים/מקלחת - זה מקרה חירום. התקשרו אלינו ונכוון אתכם."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 rounded-xl p-6 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-xl font-bold text-blue-100 mb-2 flex items-center">
                  <span className="text-2xl ml-2">❓</span>
                  {faq.question}
                </h3>
                <p className="text-blue-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeInScale}
            className="text-center mt-8"
          >
            <p className="text-blue-200 mb-4">יש לכם שאלה נוספת? אנחנו כאן בשבילכם!</p>
            <div className="flex justify-center gap-4">
              <motion.a
                href="tel:1800-800-800"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-full font-bold text-lg flex items-center hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl ml-2">📞</span>
                חייגו עכשיו
              </motion.a>
              <motion.button
                className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-blue-300 px-6 py-3 rounded-full font-bold text-lg flex items-center hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl ml-2">💬</span>
                צ'אט מיידי
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Special Offers Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div
          variants={fadeInScale}
          className="max-w-2xl mx-auto mt-12 bg-gradient-to-br from-green-500/20 via-emerald-500/20 to-teal-500/20 rounded-lg p-8 border border-green-500/20"
        >
          <h4 className="text-2xl font-bold text-green-300 mb-6 text-center">🎉 מבצעים מיוחדים</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "חבילת חירום",
                price: "299 ₪",
                originalPrice: "450 ₪",
                features: [
                  "הגעה תוך 30 דקות",
                  "אבחון מקצועי",
                  "שעת עבודה ראשונה",
                  "אחריות כפולה"
                ],
                icon: "🚨"
              },
              {
                title: "חבילת תחזוקה שנתית",
                price: "1,499 ₪",
                originalPrice: "2,400 ₪",
                features: [
                  "4 ביקורות שנתיות",
                  "טיפול מונע",
                  "עדיפות בקריאות חירום",
                  "20% הנחה על חלפים"
                ],
                icon: "🔧"
              }
            ].map((deal, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 rounded-lg p-6"
                variants={fadeInScale}
              >
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-3xl mb-2">{deal.icon}</span>
                    <h5 className="text-xl font-bold text-blue-100">{deal.title}</h5>
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 font-bold text-2xl">{deal.price}</div>
                    <div className="text-blue-400 line-through text-sm">{deal.originalPrice}</div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {deal.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full font-bold hover:scale-105 transition-transform"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  הזמינו עכשיו
                </motion.button>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-blue-300 mt-6 text-sm">* המבצעים בתוקף עד סוף החודש</p>
        </motion.div>
      </AnimatedSection>
    </DarkGradientLayout>
  );
}
