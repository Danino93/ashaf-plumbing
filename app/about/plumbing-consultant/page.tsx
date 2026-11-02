'use client';

import DarkGradientLayout from "@/app/components/layouts/DarkGradientLayout";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeInScale = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
}

// קומפוננטה שתעטוף כל סקשן ותפעיל אנימציה כשהוא נכנס לתצוגה
function AnimatedSection({ children, className = "" }: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      className={`mb-16 ${className}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

export default function PlumbingConsultantPage() {
  return (
    <DarkGradientLayout
      title="יועץ אינסטלציה מקצועי"
      subtitle="ייעוץ מקצועי לתכנון וביצוע מערכות אינסטלציה"
      description="שירותי ייעוץ מקיפים לפרויקטים פרטיים ומסחריים, תכנון מערכות, פיקוח על ביצוע ופתרון בעיות מורכבות"
    >
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-3xl font-bold text-blue-100 mb-6">למה צריך יועץ אינסטלציה?</h2>
              <motion.ul 
                className="space-y-4 text-gray-300"
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                {[
                  {
                    text: "חיסכון משמעותי בעלויות ארוכות טווח",
                    subtext: "תכנון נכון מונע בעיות עתידיות ומייעל את המערכת"
                  },
                  {
                    text: "תכנון מותאם לצרכים הספציפיים שלכם",
                    subtext: "פתרונות מדויקים המתחשבים בדרישות ובתקציב"
                  },
                  {
                    text: "ליווי מקצועי לאורך כל הדרך",
                    subtext: "מהתכנון הראשוני ועד לסיום הביצוע"
                  },
                  {
                    text: "עמידה בתקנים ובדרישות החוק",
                    subtext: "הבטחת איכות ובטיחות המערכת"
                  }
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex flex-col"
                    variants={{
                      initial: { opacity: 0, x: -20 },
                      animate: { opacity: 1, x: 0 }
                    }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex items-center">
                      <span className="text-blue-400 ml-2 text-xl">✓</span>
                      <span className="font-semibold">{item.text}</span>
                    </div>
                    <span className="text-sm text-gray-400 mr-6">{item.subtext}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-6">תחומי התמחות</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    title: "תכנון מערכות",
                    desc: "תכנון מפורט של מערכות אינסטלציה",
                    stats: "מעל 500 פרויקטים",
                    icon: "📋"
                  },
                  {
                    title: "פיקוח ובקרה",
                    desc: "פיקוח צמוד על ביצוע העבודות",
                    stats: "100% עמידה בתקנים",
                    icon: "👁"
                  },
                  {
                    title: "ייעוץ טכני",
                    desc: "פתרונות לבעיות מורכבות",
                    stats: "98% הצלחה",
                    icon: "💡"
                  },
                  {
                    title: "בדיקות איכות",
                    desc: "בדיקות מקיפות ואישורי תקינה",
                    stats: "אפס תקלות",
                    icon: "✓"
                  }
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    className="p-4 bg-blue-800/20 rounded-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center mb-2">
                      <span className="text-2xl ml-2">{service.icon}</span>
                      <h4 className="font-semibold text-blue-200">{service.title}</h4>
                    </div>
                    <p className="text-gray-300 text-sm mb-2">{service.desc}</p>
                    <p className="text-blue-300 text-xs font-semibold">{service.stats}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Services Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">שירותי ייעוץ מקיפים</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תכנון ראשוני</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1.</span>
                  ניתוח צרכים ודרישות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2.</span>
                  הערכת עלויות ראשונית
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3.</span>
                  בחינת אפשרויות תכנון
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4.</span>
                  הכנת תוכנית עקרונית
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">חיסכון ממוצע של 30% בעלויות</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תכנון מפורט</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1.</span>
                  שרטוטים מפורטים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2.</span>
                  מפרטים טכניים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3.</span>
                  כתבי כמויות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4.</span>
                  הנחיות ביצוע
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">דיוק של 99% בתכנון</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">פיקוח וליווי</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1.</span>
                  פיקוח על הביצוע
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2.</span>
                  בקרת איכות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3.</span>
                  פתרון בעיות בשטח
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4.</span>
                  אישור חשבונות
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">ליווי צמוד לכל אורך הפרויקט</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Expertise Areas */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">תחומי מומחיות</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מבנים פרטיים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  בתים פרטיים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  דירות יוקרה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  מבני מגורים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  שיפוצים מקיפים
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מבנים מסחריים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  משרדים ומסחר
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  מבני תעשייה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  מוסדות ציבור
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  מבני חינוך
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Standards and Regulations */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">תקינה ותקנות באינסטלציה</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תקנים ישראליים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📜</span>
                  ת"י 1205 - מערכות שרברבות
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📜</span>
                  ת"י 5452 - איכות מי שתייה
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📜</span>
                  ת"י 6226 - מערכות נקזים
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📜</span>
                  ת"י 158 - צנרת פלסטיק
                </li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-200">100% עמידה בתקנים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">דרישות רגולטוריות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">⚖️</span>
                  חוק התכנון והבנייה
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">⚖️</span>
                  תקנות המים והביוב
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">⚖️</span>
                  הנחיות משרד הבריאות
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">⚖️</span>
                  תקנות איכות הסביבה
                </li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-200">מעודכן לשנת 2024</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אישורים נדרשים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">✔️</span>
                  היתרי בנייה
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">✔️</span>
                  אישורי מעבדה
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">✔️</span>
                  תעודות בדיקה
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">✔️</span>
                  אישורי תקינה
                </li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-200">ליווי מלא בתהליך הרישוי</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Case Studies */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">חקר מקרים - פרויקטים מורכבים</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מגדל מגורים יוקרתי - תל אביב</h3>
              <div className="space-y-4">
                <p className="text-gray-300">תכנון מערכת אינסטלציה ל-40 קומות עם מערכת סחרור חכמה</p>
                <div className="space-y-2 mb-4">
                  <h4 className="text-blue-200 font-semibold">אתגרים:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    <li>לחץ מים לא אחיד בקומות הגבוהות</li>
                    <li>צריכת אנרגיה גבוהה במערכת הסחרור</li>
                    <li>דרישות מחמירות לאיכות מים</li>
                  </ul>
                </div>
                <div className="space-y-2 mb-4">
                  <h4 className="text-blue-200 font-semibold">פתרונות:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    <li>מערכת בקרת לחץ חכמה עם 4 אזורי לחץ</li>
                    <li>משאבות סחרור בעלות נצילות גבוהה</li>
                    <li>מערכת טיהור מים מתקדמת UV+RO</li>
                  </ul>
                </div>
                <div className="flex flex-col space-y-2 text-gray-300">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🏗️</span>
                    <span>היקף: 120 יחידות דיור, 40 קומות</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">⏱️</span>
                    <span>משך: 24 חודשים</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💰</span>
                    <span>חיסכון: 40% בעלויות תפעול</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📊</span>
                    <span>ROI: החזר השקעה תוך 3.5 שנים</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מרכז מסחרי - ירושלים</h3>
              <div className="space-y-4">
                <p className="text-gray-300">פתרון מורכב למערכת ביוב וניקוז בשטח 15,000 מ"ר</p>
                <div className="space-y-2 mb-4">
                  <h4 className="text-blue-200 font-semibold">אתגרים:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    <li>מערכת ביוב מורכבת ל-200 חנויות</li>
                    <li>שפכים תעשייתיים ממסעדות</li>
                    <li>תשתית קיימת מוגבלת</li>
                  </ul>
                </div>
                <div className="space-y-2 mb-4">
                  <h4 className="text-blue-200 font-semibold">פתרונות:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    <li>מערכת טיפול קדם אוטומטית</li>
                    <li>מפרידי שומן חכמים עם ניטור</li>
                    <li>מערכת שאיבה מתקדמת עם גיבוי</li>
                  </ul>
                </div>
                <div className="flex flex-col space-y-2 text-gray-300">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🏢</span>
                    <span>היקף: 200 חנויות, 15,000 מ"ר</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">⏱️</span>
                    <span>משך: 18 חודשים</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💰</span>
                    <span>חיסכון: 35% בצריכת מים</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📊</span>
                    <span>הפחתה של 90% בתקלות ביוב</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מתחם הייטק - הרצליה פיתוח</h3>
              <div className="space-y-4">
                <p className="text-gray-300">תכנון ויישום מערכת אינסטלציה ירוקה למתחם משרדים</p>
                <div className="space-y-2 mb-4">
                  <h4 className="text-blue-200 font-semibold">אתגרים:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    <li>דרישות תקן LEED Platinum</li>
                    <li>צריכת מים גבוהה במגדלי קירור</li>
                    <li>מערכות מחשוב הדורשות קירור</li>
                  </ul>
                </div>
                <div className="space-y-2 mb-4">
                  <h4 className="text-blue-200 font-semibold">פתרונות:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    <li>מערכת מחזור מים אפורים</li>
                    <li>קירור היברידי חסכוני</li>
                    <li>מערכת ניהול מים חכמה</li>
                  </ul>
                </div>
                <div className="flex flex-col space-y-2 text-gray-300">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🏢</span>
                    <span>היקף: 25,000 מ"ר, 3 בניינים</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">⏱️</span>
                    <span>משך: 16 חודשים</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💰</span>
                    <span>חיסכון: 60% בצריכת מים</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🌱</span>
                    <span>תקן LEED Platinum הושג</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Green Solutions */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">פתרונות ירוקים וחסכוניים</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות מחזור מים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">🌱</span>
                  מערכות טיהור מים אפורים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">🌱</span>
                  איסוף וניצול מי גשמים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">🌱</span>
                  מערכות השקיה חכמות
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">🌱</span>
                  סינון מים מתקדם
                </li>
              </ul>
              <div className="mt-4 p-3 bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-200">חיסכון של עד 40% בצריכת המים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">חיסכון באנרגיה</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">⚡</span>
                  משאבות חום יעילות
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">⚡</span>
                  בידוד צנרת מתקדם
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">⚡</span>
                  מערכות סולאריות
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">⚡</span>
                  בקרת אנרגיה חכמה
                </li>
              </ul>
              <div className="mt-4 p-3 bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-200">חיסכון של עד 50% בצריכת החשמל</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">חומרים ידידותיים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">♻️</span>
                  צנרת מחומרים ממוחזרים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">♻️</span>
                  אביזרים חסכוניים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">♻️</span>
                  ברזים אקולוגיים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">♻️</span>
                  מסנני מים טבעיים
                </li>
              </ul>
              <div className="mt-4 p-3 bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-200">תקן ירוק 5281</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Materials Guide */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך לבחירת חומרים</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">צנרת מים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  צנרת SP - עמידות גבוהה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  צנרת PPR - חיבור בריתוך
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  צנרת PEX - גמישות מרבית
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  נחושת - למים חמים
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">אחריות ל-10 שנים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות ביוב</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  HDPE - עמידות כימית
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  PVC - קל להתקנה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  יציקת ברזל - חוזק מכני
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  PP - עמידות בחום
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">תקן 4476</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אביזרי קצה</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  ברזים חסכוניים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  מסננים מתקדמים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  מגופים אוטומטיים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔵</span>
                  שסתומי בטיחות
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">חיסכון של 30% במים</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Safety Guide */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך בטיחות מקיף</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מניעת נזקי מים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  מערכות גילוי הצפה
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  ברזי ניתוק אוטומטיים
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  איטום מקצועי
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  בקרת לחץ מים
                </li>
              </ul>
              <div className="mt-4 p-3 bg-red-900/20 rounded-lg">
                <p className="text-sm text-red-200">מניעת 95% מנזקי מים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">בטיחות מערכות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  הגנה מפני קורוזיה
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  מניעת זרימה חוזרת
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  בקרת טמפרטורה
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">⚠️</span>
                  הגנה מפני קפיאה
                </li>
              </ul>
              <div className="mt-4 p-3 bg-red-900/20 rounded-lg">
                <p className="text-sm text-red-200">תקן בטיחות 5452</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* System Comparison */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">השוואת מערכות אינסטלציה</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות מים חמים</h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">דוד שמש</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>חיסכון באנרגיה:</div>
                    <div className="text-green-400">70%</div>
                    <div>עלות התקנה:</div>
                    <div>₪4,000-6,000</div>
                    <div>אורך חיים:</div>
                    <div>15-20 שנים</div>
                    <div>תחזוקה שנתית:</div>
                    <div>₪200-300</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">משאבת חום</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>חיסכון באנרגיה:</div>
                    <div className="text-green-400">65%</div>
                    <div>עלות התקנה:</div>
                    <div>₪8,000-12,000</div>
                    <div>אורך חיים:</div>
                    <div>12-15 שנים</div>
                    <div>תחזוקה שנתית:</div>
                    <div>₪400-600</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">דוד חשמלי</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>חיסכון באנרגיה:</div>
                    <div className="text-yellow-400">30%</div>
                    <div>עלות התקנה:</div>
                    <div>₪1,500-2,500</div>
                    <div>אורך חיים:</div>
                    <div>8-10 שנים</div>
                    <div>תחזוקה שנתית:</div>
                    <div>₪150-250</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות סינון</h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">סינון מרכזי</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>יעילות סינון:</div>
                    <div className="text-green-400">95%</div>
                    <div>עלות התקנה:</div>
                    <div>₪3,000-5,000</div>
                    <div>החלפת מסנן:</div>
                    <div>כל 6 חודשים</div>
                    <div>הגנה מפני:</div>
                    <div>חול, חלודה, משקעים</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">מסנן UV</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>יעילות סינון:</div>
                    <div className="text-green-400">99%</div>
                    <div>עלות התקנה:</div>
                    <div>₪2,000-3,500</div>
                    <div>החלפת נורה:</div>
                    <div>שנתית</div>
                    <div>הגנה מפני:</div>
                    <div>חיידקים, וירוסים</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">אוסמוזה הפוכה</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>יעילות סינון:</div>
                    <div className="text-green-400">98%</div>
                    <div>עלות התקנה:</div>
                    <div>₪4,500-7,000</div>
                    <div>החלפת ממברנה:</div>
                    <div>כל 2-3 שנים</div>
                    <div>הגנה מפני:</div>
                    <div>מתכות, מלחים, כלור</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות ניקוז</h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">ניקוז כבידה</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>אמינות:</div>
                    <div className="text-yellow-400">85%</div>
                    <div>עלות התקנה:</div>
                    <div>₪2,000-4,000</div>
                    <div>תחזוקה:</div>
                    <div>מינימלית</div>
                    <div>מגבלות:</div>
                    <div>תלוי שיפועים</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">שאיבה מאולצת</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>אמינות:</div>
                    <div className="text-green-400">95%</div>
                    <div>עלות התקנה:</div>
                    <div>₪5,000-8,000</div>
                    <div>תחזוקה:</div>
                    <div>בינונית</div>
                    <div>יתרונות:</div>
                    <div>גמישות בתכנון</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-200">מערכת ואקום</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                    <div>אמינות:</div>
                    <div className="text-green-400">98%</div>
                    <div>עלות התקנה:</div>
                    <div>₪10,000-15,000</div>
                    <div>תחזוקה:</div>
                    <div>גבוהה</div>
                    <div>יתרונות:</div>
                    <div>חיסכון במים</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 p-4 bg-blue-900/20 rounded-lg text-center">
            <p className="text-gray-300 text-sm">
              * המחירים המוצגים הם הערכה בלבד ועשויים להשתנות בהתאם לגודל המערכת, תנאי השטח ודרישות מיוחדות
            </p>
          </div>
        </AnimatedSection>

        {/* New Construction Guide */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך לבנייה חדשה</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תכנון מקדים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  סקר צרכים מפורט
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  תכנון נקודות מים
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  חישובי עומסים
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  תיאום מערכות
                </li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-200">חיסכון של 40% בעלויות</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">ביצוע ופיקוח</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  בקרת איכות התקנה
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  בדיקות לחץ
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  צילומי צנרת
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">📋</span>
                  אישורי תקינה
                </li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-200">ליווי צמוד לכל אורך הדרך</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Process Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">תהליך העבודה המקצועי שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "פגישת ייעוץ ראשונית",
                content: [
                  "ניתוח מעמיק של צרכי הלקוח",
                  "הגדרת מטרות ויעדים מדידים",
                  "סקירת אילוצים ומגבלות",
                  "הערכת תקציב ראשונית"
                ],
                timeline: "2-3 ימי עבודה",
                deliverables: "דו״ח צרכים ומסמך אפיון ראשוני",
                icon: "👥",
                quality: "בקרת התאמה לדרישות התקן"
              },
              {
                title: "תכנון ראשוני",
                content: [
                  "הכנת סקיצות ותוכניות עקרוניות",
                  "בחינת חלופות טכנולוגיות",
                  "תחשיבי עלות-תועלת",
                  "הצגת פתרונות אפשריים"
                ],
                timeline: "5-7 ימי עבודה",
                deliverables: "תוכנית עקרונית ואומדן עלויות",
                icon: "📝",
                quality: "בדיקת היתכנות הנדסית"
              },
              {
                title: "תכנון מפורט",
                content: [
                  "שרטוטים מפורטים בתלת מימד",
                  "מפרטים טכניים מלאים",
                  "כתבי כמויות מדויקים",
                  "תיאום מול יועצים נוספים"
                ],
                timeline: "10-14 ימי עבודה",
                deliverables: "תיק תכנון מלא ומפרטים",
                icon: "📊",
                quality: "בקרת תכנון ע״י מהנדס בכיר"
              },
              {
                title: "פיקוח וליווי",
                content: [
                  "פיקוח צמוד על הביצוע",
                  "בדיקות איכות שוטפות",
                  "תיעוד ודיווח יומי",
                  "בקרת חשבונות קבלנים"
                ],
                timeline: "לאורך כל הפרויקט",
                deliverables: "דוחות פיקוח ואישורי ביצוע",
                icon: "👁",
                quality: "בדיקות מעבדה ואישורי תקינה"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold text-blue-200 mb-4">{step.title}</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-blue-200 mb-2">פעולות עיקריות:</h4>
                    <ul className="text-gray-300 space-y-2">
                      {step.content.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-400 ml-2 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-blue-500/20 pt-4">
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-blue-400 ml-2">⏱️</span>
                      <span className="font-semibold">לוח זמנים:</span>
                      <span className="mr-2">{step.timeline}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-300 mb-2">
                      <span className="text-blue-400 ml-2">📋</span>
                      <span className="font-semibold">תוצרים:</span>
                      <span className="mr-2">{step.deliverables}</span>
                    </div>

                    <div className="flex items-center text-gray-300">
                      <span className="text-blue-400 ml-2">✓</span>
                      <span className="font-semibold">בקרת איכות:</span>
                      <span className="mr-2">{step.quality}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-blue-900/20 rounded-xl">
            <h3 className="text-xl font-bold text-blue-100 mb-4 text-center">מחויבות לאיכות ועמידה בלוחות זמנים</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl mb-2">⏱️</div>
                <h4 className="text-lg font-semibold text-blue-200 mb-2">זמני תגובה</h4>
                <p className="text-gray-300">מענה ראשוני תוך 24 שעות</p>
              </div>
              <div>
                <div className="text-2xl mb-2">📊</div>
                <h4 className="text-lg font-semibold text-blue-200 mb-2">דיוק בביצוע</h4>
                <p className="text-gray-300">99% דיוק בתכנון ובביצוע</p>
              </div>
              <div>
                <div className="text-2xl mb-2">💯</div>
                <h4 className="text-lg font-semibold text-blue-200 mb-2">שביעות רצון</h4>
                <p className="text-gray-300">אחריות מלאה על כל שלב</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Call to Action */}
        <AnimatedSection>
          <motion.div 
            className="bg-blue-900/30 p-8 rounded-xl border border-blue-500/20 text-center"
            variants={fadeInScale}
          >
            <h2 className="text-3xl font-bold text-blue-100 mb-4">מעוניינים בייעוץ מקצועי?</h2>
            <p className="text-gray-300 mb-6">
              צוות המומחים שלנו ישמח לעזור לכם בתכנון וביצוע מערכת האינסטלציה המושלמת עבורכם
            </p>
            <motion.div
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="tel:1800-800-800"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full text-xl font-bold transition-all duration-300"
              >
                צרו קשר לייעוץ ראשוני
              </a>
            </motion.div>
          </motion.div>
        </AnimatedSection>
      </main>
    </DarkGradientLayout>
  );
}
