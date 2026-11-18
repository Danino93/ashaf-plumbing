'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ReactNode, useRef } from 'react';
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
}

const fadeInUp = {
  hidden: { opacity: 1, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerChildren = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const fadeInScale = {
  hidden: { opacity: 1, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
};

function AnimatedSection({ children, className = "" }: AnimatedSectionProps) {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function EmergencyPlumberPage() {
  return (
    <DarkGradientLayout
      title="שירותי אינסטלציה בחירום 24/7"
      subtitle="זמינות מיידית בכל רחבי הארץ"
      description="צוות מקצועי זמין 24 שעות ביממה לכל קריאת חירום. הגעה מהירה תוך 20-30 דקות, מחירים הוגנים וציוד מתקדם לפתרון מיידי."
    >
      {/* Hero Section */}
      <AnimatedSection className="text-center py-16 px-4">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="block text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-orange-400 to-yellow-500">
            שירותי אינסטלציה בחירום 24/7
          </p>
          <p className="text-xl text-blue-200 mb-8">
            צוות מקצועי זמין 24 שעות ביממה לכל קריאת חירום
            <br />
            <span className="text-green-400 font-semibold">זמן הגעה ממוצע: 20 דקות</span>
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {[
              { icon: "⚡", title: "זמינות מיידית", desc: "24/7 כולל שבתות וחגים" },
              { icon: "🚗", title: "הגעה מהירה", desc: "תוך 20-30 דקות לכל מקום" },
              { icon: "💯", title: "מחיר הוגן", desc: "תעריף קבוע לקריאת חירום" },
              { icon: "🛠", title: "ציוד מתקדם", desc: "פתרון מיידי בביקור אחד" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-6 rounded-xl border border-blue-500/20 backdrop-blur-sm"
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)" }}
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-xl font-bold text-blue-100 mb-2">{item.title}</h3>
                <p className="text-blue-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="inline-flex gap-6"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.a
              href="tel:1800-800-800"
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg flex items-center"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(239, 68, 68, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">🚨</span>
              חייגו עכשיו לחירום
            </motion.a>
            <motion.div
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-full font-bold text-lg shadow-lg flex items-center"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(16, 185, 129, 0.5)" }}
            >
              <span className="text-xl ml-2">✅</span>
              פעילים כעת
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Emergency Services Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            שירותי חירום מובילים
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "💧",
                title: "פיצוץ צינור",
                time: "15-20 דקות",
                price: "החל מ-350 ₪",
                warranty: "שנתיים אחריות",
                success: "98% הצלחה בביקור ראשון",
                desc: "טיפול מיידי בפיצוצי צנרת וסגירת מים מהירה",
                features: [
                  "איתור מהיר של מקור הפיצוץ עם מצלמה תרמית",
                  "תיקון ללא הרס מיותר - חיסכון של 40% בעלויות",
                  "שימוש בטכנולוגיית שרוול פנימי מתקדמת",
                  "מניעת נזקי רטיבות עם ציוד ייבוש מקצועי"
                ],
                stats: [
                  { label: "זמן תיקון ממוצע", value: "45 דקות" },
                  { label: "חיסכון בנזק מים", value: "85%" },
                  { label: "שיעור הצלחה", value: "98%" }
                ],
                gradient: "from-blue-500/20 via-blue-400/20 to-cyan-500/20"
              },
              {
                icon: "🚽",
                title: "סתימה חמורה",
                time: "20-30 דקות",
                price: "החל מ-250 ₪",
                warranty: "שנה אחריות",
                success: "95% הצלחה בביקור ראשון",
                desc: "פתיחת סתימות קשות במערכת הביוב",
                features: [
                  "שימוש בקפיץ חשמלי מקצועי עם מצלמת HD",
                  "פתרון שורש הבעיה - מניעת הישנות ב-92%",
                  "מניעת הצפות וגלישות עם משאבה חזקה",
                  "ניקוי יסודי של המערכת עם לחץ 200 בר"
                ],
                stats: [
                  { label: "זמן פתיחה ממוצע", value: "25 דקות" },
                  { label: "מניעת הישנות", value: "92%" },
                  { label: "שיעור הצלחה", value: "95%" }
                ],
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                icon: "🔍",
                title: "נזילה דחופה",
                time: "20-25 דקות",
                price: "החל מ-300 ₪",
                warranty: "שנתיים אחריות",
                success: "96% הצלחה באיתור",
                desc: "איתור וטיפול בנזילות נסתרות",
                features: [
                  "שימוש במצלמה תרמית ברזולוציה גבוהה",
                  "איתור ללא הרס - חיסכון של 60% בעלויות",
                  "תיקון מדויק עם ציוד מתקדם",
                  "מניעת נזקים עתידיים עם בדיקת לחץ"
                ],
                stats: [
                  { label: "דיוק איתור", value: "99.5%" },
                  { label: "חיסכון בהרס", value: "60%" },
                  { label: "שיעור הצלחה", value: "96%" }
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
                    זמן הגעה: {service.time}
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

          <motion.div
            className="mt-8 max-w-2xl mx-auto bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20"
            variants={fadeInScale}
          >
            <h3 className="text-xl font-bold text-blue-100 mb-2 flex items-center">
              <span className="text-2xl ml-2">💡</span>
              למה לבחור בנו?
            </h3>
            <ul className="grid grid-cols-2 gap-4">
              {[
                "מחירים שקופים וקבועים מראש",
                "אחריות כפולה על כל תיקון",
                "צוות מקצועי עם 15+ שנות ניסיון",
                "ציוד מתקדם ביותר בשוק",
                "זמינות 24/7 כולל שבתות וחגים",
                "97% שביעות רצון לקוחות"
              ].map((item, index) => (
                <li key={index} className="flex items-center text-blue-200">
                  <span className="text-yellow-400 ml-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Emergency Guide Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-500">
            מדריך מקיף למצבי חירום באינסטלציה
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "⚠️",
                title: "סימנים מקדימים",
                desc: "זיהוי מוקדם של בעיות אינסטלציה",
                points: [
                  "רעשים חריגים בצנרת",
                  "שינויים בלחץ המים",
                  "כתמי רטיבות על קירות",
                  "ריחות חריגים מהביוב"
                ],
                gradient: "from-yellow-500/20 via-orange-400/20 to-red-500/20"
              },
              {
                icon: "🚨",
                title: "פעולות מיידיות",
                desc: "צעדים ראשונים בזיהוי תקלה",
                points: [
                  "סגירת ברז מים ראשי",
                  "ניתוק חשמל מהאזור",
                  "תיעוד ראשוני של הנזק",
                  "יצירת קשר עם מוקד החירום"
                ],
                gradient: "from-red-500/20 via-rose-400/20 to-pink-500/20"
              },
              {
                icon: "🛡️",
                title: "מניעת נזקים משניים",
                desc: "הגנה על הרכוש והסביבה",
                points: [
                  "איסוף מים שדלפו",
                  "אוורור האזור הרטוב",
                  "הרחקת חפצים יקרי ערך",
                  "תיעוד לצרכי ביטוח"
                ],
                gradient: "from-blue-500/20 via-indigo-400/20 to-purple-500/20"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${item.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)" }}
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{item.title}</h3>
                <p className="text-blue-200 mb-4">{item.desc}</p>
                <ul className="space-y-2">
                  {item.points.map((point, pIndex) => (
                    <li key={pIndex} className="flex items-center text-blue-300">
                      <span className="text-yellow-400 ml-2">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Equipment and Technology Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            הטכנולוגיה המתקדמת ביותר בענף
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "📸",
                title: "מצלמה תרמית מתקדמת",
                model: "FLIR E96",
                features: [
                  "רזולוציה של 640x480 פיקסלים",
                  "רגישות תרמית של 0.03°C",
                  "זיהוי נזילות בעומק של עד 30 ס״מ",
                  "דיוק מיקום של 98.5%"
                ],
                benefits: [
                  "חיסכון של 60% בזמן איתור",
                  "הפחתת נזקי חציבה ב-85%",
                  "מניעת טעויות באיתור",
                  "תיעוד מלא של הבדיקה"
                ],
                savings: {
                  time: "60% פחות זמן איתור",
                  cost: "85% חיסכון בעלויות תיקון",
                  accuracy: "98.5% דיוק באיתור"
                },
                gradient: "from-red-500/20 via-orange-400/20 to-yellow-500/20"
              },
              {
                icon: "🔍",
                title: "מערכת צילום צנרת HD",
                model: "Ridgid SeeSnake",
                features: [
                  "מצלמת HD ברזולוציה 4K",
                  "תאורת LED חזקה במיוחד",
                  "כבל באורך 60 מטר",
                  "צילום וידאו והקלטה"
                ],
                benefits: [
                  "אבחון מדויק של הבעיה",
                  "תיעוד מלא למבטח",
                  "חיסכון בזמן אבחון",
                  "מניעת טיפולים מיותרים"
                ],
                savings: {
                  time: "50% פחות זמן אבחון",
                  cost: "70% חיסכון בטיפולים",
                  accuracy: "99% דיוק באבחון"
                },
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                icon: "💪",
                title: "מכונת שטיפה בלחץ",
                model: "Kärcher HD",
                features: [
                  "לחץ עבודה של 200 בר",
                  "ספיקה של 15 ליטר/דקה",
                  "מנוע תלת-פאזי חזק",
                  "ראשי ניקוי מתקדמים"
                ],
                benefits: [
                  "ניקוי יסודי של הצנרת",
                  "הסרת משקעים קשים",
                  "מניעת סתימות חוזרות",
                  "טיפול מהיר ויעיל"
                ],
                savings: {
                  time: "70% פחות זמן ניקוי",
                  cost: "60% חיסכון בטיפולים חוזרים",
                  accuracy: "95% הצלחה בניקוי"
                },
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              }
            ].map((tech, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${tech.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)" }}
              >
                <span className="text-4xl mb-4 block">{tech.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{tech.title}</h3>
                <div className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full inline-block mb-4">
                  דגם: {tech.model}
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">מפרט טכני</h4>
                  <ul className="space-y-2">
                    {tech.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-blue-300">
                        <span className="text-yellow-400 ml-2">⚡</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">יתרונות עיקריים</h4>
                  <ul className="space-y-2">
                    {tech.benefits.map((benefit, bIndex) => (
                      <li key={bIndex} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">✓</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-900/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">חיסכון והתייעלות</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center">
                      <div className="text-xl font-bold text-blue-100">{tech.savings.time}</div>
                      <div className="text-sm text-blue-300">זמן</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-blue-100">{tech.savings.cost}</div>
                      <div className="text-sm text-blue-300">עלות</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-blue-100">{tech.savings.accuracy}</div>
                      <div className="text-sm text-blue-300">דיוק</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 max-w-3xl mx-auto bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20"
            variants={fadeInScale}
          >
            <h3 className="text-xl font-bold text-blue-100 mb-4 flex items-center">
              <span className="text-2xl ml-2">🏆</span>
              היתרון התחרותי שלנו
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-bold text-cyan-300 mb-2">לעומת שיטות מסורתיות</h4>
                <ul className="space-y-2">
                  {[
                    "חיסכון של 65% בזמן הטיפול",
                    "הפחתת נזקי תיקון ב-80%",
                    "דיוק גבוה פי 3 באיתור",
                    "90% פחות טיפולים חוזרים"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">↗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-cyan-300 mb-2">החזר השקעה ללקוח</h4>
                <ul className="space-y-2">
                  {[
                    "חיסכון ממוצע של 2,500 ₪ לתיקון",
                    "הפחתת נזקים נלווים ב-85%",
                    "אחריות מורחבת על כל תיקון",
                    "מניעת הוצאות עתידיות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-yellow-400 ml-2">💰</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Standards and Regulations Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            תקנים ותקנות באינסטלציה
          </h2>
          
          <div className="max-w-4xl mx-auto bg-blue-900/30 rounded-2xl p-8 border border-blue-500/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                className="space-y-6"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4">תקנים מחייבים</h3>
                <ul className="space-y-4">
                  {[
                    { code: "ת״י 1205", desc: "מערכות שרברבות ובדיקתן" },
                    { code: "ת״י 5452", desc: "בדיקת מוצרים הבאים במגע עם מי שתייה" },
                    { code: "ת״י 4476", desc: "מערכות נקזים לבניינים" }
                  ].map((standard, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-yellow-400 ml-2 mt-1">📋</span>
                      <div>
                        <span className="text-blue-100 font-bold">{standard.code}</span>
                        <p className="text-blue-300 text-sm">{standard.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                className="space-y-6"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4">אישורים נדרשים</h3>
                <ul className="space-y-4">
                  {[
                    "רישיון קבלן רשום - סיווג 191",
                    "אישור משרד הבריאות למי שתייה",
                    "היתר רעלים לחומרי ניקוי",
                    "ביטוח אחריות מקצועית"
                  ].map((approval, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {approval}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            
            <motion.div
              className="mt-8 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20"
              variants={fadeInScale}
            >
              <h4 className="text-lg font-bold text-yellow-300 mb-2 flex items-center">
                <span className="ml-2">⚠️</span>
                חשוב לדעת
              </h4>
              <p className="text-blue-200">
                כל העבודות מבוצעות בהתאם לתקנים הישראליים ותחת פיקוח מקצועי. אנו מקפידים על שימוש בחומרים מאושרים בלבד ועמידה בכל דרישות החוק.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Repair Methods Comparison */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-transparent to-blue-950/50">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            השוואת שיטות תיקון מתקדמות
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "תיקון נזילות",
                methods: [
                  {
                    name: "החלפת צנרת",
                    time: "4-6 שעות",
                    cost: "גבוהה",
                    warranty: "10 שנים",
                    pros: ["פתרון ארוך טווח", "מניעת בעיות עתידיות"],
                    cons: ["עלות גבוהה", "זמן עבודה ארוך"]
                  },
                  {
                    name: "תיקון נקודתי",
                    time: "1-2 שעות",
                    cost: "נמוכה",
                    warranty: "שנה",
                    pros: ["מהיר", "עלות נמוכה"],
                    cons: ["פתרון זמני", "סיכוי לנזילות חוזרות"]
                  }
                ],
                gradient: "from-purple-500/20 to-pink-500/20"
              },
              {
                title: "פתיחת סתימות",
                methods: [
                  {
                    name: "קפיץ חשמלי",
                    time: "30-60 דקות",
                    cost: "בינונית",
                    warranty: "חצי שנה",
                    pros: ["יעיל לסתימות קשות", "לא פוגע בצנרת"],
                    cons: ["מוגבל בקוטר", "לא מתאים לכל סוגי הצנרת"]
                  },
                  {
                    name: "לחץ מים",
                    time: "15-30 דקות",
                    cost: "נמוכה",
                    warranty: "3 חודשים",
                    pros: ["מהיר", "ידידותי לסביבה"],
                    cons: ["לא מתאים לסתימות קשות"]
                  }
                ],
                gradient: "from-blue-500/20 to-cyan-500/20"
              },
              {
                title: "איטום רטיבות",
                methods: [
                  {
                    name: "איטום מתקדם",
                    time: "2-3 שעות",
                    cost: "גבוהה",
                    warranty: "5 שנים",
                    pros: ["פתרון מקיף", "עמידות גבוהה"],
                    cons: ["זמן ייבוש ארוך", "עלות גבוהה"]
                  },
                  {
                    name: "איטום זמני",
                    time: "1 שעה",
                    cost: "נמוכה",
                    warranty: "חודש",
                    pros: ["פתרון מהיר", "עלות נמוכה"],
                    cons: ["זמני בלבד", "עמידות נמוכה"]
                  }
                ],
                gradient: "from-green-500/20 to-emerald-500/20"
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${category.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-6">{category.title}</h3>
                <div className="space-y-6">
                  {category.methods.map((method, mIndex) => (
                    <div key={mIndex} className="bg-blue-900/30 rounded-lg p-4">
                      <h4 className="text-xl font-bold text-cyan-300 mb-2">{method.name}</h4>
                      <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                        <div className="text-blue-200">זמן: {method.time}</div>
                        <div className="text-blue-200">עלות: {method.cost}</div>
                        <div className="text-blue-200">אחריות: {method.warranty}</div>
                      </div>
                      <div className="space-y-2">
                        <div>
                          {method.pros.map((pro, pIndex) => (
                            <div key={pIndex} className="text-green-400 flex items-center">
                              <span className="ml-1">✓</span> {pro}
                            </div>
                          ))}
                        </div>
                        <div>
                          {method.cons.map((con, cIndex) => (
                            <div key={cIndex} className="text-red-400 flex items-center">
                              <span className="ml-1">✗</span> {con}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Plumber Selection Guide Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            המדריך המקיף לבחירת אינסטלטור חירום
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "קריטריונים חשובים",
                icon: "📋",
                items: [
                  {
                    title: "רישיונות והסמכות",
                    points: [
                      "רישיון קבלן רשום ממשרד העבודה",
                      "תעודת מקצוע אינסטלטור סוג 1",
                      "ביטוח אחריות מקצועית",
                      "חבר בארגון בעלי המקצוע"
                    ]
                  },
                  {
                    title: "ניסיון ומוניטין",
                    points: [
                      "מינימום 5 שנות ניסיון מוכח",
                      "דירוג Google מעל 4.5 כוכבים",
                      "תיק עבודות עם 50+ פרויקטים",
                      "המלצות מ-3 לקוחות אחרונים"
                    ]
                  },
                  {
                    title: "שירות ומקצועיות",
                    points: [
                      "זמינות 24/7 לקריאות חירום",
                      "הצעת מחיר בכתב לפני העבודה",
                      "אחריות בכתב על כל עבודה",
                      "מוקד שירות לקוחות זמין"
                    ]
                  }
                ],
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "שאלות מומלצות לבירור",
                icon: "❓",
                items: [
                  {
                    title: "מחירים ותשלומים",
                    points: [
                      "מה המחיר הכולל של השירות?",
                      "האם יש תשלום על הגעה?",
                      "האם המחיר כולל חלקים?",
                      "מה תנאי התשלום?"
                    ]
                  },
                  {
                    title: "זמינות ושירות",
                    points: [
                      "מה זמן ההגעה המובטח?",
                      "האם יש שירות 24/7?",
                      "האם יש צוותים זמינים?",
                      "מה קורה במקרה של תקלה חוזרת?"
                    ]
                  },
                  {
                    title: "אחריות וביטוח",
                    points: [
                      "מה תקופת האחריות?",
                      "האם יש ביטוח צד ג׳?",
                      "מה כולל כתב האחריות?",
                      "איך מטפלים בנזקים נלווים?"
                    ]
                  }
                ],
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              }
            ].map((section, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${section.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)" }}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl ml-4">{section.icon}</span>
                  <h3 className="text-2xl font-bold text-blue-100">{section.title}</h3>
                </div>

                <div className="space-y-6">
                  {section.items.map((item, iIndex) => (
                    <div key={iIndex} className="bg-blue-900/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-cyan-300 mb-3">{item.title}</h4>
                      <ul className="space-y-2">
                        {item.points.map((point, pIndex) => (
                          <li key={pIndex} className="flex items-center text-blue-300">
                            <span className="text-yellow-400 ml-2">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 max-w-3xl mx-auto bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl p-6 border border-red-500/20"
            variants={fadeInScale}
          >
            <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center">
              <span className="text-2xl ml-2">⚠️</span>
              דגלים אדומים - למה לשים לב
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-bold text-orange-300 mb-2">סימני אזהרה</h4>
                <ul className="space-y-2">
                  {[
                    "אי מתן הצעת מחיר בכתב",
                    "סירוב להציג רישיונות",
                    "מחיר נמוך באופן חשוד",
                    "לחץ לקבלת החלטה מיידית"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-red-200">
                      <span className="text-red-400 ml-2">⛔</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-orange-300 mb-2">התנהלות בעייתית</h4>
                <ul className="space-y-2">
                  {[
                    "שינוי מחיר באמצע עבודה",
                    "אי מתן אחריות בכתב",
                    "חוסר מקצועיות בשיחה",
                    "היעדר ציוד מתאים"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-red-200">
                      <span className="text-red-400 ml-2">⚠️</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 max-w-2xl mx-auto text-center"
            variants={fadeInScale}
          >
            <p className="text-blue-200 mb-4">
              בחירת אינסטלטור מקצועי היא קריטית למניעת נזקים ועלויות מיותרות.
              אנחנו מזמינים אותך ליצור קשר ולהתרשם מהמקצועיות והשירות שלנו.
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              צור קשר עכשיו
            </button>
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Preventive Maintenance Guide */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-transparent to-blue-950/50">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
            מדריך תחזוקה מונעת
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/20"
              variants={fadeInScale}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-6">בדיקות תקופתיות מומלצות</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "בדיקה חודשית",
                    tasks: [
                      "בדיקת לחץ מים",
                      "ניקוי מסנני ברזים",
                      "בדיקת נזילות נראות לעין"
                    ]
                  },
                  {
                    title: "בדיקה רבעונית",
                    tasks: [
                      "ניקוי סיפונים",
                      "בדיקת תקינות אטמים",
                      "בדיקת מערכת ניקוז מרכזית"
                    ]
                  },
                  {
                    title: "בדיקה שנתית",
                    tasks: [
                      "צילום צנרת מקיף",
                      "בדיקת תקינות דוד",
                      "ניקוי מקצועי של הביוב"
                    ]
                  }
                ].map((check, index) => (
                  <div key={index} className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">{check.title}</h4>
                    <ul className="space-y-2">
                      {check.tasks.map((task, tIndex) => (
                        <li key={tIndex} className="flex items-center text-blue-200">
                          <span className="text-green-400 ml-2">✓</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="space-y-6"
              variants={fadeInScale}
            >
              <div className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-2xl font-bold text-blue-100 mb-4">טיפים למניעת תקלות</h3>
                <ul className="space-y-3">
                  {[
                    "הימנעו מהשלכת פסולת לאסלה",
                    "אל תשפכו שמן במערכת הניקוז",
                    "טפלו בנזילות קטנות מיד",
                    "שמרו על ניקיון מסננים",
                    "בצעו שטיפת צנרת תקופתית",
                    "התקינו מרכך מים למניעת אבנית"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center text-blue-200">
                      <span className="text-yellow-400 ml-2">💡</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-6 border border-green-500/20">
                <h3 className="text-2xl font-bold text-green-300 mb-4">חיסכון בעלויות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "תחזוקה שוטפת",
                      saving: "חיסכון של 60% בתיקונים",
                      desc: "מניעת נזקים גדולים ויקרים"
                    },
                    {
                      title: "טיפול מונע",
                      saving: "חיסכון של 40% במים",
                      desc: "מניעת בזבוז מים מנזילות"
                    },
                    {
                      title: "בדיקות תקופתיות",
                      saving: "חיסכון של 50% בחשמל",
                      desc: "שיפור יעילות מערכות חימום"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-blue-900/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-green-300">{item.title}</h4>
                      <p className="text-green-400 text-sm">{item.saving}</p>
                      <p className="text-blue-200 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Bathroom Renovation Guide */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-500">
            מדריך מקיף לשיפוץ אמבטיה
          </h2>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/20"
                variants={fadeInScale}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl ml-4">📋</span>
                  <h3 className="text-2xl font-bold text-blue-100">תכנון והכנה</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">מדידות ותכנון</h4>
                    <ul className="space-y-2">
                      {[
                        "מדידת החדר והכנת תוכנית",
                        "בחירת סגנון עיצובי",
                        "תכנון נקודות חשמל ואינסטלציה",
                        "הכנת תקציב מפורט"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-200">
                          <span className="text-yellow-400 ml-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">בחירת חומרים</h4>
                    <ul className="space-y-2">
                      {[
                        "קרמיקה ואריחים",
                        "כלים סניטריים",
                        "ברזים ואביזרים",
                        "תאורה וחשמל"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-200">
                          <span className="text-yellow-400 ml-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/20"
                variants={fadeInScale}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl ml-4">🔧</span>
                  <h3 className="text-2xl font-bold text-blue-100">עבודות תשתית</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">הכנת התשתית</h4>
                    <ul className="space-y-2">
                      {[
                        "פירוק והריסה",
                        "החלפת צנרת מים",
                        "החלפת צנרת ביוב",
                        "הכנת תשתית חשמל"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-200">
                          <span className="text-yellow-400 ml-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">איטום ותשתיות</h4>
                    <ul className="space-y-2">
                      {[
                        "איטום רצפה וקירות",
                        "הכנת שיפועים לניקוז",
                        "בידוד אקוסטי",
                        "תיקוני טיח ובטון"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-200">
                          <span className="text-yellow-400 ml-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-blue-900/30 rounded-xl p-6 border border-blue-500/20"
                variants={fadeInScale}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl ml-4">✨</span>
                  <h3 className="text-2xl font-bold text-blue-100">גמרים והתקנות</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">עבודות גמר</h4>
                    <ul className="space-y-2">
                      {[
                        "חיפוי קירות",
                        "ריצוף",
                        "התקנת כלים סניטריים",
                        "התקנת ארונות"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-200">
                          <span className="text-yellow-400 ml-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-950/30 rounded-lg p-4">
                    <h4 className="text-lg font-bold text-cyan-300 mb-2">גימורים סופיים</h4>
                    <ul className="space-y-2">
                      {[
                        "התקנת ברזים ואביזרים",
                        "חיבורי חשמל ותאורה",
                        "סיליקון ורובה",
                        "ניקיון סופי"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-200">
                          <span className="text-yellow-400 ml-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8"
              variants={staggerChildren}
            >
              <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-6 border border-green-500/20">
                <h3 className="text-2xl font-bold text-green-300 mb-4 flex items-center">
                  <span className="ml-2">💡</span>
                  טיפים חשובים
                </h3>
                <ul className="space-y-3">
                  {[
                    "תכננו תקציב עם 15% רזרבה",
                    "בחרו חומרים עמידים למים",
                    "הקפידו על איטום מקצועי",
                    "השאירו גישה לנקודות ביקורת",
                    "תעדו את מיקום הצנרת",
                    "בחרו בעלי מקצוע מורשים"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center text-green-200">
                      <span className="text-green-400 ml-2">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-2xl font-bold text-blue-300 mb-4 flex items-center">
                  <span className="ml-2">⏱️</span>
                  לוח זמנים מומלץ
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      phase: "תכנון והכנה",
                      time: "שבוע",
                      tasks: "תכנון, בחירת חומרים והזמנות"
                    },
                    {
                      phase: "פירוק והכנה",
                      time: "3-4 ימים",
                      tasks: "הריסה ופינוי, הכנת תשתיות"
                    },
                    {
                      phase: "עבודות רטובות",
                      time: "5-7 ימים",
                      tasks: "איטום, טיח, התקנת צנרת"
                    },
                    {
                      phase: "גמרים",
                      time: "4-5 ימים",
                      tasks: "ריצוף, חיפוי והתקנות"
                    }
                  ].map((phase, index) => (
                    <div key={index} className="bg-blue-900/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-cyan-300">{phase.phase}</h4>
                      <p className="text-blue-200 text-sm">משך: {phase.time}</p>
                      <p className="text-blue-300 text-sm">{phase.tasks}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Emergency Process Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-transparent to-blue-950/50">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            תהליך הטיפול בחירום
          </h2>
          
          <div className="max-w-5xl mx-auto">
            {[
              {
                step: 1,
                title: "יצירת קשר",
                time: "מיידי",
                desc: "שיחה מהירה עם צוות המוקד המקצועי שלנו",
                icon: "📞",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                step: 2,
                title: "הגעת צוות",
                time: "תוך 20-30 דקות",
                desc: "צוות מקצועי מגיע עם כל הציוד הנדרש",
                icon: "🚗",
                gradient: "from-purple-500 to-purple-600"
              },
              {
                step: 3,
                title: "אבחון מהיר",
                time: "5-10 דקות",
                desc: "בדיקה מקיפה ואיתור מדויק של הבעיה",
                icon: "🔍",
                gradient: "from-green-500 to-green-600"
              },
              {
                step: 4,
                title: "טיפול מיידי",
                time: "30-60 דקות",
                desc: "פתרון מקצועי ומהיר של הבעיה",
                icon: "🛠",
                gradient: "from-orange-500 to-orange-600"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="flex items-center mb-8 relative"
                variants={fadeInScale}
              >
                <div className={`bg-gradient-to-r ${step.gradient} w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg`}>
                  {step.icon}
                </div>
                <div className="mr-6 flex-1">
                  <h3 className="text-2xl font-bold text-blue-100 mb-1">
                    {step.title}
                  </h3>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-400 ml-2">⏱</span>
                    <span className="text-blue-300">{step.time}</span>
                  </div>
                  <p className="text-blue-200">{step.desc}</p>
                </div>
                {index < 3 && (
                  <div className="absolute h-16 w-1 bg-gradient-to-b from-blue-500/50 to-transparent top-full right-8" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Emergency Tips Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            טיפים חשובים למקרה חירום
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "פיצוץ צינור",
                icon: "🚰",
                tips: [
                  "סגרו מיד את ברז המים הראשי",
                  "נתקו חשמל מהאזור הרטוב",
                  "צלמו את הנזק לביטוח",
                  "אספו מים עומדים במהירות"
                ],
                gradient: "from-blue-500/20 to-cyan-500/20"
              },
              {
                title: "סתימה חמורה",
                icon: "🚽",
                tips: [
                  "הפסיקו שימוש בכל הכלים הסניטריים",
                  "פתחו חלונות לאוורור",
                  "מנעו מילדים גישה לאזור",
                  "אל תנסו חומרים כימיים חריפים"
                ],
                gradient: "from-purple-500/20 to-violet-500/20"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${item.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)" }}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl ml-4">{item.icon}</span>
                  <h3 className="text-2xl font-bold text-blue-100">{item.title}</h3>
                </div>
                <ul className="space-y-3">
                  {item.tips.map((tip, tIndex) => (
                    <li key={tIndex} className="flex items-center text-blue-200">
                      <span className="text-yellow-400 ml-2 text-xl">⚠️</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-red-900/30 via-orange-900/30 to-red-900/30 p-8 rounded-2xl border border-red-500/20"
          variants={fadeInScale}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-100 mb-6">
            זקוקים לעזרה דחופה?
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-400">
              אנחנו כאן בשבילכם 24/7
            </span>
          </h2>
          <p className="text-xl text-blue-200 mb-8">
            צוות המומחים שלנו זמין לכל קריאת חירום
            <br />
            <span className="text-green-400 font-semibold">מענה מיידי ומקצועי תוך דקות</span>
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <motion.a
              href="tel:1800-800-800"
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg flex items-center"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(239, 68, 68, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">🚨</span>
              חייגו עכשיו לחירום
            </motion.a>
            <div className="text-blue-200">
              - או -
            </div>
            <motion.button
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg flex items-center"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">💬</span>
              צ׳אט מיידי עם צוות החירום
            </motion.button>
          </div>
        </motion.div>
      </AnimatedSection>
    </DarkGradientLayout>
  );
}
