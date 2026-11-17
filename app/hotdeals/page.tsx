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

// Add booking handler
const handleBooking = async (serviceName: string, price: string) => {
  try {
    // Here you would typically make an API call to your booking service
    // For now, we'll just show an alert
    alert(`תודה שבחרת בשירות ${serviceName}! \nמחיר: ${price} \nנציג שלנו יצור איתך קשר בהקדם.`);
    
    // Example of how to implement actual API call:
    /*
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service: serviceName,
        price: price,
        date: new Date().toISOString()
      })
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    alert('ההזמנה התקבלה בהצלחה! נציג שלנו יצור איתך קשר בהקדם.');
    */
  } catch (error) {
    console.error('Error booking service:', error);
    alert('מצטערים, חלה שגיאה בתהליך ההזמנה. אנא נסו שוב מאוחר יותר או צרו קשר טלפונית.');
  }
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

export default function DealsPage() {
  return (
    <DarkGradientLayout
      title="מבצעים והטבות מיוחדות"
      subtitle="חסכו אלפי שקלים עם המבצעים המשתלמים שלנו"
      description="מגוון הטבות ומבצעים בלעדיים ללקוחותינו. הצטרפו עכשיו ותיהנו מהמחירים הטובים ביותר."
    >
      {/* Hero Section */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <div className="max-w-6xl mx-auto text-center">
            <motion.div variants={fadeInUp} className="mb-12">
              <div className="inline-block bg-gradient-to-r from-red-500/20 to-orange-500/20 px-6 py-2 rounded-full text-orange-400 text-lg font-bold mb-4">
                🔥 מבצע השקה מיוחד
              </div>
              <h2 className="text-4xl font-bold text-blue-100 mb-4">
                50% הנחה על הביקור הראשון
              </h2>
              <p className="text-xl text-blue-300">
                בתוקף עד סוף החודש - הזדרזו להזמין!
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "⚡",
                  title: "הגעה מהירה",
                  desc: "תוך 30 דקות",
                  gradient: "from-yellow-500/20 via-orange-400/20 to-red-500/20"
                },
                {
                  icon: "💰",
                  title: "מחיר משתלם",
                  desc: "החל מ-149₪ בלבד",
                  gradient: "from-green-500/20 via-emerald-400/20 to-teal-500/20"
                },
                {
                  icon: "🛡️",
                  title: "אחריות כפולה",
                  desc: "על כל העבודות",
                  gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${feature.gradient} backdrop-blur-sm`}
                  variants={fadeInScale}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-4xl mb-4 block">{feature.icon}</span>
                  <h3 className="text-xl font-bold text-blue-100 mb-2">{feature.title}</h3>
                  <p className="text-blue-300">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Special Deals Section */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
            מבצעים חמים 🔥
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "חבילת VIP",
                price: "₪399",
                originalPrice: "₪799",
                features: [
                  "אבחון מקיף עם מצלמה תרמית",
                  "תיקון מיידי של הבעיה",
                  "חלקי חילוף עד 200₪",
                  "אחריות לשנה",
                  "שירות 24/7",
                  "10% הנחה קבועה"
                ],
                gradient: "from-purple-500/20 via-pink-400/20 to-red-500/20",
                tag: "המבצע המבוקש ביותר"
              },
              {
                title: "חבילת משפחתית",
                price: "₪599",
                originalPrice: "₪1,199",
                features: [
                  "בדיקת מערכות כללית",
                  "תיקון 3 נקודות לבחירה",
                  "החלפת אביזרים בסיסיים",
                  "אחריות מורחבת לשנתיים",
                  "ביקורת שנתית חינם",
                  "15% הנחה קבועה"
                ],
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20",
                tag: "חיסכון מקסימלי"
              }
            ].map((deal, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${deal.gradient} backdrop-blur-sm relative overflow-hidden`}
                variants={fadeInScale}
              >
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm">
                  {deal.tag}
                </div>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{deal.title}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-3xl font-bold text-blue-100">{deal.price}</span>
                  <span className="text-xl text-blue-300 line-through">{deal.originalPrice}</span>
                  <span className="text-green-400 text-sm">50% הנחה</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {deal.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBooking(deal.title, deal.price)}
                >
                  הזמן עכשיו
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Seasonal Offers */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-500">
            מבצעי עונה מיוחדים
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "מבצע חורף",
                icon: "🌧️",
                desc: "הכנה לחורף במחיר מיוחד",
                services: [
                  "בדיקת מרזבים",
                  "ניקוי תעלות ניקוז",
                  "איטום גגות",
                  "בדיקת דוד שמש"
                ],
                price: "₪299",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "מבצע קיץ",
                icon: "☀️",
                desc: "שדרוג מערכות המים לקיץ",
                services: [
                  "טיפול במערכת השקיה",
                  "ניקוי מסנני מים",
                  "בדיקת לחץ מים",
                  "טיפול בדוד שמש"
                ],
                price: "₪349",
                gradient: "from-yellow-500/20 via-orange-400/20 to-red-500/20"
              },
              {
                title: "מבצע אביב",
                icon: "🌺",
                desc: "ניקיון וטיפול כללי",
                services: [
                  "שטיפת קווים",
                  "ניקוי ביוב",
                  "בדיקת נזילות",
                  "טיפול במשאבות"
                ],
                price: "₪399",
                gradient: "from-green-500/20 via-emerald-400/20 to-teal-500/20"
              }
            ].map((offer, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${offer.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-4xl mb-4 block">{offer.icon}</span>
                <h3 className="text-2xl font-bold text-blue-100 mb-2">{offer.title}</h3>
                <p className="text-blue-300 mb-4">{offer.desc}</p>
                <ul className="space-y-2 mb-6">
                  {offer.services.map((service, sIndex) => (
                    <li key={sIndex} className="flex items-center text-blue-300">
                      <span className="text-green-400 ml-2">✓</span>
                      {service}
                    </li>
                  ))}
                </ul>
                <div className="text-2xl font-bold text-blue-100 mb-4">{offer.price}</div>
                <motion.button
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-full font-bold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBooking(offer.title, offer.price)}
                >
                  הזמן עכשיו
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Loyalty Program */}
      <AnimatedSection className="py-16 px-4 bg-gradient-to-b from-blue-900/30 to-transparent">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            תכנית נאמנות - VIP
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-pink-400/20 to-red-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">👑</span>
                  הטבות חברי מועדון
                </h3>
                <ul className="space-y-3">
                  {[
                    "15% הנחה קבועה על כל השירותים",
                    "קריאת חירום חינם פעם בשנה",
                    "בדיקה שנתית חינם",
                    "צבירת נקודות על כל קריאה",
                    "מתנת יום הולדת שווה במיוחד"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center text-blue-300">
                      <span className="text-yellow-400 ml-2">★</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br from-purple-500/20 via-pink-400/20 to-red-500/20 backdrop-blur-sm"
                variants={fadeInScale}
              >
                <h3 className="text-2xl font-bold text-blue-100 mb-4 flex items-center">
                  <span className="text-3xl ml-2">💎</span>
                  מסלולי חברות
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      level: "כסף",
                      points: "100",
                      benefits: ["10% הנחה", "שירות מועדף"]
                    },
                    {
                      level: "זהב",
                      points: "300",
                      benefits: ["15% הנחה", "קריאת חירום חינם"]
                    },
                    {
                      level: "פלטינום",
                      points: "500",
                      benefits: ["20% הנחה", "שירות VIP מלא"]
                    }
                  ].map((level, index) => (
                    <div key={index} className="bg-blue-900/30 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-blue-100">{level.level}</h4>
                        <span className="text-yellow-400">{level.points} נקודות</span>
                      </div>
                      <ul className="space-y-1">
                        {level.benefits.map((benefit, bIndex) => (
                          <li key={bIndex} className="text-blue-300 text-sm">
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Special Services Deals */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            מבצעים מיוחדים לשירותים נבחרים
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "פתיחת סתימות",
                price: "₪149",
                originalPrice: "₪299",
                desc: "פתיחת סתימות מקצועית עם אחריות",
                icon: "🚰",
                gradient: "from-blue-500/20 via-cyan-400/20 to-teal-500/20"
              },
              {
                title: "איתור נזילות",
                price: "₪199",
                originalPrice: "₪399",
                desc: "איתור נזילות עם מצלמה תרמית",
                icon: "💧",
                gradient: "from-purple-500/20 via-pink-400/20 to-red-500/20"
              },
              {
                title: "שטיפת קווים",
                price: "₪249",
                originalPrice: "₪499",
                desc: "שטיפת קווים בלחץ מים גבוה",
                icon: "🌊",
                gradient: "from-yellow-500/20 via-orange-400/20 to-red-500/20"
              },
              {
                title: "טיפול בדוד",
                price: "₪299",
                originalPrice: "₪599",
                desc: "טיפול מקיף בדוד שמש/חשמל",
                icon: "☀️",
                gradient: "from-green-500/20 via-emerald-400/20 to-teal-500/20"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-xl border border-blue-500/20 bg-gradient-to-br ${service.gradient} backdrop-blur-sm`}
                variants={fadeInScale}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center">
                  <span className="text-4xl mb-4 block">{service.icon}</span>
                  <h3 className="text-xl font-bold text-blue-100 mb-2">{service.title}</h3>
                  <p className="text-blue-300 mb-4">{service.desc}</p>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-blue-100">{service.price}</span>
                    <span className="text-sm text-blue-300 line-through">{service.originalPrice}</span>
                  </div>
                  <motion.button
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full font-bold text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBooking(service.title, service.price)}
                  >
                    הזמן עכשיו
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>

      {/* Limited Time Offers */}
      <AnimatedSection className="py-16 px-4">
        <motion.div variants={staggerChildren}>
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl p-8 border border-red-500/20">
              <div className="text-center mb-8">
                <motion.div
                  className="inline-block bg-gradient-to-r from-red-500/20 to-orange-500/20 px-6 py-2 rounded-full text-orange-400 text-lg font-bold mb-4"
                  whileHover={{ scale: 1.05 }}
                >
                  ⚡ מבצע מוגבל בזמן
                </motion.div>
                <h2 className="text-3xl font-bold text-blue-100 mb-4">
                  חבילת All-Inclusive
                </h2>
                <p className="text-xl text-blue-300">
                  טיפול מקיף בכל מערכת האינסטלציה בבית
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-blue-100">מה כלול בחבילה?</h3>
                  <ul className="space-y-3">
                    {[
                      "בדיקת כל הברזים והאסלות",
                      "ניקוי מסנני מים",
                      "בדיקת לחץ מים",
                      "איתור נזילות נסתרות",
                      "שטיפת קווים",
                      "בדיקת דוד שמש/חשמל",
                      "טיפול במשאבות",
                      "ניקוי תעלות ניקוז"
                    ].map((feature, index) => (
                      <li key={index} className="flex items-center text-blue-300">
                        <span className="text-orange-400 ml-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-blue-100 mb-2">₪999</div>
                      <div className="text-xl text-blue-300 line-through mb-1">₪1,999</div>
                      <div className="text-green-400">50% הנחה</div>
                    </div>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-blue-300">
                        <span className="text-orange-400 ml-2">⭐</span>
                        אחריות לשנה על כל התיקונים
                      </div>
                      <div className="flex items-center text-blue-300">
                        <span className="text-orange-400 ml-2">⭐</span>
                        שירות VIP - קדימות בתור
                      </div>
                      <div className="flex items-center text-blue-300">
                        <span className="text-orange-400 ml-2">⭐</span>
                        20% הנחה קבועה על שירותים נוספים
                      </div>
                    </div>
                  </div>
                  <motion.button
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBooking("חבילת All-Inclusive", "₪999")}
                  >
                    הזמן עכשיו במחיר מבצע
                  </motion.button>
                </div>
              </div>
            </div>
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
            רוצים ליהנות מהמבצעים שלנו?
          </h2>
          <p className="text-xl text-blue-300 mb-8">
            התקשרו עכשיו וקבלו ייעוץ חינם
            <br />
            בנוסף לכל ההטבות המיוחדות!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:+972524516082"
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">📞</span>
              התקשרו עכשיו
            </motion.a>
            <motion.button
              className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-blue-300 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl ml-2">💬</span>
              צ'אט עם נציג
            </motion.button>
          </div>
        </motion.div>
      </AnimatedSection>
    </DarkGradientLayout>
  );
}
