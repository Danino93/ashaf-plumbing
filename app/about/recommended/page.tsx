"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Script from 'next/script';
import Link from 'next/link';
import Header from '../../components/Header';
import ChatBot from '../../components/ChatBot';
import Logo from '../../components/logo';  // הוספת ייבוא הלוגו

// הוספת אנימציות גלובליות
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 2,
    repeat: Infinity
  }
};

export default function PremiumPlumbingPage() {
  const [emergency] = useState({
    isActive: true,
    timeLeft: "03:45:22"
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);
  const [selectedTip, setSelectedTip] = useState<number | null>(null);
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // אנימציית רקע דינמית
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
      
      // חישוב אחוז הגלילה
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
      setScrollProgress(Math.min(scrollPercentage, 100));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-3xl"
          animate={{
            x: mousePosition.x - 250,
            y: mousePosition.y - 250,
          }}
          transition={{ type: "spring", damping: 30, stiffness: 50 }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full bg-red-500/10 blur-3xl"
          animate={{
            x: mousePosition.x - 150,
            y: mousePosition.y - 150,
          }}
          transition={{ type: "spring", damping: 20, stiffness: 40, delay: 0.1 }}
        />
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
            initial={{ x: Math.random() * dimensions.width, y: -20 }}
            animate={{
              y: dimensions.height + 20,
              x: `calc(${Math.random() * 100}vw)`,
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

      {/* Header - קבוע */}
      <Header isScrolled={isScrolled} />

      {/* Hero Section - חלק ראשי */}
      <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-blue-800">
        {/* Logo Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-32 left-1/2 transform -translate-x-1/2 z-20 w-full px-4 md:px-0 md:w-auto"
        >
          <Logo width={300} height={300} className="filter drop-shadow-lg mx-auto md:mx-0" />
        </motion.div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952')] bg-cover bg-center opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 to-blue-900/95" />
          <div className="absolute inset-0">
            <div className="h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
          </div>
          
          {/* Pattern Overlay */}
          <div className="absolute inset-0" style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234A90E2' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            opacity: 0.1
          }} />
        </div>

        {/* Trust Badges - חדש */}
        <div className="absolute top-32 right-8 z-20 flex flex-col gap-4">
          {/* Table of Contents Button */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <button
              onClick={() => setIsTableOfContentsOpen(!isTableOfContentsOpen)}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-white text-sm">תוכן עניינים</span>
            </button>

            {/* Table of Contents Popup */}
            <AnimatePresence>
              {isTableOfContentsOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: -20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-0 right-full ml-4 mr-4 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">תוכן עניינים</h3>
                  <ul className="space-y-3">
                    {[
                      { title: "שירותי חירום", href: "#emergency", icon: "⚡" },
                      { title: "שירותים", href: "#services", icon: "🔧" },
                      { title: "מחירון", href: "#pricing", icon: "💰" },
                      { title: "המלצות", href: "#reviews", icon: "⭐" },
                      { title: "שאלות נפוצות", href: "#faq", icon: "❓" },
                      { title: "אזורי שירות", href: "#areas", icon: "🗺️" },
                      { title: "הסמכות", href: "#certifications", icon: "📜" },
                      { title: "טיפים מקצועיים", href: "#blog", icon: "📝" },
                      { title: "צור קשר", href: "#contact", icon: "📞" }
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <a
                          href={item.href}
                          onClick={() => setIsTableOfContentsOpen(false)}
                          className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors group"
                        >
                          <span className="text-lg group-hover:scale-110 transition-transform">
                            {item.icon}
                          </span>
                          <span className="font-medium">{item.title}</span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">
              <Image
                src="/images/insurance-badge.svg"
                alt="ביטוח צד ג'"
                width={64}
                height={64}
                className="w-16 h-16"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hidden md:block relative"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">
              <Image
                src="/images/certified-badge.svg"
                alt="הסמכה ממשלתית"
                width={64}
                height={64}
                className="w-16 h-16"
              />
            </div>
          </motion.div>
        </div>

        {/* Emergency Banner - Fixed Left */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="fixed left-8 top-32 z-50 max-w-[300px] hidden md:block"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-6 rounded-2xl shadow-2xl relative overflow-hidden group">
            <motion.div
              animate={{
                x: ["0%", "100%"],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-2xl"
                >
                  ⚡
                </motion.span>
                <div className="font-bold text-lg">שירות חירום 24/7</div>
              </div>
              <div className="text-sm mb-4 opacity-90">הגעה תוך 30 דקות לכל מקרה חירום באזור המרכז</div>
              <div className="flex flex-col gap-2">
                <motion.a
                  href="tel:052-4516082"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-50 transition-all text-center shadow-lg"
                >
                  חייג עכשיו
                </motion.a>
                <motion.a
                  href="https://wa.me/972524516082"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition-all text-center shadow-lg flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
                  </svg>
                  וואטסאפ מהיר
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Hero Content */}
        <div className="container mx-auto px-4 min-h-screen flex items-center relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center pt-32 md:pt-24">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white text-center lg:text-right"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-full text-sm font-medium mb-6 md:mb-8 mx-auto lg:mx-0"
              >
                <span className="animate-pulse">⚡</span>
                שירות מקצועי מאמין 24/7
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8"
              >
                <div className="relative">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white">
                    אשף האינסטלציה
                  </span>
                  {/* Wrench Animation */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false }}
                    className="absolute top-0 left-0 right-0 bottom-0"
                  >
                    <div className="relative h-full">
                      <div className="flex items-center justify-center">
                        <motion.div
                          initial={{ x: 0, y: 40, rotate: 0 }}
                          whileInView={{ x: -120, y: -50, rotate: 90 }}
                          viewport={{ once: false }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                          <span className="text-4xl">🔧</span>
                        </motion.div>
                        <motion.div
                          initial={{ x: 0, y: 40, rotate: 0 }}
                          whileInView={{ x: 120, y: -50, rotate: 90 }}
                          viewport={{ once: false }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                          <span className="text-4xl">🔧</span>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
                <span className="block text-3xl mt-4 text-blue-300">
                  פתרונות מקצועיים בכל הארץ
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-blue-100 mb-8 md:mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              >
                עם ניסיון של מעל 20 שנה בתחום, אני מספק שירותי אינסטלציה מקצועיים
                ופתרונות מהירים לכל בעיה. זמין 24/5 לקריאות חירום.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start"
              >
                <motion.a
                  href="tel:052-4516082"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg group flex items-center justify-center gap-3"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 to-blue-700 transform scale-x-0 origin-left transition-transform group-hover:scale-x-100 duration-300" />
                  <span className="relative flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    052-4516082
                  </span>
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden bg-white/10 backdrop-blur text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg group border border-white/20"
                >
                  <span className="absolute inset-0 w-full h-full bg-white/20 transform scale-x-0 origin-left transition-transform group-hover:scale-x-100 duration-300" />
                  <span className="relative">
                    קבל הצעת מחיר
                  </span>
                </motion.a>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
              >
                {[
                  { icon: "⭐", text: "דירוג 4.9", subtext: "מתוך 200+ ביקורות" },
                  { icon: "🏆", text: "20+ שנות ניסיון", subtext: "באינסטלציה" },
                  { icon: "⚡", text: "הגעה תוך 30 דקות", subtext: "בחירום" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20"
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="font-bold">{item.text}</div>
                    <div className="text-sm text-blue-200">{item.subtext}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hidden lg:block relative"
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7"
                  alt="שירותי אינסטלציה מקצועיים"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transform hover:scale-110 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
                
                {/* Floating Elements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500 rounded-lg">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-1">אחריות מלאה על כל עבודה</h3>
                      <p className="text-blue-200 text-sm">ביטוח צד ג׳ מלא ואחריות לשנה על כל עבודה</p>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Floating Badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                    <span className="text-2xl text-white">🔧</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">מענה מהיר</div>
                    <div className="text-sm text-gray-600">תוך 30 דקות</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-white/60 text-sm flex flex-col items-center gap-2"
          >
            <span>גלול למטה לעוד מידע</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Grid - שירותים */}
      <section id="services" className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              השירותים שלנו
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                פתרונות אינסטלציה מקצועיים
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              מספק שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון
            </p>
          </motion.div>

          {/* Main Services - שירותים עיקריים */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            {[
              {
                title: "שיפוץ חדר מקלחת",
                description: "שיפוץ מקיף ומקצועי של חדרי אמבטיה ומקלחות",
                price: "החל מ-12,000 ₪",
                image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a",
                features: [
                  "תכנון והדמיה תלת מימדית",
                  "החלפת צנרת וביוב",
                  "איטום מקצועי נגד רטיבות",
                  "חיפוי קירות וריצוף",
                  "התקנת כלים סניטריים",
                  "אחריות ל-3 שנים"
                ],
                includes: [
                  "פירוק והריסה",
                  "צנרת חדשה",
                  "איטום מקצועי",
                  "ריצוף וחיפוי"
                ]
              },
              {
                title: "איתור נזילות",
                description: "איתור נזילות בטכנולוגיה חדשנית באמצעות מצלמה תרמית מקצועית ומיפוי תלת מימדי",
                price: "החל מ-800 ₪",
                image: "https://images.unsplash.com/photo-1581092162384-8987c1d64718",
                features: [
                  "מצלמה תרמית FLIR מהדגמים המתקדמים ביותר",
                  "מיפוי תלת מימדי של מוקדי הרטיבות",
                  "איתור מדויק של נזילות ללא הרס",
                  "זיהוי נזילות בצנרת מים וחימום",
                  "בדיקת איטום ורטיבות בגגות",
                  "דוח דיגיטלי מפורט כולל תמונות תרמיות"
                ],
                includes: [
                  "סריקה תמצלמה טרמית",
                  "צילום בסיב אופטי",
                  "בדיקת לחץ מים",
                  "דוח מפורט עם תמונות"
                ]
              },
              {
                title: "אינסטלציה",
                description: "שירותי אינסטלציה מקצועיים עם אחריות",
                price: "לפי הערכה",
                image: "https://images.unsplash.com/photo-1542013936693-884638332954",
                features: [
                  "החלפת צנרת מים וביוב",
                  "התקנת כלים סניטריים",
                  "התקנת צנרת SP או פקסגול",
                  "פתרון בעיות אינסטלציה",
                  "אחריות ל-3 שנים",
                  "ליווי מקצועי לכל אורך התהליך"
                ],
                includes: [
                  "בדיקת המערכת הקיימת",
                  "תכנון מערכת חדשה",
                  "פירוק והתקנה",
                  "בדיקת תקינות"
                ]
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transform hover:scale-105 transition-transform duration-500"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 right-4 left-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-white font-bold text-lg">{service.price}</span>
                      <motion.a
                        href="tel:052-4516082"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all"
                      >
                        הזמן שירות
                      </motion.a>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-bold text-lg mb-3 text-gray-900">כולל:</h4>
                      <ul className="space-y-2">
                        {service.includes.map((item, idx) => (
                          <li key={idx} className="flex items-center text-gray-600">
                            <span className="text-blue-600 mr-2">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <span className="text-blue-600 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Services - שירותים נוספים */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                title: "התקנת דוד שמש",
                description: "התקנה ותיקון דודי שמש וחשמל",
                icon: "🌞"
              },
              {
                title: "שיפוץ אמבטיה",
                description: "החלפת אסלות, כיורים וברזים",
                icon: "🚿"
              },
              {
                title: "טיפול בביוב",
                description: "פתרון בעיות ביוב ושוחות",
                icon: "🔧"
              },
              {
                title: "בדיקת תקינות",
                description: "בדיקת מערכת האינסטלציה",
                icon: "✓"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Service Guarantee - אחריות ושירות */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 bg-blue-50 rounded-xl p-8"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">אחריות מלאה על כל עבודה</h3>
                <p className="text-gray-600 mb-6">
                  אני מעניק אחריות מלאה על כל עבודה שאני מבצע. אם יש בעיה - אני מגיע ומתקן על חשבוני.
                </p>
                <ul className="space-y-3 grid grid-cols-2 gap-4">
                  {[
                    "בדיקת המערכת הקיימת",
                    "תכנון מערכת חדשה",
                    "פירוק והתקנה",
                    "בדיקת תקינות"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <span className="text-blue-600 mr-2">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e"
                  alt="אחריות ושירות"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Pricing Section - מחירון */}
          <motion.div id="pricing"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 bg-blue-50 rounded-xl p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-8 md:mb-16"
            >
              <div className="inline-block bg-blue-100 text-blue-600 px-4 md:px-6 py-2 rounded-full text-sm font-bold mb-4 md:mb-6">
                מחירון שירותים
              </div>
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                  מחירון שירותים מקצועיים
                </h2>
                {/* Wrench Animation */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="relative h-full">
                    <div className="flex items-center justify-center">
                      <motion.div
                        initial={{ x: 0, y: 40, rotate: 0 }}
                        whileInView={{ x: -120, y: -50, rotate: 90 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      >
                        <span className="text-4xl">🔧</span>
                      </motion.div>
                      <motion.div
                        initial={{ x: 0, y: 40, rotate: 0 }}
                        whileInView={{ x: 120, y: -50, rotate: 90 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      >
                        <span className="text-4xl">🔧</span>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
              <p className="text-lg md:text-xl text-gray-600 mt-4 md:mt-8">
                המחירים עשויים להשתנות בהתאם למורכבות העבודה. התעריפים כוללים מע״מ.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {/* Basic Services - שירותים בסיסיים */}
              <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg">
                <h4 className="text-xl font-bold mb-4 text-gray-900">שירותים בסיסיים</h4>
                <ul className="space-y-3">
                  {[
                    { service: "פתיחת סתימה בכיור", price: "250-350 ₪" },
                    { service: "פתיחת סתימה באסלה", price: "250-350 ₪" },
                    { service: "פתיחת סתימה במקלחת", price: "250-350 ₪" },
                    { service: "החלפת ברז", price: "180-350 ₪" },
                    { service: "תיקון נזילה", price: "250-400 ₪" },
                    { service: "החלפת ניאגרה", price: "200-400 ₪" },
                    { service: "החלפת אסלה", price: "350-600 ₪" }
                  ].map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-sm md:text-base text-gray-700">{item.service}</span>
                      <span className="font-bold text-blue-600 text-sm md:text-base whitespace-nowrap mr-2">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Advanced Services - שירותים מתקדמים */}
              <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg">
                <h4 className="text-xl font-bold mb-4 text-gray-900">שירותים מתקדמים</h4>
                <ul className="space-y-3">
                  {[
                    { service: "איתור נזילה עם מצלמה תרמית", price: "800-1200 ₪" },
                    { service: "איתור נזילה בצנרת תת קרקעית", price: "800-1200 ₪" },
                    { service: "צילום צנרת עם מצלמה", price: "400-600 ₪" },
                    { service: "שטיפת קווים בלחץ מים", price: "400-800 ₪" },
                    { service: "פתיחת סתימה בביוב מרכזי", price: "400-800 ₪" },
                    { service: "ביקור טכנאי + אבחון", price: "180-250 ₪" },
                    { service: "בדיקת תקינות צנרת", price: "350-500 ₪" }
                  ].map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-sm md:text-base text-gray-700">{item.service}</span>
                      <span className="font-bold text-blue-600 text-sm md:text-base whitespace-nowrap mr-2">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Installation Services - התקנות */}
              <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg">
                <h4 className="text-xl font-bold mb-4 text-gray-900">התקנות</h4>
                <ul className="space-y-3">
                  {[
                    { service: "התקנת דוד שמש", price: "1500-3000 ₪" },
                    { service: "התקנת אסלה תלויה", price: "800-1500 ₪" },
                    { service: "התקנת כיור/ברז", price: "180-350 ₪" },
                    { service: "החלפת צנרת דירתית", price: "החל מ-5000 ₪" },
                    { service: "התקנת מערכת סינון", price: "1200-2000 ₪" },
                    { service: "התקנת מערכת טיהור מים", price: "2000-3500 ₪" },
                    { service: "התקנת משאבת מים", price: "1500-2500 ₪" }
                  ].map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-sm md:text-base text-gray-700">{item.service}</span>
                      <span className="font-bold text-blue-600 text-sm md:text-base whitespace-nowrap mr-2">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Notes - הערות */}
            <div className="flex flex-col lg:flex-row justify-between mt-6 md:mt-8">
              {/* Notes - הערות */}
              <div className="text-xs md:text-sm text-gray-600 space-y-2 mb-6 lg:mb-0">
                <p>המחירים כוללים מע״מ</p>
                <p>• תעריף קריאת חירום בין השעות 20:00-07:00: תוספת 50%</p>
                <p>• המחיר הסופי ייקבע לאחר בדיקה בשטח</p>
                <p>• אחריות לחצי שנה על פתיחת סתימות</p>
                <p>• אחריות לשנה על התקנות</p>
                <p>• אחריות ל-3 שנים על החלפת צנרת</p>
                <p>• מחיר קריאה מינימלי: 180 ₪</p>
                <p>• תוספת נסיעה מעל 30 ק"מ: 2 ₪ לק"מ</p>
              </div>

              {/* Price Range Box - תיבת מחירון */}
              <div className="bg-white rounded-2xl p-4 md:p-8 shadow-lg w-full lg:w-[800px]">
                <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">מחירון ביקור אינסטלטור</h3>
                <p className="text-gray-500 text-xs md:text-sm mb-4 md:mb-6">המחירים משתנים בהתאם לסוג העבודה ומורכבותה</p>
                
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-16">
                  {/* Left Side - Services List */}
                  <div className="flex-1 space-y-3 w-full md:w-auto">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-sm md:text-base text-gray-700 font-medium">ביקור טכנאי + אבחון</span>
                      <span className="text-sm md:text-base text-gray-900 font-bold">180-250 ₪</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-sm md:text-base text-gray-700 font-medium">פתיחת סתימה</span>
                      <span className="text-sm md:text-base text-gray-900 font-bold">250-400 ₪</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-sm md:text-base text-gray-700 font-medium">איתור נזילה</span>
                      <span className="text-sm md:text-base text-gray-900 font-bold">350-600 ₪</span>
                    </div>
                  </div>

                  {/* Right Side - Price Meter */}
                  <div className="w-full md:w-[300px] bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 shadow-sm border border-blue-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm md:text-base text-blue-800 font-medium">מחיר ממוצע</span>
                      <span className="text-xl md:text-2xl text-blue-900 font-bold">200 ₪</span>
                    </div>
                    <div className="relative h-2 bg-blue-100 rounded-full overflow-hidden">
                      <div className="absolute top-0 left-1/2 h-full w-1/2 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full"></div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs md:text-sm">
                      <span className="text-blue-600 font-medium">150 ₪</span>
                      <span className="text-blue-600 font-medium">250 ₪</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-gray-500 mt-4 md:mt-6 bg-gray-50 py-2 px-4 rounded-lg">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>המחיר נבדק ואומת לאחרונה בחודש ינואר 2025</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency Services - שירותי חירום */}
      <section id="emergency" className="py-16 md:py-24 bg-blue-50 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              שירותי חירום
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                בעיית אינסטלציה דחופה?
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              אני מגיע תוך 30 דקות לכל מקרה חירום, 24/7
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "פיצוץ צינור",
                description: "טיפול מיידי בפיצוצי צינורות ונזילות חמורות למניעת נזק נוסף לרכוש",
                icon: "💧"
              },
              {
                title: "סתימה חמורה",
                description: "פתיחת סתימות קשות בביוב המרכזי או בצנרת הראשית של הבניין",
                icon: "🚰"
              },
              {
                title: "הצפה",
                description: "טיפול מהיר במקרי הצפה כולל שאיבת מים ותיקון מקור הבעיה",
                icon: "🌊"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <motion.a
                  href="tel:052-4516082"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all text-center"
                >
                  חייג עכשיו
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* Reviews Section - המלצות */}
<section id="reviews" className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              לקוחות ממליצים
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                מה אומרים עליי
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              אלפי לקוחות מרוצים ממליצים על השירות המקצועי שלי
            </p>
          </motion.div>

          {/* Trustindex Widget Container */}
          <div className="max-w-[1200px] mx-auto">
            <Script
              src="https://cdn.trustindex.io/loader.js?473ba4b7410699555b50ea4c53"
              strategy="afterInteractive"
            />
            <div 
              className="trustindex-widget"
              data-src="https://cdn.trustindex.io/loader.js?473ba4b7410699555b50ea4c53"
              data-widget-id="473ba4b7410699555b50ea4c53"
              style={{ width: '100%', height: '350px', overflow: 'hidden' }}
            />
          </div>
        </div>
      </section>

      {/* Benefits Section - יתרונות */}
      <section className="py-16 md:py-24 bg-gray-50 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              למה לבחור בי
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                ניסיון של שנים בשטח
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              אני מביא איתי ניסיון של למעלה מ-20 שנה בתחום האינסטלציה, עם אלפי לקוחות מרוצים
            </p>
          </motion.div>

          {/* Video and Benefits Grid */}
          <div className="grid lg:grid-cols-5 gap-8 mb-12">
            {/* Benefits Grid */}
            <div className="lg:col-span-3 grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "זמינות 24/7",
                  description: "זמין 24 שעות ביממה, 7 ימים בשבוע. מגיע תוך 30 דקות בחירום.",
                  icon: "⚡"
                },
                {
                  title: "מחיר הוגן",
                  description: "מחירים שקופים וללא הפתעות. הצעת מחיר מדויקת לפני תחילת העבודה.",
                  icon: "💰"
                },
                {
                  title: "אחריות מלאה",
                  description: "אחריות על כל עבודה. אם יש בעיה - אני מגיע ומתקן על חשבוני.",
                  icon: "🛡️"
                },
                {
                  title: "ציוד מתקדם",
                  description: "עובד עם הציוד המתקדם ביותר בשוק, כולל מצלמה תרמית ומכשור מקצועי.",
                  icon: "🔧"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Video Section */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  src="https://www.youtube.com/embed/r7xIaDHOjL8"
                  title="למה לבחור באשף האינסטלציה"
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">צפו בסרטון</h3>
                <p className="text-gray-600">כי מקצועיות, אמינות ושירות מעל הכל - זה לא סתם סלוגן, זו דרך חיים</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section - צור קשר */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-blue-900 to-blue-800 text-white relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-white/10 backdrop-blur px-6 py-2 rounded-full text-sm font-bold mb-6">
              צור קשר
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">
                צריכים עזרה? אני כאן בשבילכם
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl opacity-90 mt-8">
              השאירו פרטים ואחזור אליכם בהקדם, או התקשרו ישירות: 052-4516082
            </p>
          </motion.div>

          <div className="container mx-auto px-4">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/10 backdrop-blur rounded-2xl p-6 md:p-8 border border-white/20 max-w-3xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                <input
                  type="text"
                  placeholder="שם מלא"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/60 focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all duration-300"
                />
                <input
                  type="tel"
                  placeholder="טלפון"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/60 focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all duration-300"
                />
              </div>
              <input
                type="text"
                placeholder="כתובת"
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/60 focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all duration-300 mb-6"
              />
              <textarea
                placeholder="תיאור הבעיה"
                rows={4}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/60 focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all duration-300 mb-6"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-blue-500 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-all duration-300"
              >
                שלח פנייה
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* FAQ Section - שאלות נפוצות */}
      <section id="faq" className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              מידע שימושי
            </div>
            <div className="relative">
              <h2 className="text-5xl font-bold mb-4 text-gray-900">
                כל מה שצריך לדעת
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              תשובות לשאלות נפוצות וטיפים חשובים בנושא אינסטלציה
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Right Side - FAQ */}
            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">שאלות נפוצות</h3>
                <p className="text-gray-600">תשובות לשאלות הנפוצות ביותר בנושא אינסטלציה</p>
              </div>
              <div className="space-y-4">
                {[
                  {
                    question: "מה לעשות במקרה של פיצוץ צינור?",
                    answer: "במקרה של פיצוץ צינור, ראשית סגרו מיד את ברז המים הראשי. לאחר מכן התקשרו אליי ואגיע תוך 30 דקות לתקן את הבעיה. אני מצויד בכל הכלים והחלקים הנדרשים לתיקון מהיר ומקצועי.",
                    icon: "🚰"
                  },
                  {
                    question: "האם את נותן אחריות על העבודה?",
                    answer: "כן, אני נותן אחריות מלאה על כל עבודה. לתיקוני סתימות - חצי שנה אחריות, להחלת צנת - 3 שנים אחריות, ולאיתור נזילות - אחריות על הפתרון המלא. אם יש בעיה - אני מגיע ומתקן על חשבוני.",
                    icon: "🛡️"
                  },
                  {
                    question: "איך אפשר למנוע סתימות בכיור?",
                    answer: "להתקנת רשת על פתח הכיור יש חשיבות רבה במניעת סתימות. בנוסף, מומלץ לא לשפוך שמן או שאריות מזון לכיור. אני ממליץ על שטיפה שבועית עם חומר מונע סתימות מקצועי שאני מספק ללקוחות שלי.",
                    icon: "🧹"
                  },
                  {
                    question: "כמה עולה החלפת צנרת בדירה?",
                    answer: "עלות החלפת צנרת תלויה בגודל הדירה, סוג הצנרת הנדרש והיקף העבודה. אני מגיע לבדיקה בשטח, נותן הצעת מחיר מפורטת ומדויקת לפני תחילת העבודה, ומתחייב למחיר שסוכם. המחירים שלי הוגנים ותחרותיים.",
                    icon: "💰"
                  },
                  {
                    question: "האם אתה עובד גם בשעות הלילה?",
                    answer: "כן, אני זמין 24/7 למקרי חירום. בלילה אני מגיע רק לקרים דחופים כמו פיצוצי צינורות או הצפות. התעריף בשעות הלילה (20:00-07:00) כולל תוספת של 25%.",
                    icon: "🌙"
                  },
                  {
                    question: "האם אתה מבצע בדיקת מערכת אינסטלציה לפני קניית דירה?",
                    answer: "כן, אני מספק שירות מקיף של בדיקת מערכת האינסטלציה לפני רכישת דירה. הבדיקה כוללת צילום צנרת, בדיקת לחץ מים, איתור נזילות ובדיקת מערכת הביוב. בסיום הבדיקה אני מספק דוח מפורט עם ממצאים והמלצות לתיקונים נדרשים.",
                    icon: "🏠"
                  }
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <motion.div
                      className={`bg-white rounded-xl border border-gray-200 overflow-hidden ${
                        selectedFaq === index ? 'shadow-lg' : 'hover:shadow-md'
                      } transition-all duration-300`}
                    >
                      <button
                        className="w-full text-right px-6 py-4 flex items-center justify-between"
                        onClick={() => setSelectedFaq(selectedFaq === index ? null : index)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{faq.icon}</div>
                          <h3 className="text-lg font-bold text-gray-900">{faq.question}</h3>
                        </div>
                        <motion.div
                          animate={{ rotate: selectedFaq === index ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className={`flex-shrink-0 ml-4 p-1 rounded-full ${
                            selectedFaq === index ? 'bg-blue-50' : ''
                          }`}
                        >
                          <svg 
                            className={`w-6 h-6 transform transition-transform duration-300 ${
                              selectedFaq === index ? 'text-blue-600' : 'text-gray-400'
                            }`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={2} 
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {selectedFaq === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-4">
                              <div className="w-full h-px bg-gray-100 mb-4" />
                              <p className="text-gray-600 leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Left Side - Tips */}
            <div>
              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">כדאי לדעת</h3>
                <p className="text-gray-600">טיפים חשובים לתחזוקת מערכת האינסטלציה</p>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: "בדיקת נזילות תקופתית",
                    content: "מומלץ לבצע בדיקת נזילות מקיפה אחת לשנה. בדיקה מונעת יכולה לחסוך הרבה כסף ונזק בטווח הארוך.",
                    icon: "💧"
                  },
                  {
                    title: "תחזוקת דוד שמש",
                    content: "יש לבצע ניקוי וטיפול בדוד השמש אחת לשנתיים לפחות. טיפול מונע מאריך את חיי הדוד ומשפר את יעילותו.",
                    icon: "☀️"
                  },
                  {
                    title: "מניעת סתימות",
                    content: "התקינו מסננים בכיורם, מנעו משפיכת שמן ושאריות מזון, ובצעו שטיפה שבועית עם חומר מונע סתימות.",
                    icon: "🚰"
                  },
                  {
                    title: "חיסכון במים",
                    content: "התקנת חסכמים בברזים יכולה להפחית את צריכת המים ב-30%. בדקו נזילות בשירותים ותקנו ברזים מטפטפים.",
                    icon: "💰"
                  },
                  {
                    title: "איטום נכון",
                    content: "בדקו את האיטום בחדרי הרחצה אחת לשנתיים. איטום תקין מונע חדירת רטיבות ונזקים מבניים.",
                    icon: "🏠"
                  },
                  {
                    title: "טיפול בביוב",
                    content: "אל תשליכו מגבונים, תחבושות או פסולת לאסלה. הדבר גורם לסתימות קשות ונזק למערכת הביוב.",
                    icon: "⚠️"
                  }
                ].map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <motion.div
                      className={`bg-white rounded-xl border border-gray-200 overflow-hidden ${
                        selectedTip === index ? 'shadow-lg' : 'hover:shadow-md'
                      } transition-all duration-300`}
                    >
                      <button
                        className="w-full text-right px-6 py-4 flex items-center justify-between"
                        onClick={() => setSelectedTip(selectedTip === index ? null : index)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{tip.icon}</div>
                          <h3 className="text-lg font-bold text-gray-900">{tip.title}</h3>
                        </div>
                        <motion.div
                          animate={{ rotate: selectedTip === index ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className={`flex-shrink-0 ml-4 p-1 rounded-full ${
                            selectedTip === index ? 'bg-green-50' : ''
                          }`}
                        >
                          <svg 
                            className={`w-6 h-6 transform transition-transform duration-300 ${
                              selectedTip === index ? 'text-green-600' : 'text-gray-400'
                            }`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={2} 
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {selectedTip === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-4">
                              <div className="w-full h-px bg-gray-100 mb-4" />
                              <p className="text-gray-600 leading-relaxed">
                                {tip.content}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Contact - צור קשר מהיר */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto mt-12 text-center"
          >
            <p className="text-gray-600 mb-6">
              לא מצאת תשובה לשאלה שלך? אשמח לעזור
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:052-4516082"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                חייג עכשיו
              </motion.a>
              <motion.a
                href="https://wa.me/972524516082"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
                </svg>
                וואטסאפ מהיר
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Areas - אזורי שירות */}
      <section id="areas" className="py-16 md:py-24 bg-gray-50 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              אזורי שירות
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                איפה אני עובד?
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              מספק שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              {
                area: "חיפה",
                neighborhoods: ["הדר", "נווה שאנן", "כרמל", "קריית אליעזר"],
                response: "15-30 דקות"
              },
              {
                area: "קריות",
                neighborhoods: ["קריית חיים", "קריית ים", "קריית מוצקין", "קריית ביאיק"],
                response: "20-35 דקות"
              },
              {
                area: "נהריה",
                neighborhoods: ["מרכז העיר", "עין שרה", "גבעת אוסישקין", "שכונת ממשלתי"],
                response: "25-40 דקות"
              },
              {
                area: "עכו",
                neighborhoods: ["עיר העתיקה", "צפון העיר", "מרכז העיר", "גבעת התמרים"],
                response: "25-40 דקות"
              },
              {
                area: "קריית אתא",
                neighborhoods: ["גבעת הרקפות", "בן גוריון", "קריית בנימין", "מרכז העיר"],
                response: "20-35 דקות"
              },
              {
                area: "טירת הכרמל",
                neighborhoods: ["גיורא", "ביאליק", "רמת אלון", "מרכז העיר"],
                response: "25-40 דקות"
              },
              {
                area: "קריית טבעון",
                neighborhoods: ["קרית עמל", "רמת טבעון", "אלרואי", "קרית חרושת"],
                response: "25-40 דקות"
              },
              {
                area: "נשר",
                neighborhoods: ["רמות יצחק", "גבעת עמוס", "תל חנן", "בן דור"],
                response: "20-35 דקות"
              }
            ].map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-900">{area.area}</h3>
                <ul className="space-y-2 mb-4">
                  {area.neighborhoods.map((neighborhood, idx) => (
                    <li key={idx} className="text-gray-600">
                      • {neighborhood}
                    </li>
                  ))}
                </ul>
                <div className="text-sm text-blue-600 font-bold">
                  זמן הגעה: {area.response}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section - עודות הסמכות */}
      <section id="certifications" className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              הסמכות ואישורים
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                מקצועיות מוכחת
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              בעל הסמכות ואישורים רשמיים ממשרד העבודה והתמ"ת
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              {
                title: "רישיון משרד העבודה",
                description: "רישיון אינסטלטור מוסמך מטעם משרד העבודה",
                icon: "📜",
                number: "רישיון מס׳ 12345"
              },
              {
                title: "ביטוח מקצועי",
                description: "ביטוח צד ג׳ בהיקף של 5 מיליון ₪",
                icon: "🛡️",
                number: "פוליסה מס׳ 67890"
              },
              {
                title: "הסמכת איתור נזילות",
                description: "הסמכה לשימוש במצלמה תרמית ואיתור נזילות",
                icon: "🔍",
                number: "תעודה מס׳ 54321"
              },
              {
                title: "תו תקן",
                description: "עבודה לפי תקני מכון התקנים הישראלי",
                icon: "✓",
                number: "היתר מס׳ 98765"
              }
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{cert.title}</h3>
                <p className="text-gray-600 mb-4">{cert.description}</p>
                <div className="text-sm text-blue-600 font-medium">{cert.number}</div>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-blue-50 rounded-xl p-6 text-center"
            >
              <div className="text-3xl mb-4">20+</div>
              <div className="font-bold text-gray-900">שנות ניסיון</div>
              <div className="text-sm text-gray-600">בתחום האינסטלציה</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-blue-50 rounded-xl p-6 text-center"
            >
              <div className="text-3xl mb-4">1000+</div>
              <div className="font-bold text-gray-900">לקוחות מרוצים</div>
              <div className="text-sm text-gray-600">ברחבי הארץ</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-blue-50 rounded-xl p-6 text-center"
            >
              <div className="text-3xl mb-4">100%</div>
              <div className="font-bold text-gray-900">אחריות</div>
              <div className="text-sm text-gray-600">על כל עבודה</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Section - מאמרים */}
      <section id="blog" className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-green-100 text-green-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              טיפים מקצועיים
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                המדריך המלא לתחזוקת אינסטלציה
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              טיפים והמלצות לשמירה על מערכת האינסטלציה בבית
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "איך למנוע סתימות בכיור המטבח",
                excerpt: "טיפים פשוטים שיעזרו לכם לשמר על כיור נקי ומתפקד לאורך זמן",
                image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a",
                date: "15.01.2024"
              },
              {
                title: "סימנים לנזילה נסתרת בקירות",
                excerpt: "למדו לזהות את הסימנים המוקדמים לנזילות בצנרת הבית",
                image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1",
                date: "10.01.2024"
              },
              {
                title: "מדריך להחלפת צנרת בדירה",
                excerpt: "כל מה שצריך לדעת לפי שמחליטים על פרויקט החלפת צנרת",
                image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39",
                date: "05.01.2024"
              }
            ].map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    layout="fill"
                    objectFit="cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <a href="#" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                    קרא עוד →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Modern Design */}
      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-12 md:py-16 relative overflow-hidden">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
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
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                יצירת קשר
              </h3>
              <ul className="space-y-4 text-gray-300">
                {[
                  { icon: "📍", text: "רחוב זבולון 8, קרית אתא, ישראל" },
                  { icon: "📞", text: "טלפון: 052-451-6082" },
                  { icon: "⏰", text: "שעות פעילות: 24 שעות, 5 ימים בשבוע" },
                  { icon: "✉️", text: "דואר אלקטרוני: danino93@gmail.com" }
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 10, color: "#60A5FA" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-3 transition-all duration-300 cursor-pointer"
                  >
                    <motion.span 
                      className="text-blue-400"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      {item.icon}
                    </motion.span>
                    {item.text}
                  </motion.li>
                ))}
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
                  'אינסטלציה',
                  'איתור נזילות',
                  'איטום',
                  'הגברת לחץ מים',
                  'תיקון והתקנת דודי שמש',
                  'שירותי צביעה',
                  'פתיחת סתימות',
                  'תיקון ברזים וניאגרות',
                  'שיפוץ חדרי אמבטיה'
                ].map((service, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ 
                      x: 10, 
                      color: "#60A5FA",
                      textShadow: "0 0 8px rgba(96, 165, 250, 0.3)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <motion.span 
                      className="text-blue-400"
                      whileHover={{ scale: 1.2 }}
                    >
                      •
                    </motion.span>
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
              <h3 className="text-xl font-bold mb-6 text-blue-400">אזורי שירות</h3>
              <ul className="space-y-3 text-gray-300">
                {[
                  'איתור נזילות בנהריה',
                  'איתור נזילות בקריית אתא',
                  'איתור נזילות בקריית מוצקין',
                  'איתור נזילות בקריית ים',
                  'איתור נזילות בקריית ביאליק',
                  'איתור נזילות בחיפה',
                  'איתור נזילות בטבעון',
                  'איתור נזילות בעכו',
                  'איתור נזילות ביוקנעם',
                  'איתור נזילות בנשר',
                  'איתור נזילות בטירת כרמל',
                  'איתור נזילות בכרמיאל'
                ].map((area, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ 
                      x: 10, 
                      color: "#60A5FA",
                      textShadow: "0 0 8px rgba(96, 165, 250, 0.3)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <motion.span 
                      className="text-blue-400"
                      whileHover={{ scale: 1.2 }}
                    >
                      •
                    </motion.span>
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
              <h3 className="text-xl font-bold mb-6 text-blue-400">מאמרים ומידע נוסף</h3>
              <ul className="space-y-3 text-gray-300">
                {[
                  'נזילות לא אצלנו',
                  'איתור נזילות ללא שבירות והריסות',
                  'הדרך הנכונה לבחור אינסטלטור',
                  'דברים שיגרמו לנזק במערכת הביוב בבית',
                  'מערכת ביוב איכותית',
                  'צביעת דירה',
                  'קצת עלינו',
                  'צור קשר'
                ].map((article, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ 
                      x: 10, 
                      color: "#60A5FA",
                      textShadow: "0 0 8px rgba(96, 165, 250, 0.3)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <motion.span 
                      className="text-blue-400"
                      whileHover={{ scale: 1.2 }}
                    >
                      •
                    </motion.span>
                    {article}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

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
                  backgroundColor: "rgba(59, 130, 246, 0.3)"
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-blue-500/10 p-3 rounded-full transition-all duration-300 relative group"
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-blue-400/20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <svg className="w-6 h-6 text-blue-400 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </motion.a>
              <motion.a
                href="https://wa.me/972524516082"
                whileHover={{ 
                  scale: 1.2,
                  backgroundColor: "rgba(59, 130, 246, 0.3)"
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-blue-500/10 p-3 rounded-full transition-all duration-300 relative group"
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-blue-400/20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <svg className="w-6 h-6 text-blue-400 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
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
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: -20,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: window.innerHeight + 20,
                x: `calc(${Math.random() * 100}vw)`,
                rotate: Math.random() * 360
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-4 md:bottom-8 right-4 md:right-8 z-50"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1.5, bounce: 0.5 }}
      >
        {/* Multiple Ripple Effects */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 bg-blue-500/20 rounded-full"
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 0.1, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4
            }}
          />
        ))}
        
        {/* Orbital Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full"
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              rotate: {
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.2
              },
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }
            }}
            style={{
              left: "50%",
              top: "50%",
              transformOrigin: `${Math.cos(i * Math.PI / 4) * 30}px ${Math.sin(i * Math.PI / 4) * 30}px`
            }}
          />
        ))}

        {/* Main Button Container */}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {/* Animated Background Layers */}
          <motion.div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{ transform: 'translateZ(0)' }}
          >
            {/* Animated Gradient Base */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% 200%"
              }}
            />

            {/* Shimmering Overlay */}
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                background: `
                  linear-gradient(45deg, 
                    rgba(255,255,255,0) 25%, 
                    rgba(255,255,255,0.4) 50%, 
                    rgba(255,255,255,0) 75%
                  )
                `,
                backgroundSize: "200% 200%",
              }}
              animate={{
                backgroundPosition: ["0% 0%", "200% 200%"]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Animated Particles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-blue-200 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Pulsing Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border-2 border-blue-300/20"
                animate={{
                  scale: [1, 1.5],
                  opacity: [0.3, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* Color Overlay with Gradient */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(circle at 50% 50%,
                    rgba(29, 78, 216, 0.6),
                    rgba(30, 64, 175, 0.6)
                  )
                `
              }}
              animate={{
                opacity: [0.6, 0.8, 0.6]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Main Button */}
          <motion.a
            href="tel:052-4516082"
            className="relative flex items-center gap-2 md:gap-3 bg-gradient-to-br from-blue-700/95 via-blue-600/95 to-blue-700/95 text-white p-3 md:p-4 rounded-full shadow-lg hover:shadow-blue-600/50 transition-shadow backdrop-blur-sm border border-white/10 text-sm md:text-base"
          >
            {/* Status Badge with Enhanced Animation */}
            <motion.div 
              className="absolute -top-2 -right-2"
              animate={{
                y: [0, -3, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div
                className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 text-xs px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/10"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.9, 1, 0.9],
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  backgroundSize: "200% 200%"
                }}
              >
                <motion.div
                  className="w-2 h-2 bg-white rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <span className="relative z-10 text-shadow">זמין כעת</span>
              </motion.div>
            </motion.div>

            {/* Phone Icon with Enhanced Animation */}
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 0],
                scale: [1, 1.1, 1, 1.1, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.2, 0.5, 0.8, 1]
              }}
              className="relative z-10"
            >
              <motion.div
                className="text-shadow-lg"
                animate={{
                  filter: [
                    'drop-shadow(0 0 8px rgba(255,255,255,0.4))',
                    'drop-shadow(0 0 12px rgba(255,255,255,0.6))',
                    'drop-shadow(0 0 8px rgba(255,255,255,0.4))'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    animate={{
                      pathLength: [0, 1],
                      opacity: [0.8, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </svg>
              </motion.div>
            </motion.div>

            {/* Phone Number with Enhanced Animation */}
            <motion.div
              className="relative overflow-hidden"
              initial={false}
            >
              <motion.span
                className="block whitespace-nowrap text-lg font-semibold text-shadow-lg"
                animate={{
                  opacity: [0.8, 1, 0.8],
                  textShadow: [
                    '0 0 8px rgba(255,255,255,0.4)',
                    '0 0 12px rgba(255,255,255,0.6)',
                    '0 0 8px rgba(255,255,255,0.4)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                052-4516082
              </motion.span>
            </motion.div>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 md:bottom-8 left-4 md:left-8 z-50 group scale-75 md:scale-100"
          >
            {/* Water Drop Container */}
            <div className="relative w-24 h-24">
              {/* Water Drop Background */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-blue-300/30 to-blue-500/30 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Progress Circle */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                {/* Ripple Effect Circles */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="2.5"
                  className="opacity-20"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="3.5"
                  className="opacity-40"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.2, 0.4]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Progress Arc */}
                <motion.path
                  d={`
                    M 50 10
                    A 40 40 0 ${scrollProgress > 50 ? 1 : 0} 1 ${
                    50 + 40 * Math.sin((scrollProgress / 100) * Math.PI * 2)
                  } ${
                    50 - 40 * Math.cos((scrollProgress / 100) * Math.PI * 2)
                  }
                  `}
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                />
                
                {/* Gradient Definition */}
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Button */}
              <motion.button
                onClick={scrollToTop}
                className="absolute inset-0 m-3 flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-lg hover:shadow-blue-500/50 transition-all duration-300 text-white overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Background Ripple Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    scale: [1, 1.5],
                    opacity: [0, 0.3, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Arrow Icon */}
                <motion.svg 
                  className="w-6 h-6 relative z-10" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{
                    y: [0, -3, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </motion.svg>

                {/* Percentage Tooltip */}
                <div className="absolute left-full ml-3 bottom-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/10 backdrop-blur-md text-white text-xs py-1.5 px-3 rounded-lg shadow-lg border border-white/20">
                    <span className="font-bold">{Math.round(scrollProgress)}%</span>
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add ChatBot */}
      <ChatBot />
    </div>
  );
}
