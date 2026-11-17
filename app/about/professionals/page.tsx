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

export default function ProfessionalsPage() {
  return (
    <DarkGradientLayout
      title="אינסטלטור המקצוענים"
      subtitle="צוות מומחים עם ניסיון של 15+ שנה"
      description="פתרונות אינסטלציה מתקדמים בשילוב טכנולוגיה חדשנית ומקצועיות ללא פשרות"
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
              <h2 className="text-3xl font-bold text-blue-100 mb-6">למה אנחנו המובילים בתחום?</h2>
              <motion.ul 
                className="space-y-4 text-gray-300"
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                {[
                  {
                    text: "צוות מומחים מוסמך ומנוסה",
                    subtext: "15+ שנות ניסיון עם למעלה מ-15,000 פרויקטים מוצלחים"
                  },
                  {
                    text: "טכנולוגיה מתקדמת ביותר",
                    subtext: "ציוד דיאגנוסטיקה וטיפול מהמתקדמים בעולם"
                  },
                  {
                    text: "זמינות מיידית 24/7",
                    subtext: "צוותים מקצועיים בפריסה ארצית, הגעה תוך 30 דקות"
                  },
                  {
                    text: "אחריות כפולה על כל עבודה",
                    subtext: "כולל אחריות יצרן ואחריות על העבודה"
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
              className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 p-8 rounded-2xl border border-blue-500/30 shadow-xl backdrop-blur-sm"
              initial={{ opacity: 1, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-3xl font-bold text-blue-100 mb-8 text-center">הטכנולוגיה המתקדמת שלנו</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "צילום צנרת HD",
                    desc: "מערכת צילום מתקדמת עם בינה מלאכותית לזיהוי תקלות",
                    stats: "רזולוציה: 3840x2160 (4K Ultra HD)",
                    subStats: "זיהוי סדקים מ-0.1 מ״מ | חיסכון של 40% בזמן אבחון",
                    features: [
                      "תאורת LED חכמה עם התאמה אוטומטית",
                      "שידור חי למסך עם הקלטה בענן",
                      "ניתוח AI בזמן אמת של מצב הצנרת",
                      "דו״ח דיגיטלי מפורט ללקוח"
                    ],
                    savings: "חיסכון ממוצע של ₪2,000 לעומת שיטות מיושנות",
                    icon: "📹",
                    gradient: "from-purple-500/20 to-blue-500/20"
                  },
                  {
                    title: "איתור נזילות חכם",
                    desc: "מערכת היברידית המשלבת טכנולוגיות תרמיות ואקוסטיות",
                    stats: "דיוק של 99.9% | כיסוי 360°",
                    subStats: "עומק איתור עד 2 מטר | מיפוי תלת מימדי",
                    features: [
                      "סריקה תרמית ברזולוציה גבוהה",
                      "חיישני לחץ דיגיטליים מתקדמים",
                      "מערכת GPS לתיעוד מדויק",
                      "תוכנת ניתוח Big Data"
                    ],
                    savings: "מניעת נזקי מים בשווי ₪10,000 בממוצע",
                    icon: "🔍",
                    gradient: "from-green-500/20 to-teal-500/20"
                  },
                  {
                    title: "ניקוי רובוטי חכם",
                    desc: "מערכת שטיפה אוטונומית עם בקרת לחץ חכמה",
                    stats: "לחץ עד 500 בר | ספיקה 120 ליטר/דקה",
                    subStats: "יעילות ניקוי 95% | חיסכון של 30% במים",
                    features: [
                      "ראש רובוטי עם סיבוב 360°",
                      "מערכת סינון וטיהור מים",
                      "בקרת לחץ אוטומטית לפי מצב הצנרת",
                      "מערכת מחזור מים חכמה"
                    ],
                    savings: "חיסכון שנתי של ₪5,000 בעלויות תחזוקה",
                    icon: "🤖",
                    gradient: "from-blue-500/20 to-indigo-500/20"
                  },
                  {
                    title: "שרוול צנרת מתקדם",
                    desc: "טכנולוגיית CIPP חדשנית עם חומרים מרוכבים",
                    stats: "אורך טיפול עד 100 מטר | אחריות ל-50 שנה",
                    subStats: "התקשות ב-UV | חוזק מבני משופר ב-40%",
                    features: [
                      "חומרים ירוקים ידידותיים לסביבה",
                      "מערכת בקרת איכות דיגיטלית",
                      "צילום השוואתי לפני/אחרי",
                      "בדיקות לחץ אוטומטיות"
                    ],
                    savings: "חיסכון של 60% לעומת החלפת צנרת מסורתית",
                    icon: "🔧",
                    gradient: "from-red-500/20 to-orange-500/20"
                  }
                ].map((tech, index) => (
                  <motion.div
                    key={index}
                    className={`p-6 rounded-xl border border-blue-400/10 bg-gradient-to-br ${tech.gradient} backdrop-blur-sm hover:shadow-2xl transition-all duration-300`}
                    initial={{ opacity: 1, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <div className="flex items-center mb-4">
                      <span className="text-4xl ml-3">{tech.icon}</span>
                      <div>
                        <h4 className="font-bold text-2xl text-blue-100">{tech.title}</h4>
                        <p className="text-blue-200 text-sm mt-1">{tech.desc}</p>
                      </div>
                    </div>
                    
                    <div className="bg-blue-900/40 p-4 rounded-lg mb-4 backdrop-blur-sm">
                      <p className="text-blue-100 font-bold">{tech.stats}</p>
                      <p className="text-blue-300 text-sm mt-1">{tech.subStats}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="font-semibold text-blue-100 mb-2">יתרונות מרכזיים:</p>
                      <ul className="text-blue-200 text-sm space-y-2">
                        {tech.features.map((feature, i) => (
                          <li key={i} className="flex items-center">
                            <span className="text-green-400 ml-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mt-4 bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                      <p className="text-green-300 font-semibold flex items-center">
                        <span className="text-xl ml-2">💰</span>
                        {tech.savings}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                className="mt-8 bg-blue-900/30 p-6 rounded-xl border border-blue-500/20 text-center"
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <h4 className="text-xl font-bold text-blue-100 mb-3">יתרון תחרותי משמעותי</h4>
                <p className="text-blue-200">
                  הטכנולוגיה שלנו מובילה לחיסכון ממוצע של 45% בזמן ו-35% בעלויות לעומת שיטות מסורתיות
                </p>
              </motion.div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Troubleshooting Guide Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך מקיף לאיתור תקלות</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">סימני אזהרה במערכת המים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">ירידת לחץ פתאומית</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• סימן לנזילה נסתרת</p>
                    <p>• דורש בדיקה מיידית</p>
                    <p>• עלול לגרום לנזק מבני</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">רעשים חריגים בצנרת</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• מעיד על כיסי אוויר</p>
                    <p>• סכנת פיצוץ צינור</p>
                    <p>• דורש טיפול מקצועי</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">שינוי צבע המים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חשש לחלודה בצנרת</p>
                    <p>• סכנה בריאותית</p>
                    <p>• מחייב החלפת צנרת</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">בעיות במערכת הביוב</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">ריחות חריגים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• סתימה במערכת האוורור</p>
                    <p>• נזק לצנרת הביוב</p>
                    <p>• דורש צילום מקצועי</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">סתימות חוזרות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• בעיה מבנית בצנרת</p>
                    <p>• שקיעת קווים</p>
                    <p>• נדרש שיקום צנרת</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">הצפות חוזרות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• כשל במערכת הניקוז</p>
                    <p>• חשש לנזק תשתיתי</p>
                    <p>• דורש פתרון מערכתי</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">בעיות דחופות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">פיצוץ צינור</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• סגירת ברז ראשי מיידית</p>
                    <p>• הזמנת שירות חירום</p>
                    <p>• תיעוד הנזק לביטוח</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">הצפת ביוב</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• פינוי האזור המוצף</p>
                    <p>• מניעת מגע עם המים</p>
                    <p>• הזמנת ביובית דחוף</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    <span className="font-semibold">דליפת גז</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• סגירת ברז גז ראשי</p>
                    <p>• אוורור מיידי</p>
                    <p>• פינוי המבנה</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Standards Guide Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">תקנים ורגולציה באינסטלציה</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תקנים ישראליים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">ת״י 1205</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• התקנת מערכות שרברבות</p>
                    <p>• בדיקות לחץ תקניות</p>
                    <p>• חובה בכל התקנה חדשה</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">ת״י 5452</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• בדיקת מי שתייה</p>
                    <p>• תקן לצנרת מי שתייה</p>
                    <p>• בדיקות איכות שנתיות</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">ת״י 4476</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• מערכות נקזים</p>
                    <p>• התקנת ביוב וניקוז</p>
                    <p>• שיפועים תקניים</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אישורים נדרשים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">רישיון קבלן רשום</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• סיווג 191 - שרברבות</p>
                    <p>• חובה לעבודות מעל 50,000₪</p>
                    <p>• מתחדש כל שנה</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">היתרי בנייה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• נדרש לשינויים מהותיים</p>
                    <p>• אישור מהנדס אינסטלציה</p>
                    <p>• תוכניות סניטריות</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">אישור מעבדה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• בדיקות אטימות</p>
                    <p>• אישור חומרים</p>
                    <p>• תיעוד תוצאות</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תקנות והנחיות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">הוראות למתקני תברואה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• תכנון מערכות</p>
                    <p>• מפרט טכני מחייב</p>
                    <p>• עדכון שנתי</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">תקנות המים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיסכון במים</p>
                    <p>• איכות מי שתייה</p>
                    <p>• מניעת זיהום</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">📋</span>
                    <span className="font-semibold">בטיחות בעבודה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• ציוד מגן אישי</p>
                    <p>• עבודה בגובה</p>
                    <p>• חללים מוקפים</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Repair Methods Comparison */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">השוואת שיטות תיקון מתקדמות</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "תיקון נזילות",
                icon: "💧",
                methods: [
                  {
                    name: "החלפת צנרת מלאה",
                    pros: ["פתרון ארוך טווח (50+ שנה)", "אחריות מלאה", "מניעת בעיות עתידיות"],
                    cons: ["עלות גבוהה (₪400-600 למ״ר)", "זמן ביצוע 3-5 ימים", "עבודות בנייה נרחבות"],
                    cost: "₪15,000-25,000",
                    time: "3-5 ימים",
                    success: "99.9%",
                    gradient: "from-blue-500/20 to-cyan-500/20"
                  },
                  {
                    name: "שרוול פנימי",
                    pros: ["ללא הרס מבני", "מהיר יחסית", "חיי שירות 25+ שנה"],
                    cons: ["מוגבל בקטרים", "עלות בינונית", "לא מתאים לכל הנזילות"],
                    cost: "₪5,000-12,000",
                    time: "4-8 שעות",
                    success: "95%",
                    gradient: "from-indigo-500/20 to-blue-500/20"
                  }
                ]
              },
              {
                title: "טיפול בסתימות",
                icon: "🚰",
                methods: [
                  {
                    name: "שטיפה בלחץ גבוה",
                    pros: ["ניקוי יסודי", "מניעת הישנות", "ידידותי לצנרת"],
                    cons: ["עלות גבוהה יותר", "דורש ציוד מיוחד", "לא תמיד פותר את הבעיה השורשית"],
                    cost: "₪800-1,500",
                    time: "1-2 שעות",
                    success: "90%",
                    gradient: "from-green-500/20 to-emerald-500/20"
                  },
                  {
                    name: "ניקוי מכני מתקדם",
                    pros: ["עלות נמוכה יחסית", "זמין מיידית", "מתאים לרוב הסתימות"],
                    cons: ["פתרון קצר טווח", "סיכון לצנרת", "יעילות מוגבלת"],
                    cost: "₪400-600",
                    time: "30-60 דקות",
                    success: "85%",
                    gradient: "from-yellow-500/20 to-orange-500/20"
                  }
                ]
              },
              {
                title: "שיקום צנרת",
                icon: "🔧",
                methods: [
                  {
                    name: "שיטת CIPP",
                    pros: ["חיי שירות 50+ שנה", "ללא חפירה", "חיזוק מבני"],
                    cons: ["עלות גבוהה", "דורש מומחיות", "זמן ייבוש ארוך"],
                    cost: "₪20,000-35,000",
                    time: "2-3 ימים",
                    success: "98%",
                    gradient: "from-purple-500/20 to-pink-500/20"
                  },
                  {
                    name: "ניפוץ צנרת",
                    pros: ["הגדלת קוטר אפשרית", "צנרת חדשה לגמרי", "פתרון ארוך טווח"],
                    cons: ["רעש וויברציות", "עלות גבוהה", "לא מתאים לכל התשתיות"],
                    cost: "₪25,000-40,000",
                    time: "3-4 ימים",
                    success: "97%",
                    gradient: "from-red-500/20 to-orange-500/20"
                  }
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className="space-y-6"
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="flex items-center justify-center mb-4">
                  <span className="text-4xl ml-3">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-blue-100">{category.title}</h3>
                </div>
                
                {category.methods.map((method, methodIndex) => (
                  <motion.div
                    key={methodIndex}
                    className={`p-6 rounded-xl border border-blue-400/10 bg-gradient-to-br ${method.gradient} backdrop-blur-sm hover:shadow-2xl transition-all duration-300`}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <h4 className="font-bold text-xl text-blue-100 mb-3">{method.name}</h4>
                    
                    <div className="bg-blue-900/40 p-4 rounded-lg mb-4">
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-blue-300">עלות</p>
                          <p className="text-blue-100 font-bold">{method.cost}</p>
                        </div>
                        <div>
                          <p className="text-blue-300">זמן ביצוע</p>
                          <p className="text-blue-100 font-bold">{method.time}</p>
                        </div>
                        <div>
                          <p className="text-blue-300">אחוזי הצלחה</p>
                          <p className="text-blue-100 font-bold">{method.success}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold text-green-300 mb-2">יתרונות:</p>
                        <ul className="text-blue-200 text-sm space-y-1">
                          {method.pros.map((pro, i) => (
                            <li key={i} className="flex items-center">
                              <span className="text-green-400 ml-2">✓</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <p className="font-semibold text-red-300 mb-2">חסרונות:</p>
                        <ul className="text-blue-200 text-sm space-y-1">
                          {method.cons.map((con, i) => (
                            <li key={i} className="flex items-center">
                              <span className="text-red-400 ml-2">✕</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="mt-8 bg-blue-900/30 p-6 rounded-xl border border-blue-500/20 text-center"
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h4 className="text-xl font-bold text-blue-100 mb-3">המלצת המומחים שלנו</h4>
            <p className="text-blue-200">
              אנו מתאימים את שיטת התיקון האופטימלית עבורכם בהתאם לסוג הבעיה, התקציב וצרכי הלקוח.
              <br />
              בכל שיטה שתבחרו, אתם מקבלים אחריות מלאה ושירות מקצועי ללא פשרות.
            </p>
          </motion.div>
        </AnimatedSection>

        {/* FAQ Section */}
        <AnimatedSection>
          <h2 className="text-4xl font-bold text-blue-100 mb-12 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">שאלות נפוצות</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "מחירים ותשלומים",
                icon: "💰",
                gradient: "from-emerald-500/20 via-green-500/20 to-teal-500/20",
                questions: [
                  {
                    q: "מה כולל המחיר של קריאת שירות?",
                    a: [
                      "הגעה מהירה תוך 30 דקות - ₪150-250",
                      "אבחון מקיף עם מצלמה תרמית 4K",
                      "סריקת מערכת מלאה ודו״ח דיגיטלי",
                      "הצעת מחיר מפורטת ללא התחייבות"
                    ],
                    highlight: "כולל אחריות מלאה על האבחון והתיקון",
                    note: "בקריאות חירום בין 22:00-06:00 תוספת של 50%"
                  },
                  {
                    q: "אילו אפשרויות תשלום קיימות?",
                    a: [
                      "מזומן / העברה בנקאית - 5% הנחה",
                      "אשראי עד 12 תשלומים ללא ריבית",
                      "אפשרות למימון חוץ בנקאי עד 60 תשלומים",
                      "Bit / PayBox לתשלום מיידי"
                    ],
                    highlight: "אפשרות להסדרי תשלומים מיוחדים בפרויקטים גדולים",
                    note: "כל העסקאות מאובטחות ומגובות בחשבונית מס"
                  }
                ]
              },
              {
                title: "טכנולוגיה וציוד",
                icon: "🛠",
                gradient: "from-blue-500/20 via-indigo-500/20 to-violet-500/20",
                questions: [
                  {
                    q: "איזה ציוד מתקדם נמצא ברשותכם?",
                    a: [
                      "מצלמות HD 4K עם ניתוח AI בזמן אמת",
                      "מערכת תרמית FLIR לאיתור נזילות",
                      "רובוט ניקוי צנרת עם לחץ עד 500 בר",
                      "מכשור לשרוול צנרת בטכנולוגיית UV"
                    ],
                    highlight: "כל הציוד מיובא מגרמניה עם תקן CE",
                    note: "מתעדכן מדי שנה עם הטכנולוגיות החדשות ביותר"
                  },
                  {
                    q: "מה משך זמן הטיפול הממוצע?",
                    a: [
                      "פתיחת סתימה: 30-45 דקות",
                      "איתור וטיפול בנזילה: 1-2 שעות",
                      "החלפת צנרת: 1-2 ימי עבודה",
                      "שיקום צנרת: 2-3 ימי עבודה"
                    ],
                    highlight: "95% מהתיקונים מסתיימים בביקור ראשון",
                    note: "זמני הטיפול כוללים בדיקות איכות ואחריות"
                  }
                ]
              },
              {
                title: "אחריות ושירות",
                icon: "✨",
                gradient: "from-purple-500/20 via-pink-500/20 to-rose-500/20",
                questions: [
                  {
                    q: "איזו אחריות מקבלים?",
                    a: [
                      "12 חודשים על כל עבודה",
                      "אחריות יצרן מורחבת על חלקים",
                      "ביטוח צד ג׳ בהיקף 5 מיליון ₪",
                      "תעודת אחריות דיגיטלית"
                    ],
                    highlight: "אחריות כפולה בהתקנות חדשות",
                    note: "האחריות מגובה במערכת מעקב ממוחשבת"
                  },
                  {
                    q: "מה כולל השירות שלכם?",
                    a: [
                      "זמינות 24/7 כולל שבתות וחגים",
                      "צוותים מקצועיים בפריסה ארצית",
                      "מוקד שירות מאויש 24 שעות",
                      "מערכת ניהול תורים חכמה"
                    ],
                    highlight: "97% מהלקוחות מרוצים משירות",
                    note: "שירות VIP ללקוחות קבועים"
                  }
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className="space-y-6"
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="flex items-center justify-center mb-6">
                  <span className="text-4xl ml-3">{category.icon}</span>
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-300">
                    {category.title}
                  </h3>
                </div>
                
                {category.questions.map((item, qIndex) => (
                  <motion.div
                    key={qIndex}
                    className={`p-6 rounded-xl border border-blue-400/10 bg-gradient-to-br ${category.gradient} backdrop-blur-sm hover:shadow-2xl transition-all duration-300`}
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.2 },
                      boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)"
                    }}
                  >
                    <h4 className="font-bold text-xl text-blue-100 mb-4 flex items-center">
                      <span className="text-2xl ml-2">❓</span>
                      {item.q}
                    </h4>
                    
                    <ul className="text-blue-200 text-sm space-y-3 mb-4">
                      {item.a.map((answer, aIndex) => (
                        <li key={aIndex} className="flex items-center">
                          <span className="text-blue-400 ml-2 text-lg">•</span>
                          {answer}
                        </li>
                      ))}
                    </ul>
                    
                    {item.highlight && (
                      <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20 mb-3">
                        <p className="text-blue-300 flex items-center font-semibold">
                          <span className="text-xl ml-2">💡</span>
                          {item.highlight}
                        </p>
                      </div>
                    )}
                    
                    {item.note && (
                      <div className="bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20">
                        <p className="text-yellow-300 flex items-center text-sm">
                          <span className="text-xl ml-2">ℹ️</span>
                          {item.note}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="mt-12 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-blue-900/30 p-8 rounded-xl border border-blue-500/20 text-center"
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h4 className="text-2xl font-bold text-blue-100 mb-4">יש לכם שאלה נוספת?</h4>
            <p className="text-blue-200 mb-6">
              צוות המומחים שלנו זמין 24/7 לכל שאלה או התייעצות
              <br />
              <span className="text-blue-300 font-semibold">מענה מיידי תוך 30 שניות בממוצע</span>
            </p>
            <div className="flex justify-center gap-6">
              <motion.a
                href="tel:1800-800-800"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl ml-2">📞</span>
                התקשרו עכשיו
              </motion.a>
              <motion.button
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl ml-2">💬</span>
                צ׳אט מיידי
              </motion.button>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Safety Guide Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מדריך בטיחות מקיף</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מניעת נזקי מים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">בדיקות תקופתיות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• בדיקת לחץ מים</p>
                    <p>• איתור נזילות נסתרות</p>
                    <p>• בדיקת תקינות ברזים</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">מערכות התראה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• חיישני הצפה</p>
                    <p>• מערכת ניטור לחץ</p>
                    <p>• התראות בזמן אמת</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">בטיחות מערכת הגז</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">בדיקות תקופתיות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• בדיקת דליפות</p>
                    <p>• תקינות חיבורים</p>
                    <p>• אישור מעבדה שנתי</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">מערכות בטיחות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• גלאי גז אוטומטי</p>
                    <p>• ברז ניתוק חכם</p>
                    <p>• מערכת אוורור</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תחזוקה מונעת</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">בדיקות שגרתיות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• ניקוי מסננים</p>
                    <p>• בדיקת אטמים</p>
                    <p>• כיול מערכות</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">תיעוד ומעקב</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• יומן תחזוקה</p>
                    <p>• מעקב תקלות</p>
                    <p>• תזכורות טיפול</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Material Comparison Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">השוואת חומרים מקצועית</h2>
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
                    <span className="text-blue-400 ml-2">🔧</span>
                    <span className="font-semibold">SP - צנרת פלדה מגולוונת</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 30-40 שנה</p>
                    <p>• מחיר: ₪80-120 למטר</p>
                    <p>• יתרונות: חוזק מכני גבוה</p>
                    <p>• חסרונות: חשש לקורוזיה</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔧</span>
                    <span className="font-semibold">PPR - צנרת פוליפרופילן</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 50+ שנה</p>
                    <p>• מחיר: ₪40-60 למטר</p>
                    <p>• יתרונות: עמידות לקורוזיה</p>
                    <p>• חסרונות: רגיש לקרינת UV</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">צנרת ביוב</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔧</span>
                    <span className="font-semibold">PVC - צנרת פלסטיק קשיח</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 25-30 שנה</p>
                    <p>• מחיר: ₪30-50 למטר</p>
                    <p>• יתרונות: קל להתקנה</p>
                    <p>• חסרונות: רגיש לשמש</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔧</span>
                    <span className="font-semibold">HDPE - צנרת פוליאתילן</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 50+ שנה</p>
                    <p>• מחיר: ₪60-90 למטר</p>
                    <p>• יתרונות: עמידות גבוהה</p>
                    <p>• חסרונות: מחיר גבוה</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">אביזרי אינסטלציה</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔧</span>
                    <span className="font-semibold">ברזים ושסתומים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: 10-15 שנה</p>
                    <p>• מחיר: ₪100-500</p>
                    <p>• יתרונות: בקרת זרימה</p>
                    <p>• חסרונות: שחיקה</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-blue-400 ml-2">🔧</span>
                    <span className="font-semibold">מחברים ומעברים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• עמידות: תלוי בסוג</p>
                    <p>• מחיר: ₪20-100</p>
                    <p>• יתרונות: גמישות בהתקנה</p>
                    <p>• חסרונות: נקודת כשל</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Warranty and Service Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">אחריות ושירות</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תנאי אחריות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">אחריות על עבודה</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• שנה מלאה על כל עבודה</p>
                    <p>• כיסוי נזקים עקיפים</p>
                    <p>• שירות תיקונים חינם</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">אחריות יצרן</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• על כל החלקים</p>
                    <p>• החלפה לא עלות</p>
                    <p>• תמיכה טכנית</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">שירות לקוחות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">זמינות 24/7</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• מוקד מאויש</p>
                    <p>• מענה מיידי</p>
                    <p>• צוותים בכוננות</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">מעקב פניות</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• מערכת CRM</p>
                    <p>• תיעוד היסטוריה</p>
                    <p>• משוב לקוחות</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">הטבות ללקוחות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">תוכנית VIP</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• קדימות בתור</p>
                    <p>• הנחות קבועות</p>
                    <p>• בדיקות חינם</p>
                  </div>
                </li>
                <li className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-green-400 ml-2">✓</span>
                    <span className="font-semibold">שירותים נוספים</span>
                  </div>
                  <div className="mr-6 text-sm space-y-1">
                    <p>• ייעוץ מקצועי</p>
                    <p>• סקר מערכות</p>
                    <p>• דוחות תקופתיים</p>
                  </div>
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
            <h2 className="text-3xl font-bold text-blue-100 mb-4">צריכים פתרון מקצועי?</h2>
            <p className="text-gray-300 mb-6">
              צוות המומחים שלנו זמין 24/7 עם הציוד המתקדם ביותר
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
                התקשרו עכשיו לייעוץ מקצועי
              </a>
            </motion.div>
          </motion.div>
        </AnimatedSection>
      </main>
    </DarkGradientLayout>
  );
}
