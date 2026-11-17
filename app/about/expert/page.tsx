'use client';

import React from 'react';
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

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

export default function ExpertPlumberPage() {
  const getUrgencyClass = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return "bg-red-500/20 text-red-300";
      case 'medium':
        return "bg-yellow-500/20 text-yellow-300";
      case 'low':
        return "bg-green-500/20 text-green-300";
      default:
        return "";
    }
  };

  return (
    <DarkGradientLayout
      title="אינסטלטור מומחה"
      subtitle="30 שנות ניסיון בפתרון בעיות אינסטלציה מורכבות"
      description="צוות מומחים עם הסמכות מקצועיות, ציוד מתקדם וידע נרחב בכל תחומי האינסטלציה. מספקים פתרונות מקצועיים ואיכותיים לכל בעיה."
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
                <span className="text-green-400 font-bold">מומחה זמין כעת</span>
                <div className="bg-blue-500/10 px-3 py-1 rounded-full text-blue-300 text-sm flex items-center">
                  <span className="text-lg ml-1">🏆</span>
                  דירוג 5 כוכבים
                </div>
              </div>

              <h2 className="text-4xl font-bold text-blue-100">
                אינסטלטור מומחה
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
                  עם 30 שנות ניסיון מוכח
                </span>
                <div className="text-xl mt-2 text-blue-300">
                  מומחיות | מקצועיות | שירות אמין
                </div>
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "🎓", text: "הסמכות מקצועיות" },
                  { icon: "⚡", text: "פתרון מהיר ויסודי" },
                  { icon: "🛠️", text: "ציוד מתקדם ביותר" },
                  { icon: "✅", text: "אחריות לכל החיים" }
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
                  דבר עם מומחה
                </motion.a>
                <motion.button
                  className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-blue-300 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl ml-2">💬</span>
                  ייעוץ מקצועי
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-blue-500/20 rounded-2xl p-6 border border-blue-500/20 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-6 flex items-center">
                <span className="text-3xl ml-2">💪</span>
                למה לבחור במומחה שלנו?
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "ניסיון עשיר",
                    desc: "30 שנות ניסיון בשטח",
                    icon: "📅",
                    stat: "10,000+ תיקונים"
                  },
                  {
                    title: "הסמכות מקצועיות",
                    desc: "תעודות והסמכות רשמיות",
                    icon: "🎓",
                    stat: "7 הסמכות מתקדמות"
                  },
                  {
                    title: "ציוד מתקדם",
                    desc: "טכנולוגיה חדישה לאבחון ותיקון",
                    icon: "🔧",
                    stat: "ציוד בשווי מיליון ₪"
                  },
                  {
                    title: "שביעות רצון",
                    desc: "המלצות חמות מלקוחות קבועים",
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

      {/* Expertise Areas Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            תחומי מומחיות
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔍",
                title: "אבחון מתקדם",
                desc: "שימוש בטכנולוגיות מתקדמות לאיתור מדויק של בעיות נסתרות ומניעת נזקים עתידיים",
                features: [
                  "צילום צנרת HD עם מצלמה תרמית",
                  "מערכת סונאר לאיתור נזילות נסתרות",
                  "בדיקות לחץ ממוחשבות",
                  "מיפוי תשתיות בתלת מימד"
                ],
                stats: [
                  { label: "דיוק אבחון", value: "99.9%" },
                  { label: "זמן איתור", value: "15 דקות" },
                  { label: "חיסכון", value: "60%" }
                ],
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                icon: "🛠️",
                title: "תיקונים מורכבים",
                desc: "פתרונות מתקדמים לבעיות מורכבות עם שימוש בטכנולוגיות חדשניות וחומרים מתקדמים",
                features: [
                  "שיקום צנרת בשיטת השרוול",
                  "תיקון נזילות ללא הרס",
                  "החלפת צנרת בטכנולוגיית Trenchless",
                  "פתרונות אקולוגיים מתקדמים"
                ],
                stats: [
                  { label: "הצלחה", value: "100%" },
                  { label: "אחריות", value: "לכל החיים" },
                  { label: "ניסיון", value: "30 שנה" }
                ],
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                icon: "📋",
                title: "ייעוץ מקצועי",
                desc: "ליווי מקצועי מקיף לפרויקטים מורכבים, כולל תכנון מערכות ופתרונות חסכוניים",
                features: [
                  "תכנון מערכות אינסטלציה חכמות",
                  "ייעוץ לבנייה ירוקה",
                  "אופטימיזציה של מערכות קיימות",
                  "פתרונות חיסכון מתקדמים"
                ],
                stats: [
                  { label: "חיסכון", value: "40%" },
                  { label: "יעילות", value: "95%" },
                  { label: "שביעות רצון", value: "100%" }
                ],
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((expertise, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${expertise.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(59, 130, 246, 0.2)" }}
              >
                <span className="text-4xl mb-4 block">{expertise.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{expertise.title}</h3>
                <p className="text-blue-200 mb-4">{expertise.desc}</p>
                
                <div className="bg-blue-900/30 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-bold text-cyan-300 mb-2">יכולות מקצועיות</h4>
                  <ul className="space-y-2">
                    {expertise.features.map((feature, fIndex) => (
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
                    {expertise.stats.map((stat, sIndex) => (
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

      {/* Professional Certifications */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            הסמכות והתמחויות מקצועיות
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "הסמכות רשמיות",
                items: [
                  "רישיון קבלן רשום - משרד העבודה",
                  "תעודת מקצוע באינסטלציה",
                  "הסמכת מתקין גז מוסמך",
                  "תעודת מומחה לאיתור נזילות"
                ],
                icon: "📜",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "התמחויות מיוחדות",
                items: [
                  "מומחה למערכות מים מתקדמות",
                  "מתמחה בשיקום צנרת ללא הרס",
                  "מומחה למערכות חימום מים",
                  "מתמחה בתכנון מערכות אינסטלציה"
                ],
                icon: "🎯",
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              }
            ].map((cert, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${cert.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl ml-4">{cert.icon}</span>
                  <h3 className="text-2xl font-bold text-blue-100">{cert.title}</h3>
                </div>
                
                <ul className="space-y-4">
                  {cert.items.map((item, iIndex) => (
                    <li key={iIndex} className="flex items-center text-blue-300 bg-blue-900/30 p-4 rounded-lg">
                      <span className="text-yellow-400 ml-2">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Professional Q&A Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            שאלות ותשובות מקצועיות
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                question: "איך מזהים נזילה נסתרת?",
                answer: "נזילות נסתרות מתגלות באמצעות סימנים כמו: חשבון מים גבוה במיוחד, כתמי רטיבות, עובש, או ירידה בלחץ המים. אנו משתמשים בציוד מתקדם כמו מצלמות תרמיות ומכשירי גילוי אקוסטיים לאיתור מדויק.",
                icon: "🔍"
              },
              {
                question: "מתי צריך להחליף צנרת בבניין?",
                answer: "החלפת צנרת נדרשת בדרך כלל אחרי 30-40 שנה, או כאשר יש סימנים של קורוזיה, נזילות חוזרות, או ירידה באיכות המים. אנו מבצעים בדיקה מקיפה ומייעצים לגבי הפתרון המתאים ביותר.",
                icon: "🔧"
              },
              {
                question: "האם כדאי להתקין מערכת סינון מים?",
                answer: "התקנת מערכת סינון מים מומלצת לשיפור איכות מי השתייה ולהגנה על מערכת האינסטלציה. אנו מתאימים את המערכת לצרכי הלקוח ואיכות המים באזור.",
                icon: "💧"
              },
              {
                question: "מה עושים במקרה של פיצוץ צינור?",
                answer: "במקרה של פיצוץ צינור: 1. סוגרים מיד את ברז המים הראשי 2. מנקים את המים שדלפו 3. מתקשרים אלינו לתיקון מיידי. אנחנו מגיעים תוך 30 דקות עם כל הציוד הנדרש.",
                icon: "⚡"
              },
              {
                question: "כמה עולה קריאת אינסטלטור?",
                answer: "מחיר קריאת אינסטלטור מתחיל מ-200₪ לאבחון ראשוני. המחיר הסופי תלוי בסוג התקלה, מורכבות העבודה וחלקי החילוף הנדרשים. אנו מספקים הצעת מחיר מדויקת לפני תחילת העבודה ומציעים אחריות כפולה על כל תיקון.",
                icon: "💰"
              },
              {
                question: "האם אתם עובדים 24/7?",
                answer: "כן, אנחנו זמינים 24 שעות ביממה, 7 ימים בשבוע, כולל שבתות וחגים. בקריאות חירום אנחנו מתחייבים להגיע תוך 30 דקות. לקריאות שאינן דחופות, נתאם איתכם את השעה הנוחה לכם.",
                icon: "⏰"
              },
              {
                question: "איך מונעים סתימה בכיור?",
                answer: "למניעת סתימות בכיור: 1. התקינו מסננת בכיור 2. הימנעו משפיכת שמן ושאריות מזון 3. הזרימו מים חמים באופן קבוע 4. בצעו ניקוי מונע אחת לחודש עם תמיסת סודה לשתייה וחומץ. במקרה של סתימה חוזרת, אנחנו ממליצים על בדיקה מקצועית.",
                icon: "🚰"
              },
              {
                question: "מתי צריך להחליף דוד שמש?",
                answer: "דוד שמש ממוצע מחזיק 8-12 שנים. סימנים להחלפה: 1. ירידה ביעילות החימום 2. חלודה או נזילות 3. חשבון חשמל גבוה במיוחד 4. מים חומים בצבע חריג. אנו מציעים בדיקה מקיפה חינם לדודי שמש מעל גיל 7.",
                icon: "☀️"
              }
            ].map((qa, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/20 via-cyan-400/20 to-teal-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <div className="flex items-start space-x-4">
                  <span className="text-3xl ml-4">{qa.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-blue-100 mb-2">{qa.question}</h3>
                    <p className="text-blue-300">{qa.answer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Materials and Technology Comparison */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            השוואת חומרים וטכנולוגיות
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                category: "צנרת מודרנית",
                materials: [
                  {
                    name: "צנרת SP",
                    pros: ["עמידות גבוהה", "התקנה מהירה", "מחיר משתלם"],
                    cons: ["רגישות לשמש", "גמישות מוגבלת"],
                    recommended: "מערכות ביתיות",
                    icon: "🔵"
                  },
                  {
                    name: "צנרת נחושת",
                    pros: ["אורך חיים ארוך", "עמידות בחום", "אנטי-בקטריאלי"],
                    cons: ["מחיר גבוה", "התקנה מורכבת"],
                    recommended: "מערכות חימום",
                    icon: "🟤"
                  },
                  {
                    name: "צנרת PPR",
                    pros: ["עמידות כימית", "בידוד תרמי", "חיבור מהיר"],
                    cons: ["מחיר בינוני", "דורש ציוד מיוחד"],
                    recommended: "מים חמים",
                    icon: "⚪"
                  }
                ]
              }
            ].map((category, index) => (
              <React.Fragment key={index}>
                {category.materials.map((material, mIndex) => (
                  <motion.div
                    key={mIndex}
                    className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-pink-400/20 to-red-500/20 backdrop-blur-sm"
                    variants={fadeInScale}
                  >
                    <div className="flex items-center mb-4">
                      <span className="text-3xl ml-4">{material.icon}</span>
                      <h3 className="text-xl font-bold text-blue-100">{material.name}</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-green-400 font-bold mb-2">יתרונות</h4>
                        <ul className="list-disc list-inside text-blue-300">
                          {material.pros.map((pro, pIndex) => (
                            <li key={pIndex}>{pro}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-red-400 font-bold mb-2">חסרונות</h4>
                        <ul className="list-disc list-inside text-blue-300">
                          {material.cons.map((con, cIndex) => (
                            <li key={cIndex}>{con}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-blue-900/30 p-4 rounded-lg">
                        <h4 className="text-cyan-400 font-bold mb-2">מומלץ עבור</h4>
                        <p className="text-blue-300">{material.recommended}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Water Saving Guide */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
            מדריך לחיסכון במים
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-green-500/20 via-emerald-400/20 to-teal-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">💧</span>
                  טיפים לחיסכון יומיומי
                </h3>
                <ul className="space-y-3">
                  {[
                    "התקנת חסכמים בכל הברזים - חיסכון של עד 30%",
                    "תיקון נזילות מיידי - מניעת בזבוז של מאות ליטרים",
                    "שימוש במכונת כביסה/הדחה בתוכנית חסכונית",
                    "התקנת מיכל הדחה דו-כמותי - חיסכון של עד 40%"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-green-500/20 via-emerald-400/20 to-teal-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">📊</span>
                  חיסכון בצריכה
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "חיסכון ממוצע", value: "30%", desc: "בחשבון המים החודשי" },
                    { label: "החזר השקעה", value: "6-12", desc: "חודשים בממוצע" },
                    { label: "חיסכון שנתי", value: "₪1,200", desc: "למשפחה ממוצעת" }
                  ].map((stat, index) => (
                    <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                      <div className="text-xl font-bold text-green-400">{stat.value}</div>
                      <div className="text-lg text-blue-100">{stat.label}</div>
                      <div className="text-sm text-blue-300">{stat.desc}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-green-500/20 via-emerald-400/20 to-teal-500/20 backdrop-blur-sm"
              variants={fadeInScale}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                <span className="text-3xl ml-2">🔧</span>
                פתרונות מתקדמים לחיסכון במים
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "מערכות השקיה חכמות",
                    saving: "50%",
                    desc: "בקרה אוטומטית לפי מזג אוויר"
                  },
                  {
                    title: "מערכות מחזור מים אפורים",
                    saving: "40%",
                    desc: "שימוש חוזר במים מהמקלחת והכיור"
                  },
                  {
                    title: "מערכות ניטור דליפות",
                    saving: "20%",
                    desc: "זיהוי וטיפול מיידי בנזילות"
                  }
                ].map((solution, index) => (
                  <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-100">{solution.title}</h4>
                    <div className="text-green-400 font-bold">חיסכון: {solution.saving}</div>
                    <p className="text-blue-300 text-sm">{solution.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Client Testimonials */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
            המלצות מלקוחות מרוצים
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "דני כהן",
                role: "בעל בית",
                text: "המומחיות והמקצועיות ניכרות מיד. פתר בעיה מורכבת שסבלנו ממנה שנים.",
                rating: 5,
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                name: "רונית לוי",
                role: "מנהלת בניין משרדים",
                text: "שירות מעולה, מקצועי ואמין. תמיד זמין ופותר כל בעיה במהירות וביסודיות.",
                rating: 5,
                gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20"
              },
              {
                name: "אבי שמעוני",
                role: "קבלן בניין",
                text: "עובד איתו כבר 10 שנים. הידע והניסיון שלו לא מוטלים בספק. מומלץ בחום!",
                rating: 5,
                gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${testimonial.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
              >
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 text-xl">
                    {"★".repeat(testimonial.rating)}
                  </div>
                </div>
                <p className="text-blue-200 mb-4">{testimonial.text}</p>
                <div className="flex items-center">
                  <div>
                    <h4 className="font-bold text-blue-100">{testimonial.name}</h4>
                    <p className="text-blue-300 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Contractors Guide */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
            מדריך מקצועי לקבלנים
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-indigo-400/20 to-blue-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">🤝</span>
                  שיתופי פעולה
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-900/30 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-100 mb-2">יתרונות לקבלנים</h4>
                    <ul className="space-y-2">
                      {[
                        "מחירים מיוחדים לקבלנים קבועים",
                        "זמינות 24/7 לפרויקטים",
                        "ליווי מקצועי לאורך כל הדרך",
                        "אחריות מורחבת"
                      ].map((item, index) => (
                        <li key={index} className="flex items-center text-blue-300">
                          <span className="text-green-400 ml-2">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-indigo-400/20 to-blue-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">🛠️</span>
                  פתרונות מקצועיים
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "תכנון מערכות",
                      features: [
                        "תכנון מערכות אינסטלציה",
                        "ייעוץ טכני מתקדם",
                        "פתרונות חדשניים"
                      ]
                    },
                    {
                      title: "ביצוע והתקנה",
                      features: [
                        "צוותים מקצועיים",
                        "ציוד מתקדם",
                        "עמידה בלוחות זמנים"
                      ]
                    }
                  ].map((section, index) => (
                    <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                      <h4 className="font-bold text-blue-100 mb-2">{section.title}</h4>
                      <ul className="space-y-2">
                        {section.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center text-blue-300">
                            <span className="text-green-400 ml-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-indigo-400/20 to-blue-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">📈</span>
                  יתרונות לענף
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-900/30 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-100 mb-2">ערך מוסף</h4>
                    <ul className="space-y-2">
                      {[
                        { text: "חיסכון בעלויות", value: "עד 30%" },
                        { text: "זמן ביצוע מהיר", value: "50% פחות" },
                        { text: "שביעות רצון לקוחות", value: "98%" },
                        { text: "אחריות מורחבת", value: "5 שנים" }
                      ].map((item, index) => (
                        <li key={index} className="flex items-center justify-between text-blue-300">
                          <span>{item.text}</span>
                          <span className="font-bold text-green-400">{item.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-100 mb-2">תכנית שותפים</h4>
                    <p className="text-blue-300">
                      הצטרפו לתכנית השותפים שלנו וקבלו הטבות ייחודיות, מחירים מיוחדים וליווי מקצועי צמוד
                    </p>
                    <motion.button
                      className="mt-4 w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      הצטרפו עכשיו
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="mt-8 p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-indigo-400/20 to-blue-500/20 backdrop-blur-sm"
              variants={fadeInScale}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                    <span className="text-3xl ml-2">📋</span>
                    תיאום ציפיות
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "הגדרת לוחות זמנים ברורים",
                      "תמחור שקוף ומפורט",
                      "הסכמי עבודה מסודרים",
                      "נהלי עבודה ברורים"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                    <span className="text-3xl ml-2">🎯</span>
                    מטרות משותפות
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "איכות עבודה גבוהה",
                      "עמידה בלוחות זמנים",
                      "שביעות רצון לקוחות",
                      "צמיחה משותפת"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Call to Action */}
      <AnimatedSection className="py-16 px-4">
        <motion.div
          variants={fadeInScale}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-8 border border-blue-500/20"
        >
          <h2 className="text-3xl font-bold text-blue-100 mb-4">
            צריכים מומחה אינסטלציה?
          </h2>
          <p className="text-xl text-blue-300 mb-8">
            30 שנות ניסיון בשירותכם
            <br />
            פתרון מקצועי לכל בעיית אינסטלציה
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:1800-800-800"
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">📞</span>
              התייעצות חינם
            </motion.a>
            <motion.button
              className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-blue-300 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">📅</span>
              קביעת פגישה
            </motion.button>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Plumber Selection Guide */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            המדריך המלא לבחירת אינסטלטור
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-orange-500/20 via-red-400/20 to-pink-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">✅</span>
                  קריטריונים לבחירה נכונה
                </h3>
                <ul className="space-y-3">
                  {[
                    { text: "רישיון והסמכות מקצועיות בתוקף", icon: "📜" },
                    { text: "ניסיון מוכח של לפחות 5 שנים", icon: "⏳" },
                    { text: "המלצות מלקוחות קודמים", icon: "👥" },
                    { text: "זמינות לקריאות חירום", icon: "🚨" },
                    { text: "שקיפות במחירים ותנאי שירות", icon: "💰" }
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-2xl ml-2">{item.icon}</span>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-orange-500/20 via-red-400/20 to-pink-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">⚠️</span>
                  סימני אזהרה
                </h3>
                <ul className="space-y-3">
                  {[
                    { text: "מחירים נמוכים באופן חשוד", icon: "💸" },
                    { text: "חוסר שקיפות במחירים", icon: "🚫" },
                    { text: "אי מתן אחריות בכתב", icon: "📝" },
                    { text: "היעדר המלצות או ביקורות", icon: "⭐" },
                    { text: "לחץ לקבלת החלטה מהירה", icon: "⏰" }
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-red-300">
                      <span className="text-2xl ml-2">{item.icon}</span>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <motion.div
              className="mt-8 p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-orange-500/20 via-red-400/20 to-pink-500/20 backdrop-blur-sm"
              variants={fadeInScale}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                <span className="text-3xl ml-2">❓</span>
                שאלות חשובות לשאול
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { q: "כמה שנות ניסיון יש לך?", why: "ניסיון = מקצועיות" },
                  { q: "האם יש אחריות על העבודה?", why: "הגנה על ההשקעה שלך" },
                  { q: "מה כולל המחיר הסופי?", why: "מניעת הפתעות" },
                  { q: "האם יש המלצות מלקוחות?", why: "אמינות מוכחת" }
                ].map((item, index) => (
                  <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-100">{item.q}</h4>
                    <p className="text-blue-300 text-sm">{item.why}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Safety Guide */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-500">
            מדריך בטיחות באינסטלציה
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-red-500/20 via-orange-400/20 to-yellow-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">🚨</span>
                  מצבי חירום מיידיים
                </h3>
                <div className="flex items-center space-x-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${getUrgencyClass('high')}`}>
                    רמת דחיפות: גבוהה
                  </span>
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    הגעה תוך 30 דקות
                  </span>
                </div>
                <ul className="space-y-3">
                  {[
                    "פיצוץ צינור ראשי - סגרו מיד את ברז המים הראשי וצרו קשר",
                    "הצפה משמעותית - נתקו חשמל ופנו חפצים רגישים",
                    "ריח גז חזק - אווררו מיד את הבית ופנו למוקד חירום",
                    "ביוב גולש - הימנעו ממגע והתקשרו מיד"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-red-300">
                      <span className="text-red-500 ml-2">⚠️</span>
                      {item}
                    </li>
                  ))}
                </ul>
                {"גבוהה" === "גבוהה" && (
                  <div className="mt-4 p-4 bg-red-900/30 rounded-lg">
                    <p className="text-red-300 font-bold">במקרה חירום:</p>
                    <p className="text-red-300">התקשרו מיד: 1-800-800-800</p>
                  </div>
                )}
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-red-500/20 via-orange-400/20 to-yellow-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">🛡️</span>
                  הנחיות בטיחות חיוניות
                </h3>
                <div className="flex items-center space-x-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${getUrgencyClass('medium')}`}>
                    רמת דחיפות: בינונית
                  </span>
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    טיפול מיידי
                  </span>
                </div>
                <ul className="space-y-3">
                  {[
                    "סגירת ברז ראשי - חובה לדעת את מיקומו",
                    "מפסק פחת - בדקו תקינות אחת לחודש",
                    "גלאי נזילות - מומלץ להתקין במקומות רגישים",
                    "ציוד חירום - הכינו ערכת כלים בסיסית"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-blue-300 ml-2">⚠️</span>
                      {item}
                    </li>
                  ))}
                </ul>
                {"בינונית" === "בינונית" && (
                  <div className="mt-4 p-4 bg-yellow-900/30 rounded-lg">
                    <p className="text-yellow-300 font-bold">במקרה חירום:</p>
                    <p className="text-yellow-300">התקשרו מיד: 1-800-800-800</p>
                  </div>
                )}
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-red-500/20 via-orange-400/20 to-yellow-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">⚡</span>
                  סימני אזהרה מקדימים
                </h3>
                <div className="flex items-center space-x-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${getUrgencyClass('low')}`}>
                    רמת דחיפות: נמוכה
                  </span>
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    בדיקה תוך 24 שעות
                  </span>
                </div>
                <ul className="space-y-3">
                  {[
                    "שינוי בצבע או בריח המים - סכנת זיהום",
                    "רעשים חריגים מהצנרת - חשש לסדקים",
                    "לחץ מים חלש פתאומי - אינדיקציה לנזילה",
                    "כתמי רטיבות בקירות - סכנת עובש ונזק מבני"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-blue-300 ml-2">⚠️</span>
                      {item}
                    </li>
                  ))}
                </ul>
                {"נמוכה" === "נמוכה" && (
                  <div className="mt-4 p-4 bg-green-900/30 rounded-lg">
                    <p className="text-green-300 font-bold">במקרה חירום:</p>
                    <p className="text-green-300">התקשרו מיד: 1-800-800-800</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Price Comparison */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
            השוואת מחירים ושירותים
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "חבילה בסיסית",
                  price: "₪249",
                  features: [
                    "אבחון מקצועי מקיף",
                    "תיקונים עד שעת עבודה",
                    "ייעוץ טלפוני 24/7",
                    "אחריות ל-3 חודשים",
                    "בדיקת מערכות נוספת חינם"
                  ],
                  recommended: false,
                  gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20",
                  discount: "חסכון של 25%",
                  payment: "תשלום אחד או שני תשלומים"
                },
                {
                  title: "חבילת פרימיום",
                  price: "₪499",
                  features: [
                    "אבחון מתקדם עם מצלמה תרמית",
                    "תיקונים עד 3 שעות עבודה",
                    "חלקי חילוף עד ₪200",
                    "אחריות מורחבת לשנתיים",
                    "שירות חירום 24/7",
                    "ביקורת תקופתית חינם",
                    "10% הנחה קבועה על שירותים נוספים"
                  ],
                  recommended: true,
                  gradient: "from-purple-500/20 via-violet-400/20 to-indigo-500/20",
                  discount: "חסכון של 40%",
                  payment: "עד 4 תשלומים ללא ריבית"
                },
                {
                  title: "חבילה עסקית",
                  price: "₪999",
                  features: [
                    "אבחון מקיף עם כל הטכנולוגיות המתקדמות",
                    "שירותי תיקון ללא הגבלת שעות",
                    "כל חלקי החילוף כלולים עד ₪500",
                    "אחריות VIP לכל החיים",
                    "שירות חירום VIP עם הגעה תוך שעה",
                    "4 בדיקות תקופתיות בשנה",
                    "תוכנית תחזוקה שנתית מקיפה",
                    "20% הנחה קבועה על כל השירותים"
                  ],
                  recommended: false,
                  gradient: "from-emerald-500/20 via-green-400/20 to-teal-500/20",
                  discount: "חסכון של 55%",
                  payment: "עד 12 תשלומים ללא ריבית"
                }
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${plan.gradient} backdrop-blur-sm relative ${
                    plan.recommended ? "scale-105" : ""
                  }`}
                  variants={fadeInScale}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm">
                      מומלץ ביותר
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-blue-100 mb-2">{plan.title}</h3>
                  <div className="text-3xl font-bold text-blue-100 mb-2">{plan.price}</div>
                  <div className="text-green-400 text-sm mb-4">{plan.discount}</div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-blue-300">
                        <span className="text-green-400 ml-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="text-sm text-blue-300 mb-4">{plan.payment}</div>
                  <motion.button
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    הזמן עכשיו
                  </motion.button>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-8 p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/20 via-cyan-400/20 to-teal-500/20 backdrop-blur-sm"
              variants={fadeInScale}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-4">מחירון שירותים נוספים</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { 
                    service: "פתיחת סתימות מורכבות",
                    price: "₪299",
                    time: "עד שעה",
                    details: "כולל שימוש במכשור מתקדם וחומרים אקולוגיים"
                  },
                  { 
                    service: "החלפת ברזים וסוללות",
                    price: "₪249",
                    time: "כשעה",
                    details: "כולל אחריות יצרן ואחריות על ההתקנה"
                  },
                  { 
                    service: "איתור ותיקון נזילות",
                    price: "₪349",
                    time: "1-2 שעות",
                    details: "כולל שימוש במצלמה תרמית ומכשור מתקדם"
                  },
                  { 
                    service: "שטיפת קווים בלחץ",
                    price: "₪449",
                    time: "2-3 שעות",
                    details: "ניקוי יסודי כולל צילום לפני ואחרי"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <div className="font-bold text-blue-100">{item.service}</div>
                        <div className="text-sm text-blue-300">{item.time}</div>
                        <div className="text-sm text-blue-300 mt-1">{item.details}</div>
                      </div>
                      <div className="text-xl font-bold text-green-400">{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Homeowner's Guide */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            המדריך המקיף לבעלי בתים
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/20 via-purple-400/20 to-indigo-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">🏠</span>
                  תחזוקה שוטפת
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "בדיקה חודשית",
                      tasks: [
                        "בדיקת לחץ מים",
                        "חיפוש נזילות נראות לעין",
                        "ניקוי מסננים"
                      ]
                    },
                    {
                      title: "בדיקה עונתית",
                      tasks: [
                        "ניקוי מרזבים",
                        "בדיקת אטימות גג",
                        "בדיקת מערכת חימום"
                      ]
                    }
                  ].map((check, index) => (
                    <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                      <h4 className="font-bold text-blue-100 mb-2">{check.title}</h4>
                      <ul className="space-y-2">
                        {check.tasks.map((task, tIndex) => (
                          <li key={tIndex} className="flex items-center text-blue-300">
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
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/20 via-purple-400/20 to-indigo-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">🔍</span>
                  בדיקות תקופתיות
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      period: "כל חודש",
                      checks: ["בדיקת לחץ מים", "חיפוש נזילות", "בדיקת ניקוז"]
                    },
                    {
                      period: "כל 6 חודשים",
                      checks: ["ניקוי מסננים", "בדיקת אטימות", "בדיקת צנרת"]
                    },
                    {
                      period: "כל שנה",
                      checks: ["בדיקת דוד", "שטיפת מערכת", "החלפת אטמים"]
                    }
                  ].map((period, index) => (
                    <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                      <h4 className="font-bold text-blue-100 mb-2">{period.period}</h4>
                      <ul className="space-y-2">
                        {period.checks.map((check, cIndex) => (
                          <li key={cIndex} className="flex items-center text-blue-300">
                            <span className="text-green-400 ml-2">✓</span>
                            {check}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/20 via-purple-400/20 to-indigo-500/20 backdrop-blur-sm"
              variants={fadeInScale}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                <span className="text-3xl ml-2">💡</span>
                טיפים חשובים לתחזוקה
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "חיסכון במים",
                    tips: [
                      "התקנת חסכמים",
                      "תיקון נזילות מיידי",
                      "שימוש במכשירים חסכוניים"
                    ]
                  },
                  {
                    title: "מניעת נזקים",
                    tips: [
                      "בדיקות תקופתיות",
                      "טיפול מונע",
                      "תחזוקה שוטפת"
                    ]
                  },
                  {
                    title: "שמירה על איכות",
                    tips: [
                      "שימוש בחומרים איכותיים",
                      "עבודה עם אנשי מקצוע",
                      "תיעוד טיפולים"
                    ]
                  }
                ].map((section, index) => (
                  <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-100 mb-2">{section.title}</h4>
                    <ul className="space-y-2">
                      {section.tips.map((tip, tIndex) => (
                        <li key={tIndex} className="flex items-center text-blue-300">
                          <span className="text-green-400 ml-2">✓</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatedSection>

    </DarkGradientLayout>
  );
}
