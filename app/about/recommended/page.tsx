"use client";

import DarkGradientLayout from "@/app/components/layouts/DarkGradientLayout";
import { motion } from "framer-motion";
import Image from "next/image";



export default function RecommendedPlumber() {
  return (
    <DarkGradientLayout
      title="אינסטלטור מומלץ"
      subtitle="שירות מקצועי ואמין 24/7"
      description="צוות המומחים שלנו מספק שירותי אינסטלציה מקצועיים עם 15+ שנות ניסיון והמלצות מלקוחות מרוצים"
    >
      {/* סקשן 1: יתרונות ומומחיות */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: "🛠️",
                title: "מומחיות מוכחת",
                description: "15+ שנות ניסיון בפתרון בעיות אינסטלציה מורכבות"
              },
              {
                icon: "⚡",
                title: "זמינות מיידית",
                description: "שירות חירום 24/7 עם הגעה מהירה תוך 30 דקות"
              },
              {
                icon: "💎",
                title: "איכות ללא פשרות",
                description: "שימוש בחומרים מהאיכות הגבוהה ביותר עם אחריות מלאה"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/20 backdrop-blur-sm"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-blue-100 mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* סקשן 2: שירותים מובילים */}
      <section className="py-16 bg-gradient-to-br from-blue-900/50 via-transparent to-blue-900/50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-blue-100"
          >
            השירותים המובילים שלנו
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🚰",
                title: "פתיחת סתימות מקצועית",
                description: "שימוש בציוד מתקדם לפתיחת סתימות בכיורים, אסלות וביוב. טיפול שורש בבעיה למניעת הישנות."
              },
              {
                icon: "💧",
                title: "איתור וטיפול בנזילות",
                description: "איתור נזילות נסתרות בצנרת באמצעות מכשור מתקדם. תיקון מהיר ומקצועי ללא הרס מיותר."
              },
              {
                icon: "🔧",
                title: "התקנת מערכות אינסטלציה",
                description: "תכנון והתקנה של מערכות אינסטלציה חדשות בבתים ועסקים. שימוש בחומרים איכותיים עם אחריות."
              },
              {
                icon: "🛁",
                title: "שיפוץ חדרי אמבטיה",
                description: "שיפוץ מקיף של חדרי אמבטיה כולל החלפת צנרת, התקנת כלים סניטריים ואיטום מקצועי."
              },
              {
                icon: "☀️",
                title: "טיפול בדודי שמש וחשמל",
                description: "התקנה, תיקון ותחזוקה של דודי שמש וחשמל. טיפול בכל סוגי התקלות והחלפת חלקים."
              },
              {
                icon: "💧",
                title: "התקנת מסנני מים",
                description: "התקנת מערכות סינון מים ביתיות ועסקיות. שדרוג איכות מי השתייה שלכם."
              },
              {
                icon: "🔍",
                title: "צילום וטיפול בצנרת ביוב",
                description: "צילום מקצועי של צנרת ביוב לאיתור סתימות ונזקים. תיקון ושיקום צנרת ללא חפירה."
              },
              {
                icon: "📋",
                title: "בדיקות מקצועיות",
                description: "בדיקות תקינות למערכות אינסטלציה, איתור נזילות ובדיקות לפני רכישת דירה."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-blue-800/20 p-6 rounded-lg border border-blue-400/20 hover:border-blue-400/40 transition-all"
              >
                <div className="text-3xl mb-3">{service.icon}</div>
                <h3 className="text-lg font-bold text-blue-200 mb-2">{service.title}</h3>
                <p className="text-gray-300 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 3: המלצות לקוחות */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-blue-100"
          >
            מה הלקוחות שלנו אומרים
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "דני כהן, תל אביב",
                rating: 5,
                date: "15.3.2024",
                text: "הזמנתי את השירות בעקבות נזילה דחופה בצנרת. הצוות הגיע תוך 20 דקות, איתר את מקור הנזילה עם ציוד מתקדם ותיקן במקצועיות. המחיר היה הוגן והשירות מעולה.",
                service: "איתור וטיפול בנזילות"
              },
              {
                name: "מירי לוי, רמת גן",
                rating: 5,
                date: "10.3.2024",
                text: "אחרי שהתייאשתי מכמה אינסטלטורים, הגעתי לאשף האינסטלציה. הם טיפלו בבעיית סתימה כרונית בביוב שהציקה לנו חודשים. עבודה יסודית עם אחריות מלאה.",
                service: "פתיחת סתימות"
              },
              {
                name: "יוסי אברהם, הרצליה",
                rating: 5,
                date: "1.3.2024",
                text: "ביצעו אצלי החלפת צנרת מלאה בדירה. העבודה נעשתה במקצועיות, בזמן שהובטח ובתקציב שסוכם. הצוות היה אדיב ומקצועי, השאירו את המקום נקי ומסודר.",
                service: "החלפת צנרת"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 p-6 rounded-xl border border-blue-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-yellow-400 text-xl">{"★".repeat(review.rating)}</div>
                  <div className="text-blue-300 text-sm">{review.date}</div>
                </div>
                <p className="text-gray-300 mb-4">{review.text}</p>
                <div className="border-t border-blue-500/20 pt-4">
                  <p className="text-blue-200 font-medium mb-1">{review.name}</p>
                  <p className="text-blue-400 text-sm">{review.service}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 4: אזורי שירות */}
      <section className="py-16 bg-gradient-to-br from-blue-900/50 via-transparent to-blue-900/50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-blue-100"
          >
            אזורי שירות
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "תל אביב", "רמת גן", "גבעתיים", "הרצליה",
              "רעננה", "כפר סבא", "הוד השרון", "פתח תקווה",
              "ראשון לציון", "חולון", "בת ים", "רמת השרון"
            ].map((city, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-3 bg-blue-800/20 rounded-lg hover:bg-blue-700/30 transition-all"
              >
                <span className="text-blue-200">{city}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 5: למה לבחור בנו */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-blue-100"
          >
            למה לבחור באשף האינסטלציה?
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "מקצועיות ללא פשרות",
                points: [
                  "צוות מוסמך ומנוסה",
                  "ציוד מתקדם ואיכותי",
                  "פתרונות מותאמים אישית"
                ]
              },
              {
                title: "שירות מעל ומעבר",
                points: [
                  "זמינות 24/7",
                  "הגעה מהירה",
                  "יחס אישי ואדיב"
                ]
              }
            ].map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/20"
              >
                <h3 className="text-xl font-bold text-blue-100 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <span className="text-blue-400 mr-2">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 6: תהליך העבודה */}
      <section className="py-16 bg-gradient-to-br from-blue-900/50 via-transparent to-blue-900/50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-blue-100"
          >
            תהליך העבודה שלנו
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "יצירת קשר",
                description: "התקשרו אלינו או השאירו פרטים"
              },
              {
                step: "2",
                title: "אבחון מקצועי",
                description: "נבצע בדיקה מקיפה של הבעיה"
              },
              {
                step: "3",
                title: "הצעת מחיר",
                description: "נציע פתרון מותאם במחיר הוגן"
              },
              {
                step: "4",
                title: "ביצוע העבודה",
                description: "טיפול מקצועי עם אחריות מלאה"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/20 text-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-blue-100 mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-blue-500/20 transform translate-x-1/2">
                    <div className="absolute top-1/2 right-0 w-3 h-3 bg-blue-500 rounded-full transform -translate-y-1/2"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 7: שאלות נפוצות */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-blue-100"
          >
            שאלות נפוצות
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "כמה עולה קריאת אינסטלטור?",
                a: "עלות קריאת שירות מתחילה מ-199₪. המחיר הסופי נקבע לפי סוג התקלה, מורכבות העבודה והחומרים הנדרשים. אנו מספקים הצעת מחיר מפורטת ושקופה לפני תחילת העבודה, ללא הפתעות."
              },
              {
                q: "האם אתם נותנים אחריות על העבודה?",
                a: "כן, אנו מעניקים אחריות מלאה על כל עבודה: שנה על תיקונים, 3 שנים על התקנות חדשות, ו-5 שנים על החלפת צנרת. האחריות מגובה בתעודה רשמית ומכסה את העבודה והחומרים."
              },
              {
                q: "כמה זמן לוקח להגיע?",
                a: "בקריאות דחופות אנו מתחייבים להגיע תוך 30 דקות לאזור המרכז. בקריאות רגילות נתאם זמן נוח ללקוח, בדרך כלל באותו יום או למחרת. אנו מקפידים על דיוק בזמנים ומעדכנים מראש במקרה של עיכוב."
              },
              {
                q: "האם אתם עובדים בשבת וחגים?",
                a: "כן, אנו מספקים שירותי חירום 24/7 כולל שבתות וחגים. בשבתות וחגים אנו מטפלים במקרי חירום בלבד כמו פיצוצי צנרת, הצפות או סתימות חמורות, תוך שמירה על כבוד השבת."
              },
              {
                q: "איך אני יודע שאתם אינסטלטורים מוסמכים?",
                a: "כל הצוות שלנו מוסמך ומורשה על ידי משרד העבודה, עם תעודות הסמכה רשמיות. אנו חברים באיגוד האינסטלטורים, מבוטחים בביטוח צד ג', ועובדים לפי התקנים המחמירים ביותר."
              },
              {
                q: "האם אתם נותנים שירות גם לעסקים?",
                a: "כן, יש לנו מחלקה מיוחדת לעסקים המספקת שירותי אינסטלציה מסחריים, כולל חוזי שירות שנתיים, תחזוקה שוטפת, וטיפול מהיר בתקלות. אנו עובדים עם מסעדות, משרדים, מפעלים ועוד."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/20 hover:bg-blue-900/30 transition-all"
              >
                <h3 className="text-xl font-bold text-blue-100 mb-3 flex items-center">
                  <span className="text-blue-400 mr-2">Q.</span>
                  {item.q}
                </h3>
                <p className="text-gray-300 pr-6 border-r border-blue-500/20">
                  <span className="text-blue-400 mr-2">A.</span>
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 8: קריאה לפעולה */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-blue-600/20 to-blue-400/20 p-8 rounded-2xl border border-blue-500/30 text-center"
          >
            <h2 className="text-3xl font-bold text-blue-100 mb-4">
              צריכים אינסטלטור מומלץ עכשיו?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              צוות המומחים שלנו זמין 24/7 לכל בעיית אינסטלציה
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-medium transition-all"
            >
              התקשרו עכשיו - 1-800-800-800
            </motion.button>
          </motion.div>
        </div>
      </section>
    </DarkGradientLayout>
  );
}
