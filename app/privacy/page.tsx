"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "../components/Footer";

export default function PrivacyPage() {
  const sections = [
    { id: "introduction", title: "מבוא" },
    { id: "collected-info", title: "המידע שנאסף" },
    { id: "usage", title: "השימוש במידע" },
    { id: "sharing", title: "שיתוף מידע" },
    { id: "security", title: "אבטחת מידע" },
    { id: "cookies", title: "עוגיות" },
    { id: "rights", title: "זכויות המשתמש" },
    { id: "updates", title: "עדכונים" },
    { id: "contact", title: "יצירת קשר" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="absolute top-8 right-8">
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
            className="flex items-center gap-2 px-4 py-2 text-gray-300 rounded-lg border border-white/10 transition-all duration-300 hover:text-blue-400"
          >
            <span>חזרה לדף הבית</span>
            <span className="text-lg">←</span>
          </motion.button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 p-8"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 1, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold text-blue-400 mb-4"
            >
              מדיניות פרטיות
            </motion.h1>
            <motion.p
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400"
            >
              כיצד אנו אוספים, משתמשים ומגנים על המידע האישי שלך
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12 p-6 bg-blue-900/20 rounded-xl border border-white/5"
          >
            <h3 className="text-xl font-semibold text-blue-400 mb-4 text-center">ניווט מהיר</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
                  className="px-4 py-2 text-gray-300 rounded-lg border border-white/10 transition-all duration-300 hover:text-blue-400"
                >
                  {section.title}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8 text-gray-300 leading-relaxed">
            <motion.section
              id="introduction"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                מבוא
              </motion.h2>
              <p className="mb-4">
                אשף האינסטלציה מכבדת את פרטיותך ומחויבת להגן על המידע האישי שלך. מדיניות פרטיות זו מסבירה כיצד אנו אוספים, משתמשים ומגנים על המידע האישי שלך בעת השימוש באתר ובשירותים שלנו.
              </p>
              <p className="mb-4">
                אנו מקפידים על שקיפות מלאה בכל הנוגע לאיסוף ושימוש במידע אישי, ופועלים בהתאם לחוק הגנת הפרטיות, התשמ"א-1981 ותקנותיו. אנו מתחייבים לשמור על פרטיותך ולהגן על המידע האישי שלך בסטנדרטים הגבוהים ביותר.
              </p>
              <p>
                השימוש באתר ובשירותים שלנו מהווה הסכמה למדיניות פרטיות זו. אנו ממליצים לקרוא בעיון את המדיניות ולהתעדכן בה מעת לעת.
              </p>
            </motion.section>

            <motion.section
              id="collected-info"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                המידע שנאסף
              </motion.h2>
              <p className="mb-4">
                אנו אוספים מידע שאתה מספק לנו באופן ישיר וכן מידע שנאסף באופן אוטומטי בעת השימוש באתר. איסוף המידע נעשה במטרה לספק לך את השירות הטוב ביותר ולשפר את חווית השימוש באתר.
              </p>
              <p className="mb-4">מידע שנמסר על ידך:</p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>שם מלא - לצורך זיהוי והתאמת השירות</li>
                <li>מספר טלפון - ליצירת קשר ותיאום שירות</li>
                <li>כתובת דוא"ל - לשליחת עדכונים והודעות חשובות</li>
                <li>כתובת מגורים - לאספקת שירות במיקום הנכון</li>
                <li>פרטי תשלום - לביצוע עסקאות בצורה מאובטחת</li>
                <li>תיאור הבעיה - לצורך הערכה מקצועית והכנה מתאימה</li>
                <li>מועד מבוקש לשירות - לתיאום ביקור טכנאי</li>
                <li>העדפות שירות - להתאמה אישית של השירות</li>
              </ul>
              <p className="mb-4">מידע שנאסף אוטומטית:</p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>כתובת IP - לאבטחה וניתוח גיאוגרפי</li>
                <li>מידע על המכשיר והדפדפן - לאופטימיזציה של האתר</li>
                <li>נתוני שימוש באתר - לשיפור חווית המשתמש</li>
                <li>מיקום גיאוגרפי - להתאמת שירותים לאזור שלך</li>
                <li>זמני שימוש - לניתוח דפוסי שימוש</li>
                <li>היסטוריית גלישה באתר - לשיפור הניווט</li>
              </ul>
              <p className="mb-4">
                חשוב לציין כי אינך חייב למסור את המידע האישי שלך, אך ללא מסירת חלק מהמידע לא נוכל לספק את השירותים המבוקשים.
              </p>
            </motion.section>

            <motion.section
              id="usage"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                השימוש במידע
              </motion.h2>
              <p className="mb-4">
                אנו משתמשים במידע שנאסף למטרות הבאות:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>אספקת השירותים המבוקשים - כולל תיאום ביקורי טכנאי ומתן שירותי אינסטלציה</li>
                <li>יצירת קשר ומתן מענה לפניות - תקשורת שוטפת לגבי השירות המבוקש</li>
                <li>שיפור השירות והחוויה באתר - התאמה אישית של התוכן והממשק</li>
                <li>שליחת עדכונים ומידע רלוונטי - כולל הצעות מותאמות אישית והטבות</li>
                <li>ניתוח וסטטיסטיקה - לשיפור השירותים והממשק</li>
                <li>אבטחת האתר והמשתמשים - הגנה מפני הונאות ושימוש לרעה</li>
                <li>פיתוח שירותים חדשים - בהתאם לצרכי הלקוחות</li>
                <li>שיפור תהליכי עבודה - ייעול מערך השירות</li>
                <li>מחקר ופיתוח - לשיפור מתמיד של השירותים</li>
              </ul>
              <p className="mb-4">
                השימוש במידע נעשה באופן מושכל ומידתי, תוך שמירה על פרטיותך והקפדה על אבטחת המידע.
              </p>
            </motion.section>

            <motion.section
              id="sharing"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                שיתוף מידע
              </motion.h2>
              <p className="mb-4">
                אנו לא מוכרים או משכירים את המידע האישי שלך לצדדים שלישיים. עם זאת, אנו עשויים לשתף מידע במקרים הבאים:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>עם ספקי שירות הפועלים מטעמנו:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>חברות תשלומים מאובטחות</li>
                    <li>ספקי שירותי ענן</li>
                    <li>חברות שירות לקוחות</li>
                    <li>מערכות CRM</li>
                  </ul>
                </li>
                <li>כאשר נדרש על פי חוק:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>צווים שיפוטיים</li>
                    <li>דרישות רשויות אכיפה</li>
                    <li>הליכים משפטיים</li>
                  </ul>
                </li>
                <li>להגנה על זכויותינו המשפטיות</li>
                <li>במקרה של מיזוג או רכישה של החברה</li>
              </ul>
              <p className="mb-4">
                בכל מקרה של שיתוף מידע, אנו מקפידים על:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>העברת המידע המינימלי הנדרש בלבד</li>
                <li>הסכמי סודיות עם צדדים שלישיים</li>
                <li>וידוא אמצעי אבטחה נאותים</li>
                <li>מעקב ובקרה על השימוש במידע</li>
              </ul>
            </motion.section>

            <motion.section
              id="security"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                אבטחת מידע
              </motion.h2>
              <p className="mb-4">
                אנו נוקטים באמצעי אבטחה מתקדמים להגנה על המידע שלך:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>הצפנת SSL/TLS בתקשורת:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>הצפנה מקצה לקצה</li>
                    <li>תעודות אבטחה מתקדמות</li>
                    <li>פרוטוקולי אבטחה עדכניים</li>
                  </ul>
                </li>
                <li>אחסון מאובטח של נתונים:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>שרתים מאובטחים</li>
                    <li>גיבוי מידע כפול</li>
                    <li>הצפנת מידע רגיש</li>
                  </ul>
                </li>
                <li>הגבלת גישה למידע רגיש:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>מערכת הרשאות מדורגת</li>
                    <li>אימות דו-שלבי</li>
                    <li>מעקב אחר גישה למידע</li>
                  </ul>
                </li>
                <li>ניטור ובקרה שוטפים:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>מערכות ניטור 24/7</li>
                    <li>התראות בזמן אמת</li>
                    <li>בדיקות אבטחה תקופתיות</li>
                  </ul>
                </li>
                <li>גיבוי מידע סדיר:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>גיבוי יומי אוטומטי</li>
                    <li>שמירה במיקומים מרוחקים</li>
                    <li>בדיקות שחזור תקופתיות</li>
                  </ul>
                </li>
              </ul>
              <p className="mb-4">
                אנו מבצעים הערכות אבטחה תקופתיות ומעדכנים את מערכות האבטחה שלנו באופן שוטף.
              </p>
            </motion.section>

            <motion.section
              id="cookies"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                עוגיות
              </motion.h2>
              <p className="mb-4">
                האתר משתמש בעוגיות (Cookies) לצורך:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>שיפור חווית המשתמש:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>זכירת העדפות שפה</li>
                    <li>שמירת פרטי התחברות</li>
                    <li>התאמת ממשק המשתמש</li>
                  </ul>
                </li>
                <li>שמירת העדפות:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>הגדרות תצוגה</li>
                    <li>העדפות תוכן</li>
                    <li>בחירות קודמות</li>
                  </ul>
                </li>
                <li>ניתוח תנועה באתר:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>דפוסי גלישה</li>
                    <li>זמני שהייה</li>
                    <li>עמודים פופולריים</li>
                  </ul>
                </li>
                <li>התאמת תוכן ופרסומות:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>תוכן מותאם אישית</li>
                    <li>הצעות רלוונטיות</li>
                    <li>שיפור השירות</li>
                  </ul>
                </li>
              </ul>
              <p className="mb-4">
                סוגי העוגיות בהן אנו משתמשים:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>עוגיות הכרחיות - לתפקוד בסיסי של האתר</li>
                <li>עוגיות ביצועים - לניתוח וסטטיסטיקה</li>
                <li>עוגיות פונקציונליות - לשיפור חווית המשתמש</li>
                <li>עוגיות פרסום - להתאמת תוכן ופרסומות</li>
              </ul>
              <p>
                ניתן לשנות את הגדרות העוגיות בדפדפן שלך בכל עת. שים לב כי חסימת עוגיות מסוימות עלולה להשפיע על תפקוד האתר.
              </p>
            </motion.section>

            <motion.section
              id="rights"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                זכויות המשתמש
              </motion.h2>
              <p className="mb-4">
                בהתאם לחוק הגנת הפרטיות, לכל משתמש עומדות הזכויות הבאות ביחס למידע האישי שלו:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>זכות העיון במידע:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>קבלת העתק מהמידע האישי</li>
                    <li>פירוט המידע הנשמר</li>
                    <li>מטרות השימוש במידע</li>
                  </ul>
                </li>
                <li>זכות לתיקון מידע:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>תיקון מידע שגוי</li>
                    <li>עדכון פרטים</li>
                    <li>השלמת מידע חסר</li>
                  </ul>
                </li>
                <li>זכות למחיקת מידע:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>מחיקת מידע לא נחוץ</li>
                    <li>הסרה ממאגר המידע</li>
                    <li>"הזכות להישכח"</li>
                  </ul>
                </li>
                <li>זכות להגביל את השימוש במידע:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>הגבלת עיבוד המידע</li>
                    <li>צמצום השימוש במידע</li>
                    <li>הקפאת שימוש במידע</li>
                  </ul>
                </li>
                <li>זכות להתנגד לעיבוד המידע:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>ביטול הסכמה לשימוש</li>
                    <li>התנגדות לשיווק ישיר</li>
                    <li>הגבלת פרופיילינג</li>
                  </ul>
                </li>
                <li>זכות לניוד המידע:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>קבלת המידע בפורמט נגיש</li>
                    <li>העברת מידע לספק אחר</li>
                    <li>ייצוא נתונים</li>
                  </ul>
                </li>
              </ul>
              <p className="mb-4">
                למימוש זכויותיך, ניתן לפנות אלינו באמצעות פרטי הקשר המופיעים בסעיף יצירת הקשר.
              </p>
            </motion.section>

            <motion.section
              id="updates"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                עדכונים
              </motion.h2>
              <p className="mb-4">
                אנו עשויים לעדכן את מדיניות הפרטיות מעת לעת כדי לשקף שינויים בפעילות שלנו או בדרישות החוק. במקרה של שינויים מהותיים, נודיע על כך באמצעות:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>הודעה בולטת באתר:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>באנר בראש העמוד</li>
                    <li>הודעה בדף הבית</li>
                    <li>התראה בממשק המשתמש</li>
                  </ul>
                </li>
                <li>שליחת דוא"ל למשתמשים רשומים:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>פירוט השינויים</li>
                    <li>השלכות על המשתמש</li>
                    <li>אפשרויות הבחירה</li>
                  </ul>
                </li>
                <li>עדכון תאריך העדכון האחרון במדיניות:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>תיעוד השינויים</li>
                    <li>גרסאות קודמות</li>
                    <li>סיכום שינויים</li>
                  </ul>
                </li>
              </ul>
              <p className="mb-4">
                המשך השימוש באתר לאחר פרסום השינויים מהווה הסכמה למדיניות המעודכנת.
              </p>
            </motion.section>

            <motion.section
              id="contact"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.95 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                יצירת קשר
              </motion.h2>
              <p className="mb-4">
                לכל שאלה או בקשה בנושא פרטיות, ניתן ליצור קשר עם הממונה על הגנת הפרטיות:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>טלפון: <Link href="tel:052-451-6082" className="text-blue-400 hover:underline">052-451-6082</Link></li>
                <li>דוא"ל: <Link href="mailto:danino93@gmail.com" className="text-blue-400 hover:underline">danino93@gmail.com</Link></li>
                <li>כתובת: רחוב זבולון 8, קרית אתא</li>
              </ul>
              <p>
                אנו מתחייבים להגיב לכל פנייה בנושא פרטיות בהקדם האפשרי.
              </p>
            </motion.section>
          </div>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-8 left-8 bg-blue-500/20 p-3 rounded-full border border-white/10 text-blue-400 hover:bg-blue-500/30 transition-all duration-300"
          >
            ↑
          </motion.button>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
} 