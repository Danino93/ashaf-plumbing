"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "../components/Footer";

export default function TermsPage() {
  const sections = [
    { id: "general", title: "כללי" },
    { id: "services", title: "השירותים המוצעים" },
    { id: "ordering", title: "הזמנת שירות" },
    { id: "warranty", title: "אחריות" },
    { id: "payment", title: "תשלום" },
    { id: "privacy", title: "פרטיות ואבטחת מידע" },
    { id: "copyright", title: "זכויות יוצרים" },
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
              תנאי שימוש
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400"
            >
              מסמך זה מפרט את התנאים וההגבלות לשימוש באתר ובשירותי אשף האינסטלציה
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
              id="general"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                כללי
              </motion.h2>
              <p className="mb-4">
                ברוכים הבאים לאתר אשף האינסטלציה. השימוש באתר ובשירותים המוצעים בו כפוף לתנאי השימוש המפורטים להלן. גלישה באתר ו/או שימוש בשירותים המוצעים בו מהווים הסכמה מצדך לתנאי השימוש.
              </p>
              <p className="mb-4">
                אשף האינסטלציה שומרת לעצמה את הזכות לעדכן את תנאי השימוש מעת לעת, לפי שיקול דעתה הבלעדי וללא הודעה מוקדמת.
              </p>
              <p>
                השימוש באתר מיועד למשתמשים מגיל 18 ומעלה. במידה והנך מתחת לגיל 18, הנך נדרש לקבל את הסכמת הוריך או האפוטרופוס החוקי שלך לשימוש באתר ובשירותים המוצעים בו.
              </p>
            </motion.section>

            <motion.section
              id="services"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                השירותים המוצעים
              </motion.h2>
              <p className="mb-4">
                אשף האינסטלציה מציעה שירותי אינסטלציה מקצועיים, איתור נזילות, תיקון דודי שמש וחשמל, ושירותים נלווים נוספים. השירותים מוצעים בכפוף לזמינות ולאזורי השירות המוגדרים באתר.
              </p>
              <p className="mb-4">
                השירותים המוצעים כוללים, בין היתר:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>איתור נזילות מקצועי באמצעות ציוד מתקדם</li>
                <li>תיקון והחלפת צנרת מים וביוב</li>
                <li>התקנה ותיקון דודי שמש וחשמל</li>
                <li>פתיחת סתימות ביוב</li>
                <li>שיפוץ חדרי אמבטיה ומטבחים</li>
                <li>התקנת מערכות אינסטלציה חדשות</li>
                <li>שירותי חירום 24/7</li>
              </ul>
              <p>
                החברה שומרת לעצמה את הזכות לשנות, להוסיף או להסיר שירותים מהאתר בכל עת וללא הודעה מוקדמת.
              </p>
            </motion.section>

            <motion.section
              id="ordering"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                הזמנת שירות
              </motion.h2>
              <p className="mb-4">
                הזמנת שירות דרך האתר או באמצעות יצירת קשר עם החברה מהווה הסכמה לתנאי השימוש ולמחירון החברה.
              </p>
              <p className="mb-4">
                בעת הזמנת שירות, הלקוח מתחייב:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>למסור פרטים מדויקים ונכונים</li>
                <li>להיות נוכח בכתובת במועד שנקבע</li>
                <li>לאפשר גישה נוחה למקום הדורש טיפול</li>
                <li>ליידע מראש על כל מידע רלוונטי לביצוע העבודה</li>
              </ul>
              <p>
                החברה תעשה כל מאמץ לספק את השירות המבוקש בזמן ובאיכות הגבוהה ביותר, אך אינה מתחייבת לזמני הגעה מדויקים במקרים של עומס או אירועים בלתי צפויים.
              </p>
            </motion.section>

            <motion.section
              id="warranty"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                אחריות
              </motion.h2>
              <p className="mb-4">
                החברה מתחייבת לספק שירות מקצועי ואיכותי, תוך שימוש בחומרים באיכות גבוהה ובהתאם לתקנים המחייבים.
              </p>
              <p className="mb-4">
                האחריות הניתנת על העבודות כוללת:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>אחריות על טיב העבודה למשך 12 חודשים</li>
                <li>אחריות על חלקי חילוף בהתאם לאחריות היצרן</li>
                <li>אחריות על נזקים שנגרמו כתוצאה ישירה מהעבודה</li>
                <li>תיקון חוזר ללא עלות במקרה של כשל בעבודה</li>
              </ul>
              <p>
                על כל העבודות מוענקת אחריות בהתאם למדיניות האחריות של החברה, כפי שמפורט בעת הזמנת השירות.
              </p>
            </motion.section>

            <motion.section
              id="payment"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                תשלום
              </motion.h2>
              <p className="mb-4">
                התשלום עבור השירותים יתבצע בהתאם למחירון החברה ולהצעת המחיר שניתנה ללקוח.
              </p>
              <p className="mb-4">
                אמצעי התשלום המקובלים:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>מזומן</li>
                <li>כרטיסי אשראי</li>
                <li>העברה בנקאית</li>
                <li>צ'קים (בתיאום מראש)</li>
              </ul>
              <p className="mb-4">
                החברה רשאית לגבות תשלום מינימלי עבור קריאת שירות, גם במקרים בהם לא בוצע תיקון בפועל.
              </p>
              <p>
                במקרה של ביטול הזמנה, יחולו דמי ביטול בהתאם למדיניות הביטולים של החברה.
              </p>
            </motion.section>

            <motion.section
              id="privacy"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                פרטיות ואבטחת מידע
              </motion.h2>
              <p className="mb-4">
                החברה מתחייבת לשמור על פרטיות לקוחותיה ולא להעביר מידע אישי לצד שלישי ללא הסכמת הלקוח.
              </p>
              <p className="mb-4">
                המידע הנאסף באתר כולל:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>פרטי התקשרות (שם, טלפון, כתובת)</li>
                <li>היסטוריית הזמנות ושירותים</li>
                <li>מידע טכני על השימוש באתר</li>
                <li>תכתובות עם נציגי השירות</li>
              </ul>
              <p className="mb-4">
                המידע הנאסף באתר משמש לצורך מתן השירות ושיפור חווית המשתמש בלבד.
              </p>
              <p>
                החברה נוקטת באמצעי אבטחה מתקדמים להגנה על המידע האישי של לקוחותיה.
              </p>
            </motion.section>

            <motion.section
              id="copyright"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                זכויות יוצרים
              </motion.h2>
              <p className="mb-4">
                כל התכנים המופיעים באתר, לרבות טקסטים, תמונות, סרטונים, לוגו החברה וכל חומר אחר, הינם קניינה הרוחני של אשף האינסטלציה.
              </p>
              <p className="mb-4">
                השימושים האסורים בתכני האתר כוללים:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>העתקה או שכפול של תכנים</li>
                <li>שימוש מסחרי בתכנים</li>
                <li>הפצה או פרסום של תכנים</li>
                <li>שינוי או עיבוד של תכנים</li>
                <li>שימוש בסימני מסחר של החברה</li>
              </ul>
              <p>
                אין להעתיק, לשכפל, להפיץ, לפרסם או לעשות כל שימוש מסחרי בתכנים אלו ללא אישור מפורש בכתב מהחברה.
              </p>
            </motion.section>

            <motion.section
              id="contact"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="scroll-mt-24"
            >
              <motion.h2 
                whileHover={{ x: 10 }}
                className="text-2xl font-semibold text-blue-400 mb-4 transition-all duration-300"
              >
                יצירת קשר
              </motion.h2>
              <p className="mb-4">
                לכל שאלה או בירור בנוגע לתנאי השימוש, ניתן ליצור קשר עם החברה באמצעות:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-6 mb-4">
                <li>טלפון: <Link href="tel:052-451-6082" className="text-blue-400 hover:underline">052-451-6082</Link></li>
                <li>דוא"ל: <Link href="mailto:danino93@gmail.com" className="text-blue-400 hover:underline">danino93@gmail.com</Link></li>
                <li>כתובת: רחוב זבולון 8, קרית אתא</li>
                <li>שעות פעילות: 24/7 לקריאות חירום</li>
              </ul>
              <p>
                צוות שירות הלקוחות שלנו זמין לעזור בכל שאלה או בקשה.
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