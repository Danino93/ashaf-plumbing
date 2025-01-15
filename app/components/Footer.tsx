"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Logo from "./logo";

export default function Footer() {
  const [isSticky, setIsSticky] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const footer = document.getElementById('main-footer');
      const card = document.getElementById('contact-card');
      
      if (footer && card) {
        const footerRect = footer.getBoundingClientRect();
        const footerTop = footerRect.top;
        const footerHeight = footerRect.height;
        const triggerPoint = footerHeight * 0.2; // 20% from top of footer
        
        if (footerTop <= triggerPoint && footerTop >= -footerHeight + card.offsetHeight) {
          setIsSticky(true);
        } else {
          setIsSticky(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative mt-24">
      <footer id="main-footer" className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-16 relative">
        {/* Contact Card */}
        <motion.div
          id="contact-card"
          initial={{ y: 100, opacity: 0 }}
          animate={{ 
            y: isSticky ? 0 : 0,
            opacity: 1,
            position: isSticky ? 'fixed' : 'absolute',
            top: isSticky ? '20px' : '-14px'
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            duration: 0.6
          }}
          style={{
            transformStyle: "preserve-3d",
            perspective: "1000px",
            right: '10%',
            width: '20rem',
            transform: `translateY(${isSticky ? '0' : '0'}px)`,
            transition: 'transform 0.3s ease-out'
          }}
          className={`bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.3)] border border-white/10 p-6 transform transition-all duration-300 group z-50`}
          whileHover={{
            scale: 1.02,
            transition: { duration: 0.3, ease: "easeOut" },
          }}
        >
          {/* Logo Container - Half Circle Background */}
          <div className="absolute -top-20 right-1/2 transform translate-x-1/2 w-40 h-20 overflow-hidden">
            <div className="w-40 h-40 bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-full shadow-[0_10px_20px_rgba(8,_112,_184,_0.5)] border border-white/10" />
          </div>

          {/* Logo Overlay */}
          <motion.div
            className="absolute -top-20 right-1/2 transform translate-x-1/2 w-40 h-40 flex items-center justify-center z-30"
            whileHover={{
              scale: 1.1,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 15,
              },
            }}
          >
            <Logo
              width={130}
              height={130}
              className="-mr-1"
              enableEntryAnimation={false}
            />
          </motion.div>

          {/* Logo Text */}
          <motion.div
            className="text-center mt-4"
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.3, ease: "easeOut" },
            }}
          >
            <div className="flex items-center justify-center space-x-0">
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="text-blue-400 text-3xl font-bold"
              >
                א
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="text-white text-3xl font-bold"
              >
                שף
              </motion.span>
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-blue-400 mx-2 text-3xl"
              >
                |
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="text-gray-300 text-2xl font-medium"
              >
                האינסטלציה
              </motion.span>
            </div>
          </motion.div>

          {/* Contact Info */}
          <div className="mt-20 text-white">
            <ul className="space-y-4">
              <motion.li
                whileHover={{
                  x: 10,
                  transition: {
                    type: "spring",
                    stiffness: 500,
                    damping: 12,
                    mass: 0.5,
                  },
                }}
                className="flex items-center gap-3 cursor-pointer transform transition-all duration-100 rounded-lg p-2 group"
              >
                <motion.div
                  className="w-10 h-10 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-full flex items-center justify-center shadow-md border border-white/10"
                  whileHover={{
                    scale: 1.1,
                    transition: {
                      type: "spring",
                      stiffness: 500,
                      damping: 12,
                      mass: 0.5,
                    },
                  }}
                >
                  <motion.span
                    className="text-blue-400"
                    whileHover={{
                      scale: 1.2,
                      transition: {
                        type: "spring",
                        stiffness: 500,
                        damping: 12,
                        mass: 0.5,
                      },
                    }}
                  >
                    📍
                  </motion.span>
                </motion.div>
                <motion.span
                  className="text-gray-300 relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-blue-400 after:transition-all group-hover:after:w-full"
                  whileHover={{
                    color: "#60A5FA",
                    transition: { duration: 0.1 },
                  }}
                >
                  רחוב זבולון 8, קרית אתא
                </motion.span>
              </motion.li>
              <motion.li
                whileHover={{
                  x: 10,
                  transition: {
                    type: "spring",
                    stiffness: 500,
                    damping: 12,
                    mass: 0.5,
                  },
                }}
                className="flex items-center gap-3 cursor-pointer transform transition-all duration-100 rounded-lg p-2 group"
              >
                <motion.div
                  className="w-10 h-10 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-full flex items-center justify-center shadow-md border border-white/10"
                  whileHover={{
                    scale: 1.1,
                    transition: {
                      type: "spring",
                      stiffness: 500,
                      damping: 12,
                      mass: 0.5,
                    },
                  }}
                >
                  <motion.span
                    className="text-blue-400"
                    whileHover={{
                      scale: 1.2,
                      transition: {
                        type: "spring",
                        stiffness: 500,
                        damping: 12,
                        mass: 0.5,
                      },
                    }}
                  >
                    📞
                  </motion.span>
                </motion.div>
                <motion.span
                  className="text-gray-300 relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-blue-400 after:transition-all group-hover:after:w-full"
                  whileHover={{
                    color: "#60A5FA",
                    transition: { duration: 0.1 },
                  }}
                >
                  052-451-6082
                </motion.span>
              </motion.li>
              <motion.li
                whileHover={{
                  x: 10,
                  transition: {
                    type: "spring",
                    stiffness: 500,
                    damping: 12,
                    mass: 0.5,
                  },
                }}
                className="flex items-center gap-3 cursor-pointer transform transition-all duration-100 rounded-lg p-2 group"
              >
                <motion.div
                  className="w-10 h-10 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-full flex items-center justify-center shadow-md border border-white/10"
                  whileHover={{
                    scale: 1.1,
                    transition: {
                      type: "spring",
                      stiffness: 500,
                      damping: 12,
                      mass: 0.5,
                    },
                  }}
                >
                  <motion.span
                    className="text-blue-400"
                    whileHover={{
                      scale: 1.2,
                      transition: {
                        type: "spring",
                        stiffness: 500,
                        damping: 12,
                        mass: 0.5,
                      },
                    }}
                  >
                    ⏰
                  </motion.span>
                </motion.div>
                <motion.span
                  className="text-gray-300 relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-blue-400 after:transition-all group-hover:after:w-full"
                  whileHover={{
                    color: "#60A5FA",
                    transition: { duration: 0.1 },
                  }}
                >
                  24 שעות, 5 ימים בשבוע
                </motion.span>
              </motion.li>
              <motion.li
                whileHover={{
                  x: 10,
                  transition: {
                    type: "spring",
                    stiffness: 500,
                    damping: 12,
                    mass: 0.5,
                  },
                }}
                className="flex items-center gap-3 cursor-pointer transform transition-all duration-100 rounded-lg p-2 group"
              >
                <motion.div
                  className="w-10 h-10 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-full flex items-center justify-center shadow-md border border-white/10"
                  whileHover={{
                    scale: 1.1,
                    transition: {
                      type: "spring",
                      stiffness: 500,
                      damping: 12,
                      mass: 0.5,
                    },
                  }}
                >
                  <motion.span
                    className="text-blue-400"
                    whileHover={{
                      scale: 1.2,
                      transition: {
                        type: "spring",
                        stiffness: 500,
                        damping: 12,
                        mass: 0.5,
                      },
                    }}
                  >
                    ✉️
                  </motion.span>
                </motion.div>
                <motion.span
                  className="text-gray-300 relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-blue-400 after:transition-all group-hover:after:w-full"
                  whileHover={{
                    color: "#60A5FA",
                    transition: { duration: 0.1 },
                  }}
                >
                  danino93@gmail.com
                </motion.span>
              </motion.li>
            </ul>

            {/* Social Links */}
            <div className="flex justify-center gap-4 mt-6">
              <motion.a
                href="tel:052-4516082"
                whileHover={{ scale: 1.2, rotateZ: 10 }}
                className="w-12 h-12 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-300 border border-white/10"
              >
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </motion.a>
              <motion.a
                href="https://wa.me/972524516082"
                whileHover={{ scale: 1.2, rotateZ: -10 }}
                className="w-12 h-12 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-300 border border-white/10"
              >
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-transparent opacity-20" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-4 gap-12"
          >
            {/* יצירת קשר */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative group"
            >
              <motion.div
                className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500/10 rounded-lg blur-lg"
                whileHover={{ scale: 1.2, opacity: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              <h3 className="text-xl font-bold mb-6 text-blue-400 relative">
                <motion.span
                  className="absolute -right-4 top-1/2 w-2 h-2 bg-blue-400 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                יצירת קשר
              </h3>
              <ul className="space-y-4 text-gray-300">
                <motion.li
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex items-center gap-3 transition-all duration-300 cursor-pointer"
                >
                  <span className="text-blue-400">📍</span>
                  רחוב זבולון 8, קרית אתא, ישראל
                </motion.li>
                <motion.li
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex items-center gap-3 transition-all duration-300 cursor-pointer"
                >
                  <span className="text-blue-400">📞</span>
                  052-451-6082
                </motion.li>
                <motion.li
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex items-center gap-3 transition-all duration-300 cursor-pointer"
                >
                  <span className="text-blue-400">⏰</span>
                  24 שעות, 5 ימים בשבוע
                </motion.li>
                <motion.li
                  whileHover={{ x: 10, color: "#60A5FA" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex items-center gap-3 transition-all duration-300 cursor-pointer"
                >
                  <span className="text-blue-400">✉️</span>
                  danino93@gmail.com
                </motion.li>
              </ul>
            </motion.div>

            {/* שירותים */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative group"
            >
              <motion.div
                className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500/10 rounded-lg blur-lg"
                whileHover={{ scale: 1.2, opacity: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              <h3 className="text-xl font-bold mb-6 text-blue-400">שירותים</h3>
              <ul className="space-y-3 text-gray-300">
                {[
                  "אינסטלציה",
                  "איתור נזילות",
                  "איטום",
                  "הגברת לחץ מים",
                  "תיקון והתקנת דודי שמש",
                  "שירותי צביעה",
                  "פתיחת סתימות",
                  "תיקון ברזים ויאגרות",
                  "שיפוץ חדרי אמבטיה",
                ].map((service, index) => (
                  <motion.li
                    key={index}
                    whileHover={{
                      x: 10,
                      color: "#60A5FA",
                      textShadow: "0 0 8px rgba(96, 165, 250, 0.3)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <span className="text-blue-400">•</span>
                    {service}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* אזורי שירות */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative group"
            >
              <motion.div
                className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500/10 rounded-lg blur-lg"
                whileHover={{ scale: 1.2, opacity: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              <h3 className="text-xl font-bold mb-6 text-blue-400">
                אזורי שירות
              </h3>
              <ul className="space-y-3 text-gray-300">
                {[
                  "איתור נזילות בחיפה",
                  "איתור נזילות בקריות",
                  "איתור נזילות בעכו",
                  "איתור נזילות בנהריה",
                  "איתור נזילות בקריית אתא",
                  "איתור נזילות בטירת הכרמל",
                  "איתור נזילות בקריית טבעון",
                  "איתור נזילות בנשר",
                ].map((area, index) => (
                  <motion.li
                    key={index}
                    whileHover={{
                      x: 10,
                      color: "#60A5FA",
                      textShadow: "0 0 8px rgba(96, 165, 250, 0.3)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <span className="text-blue-400">•</span>
                    {area}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* מאמרים ומידע נוסף */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative group"
            >
              <motion.div
                className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500/10 rounded-lg blur-lg"
                whileHover={{ scale: 1.2, opacity: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              <h3 className="text-xl font-bold mb-6 text-blue-400">מידע נוסף</h3>
              <ul className="space-y-3 text-gray-300">
                {[
                  "נזילות לא אצלנו",
                  "איתור נזילות ללא הריסות",
                  "הדרך לבחור אינסטלטור",
                  "תחזוקת מערכת הביוב",
                  "מערכת ביוב איכותית",
                  "צביעת דירה",
                  "קצת עלינו",
                  "צור קשר",
                ].map((article, index) => (
                  <motion.li
                    key={index}
                    whileHover={{
                      x: 10,
                      color: "#60A5FA",
                      textShadow: "0 0 8px rgba(96, 165, 250, 0.3)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <span className="text-blue-400">•</span>
                    {article}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Footer Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="border-t border-white/10 mt-12 pt-8 text-center"
          >
            <div className="flex justify-center gap-6 mb-6">
              <motion.a
                href="tel:052-4516082"
                whileHover={{
                  scale: 1.2,
                  backgroundColor: "rgba(59, 130, 246, 0.3)",
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-blue-500/10 p-3 rounded-full transition-all duration-300 relative group"
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-blue-400/20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <svg
                  className="w-6 h-6 text-blue-400 relative z-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </motion.a>
              <motion.a
                href="https://wa.me/972524516082"
                whileHover={{
                  scale: 1.2,
                  backgroundColor: "rgba(59, 130, 246, 0.3)",
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-blue-500/10 p-3 rounded-full transition-all duration-300 relative group"
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-blue-400/20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <svg
                  className="w-6 h-6 text-blue-400 relative z-10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
              </motion.a>
            </div>
            <motion.p
              className="text-gray-400"
              whileHover={{ color: "#60A5FA" }}
              transition={{ duration: 0.3 }}
            >
              © 2024 אשף האינסטלציה. כל הזכויות שמורות.
            </motion.p>
          </motion.div>
        </div>

        {/* Animated Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -20,
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{
                y: window.innerHeight + 20,
                x: `calc(${Math.random() * 100}vw)`,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </footer>
    </div>
  );
}
