'use client';

import DarkGradientLayout from "@/app/components/layouts/DarkGradientLayout";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

// אנימציות בסיסיות לשימוש חוזר
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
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
  initial: { opacity: 1, scale: 0.8 },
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
      initial={{ opacity: 1, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

export default function CertifiedPlumberPage() {
  return (
    <DarkGradientLayout
      title="אינסטלטור מוסמך ומקצועי"
      subtitle="שירותי אינסטלציה מקצועיים עם אחריות מלאה"
      description="פתרונות אינסטלציה מתקדמים לבית ולעסק, זמינות 24/7, מחירים הוגנים ושירות אמין"
    >
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 1, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-3xl font-bold text-blue-100 mb-6">למה לבחור באינסטלטור מוסמך?</h2>
              <motion.ul 
                className="space-y-4 text-gray-300"
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                {[
                  {
                    text: "מקצועיות ומומחיות מוכחת",
                    subtext: "15+ שנות ניסיון בתחום האינסטלציה"
                  },
                  {
                    text: "זמינות 24/7 לקריאות דחופות",
                    subtext: "זמן הגעה ממוצע של 30 דקות"
                  },
                  {
                    text: "אחריות מלאה על כל עבודה",
                    subtext: "כולל אחריות כפולה על חלקים ועבודה"
                  },
                  {
                    text: "שקיפות מלאה במחירים",
                    subtext: "הצעת מחיר מפורטת לפני תחילת העבודה"
                  }
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex flex-col"
                    variants={{
                      initial: { opacity: 1, x: -20 },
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
              initial={{ opacity: 1, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-6">שירותים מובילים</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    title: "פתיחת סתימות",
                    desc: "מערכת שטיפה בלחץ עד 200 בר",
                    stats: "95% הצלחה בביקור ראשון",
                    subStats: "זמן ממוצע: 45 דקות",
                    features: ["מצלמת צנרת HD", "קפיץ חשמלי מקצועי", "ציוד אולטרה-סוני"],
                    icon: "🚰"
                  },
                  {
                    title: "איתור נזילות",
                    desc: "מכשור תרמי ואקוסטי מתקדם",
                    stats: "דיוק של 99.9%",
                    subStats: "חיסכון ממוצע: 35% בנזקי מים",
                    features: ["מצלמה תרמית FLIR", "חיישני לחץ דיגיטליים", "גלאי גז מתקדם"],
                    icon: "💧"
                  },
                  {
                    title: "החלפת צנרת",
                    desc: "טכנולוגיית שרוול פנימי מתקדמת",
                    stats: "אחריות ל-10 שנים",
                    subStats: "חיסכון של 40% בזמן ביצוע",
                    features: ["צנרת SP מחוזקת", "חיבורי פיוז'ן מתקדמים", "בדיקת לחץ דיגיטלית"],
                    icon: "🔧"
                  },
                  {
                    title: "שירותי חירום",
                    desc: "צוותים מקצועיים 24/7",
                    stats: "הגעה תוך 30 דקות",
                    subStats: "97% שביעות רצון",
                    features: ["ניידות מצוידות במלאי", "צוות של 2 טכנאים", "ציוד חירום מתקדם"],
                    icon: "🚨"
                  }
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    className="p-6 bg-blue-800/20 rounded-lg"
                    initial={{ opacity: 1, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center mb-3">
                      <span className="text-3xl ml-2">{service.icon}</span>
                      <h4 className="font-bold text-xl text-blue-200">{service.title}</h4>
                    </div>
                    <p className="text-gray-300 text-sm mb-3">{service.desc}</p>
                    <div className="bg-blue-900/30 p-3 rounded-lg mb-3">
                      <p className="text-blue-300 font-semibold">{service.stats}</p>
                      <p className="text-blue-400 text-sm">{service.subStats}</p>
                    </div>
                    <ul className="text-gray-400 text-sm space-y-1">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center">
                          <span className="text-green-400 ml-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Services Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">שירותי אינסטלציה מקיפים</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">טיפול בסתימות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  פתיחת סתימות בכיור
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  שחרור סתימות בביוב
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  ניקוי בלחץ מים גבוה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  צילום וידאו של צנרת
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">הגעה תוך 30 דקות</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">איתור וטיפול בנזילות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  איתור נזילות מתקדם
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  תיקון נזילות בצנרת
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  החלפת צינורות פגומים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  בדיקות לחץ מים
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">ציוד מתקדם לאיתור מדויק</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">התקנות ושיפוצים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  התקנת כלים סניטריים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  החלפת צנרת ישנה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  שיפוץ חדרי אמבטיה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">•</span>
                  התקנת מערכות מים
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">אחריות ל-10 שנים</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Materials Comparison Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">השוואת חומרים וצנרת</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">צנרת מים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">צנרת SP</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 50 שנה מינימום</p>
                    <p>• עלות: ₪85-120 למטר</p>
                    <p>• תחזוקה: כמעט ללא צורך</p>
                    <p>• מתאים במיוחד: בנייה חדשה</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">צנרת PPR</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 30 שנה</p>
                    <p>• עלות: ₪45-70 למטר</p>
                    <p>• תחזוקה: בדיקה שנתית</p>
                    <p>• מתאים במיוחד: מים חמים</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">צנרת PEX</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 25 שנה</p>
                    <p>• עלות: ₪35-50 למטר</p>
                    <p>• תחזוקה: בדיקה כל 3 שנים</p>
                    <p>• מתאים במיוחד: שיפוצים</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">המלצה: SP לבנייה חדשה, PEX לשיפוצים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות ביוב</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">HDPE</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות כימית: גבוהה מאוד</p>
                    <p>• עלות: ₪120-150 למטר</p>
                    <p>• תחזוקה: מינימלית</p>
                    <p>• מתאים: לתעשייה ומסחר</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">PVC</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: טובה</p>
                    <p>• עלות: ₪40-60 למטר</p>
                    <p>• תחזוקה: שטיפה שנתית</p>
                    <p>• מתאים: למגורים</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">יציקת ברזל</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 50+ שנה</p>
                    <p>• עלות: ₪200-250 למטר</p>
                    <p>• תחזוקה: ציפוי כל 10 שנים</p>
                    <p>• מתאים: לבניינים גבוהים</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">המלצה: PVC למגורים, HDPE לתעשייה</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אביזרי קצה</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">ברזים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• נירוסטה: ₪350-800, 15 שנה</p>
                    <p>• פליז מצופה: ₪200-400, 10 שנה</p>
                    <p>• תחזוקה: החלפת אטמים שנתית</p>
                    <p>• חיסכון: עד 30% במים</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">מסננים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• רשת: ₪150-300, החלפה כל שנה</p>
                    <p>• פחם פעיל: ₪400-800, 6 חודשים</p>
                    <p>• תחזוקה: ניקוי חודשי</p>
                    <p>• יעילות: 99% מזיהומים</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔵</span>
                    <span className="font-semibold">שסתומים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• פלסטיק: ₪50-100, 5 שנים</p>
                    <p>• מתכת: ₪150-300, 15 שנה</p>
                    <p>• תחזוקה: בדיקה חצי שנתית</p>
                    <p>• התאמה: לכל סוגי הצנרת</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">המלצה: השקעה באיכות חוסכת בטווח הארוך</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Plumber Selection Guide */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך לבחירת אינסטלטור מקצועי</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">קריטריונים חשובים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  רישיון קבלן רשום ממשרד העבודה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  ביטוח אחריות מקצועית מלא
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  ניסיון מוכח של 5+ שנים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  המלצות לקוחות מאומתות
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">שאלות מומלצות לבירור</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">❓</span>
                  מה כולל המחיר המוצע?
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">❓</span>
                  איזו אחריות ניתנת על העבודה?
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">❓</span>
                  האם יש תעודות הסמכה?
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">❓</span>
                  מה זמן ההגעה בחירום?
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Water Conservation Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">חיסכון במים - פתרונות מתקדמים</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אביזרי חיסכון מתקדמים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">חסכמים לברזים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 30-40% בצריכת המים</p>
                    <p>• עלות: ₪30-50 ליחידה</p>
                    <p>• החזר השקעה: 3-4 חודשים</p>
                    <p>• תקן ישראלי: 6147</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">ראשי מקלחת חסכוניים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 40-50% בצריכת המים</p>
                    <p>• עלות: ₪120-250 ליחידה</p>
                    <p>• החזר השקעה: 6-8 חודשים</p>
                    <p>• תקן ישראלי: 1385</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">מיכלי הדחה דו-כמותיים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 45-60% בצריכת המים</p>
                    <p>• עלות: ₪200-400 ליחידה</p>
                    <p>• החזר השקעה: 12-18 חודשים</p>
                    <p>• תקן ישראלי: 851</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">חיסכון שנתי ממוצע: ₪1,200-2,000</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות ניטור ובקרה</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">מערכת ניטור חכמה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 20-25% בצריכה הכללית</p>
                    <p>• התראה על נזילות תוך 30 דקות</p>
                    <p>• עלות: ₪800-1,500</p>
                    <p>• כולל אפליקציה לשליטה מרחוק</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">בקרת לחץ מים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 15-20% בצריכת המים</p>
                    <p>• מניעת נזקי לחץ גבוה</p>
                    <p>• עלות: ₪600-1,000</p>
                    <p>• תקן ישראלי: 2242</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">מערכת השקיה חכמה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 30-40% בהשקיה</p>
                    <p>• התאמה למזג האוויר</p>
                    <p>• עלות: ₪500-1,200</p>
                    <p>• החזר השקעה: 12-24 חודשים</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">ROI ממוצע: 18-24 חודשים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">פתרונות מתקדמים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">מערכת מים אפורים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 40-50% במים שפירים</p>
                    <p>• עלות: ₪8,000-15,000</p>
                    <p>• החזר השקעה: 3-5 שנים</p>
                    <p>• תקן ישראלי: 6147</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">מערכת טיהור מים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• איכות: 99.9% טיהור</p>
                    <p>• עלות: ₪3,000-6,000</p>
                    <p>• חיסכון במים מינרלים</p>
                    <p>• תקן ישראלי: 5452</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">💧</span>
                    <span className="font-semibold">איסוף מי גשמים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון: 5-10% שנתי</p>
                    <p>• עלות: ₪2,000-5,000</p>
                    <p>• מתאים לגינות ושטיפה</p>
                    <p>• תלוי באזור ומשקעים</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">חיסכון כולל: עד 60% בצריכת המים</p>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Bathroom Renovation Guide */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך לשיפוץ חדר אמבטיה</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תכנון ועיצוב</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">1.</span>
                  מדידות מדויקות של החלל
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">2.</span>
                  בחירת סגנון עיצובי
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">3.</span>
                  תכנון נקודות חשמל ומים
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">4.</span>
                  בחירת חומרי גמר וכלים סניטריים
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">משך שלב התכנון: 1-2 שבועות</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">עבודות תשתית</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">1.</span>
                  החלפת צנרת מים וביוב
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">2.</span>
                  איטום מקצועי לרצפה וקירות
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">3.</span>
                  הכנת תשתיות חשמל
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">4.</span>
                  הכנת שיפועים לניקוז
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">משך העבודות: 5-7 ימים</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">התקנות וגימורים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">1.</span>
                  חיפוי קירות וריצוף
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">2.</span>
                  התקנת כלים סניטריים
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">3.</span>
                  התקנת ארונות ואביזרים
                </li>
                <li className="flex items-center">
                  <span className="text-yellow-400 ml-2">4.</span>
                  סיום עבודות חשמל ותאורה
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">משך הגימורים: 3-4 ימים</p>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">טיפים חשובים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  תכננו תקציב עם 15% רזרבה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  בחרו חומרים עמידים למים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  הקפידו על איטום מקצועי
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  השאירו גישה לנקודות ביקורת
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אחריות ובקרת איכות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  בדיקת איטום לפני חיפוי
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  בדיקת לחץ למערכת המים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  אישור חשמלאי מוסמך
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  תעודת אחריות ל-10 שנים
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Call to Action */}
        <AnimatedSection>
          <motion.div 
            className="bg-blue-900/30 p-8 rounded-xl border border-blue-500/20 text-center"
            variants={fadeInScale}
          >
            <h2 className="text-3xl font-bold text-blue-100 mb-4">זקוקים לאינסטלטור מקצועי?</h2>
            <p className="text-gray-300 mb-6">
              צוות האינסטלטורים המוסמכים שלנו זמין 24/7 לכל קריאה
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
                התקשרו עכשיו לשירות מהיר
              </a>
            </motion.div>
          </motion.div>
        </AnimatedSection>
      </main>
    </DarkGradientLayout>
  );
}
