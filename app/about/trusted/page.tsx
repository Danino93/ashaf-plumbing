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

export default function TrustedPlumberPage() {
  return (
    <DarkGradientLayout
      title="אינסטלטור יצאת צדיק"
      subtitle="שירותי אינסטלציה מקצועיים ואמינים 24/7"
      description="צוות האינסטלטורים המקצועי שלנו מספק שירות אמין, מהיר ומקצועי בכל רחבי הארץ"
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
              <h2 className="text-3xl font-bold text-blue-100 mb-6">למה לבחור באינסטלטור שלנו?</h2>
              <motion.ul 
                className="space-y-4 text-gray-300"
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                {[
                  {
                    text: "זמינות 24/7 עם זמן הגעה ממוצע של 30 דקות",
                    subtext: "97% מהלקוחות שלנו מדווחים על הגעה בזמן"
                  },
                  {
                    text: "15+ שנות ניסיון עם למעלה מ-10,000 תיקונים מוצלחים",
                    subtext: "מומחיות בכל סוגי מערכות האינסטלציה"
                  },
                  {
                    text: "שקיפות מלאה במחירים עם אחריות כפולה",
                    subtext: "הצעת מחיר מדויקת לפני העבודה ותשלום רק על עבודה שבוצעה"
                  },
                  {
                    text: "99% שביעות רצון לקוחות מוכחת",
                    subtext: "מעל 780 המלצות חמות בגוגל ורשתות חברתיות"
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
              
              <motion.div 
                className="mt-8 p-4 bg-blue-900/30 rounded-lg border border-blue-500/20"
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <p className="text-blue-200 font-bold mb-2">התחייבות לשירות מצוין</p>
                <p className="text-gray-300 text-sm">
                  אם לא תהיו מרוצים מהשירות, נתקן חינם או נחזיר את כספכם. אנחנו מאמינים בעבודה מקצועית ואמינה.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-6">השירותים המובילים שלנו</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    title: "איתור נזילות",
                    desc: "איתור מדויק של נזילות נסתרות עם ציוד מתקדם",
                    stats: "דיוק של 99.9%",
                    icon: "🔍"
                  },
                  {
                    title: "פתיחת סתימות",
                    desc: "טיפול מיידי בסתימות קשות עם אחריות לשנה",
                    stats: "תוך 60 דקות",
                    icon: "⚡"
                  },
                  {
                    title: "החלפת צנרת",
                    desc: "התקנה והחלפה של כל סוגי הצנרת עם חומרים מובילים",
                    stats: "אחריות ל-10 שנים",
                    icon: "🔧"
                  },
                  {
                    title: "שיפוץ אמבטיה",
                    desc: "שיפוץ מקיף עם אחריות כפולה וליווי אישי",
                    stats: "מעל 500 פרויקטים",
                    icon: "🛁"
                  }
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    className="p-4 bg-blue-800/20 rounded-lg"
                    initial={{ opacity: 1, y: 20 }}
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

              <motion.div 
                className="mt-6 p-4 bg-green-900/20 rounded-lg border border-green-500/20"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-green-200 font-bold">זמין עכשיו באזורך</h4>
                    <p className="text-gray-300 text-sm">צוות מקצועי קרוב לביתך</p>
                  </div>
                  <motion.div
                    className="flex items-center"
                    initial={{ scale: 1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 1 }}
                  >
                    <span className="h-3 w-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                    <span className="text-green-200 text-sm">פעיל כעת</span>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Warning Signs Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">סימנים מקדימים לבעיות אינסטלציה</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {[
              {
                title: "נזילות וסדקים",
                items: [
                  "כתמי רטיבות על הקירות או התקרה",
                  "סדקים בקירות או ברצפה",
                  "עובש או פטריות באזורים לחים"
                ]
              },
              {
                title: "בעיות בצנרת",
                items: [
                  "רעשים חריגים מהצינורות",
                  "לחץ מים נמוך או לא אחיד",
                  "שינויים בצבע המים"
                ]
              },
              {
                title: "ריחות וסתימות",
                items: [
                  "ריחות ביוב חריגים",
                  "ניקוז איטי בכיורים",
                  "בעבוע מהניקוז"
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 1, y: 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <h3 className="text-xl font-bold text-blue-200 mb-4">{category.title}</h3>
                <ul className="text-gray-300 space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      className="flex items-center"
                      initial={{ opacity: 1, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + itemIndex * 0.1 }}
                    >
                      <span className="text-red-400 ml-2">⚠</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>

        {/* Technology Innovation Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">חדשנות טכנולוגית באינסטלציה</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות איתור מתקדמות</h3>
              <motion.ul 
                className="text-gray-300 space-y-3"
                variants={staggerChildren}
              >
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  מצלמות תרמיות ברזולוציה של 640x480 פיקסלים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  מערכת סונאר עם דיוק של 0.1 מ"מ
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  מכשירי בדיקה אקוסטיים בתדר 40kHz
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">🔍</span>
                  חיישני לחץ דיגיטליים עם דיוק 99.9%
                </li>
              </motion.ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">חיסכון ממוצע של 45% בזמן איתור נזילות</p>
              </div>
            </motion.div>
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מערכות חכמות</h3>
              <motion.ul 
                className="text-gray-300 space-y-3"
                variants={staggerChildren}
              >
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">💡</span>
                  מערכת ניטור צריכה עם דיוק של 99.5%
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">💡</span>
                  ברזים חכמים עם חיישני PIR מתקדמים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">💡</span>
                  מערכת התראות בזמן אמת עם תגובה תוך 3 שניות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">💡</span>
                  בקרת לחץ מים אוטומטית IoT מבוססת
                </li>
              </motion.ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">חיסכון ממוצע של 30% בצריכת המים</p>
                </div>
            </motion.div>
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">ציוד מתקדם</h3>
              <motion.ul 
                className="text-gray-300 space-y-3"
                variants={staggerChildren}
              >
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">⚡</span>
                  מכונת שטיפה בלחץ 200 בר
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">⚡</span>
                  מצלמת צנרת HD עם זום אופטי x30
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">⚡</span>
                  רובוט ניקוי צנרת אוטונומי
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">⚡</span>
                  מכשיר חיטוי UV מתקדם
                </li>
              </motion.ul>
              <div className="mt-4 p-3 bg-blue-800/20 rounded-lg">
                <p className="text-sm text-blue-200">יעילות מוכחת של 95% בניקוי צנרת</p>
              </div>
            </motion.div>
          </motion.div>
        </AnimatedSection>

        {/* Home Safety Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">בטיחות במערכות אינסטלציה ביתיות</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {[
              {
                title: "מניעת נזקי מים",
                items: [
                  "התקנת שסתומי ניתוק אוטומטיים",
                  "בידוד צנרת למניעת קפיאה",
                  "מערכות גיבוי לשעת חירום"
                ]
              },
              {
                title: "איכות המים",
                items: [
                  "מערכות סינון מים מתקדמות",
                  "בדיקות איכות מים תקופתיות",
                  "טיפול במים קשים"
                ]
              },
              {
                title: "תחזוקה מונעת",
                items: [
                  "בדיקות תקופתיות למערכת",
                  "ניקוי מונע של צנרת",
                  "החלפת רכיבים מתיישנים"
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 1, scale: 0.9 },
                  animate: { opacity: 1, scale: 1 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <h3 className="text-xl font-bold text-blue-200 mb-4">{category.title}</h3>
                <motion.ul 
                  className="text-gray-300 space-y-3"
                  variants={staggerChildren}
                >
                  {category.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      className="flex items-center"
                      variants={{
                        initial: { opacity: 1, x: -20 },
                        animate: { opacity: 1, x: 0 }
                      }}
                      transition={{ duration: 0.3, delay: itemIndex * 0.1 }}
                    >
                      <span className="text-green-400 ml-2">✓</span>
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>

        {/* Trust Signals */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">למה אנחנו האינסטלטורים המובילים?</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {[
              {
                title: "מקצועיות",
                content: "צוות האינסטלטורים שלנו מוסמך ומנוסה, עם הכשרה מקצועית מתמדת והתמחות בטכנולוגיות החדשות ביותר"
              },
              {
                title: "אמינות",
                content: "מחויבים לשקיפות מלאה, אחריות על כל עבודה, ומתן הצעות מחיר הוגנות ללא הפתעות"
              },
              {
                title: "זמינות",
                content: "שירות 24/7 לכל קריאה דחופה, כולל בשבתות וחגים, עם זמני הגעה מהירים במיוחד"
              },
              {
                title: "ציוד מתקדם",
                content: "שימוש בטכנולוגיות וכלים מתקדמים ביותר לאיתור נזילות ופתרון בעיות אינסטלציה"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 1, y: 20, scale: 0.9 },
                  animate: { opacity: 1, y: 0, scale: 1 }
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <h3 className="text-xl font-bold text-blue-200 mb-4">{item.title}</h3>
                <p className="text-gray-300">{item.content}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>

        {/* Customer Reviews */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">מה הלקוחות אומרים עלינו</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {[
              {
                rating: "5/5",
                content: "הגיעו במהירות, פתרו את הבעיה ביעילות ובמקצועיות. מחיר הוגן ושירות מעולה!",
                author: "דני כהן, תל אביב"
              },
              {
                rating: "5/5",
                content: "שירות מקצועי ואדיב. טיפלו בנזילה מורכבת במהירות וביסודיות. ממליץ בחום!",
                author: "רונית לוי, רמת גן"
              },
              {
                rating: "5/5",
                content: "הגיעו באמצע הלילה לטפל בפיצוץ צינור. עבודה מקצועית ומהירה. תודה רבה!",
                author: "משה אברהם, חולון"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 1, scale: 0.8, y: 20 },
                  animate: { opacity: 1, scale: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              >
                <motion.div 
                  className="flex items-center mb-4"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                >
                  <div className="text-yellow-400 text-xl">★★★★★</div>
                  <span className="mr-2 text-blue-200">{review.rating}</span>
                </motion.div>
                <motion.p 
                  className="text-gray-300 mb-4"
                  initial={{ opacity: 1, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.4 }}
                >
                  "{review.content}"
                </motion.p>
                <motion.p 
                  className="text-blue-200 font-semibold"
                  initial={{ opacity: 1, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.5 }}
                >
                  - {review.author}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>

        {/* Service Areas */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">אזורי שירות</h2>
          <motion.div 
            className="bg-blue-900/30 p-8 rounded-xl border border-blue-500/20"
            initial={{ opacity: 1, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
              variants={staggerChildren}
              initial="initial"
              animate="animate"
            >
              {[
                {
                  area: "מרכז",
                  cities: ["תל אביב", "רמת גן", "גבעתיים", "פתח תקווה"]
                },
                {
                  area: "שרון",
                  cities: ["הרצליה", "רעננה", "כפר סבא", "הוד השרון"]
                },
                {
                  area: "שפלה",
                  cities: ["ראשון לציון", "חולון", "בת ים", "רחובות"]
                },
                {
                  area: "דן",
                  cities: ["בני ברק", "רמת השרון", "אור יהודה", "יהוד"]
                }
              ].map((region, index) => (
                <motion.div
                  key={index}
                  variants={{
                    initial: { opacity: 1, y: 20 },
                    animate: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3 className="text-xl font-bold text-blue-200 mb-4">{region.area}</h3>
                  <motion.ul 
                    className="text-gray-300 space-y-2"
                    variants={staggerChildren}
                  >
                    {region.cities.map((city, cityIndex) => (
                      <motion.li
                        key={cityIndex}
                        variants={{
                          initial: { opacity: 1, x: -10 },
                          animate: { opacity: 1, x: 0 }
                        }}
                        transition={{ duration: 0.3, delay: cityIndex * 0.1 }}
                      >
                        {city}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatedSection>

        {/* Professional Tips */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {[
              {
                title: "מניעת סתימות",
                items: [
                  "התקינו מסנן שיער באמבטיה",
                  "הימנעו מהשלכת שמן במערכת הביוב",
                  "שטפו את הכיורים במים חמים באופן קבוע"
                ]
              },
              {
                title: "חיסכון במים",
                items: [
                  "התקינו חסכמים בברזים",
                  "בדקו נזילות באופן קבוע",
                  "השתמשו במכשירי חשמל חסכוניים במים"
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 1, x: index % 2 === 0 ? -50 : 50 },
                  animate: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              >
                <h3 className="text-xl font-bold text-blue-200 mb-4">{category.title}</h3>
                <motion.ul 
                  className="text-gray-300 space-y-3"
                  variants={staggerChildren}
                >
                  {category.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      className="flex items-center"
                      variants={{
                        initial: { opacity: 1, x: -20 },
                        animate: { opacity: 1, x: 0 }
                      }}
                      transition={{ duration: 0.3, delay: itemIndex * 0.1 }}
                    >
                      <span className="text-blue-400 ml-2">•</span>
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>

        {/* Certifications */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">תעודות והסמכות</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">רישיון קבלן רשום</h3>
              <p className="text-gray-300">
                בעלי רישיון קבלן רשום מטעם משרד העבודה והרווחה
              </p>
            </motion.div>
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תו תקן ISO 9001</h3>
              <p className="text-gray-300">
                מערכת ניהול איכות מאושרת לפי תקן ISO 9001
              </p>
            </motion.div>
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">הסמכת בטיחות</h3>
              <p className="text-gray-300">
                הסמכה מטעם המוסד לבטיחות וגהות בעבודה
              </p>
            </motion.div>
          </div>
        </section>

        {/* Bathroom Renovation Guide */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">המדריך המקיף לשיפוץ חדר אמבטיה</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תכנון ועיצוב</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1.</span>
                  בחירת סגנון עיצובי מתאים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2.</span>
                  תכנון נכון של החלל
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3.</span>
                  בחירת חומרים עמידים למים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4.</span>
                  תכנון תאורה ואוורור
                </li>
              </ul>
            </motion.div>
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">עבודות תשתית</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1.</span>
                  החלפת צנרת ישנה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2.</span>
                  איטום מקצועי
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3.</span>
                  הכנת תשתית חשמל
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4.</span>
                  ביצוע שיפועים לניקוז
                </li>
              </ul>
            </motion.div>
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">גימור והתקנות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1.</span>
                  חיפוי קירות ורצפה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2.</span>
                  התקנת כלים סניטריים
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3.</span>
                  התקנת ארונות ומראות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4.</span>
                  התקנת אביזרי אמבטיה
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Emergency Services */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">שירותי חירום 24/7</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מקרי חירום נפוצים</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">🚨</span>
                  פיצוץ צינור ראשי - טיפול תוך 15 דקות
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">🚨</span>
                  הצפה בדירה - טיפול תוך 20 דקות
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">🚨</span>
                  סתימה חמורה בביוב - טיפול תוך 30 דקות
                </li>
                <li className="flex items-center">
                  <span className="text-red-400 ml-2">🚨</span>
                  דליפת גז - טיפול מיידי תוך 10 דקות
                </li>
              </ul>
              <div className="mt-6 p-4 bg-red-900/20 rounded-lg">
                <p className="text-red-200 font-bold">זמן הגעה ממוצע: 18.75 דקות</p>
                <p className="text-red-200/80 text-sm mt-2">97% מהלקוחות דיווחו על הגעה בזמן</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">תהליך הטיפול בחירום</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">1</span>
                  קבלת קריאה ותיעוד מדויק - 2 דקות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">2</span>
                  שליחת צוות חירום מיידית - 1 דקה
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">3</span>
                  הערכת מצב ראשונית בשטח - 5 דקות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">4</span>
                  טיפול מיידי בבעיה - 30-60 דקות
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 ml-2">5</span>
                  מניעת נזקים נוספים - במקביל לטיפול
                </li>
              </ul>
              <div className="mt-6 p-4 bg-blue-800/20 rounded-lg">
                <p className="text-blue-200 text-sm">זמן טיפול ממוצע: 45 דקות</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">מחירון חירום שקוף</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">💰</span>
                  פתיחת סתימה דחופה: החל מ-250 ₪
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">💰</span>
                  טיפול בפיצוץ צינור: החל מ-350 ₪
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">💰</span>
                  איתור נזילה דחוף: החל מ-300 ₪
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">💰</span>
                  תיקון דליפת גז: החל מ-400 ₪
                </li>
              </ul>
              <div className="mt-6 p-4 bg-green-900/20 rounded-lg">
                <p className="text-green-200 font-bold">מחיר סופי נקבע לאחר בדיקה בשטח</p>
                <p className="text-green-200/80 text-sm mt-2">כולל אחריות לשנה על כל תיקון</p>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="mt-8 p-6 bg-blue-900/30 rounded-xl border border-blue-500/20"
            variants={fadeInScale}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-blue-200 mb-4">ציוד חירום מתקדם</h3>
                <ul className="text-gray-300 space-y-3">
                  <li className="flex items-center">
                    <span className="text-yellow-400 ml-2">⚡</span>
                    מצלמת צנרת HD לאיתור מיידי
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-400 ml-2">⚡</span>
                    מכונת לחץ 200 בר לפתיחת סתימות
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-400 ml-2">⚡</span>
                    גלאי נזילות דיגיטלי מתקדם
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-200 mb-4">יתרונות השירות</h3>
                <ul className="text-gray-300 space-y-3">
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">✓</span>
                    זמינות 24/7 כולל שבתות וחגים
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">✓</span>
                    צוותים זמינים בכל רחבי הארץ
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">✓</span>
                    אחריות כפולה על כל תיקון חירום
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Plumber Selection Guide */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">המדריך המקיף לבחירת אינסטלטור מקצועי</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">הסמכות ורישיונות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  רישיון קבלן רשום ממשרד העבודה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  תעודת מקצוע מוכר - אינסטלטור סוג 1
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  ביטוח צד ג׳ בהיקף של מיליון ₪ ומעלה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  חבר בהתאחדות בעלי המלאכה
                </li>
              </ul>
              <div className="mt-6 p-4 bg-green-900/20 rounded-lg">
                <p className="text-green-200 text-sm">
                  וודאו שהאינסטלטור מציג את כל התעודות הנדרשות לפני תחילת העבודה
                </p>
              </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">ניסיון ומוניטין</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  מינימום 5 שנות ניסיון מוכח בתחום
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  דירוג Google מעל 4.5 כוכבים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  תיק עבודות עם לפחות 50 פרויקטים
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  המלצות מוכחות מ-3 לקוחות אחרונים
                </li>
              </ul>
              <div className="mt-6 p-4 bg-blue-800/20 rounded-lg">
                <p className="text-blue-200 text-sm">
                  בקשו לראות תמונות של עבודות קודמות דומות לשלכם
              </p>
            </div>
            </motion.div>

            <motion.div
              className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
              variants={fadeInScale}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-bold text-blue-200 mb-4">שירות ומקצועיות</h3>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  זמן הגעה מובטח תוך שעה בחירום
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  הצעת מחיר בכתב לפני תחילת העבודה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  אחריות כתובה לשנה על כל עבודה
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 ml-2">✓</span>
                  מוקד שירות לקוחות 24/7
                </li>
              </ul>
              <div className="mt-6 p-4 bg-yellow-900/20 rounded-lg">
                <p className="text-yellow-200 text-sm">
                  דרשו תעודת אחריות חתומה בסיום העבודה
              </p>
            </div>
            </motion.div>
          </div>

          <motion.div 
            className="mt-8 p-6 bg-blue-900/30 rounded-xl border border-blue-500/20"
            variants={fadeInScale}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-blue-200 mb-4">דגלים אדומים - למה לשים לב</h3>
                <ul className="text-gray-300 space-y-3">
                  <li className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    מחיר נמוך באופן חריג מהמקובל בשוק
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    סירוב למתן הצעת מחיר בכתב
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    חוסר שקיפות לגבי חומרים וציוד
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-400 ml-2">⚠</span>
                    היעדר המלצות או ביקורות אונליין
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-200 mb-4">שאלות מומלצות לבירור</h3>
                <ul className="text-gray-300 space-y-3">
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">❓</span>
                    מה כולל המחיר ומה לא כלול?
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">❓</span>
                    האם יש אחריות על העבודה והחלקים?
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">❓</span>
                    כמה זמן צפויה להימשך העבודה?
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 ml-2">❓</span>
                    האם יש תשלום על הגעה לבדיקה?
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* FAQ Section */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-blue-100 mb-8 text-center">שאלות נפוצות</h2>
          <motion.div 
            className="space-y-6"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {[
              {
                question: "מה כולל המחיר של קריאת שירות?",
                answer: "המחיר כולל: דמי הגעה, אבחון ראשוני, עבודת האינסטלטור, וחלקי חילוף בסיסיים. במקרה של תיקונים מורכבים או חלקים מיוחדים, תקבלו הצעת מחיר מפורטת מראש. כל המחירים שקופים וכוללים מע\"מ."
              },
              {
                question: "איזו אחריות מקבלים על העבודה?",
                answer: "אנו מעניקים אחריות כפולה: שנה על עבודת האינסטלטור ושנתיים על חלקי החילוף. האחריות מכסה תקלות חוזרות, בעיות באיכות העבודה, ופגמים בחומרים. במקרה של בעיה, נגיע לתקן ללא עלות נוספת."
              },
              {
                question: "מה זמני ההגעה בקריאות דחופות?",
                answer: "בקריאות דחופות אנו מתחייבים להגעה תוך 30-60 דקות, תלוי במיקום. במקרי חירום כמו הצפות או פיצוצי צנרת, זמן ההגעה הממוצע הוא 18 דקות. שירות 24/7 כולל שבתות וחגים."
              },
              {
                question: "האם יש צורך בהכנות לפני הגעת האינסטלטור?",
                answer: "מומלץ: לפנות גישה לאזור התקלה, לצלם את הבעיה אם אפשר, ולרכז מידע על היסטוריית התקלה. במקרה של הצפה, כדאי לסגור את המים הראשיים. נדאג לכל השאר כשנגיע."
              },
              {
                question: "האם אתם עובדים עם חברות ביטוח?",
                answer: "כן, אנחנו עובדים עם כל חברות הביטוח המובילות בארץ. נטפל בכל הבירוקרטיה מול חברת הביטוח, כולל הגשת דו\"ח נזק מפורט, צילומים והערכת עלויות. אתם משלמים רק את ההשתתפות העצמית."
              },
              {
                question: "איך מונעים בעיות אינסטלציה נפוצות?",
                answer: "אנו ממליצים על: בדיקה שנתית של מערכת האינסטלציה, התקנת מסנני שיער בכיורים, שימוש בחומרי ניקוי ידידותיים לצנרת, ובדיקת לחץ המים אחת לחצי שנה. נשמח לספק ייעוץ מונע בחינם."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-blue-900/30 p-6 rounded-xl border border-blue-500/20"
                variants={{
                  initial: { opacity: 1, y: 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <motion.h3 
                  className="text-xl font-bold text-blue-200 mb-4 flex items-center"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.2 }}
                >
                  <span className="text-blue-400 ml-2">❓</span>
                  {faq.question}
                </motion.h3>
                <motion.p 
                  className="text-gray-300 mr-6"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.4 }}
                >
                  {faq.answer}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="mt-8 p-6 bg-blue-900/30 rounded-xl border border-blue-500/20"
            variants={fadeInScale}
          >
            <div className="text-center">
              <h3 className="text-xl font-bold text-blue-200 mb-4">יש לכם שאלה נוספת?</h3>
              <p className="text-gray-300 mb-6">
                צוות השירות שלנו זמין 24/7 לענות על כל שאלה
              </p>
          <motion.div
            className="inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="tel:1800-800-800"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold transition-all duration-300"
            >
                  התקשרו לייעוץ חינם
            </a>
              </motion.div>
            </div>
          </motion.div>
        </AnimatedSection>
      </main>
    </DarkGradientLayout>
  );
}
