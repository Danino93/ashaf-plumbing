'use client';

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "../components/Footer";

export default function AccessibilityPage() {
  const sections = [
    { id: "introduction", title: "מבוא" },
    { id: "commitment", title: "מחויבותנו" },
    { id: "adjustments", title: "התאמות נגישות" },
    { id: "guidelines", title: "הנחיות שימוש" },
    { id: "alternatives", title: "אמצעים חלופיים" },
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 p-8"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold text-blue-400 mb-4"
            >
              הצהרת נגישות
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400"
            >
              מחויבים להנגשת השירות לכלל האוכלוסייה, כולל אנשים עם מוגבלויות
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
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
              initial={{ opacity: 0, x: -20 }}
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
                אתר אשף האינסטלציה מיועד לספק שירות שווה לכלל האוכלוסייה, כולל אנשים עם מוגבלויות. האתר נבנה בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), תשע"ג-2013 ולתקן הישראלי (ת"י 5568) לנגישות תכנים באינטרנט.
              </p>
              <p className="mb-4">
                הצהרת נגישות זו מפרטת את התאמות הנגישות שבוצעו באתר ואת האמצעים העומדים לרשות המשתמשים לקבלת שירות נגיש ושוויוני. ההתאמות בוצעו על ידי מומחי נגישות מוסמכים ונבדקו באופן יסודי.
              </p>
              <p className="mb-4">
                אנו מאמינים כי לכל אדם הזכות לקבל שירות מקצועי, איכותי ונגיש. צוות האתר עובר הכשרות תקופתיות בנושא נגישות השירות ומחויב לספק חווית משתמש מיטבית לכל לקוח.
              </p>
              <p>
                אנו רואים חשיבות עליונה בהנגשת השירות לכלל הציבור ופועלים באופן מתמיד לשיפור נגישות האתר והשירותים המוצעים בו. אנו מזמינים אתכם לפנות אלינו בכל שאלה או בקשה בנושא נגישות.
              </p>
            </motion.section>

            <motion.section
              id="commitment"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                מחויבותנו
              </motion.h2>
              <p className="mb-4">
                אנו מחויבים:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>להנגיש את כל המידע המוצג באתר לכלל המשתמשים, כולל מסמכים, טפסים ותמונות</li>
                <li>לאפשר התמצאות קלה ונוחה באתר באמצעות תפריטים ברורים וניווט אינטואיטיבי</li>
                <li>לספק חלופות טקסטואליות לתכנים חזותיים ומולטימדיה</li>
                <li>לאפשר שימוש בעזרי נגישות שונים כגון הגדלת טקסט, שינוי ניגודיות וקוראי מסך</li>
                <li>לספק מידע ברור ופשוט להבנה, תוך שימוש בשפה פשוטה ונהירה</li>
                <li>לתת מענה מהיר ומקצועי לפניות בנושאי נגישות</li>
                <li>לבצע בדיקות נגישות תקופתיות ולתקן ליקויים במידת הצורך</li>
                <li>לעדכן את הצהרת הנגישות בהתאם לשינויים באתר ובדרישות החוק</li>
              </ul>
              <p className="mb-4">
                האתר נבדק על ידי יועצי נגישות מוסמכים ועומד בדרישות התקן הישראלי לנגישות תכנים באינטרנט ברמה AA. אנו מקפידים על עדכון שוטף של האתר בהתאם לתקנים המתעדכנים.
              </p>
              <p>
                צוות האתר עובר הדרכות תקופתיות בנושא נגישות דיגיטלית ומחויב לספק שירות שוויוני ומכבד לכל המשתמשים.
              </p>
            </motion.section>

            <motion.section
              id="adjustments"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                התאמות נגישות
              </motion.h2>
              <p className="mb-4">
                באתר בוצעו ההתאמות הבאות:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>תמיכה במקלדת:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>ניווט מלא באמצעות מקלדת בכל דפי האתר</li>
                    <li>קיצורי מקלדת מותאמים לפעולות נפוצות</li>
                    <li>סימון ברור וצבעוני של המיקוד הנוכחי</li>
                    <li>אפשרות דילוג על אזורים חוזרים</li>
                    <li>תפריטים נגישים למקלדת</li>
                  </ul>
                </li>
                <li>תמיכה בקוראי מסך:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>תיאורים חלופיים מפורטים לכל התמונות והאייקונים</li>
                    <li>מבנה דפים היררכי וברור עם כותרות מתאימות</li>
                    <li>תגיות סמנטיות מתאימות לכל רכיבי העמוד</li>
                    <li>הודעות דינמיות מונגשות</li>
                    <li>טפסים עם תוויות ברורות</li>
                  </ul>
                </li>
                <li>התאמות חזותיות:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>ניגודיות צבעים גבוהה בין טקסט לרקע</li>
                    <li>אפשרות להגדלת טקסט עד 200% ללא שבירת העיצוב</li>
                    <li>רווח מותאם בין שורות ופסקאות</li>
                    <li>גופנים קריאים וברורים</li>
                    <li>אפשרות להסתרת אנימציות</li>
                  </ul>
                </li>
                <li>התאמות תוכן:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>שפה פשוטה וברורה בכל דפי האתר</li>
                    <li>כותרות מדויקות המתארות את תוכן הסעיפים</li>
                    <li>תיאורים מפורטים לכל הפעולות האפשריות</li>
                    <li>הסברים ברורים לשדות בטפסים</li>
                    <li>הודעות שגיאה מובנות ופתרונות מוצעים</li>
                  </ul>
                </li>
              </ul>
            </motion.section>

            <motion.section
              id="guidelines"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                הנחיות שימוש
              </motion.h2>
              <p className="mb-4">
                להלן הנחיות מפורטות לשימוש באמצעי הנגישות באתר:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>ניווט במקלדת:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>מקש Tab - מעבר קדימה בין רכיבים אינטראקטיביים</li>
                    <li>Shift + Tab - מעבר אחורה בין רכיבים</li>
                    <li>מקש Enter - הפעלת כפתורים וקישורים</li>
                    <li>חצים - ניווט בתפריטים ורשימות</li>
                    <li>Alt + 1 - מעבר לתפריט הראשי</li>
                    <li>Alt + 2 - מעבר לתוכן המרכזי</li>
                    <li>Alt + 3 - מעבר לחיפוש</li>
                  </ul>
                </li>
                <li>שינוי גודל טקסט:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>Ctrl + (+) - הגדלת גודל הטקסט ב-10%</li>
                    <li>Ctrl + (-) - הקטנת גודל הטקסט ב-10%</li>
                    <li>Ctrl + 0 - איפוס גודל הטקסט לברירת המחדל</li>
                    <li>אפשרות להגדלה עד 200%</li>
                    <li>שמירה על קריאות בכל גודל</li>
                  </ul>
                </li>
                <li>קוראי מסך:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>תואם ל-NVDA - גרסה 2021.1 ומעלה</li>
                    <li>תואם ל-JAWS - גרסה 2021 ומעלה</li>
                    <li>תואם ל-VoiceOver במערכת iOS ו-macOS</li>
                    <li>תמיכה ב-ARIA landmarks</li>
                    <li>תיאורים מפורטים לכל רכיב</li>
                  </ul>
                </li>
              </ul>
            </motion.section>

            <motion.section
              id="alternatives"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                אמצעים חלופיים
              </motion.h2>
              <p className="mb-4">
                אנו מציעים מספר אמצעים חלופיים לקבלת שירות נגיש ומותאם אישית:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>שירות טלפוני מקיף:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>מענה אנושי מותאם ומקצועי</li>
                    <li>אפשרות להקראת כל המידע מהאתר</li>
                    <li>סיוע בביצוע פעולות ומילוי טפסים</li>
                    <li>תיאום שירות מותאם אישית</li>
                    <li>מענה בשפות שונות לפי הצורך</li>
                  </ul>
                </li>
                <li>פניה בדוא"ל מותאמת:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>קבלת כל המידע בפורמט נגיש ומותאם</li>
                    <li>סיוע אישי בהתאם לצרכים</li>
                    <li>מענה מפורט ומקצועי בכתב</li>
                    <li>אפשרות לקבלת מסמכים בפורמטים שונים</li>
                    <li>תמיכה טכנית מותאמת</li>
                  </ul>
                </li>
                <li>שירות פרונטלי מותאם:
                  <ul className="list-disc list-inside mr-8 mt-2 text-gray-400">
                    <li>מתן שירות בבית הלקוח לפי הצורך</li>
                    <li>התאמת השירות לצרכים המיוחדים</li>
                    <li>ליווי אישי מקצועי בעת הצורך</li>
                    <li>גמישות בשעות השירות</li>
                    <li>אפשרות לתיאום מראש</li>
                  </ul>
                </li>
              </ul>
            </motion.section>

            <motion.section
              id="contact"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                יצירת קשר
              </motion.h2>
              <p className="mb-4">
                לפניות בנושא נגישות ניתן ליצור קשר עם רכז הנגישות שלנו בכל אחת מהדרכים הבאות:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>שם: דניאל דנינו - רכז נגישות מוסמך</li>
                <li>טלפון: <Link href="tel:052-451-6082" className="text-blue-400 hover:underline">052-451-6082</Link> (זמין בימים א-ה, 8:00-20:00)</li>
                <li>דוא"ל: <Link href="mailto:danino93@gmail.com" className="text-blue-400 hover:underline">danino93@gmail.com</Link> (מענה תוך 24 שעות)</li>
                <li>כתובת: רחוב זבולון 8, קרית אתא (בתיאום מראש)</li>
                <li>פקס: 04-1234567 (מענה תוך 24 שעות)</li>
                <li>WhatsApp: 052-451-6082 (מענה מיידי בשעות הפעילות)</li>
              </ul>
              <p className="mb-4">
                אנו מתחייבים לתת מענה מקצועי ומהיר לכל פניה בנושא נגישות תוך 48 שעות לכל היותר. במקרים דחופים, נשתדל לתת מענה מיידי.
              </p>
              <p className="mb-4">
                אנו מקיימים מעקב שוטף אחר פניות בנושא נגישות ופועלים לשיפור מתמיד של השירות.
              </p>
              <p>
                הצהרת הנגישות עודכנה לאחרונה בתאריך: {new Date().toLocaleDateString('he-IL')}
              </p>
            </motion.section>
          </div>

          <motion.button
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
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
