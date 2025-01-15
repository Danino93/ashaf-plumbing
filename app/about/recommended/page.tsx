'use client'

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BotAndCall from '@/app/components/BotAndCall';

interface MouseEvent {
  clientX: number;
  clientY: number;
}

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax and scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Smooth spring animation for fluid effect
  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  const scale = useSpring(1, springConfig);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Calculate fluid movement
  const calculateFluidPosition = (x: number, y: number, index: number) => {
    const speed = 0.1;
    const xPos = (mouseX.get() - window.innerWidth / 2) * speed;
    const yPos = (mouseY.get() - window.innerHeight / 2) * speed;
    return {
      x: xPos * (index + 1) * 0.3,
      y: yPos * (index + 1) * 0.3,
    };
  };

  return (
    <>
      <Header isScrolled={isScrolled} />
      <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900">
        {/* Floating Particles */}
        {Array.from({ length: 30 }).map((_, index) => (
          <motion.div
            key={`particle-${index}`}
            className="absolute w-1 h-1 rounded-full bg-blue-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Interactive Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Liquid Bubbles Effect */}
          {Array.from({ length: 25 }).map((_, index) => (
            <motion.div
              key={index}
              className="absolute rounded-full mix-blend-screen filter blur-2xl"
              style={{
                background: `radial-gradient(circle at center, 
                  rgba(59, 130, 246, ${0.4 - index * 0.01}) 0%, 
                  rgba(37, 99, 235, 0) 70%)`,
                width: `${Math.random() * 600 + 300}px`,
                height: `${Math.random() * 600 + 300}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                zIndex: 1
              }}
              animate={{
                x: calculateFluidPosition(mouseX.get(), mouseY.get(), index).x,
                y: calculateFluidPosition(mouseX.get(), mouseY.get(), index).y,
                scale: [1, 1.1, 1],
              }}
              transition={{
                type: "spring",
                stiffness: 60 - index * 2,
                damping: 20 - index * 1,
                mass: 1 + index * 0.1,
                scale: {
                  duration: 4 + index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            />
          ))}
        </div>

        {/* Main Content Container */}
        <div className="relative">
          {/* Hero Section with Liquid Effect */}
          <motion.div 
            className="relative min-h-screen flex items-center justify-center px-4"
            style={{ opacity }}
          >
            {/* Marketing Banner - Left Side */}
            <motion.div 
              className="fixed left-8 top-32 flex flex-col space-y-6 z-50 max-w-xs"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              {/* Main Promotion Card */}
              <motion.div 
                className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-30"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="relative">
                  <div className="flex items-center justify-center mb-4">
                    <motion.div
                      className="text-4xl"
                      animate={{
                        rotateY: [0, 360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      🚰
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-blue-100 text-center mb-3">
                    מבצע מיוחד!
                  </h3>
                  <div className="text-blue-200 text-center mb-4">
                    בדיקת נזילות מקצועית
                    <div className="text-3xl font-bold text-cyan-400 my-2">
                      ב-199 ₪ בלבד
                    </div>
                    <div className="text-sm text-blue-300/80">
                      *בהצגת קופון באתר
                    </div>
                  </div>
                  <motion.div
                    className="h-0.5 w-full bg-gradient-to-r from-blue-500/0 via-cyan-500 to-blue-500/0 rounded-full my-4"
                    animate={{
                      scaleX: [0.5, 1, 0.5],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </motion.div>

              {/* Additional Benefits */}
              <motion.div 
                className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="text-xl font-semibold text-blue-100 mb-4">
                  למה לבחור בנו?
                </h4>
                <ul className="space-y-3">
                  {[
                    { icon: "⚡", text: "זמינות 24/7" },
                    { icon: "🛠️", text: "צוות מקצועי ומנוסה" },
                    { icon: "💰", text: "מחירים הוגנים" },
                    { icon: "✅", text: "אחריות מלאה" }
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      className="flex items-center text-blue-200"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <motion.span
                        className="ml-2 text-xl"
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                      >
                        {item.icon}
                      </motion.span>
                      {item.text}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Emergency Contact */}
              <motion.div 
                className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border-2 border-yellow-500/30 hover:border-yellow-400/40 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 via-orange-400/10 to-yellow-500/20 rounded-2xl blur opacity-30"
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="relative">
                  <div className="flex items-center justify-center space-x-3 space-x-reverse mb-3">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="text-2xl text-yellow-400"
                    >
                      ⚡
                    </motion.div>
                    <h4 className="text-xl font-bold bg-gradient-to-r from-yellow-100 to-yellow-200 bg-clip-text text-transparent">
                      שירות חירום 24/7
                    </h4>
                  </div>
                  <div className="text-center mb-4">
                    <div className="text-blue-200/90 text-sm mb-2">
                      צוות החירום שלנו זמין עבורכם
                    </div>
                    <motion.div
                      className="text-2xl font-bold bg-gradient-to-r from-blue-100 via-cyan-200 to-blue-100 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                    >
                      052-4516082
                    </motion.div>
                  </div>
                  <motion.div
                    className="h-0.5 w-full bg-gradient-to-r from-yellow-500/0 via-yellow-500/50 to-yellow-500/0 rounded-full"
                    animate={{
                      scaleX: [0.5, 1, 0.5],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </motion.div>

              {/* Decorative Line */}
              <motion.div 
                className="absolute right-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0"
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ delay: 1, duration: 0.5 }}
              />
            </motion.div>

            {/* Certifications Section - Moved outside main container */}
            <motion.div 
              className="fixed right-8 top-32 flex flex-col space-y-4 z-50"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              {/* רישיון משרד העבודה */}
              <motion.div 
                className="bg-blue-900/30 backdrop-blur-sm rounded-xl p-4 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 w-80"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-blue-100 font-semibold">רישיון משרד העבודה</span>
                    <span className="text-blue-300/60 text-sm">מוסמך ומורשה</span>
                  </div>
                </div>
              </motion.div>

              {/* הסמכת מכון התקנים */}
              <motion.div 
                className="bg-blue-900/30 backdrop-blur-sm rounded-xl p-4 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 w-80"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-blue-100 font-semibold">הסמכת מכון התקנים</span>
                    <span className="text-blue-300/60 text-sm">עומד בתקן הישראלי</span>
                  </div>
                </div>
              </motion.div>

              {/* חבר בארגון האינסטלטורים */}
              <motion.div 
                className="bg-blue-900/30 backdrop-blur-sm rounded-xl p-4 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 w-80"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-blue-100 font-semibold">חבר בארגון האינסטלטורים</span>
                    <span className="text-blue-300/60 text-sm">חבר פעיל באיגוד המקצועי</span>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Line */}
              <motion.div 
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0"
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ delay: 1, duration: 0.5 }}
              />
            </motion.div>

            <div className="absolute inset-0 overflow-hidden">
              {/* Dynamic Waves */}
              <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path
                  d="M0,50 C30,60 70,40 100,50 L100,100 L0,100 Z"
                  fill="rgba(59, 130, 246, 0.15)"
                  animate={{
                    d: [
                      "M0,50 C30,60 70,40 100,50 L100,100 L0,100 Z",
                      "M0,50 C30,40 70,60 100,50 L100,100 L0,100 Z",
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 8,
                    ease: "easeInOut",
                  }}
                />
                <motion.path
                  d="M0,60 C20,50 40,70 60,60 C80,50 100,70 100,60 L100,100 L0,100 Z"
                  fill="rgba(59, 130, 246, 0.2)"
                  animate={{
                    d: [
                      "M0,60 C20,50 40,70 60,60 C80,50 100,70 100,60 L100,100 L0,100 Z",
                      "M0,60 C20,70 40,50 60,60 C80,70 100,50 100,60 L100,100 L0,100 Z",
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 6,
                    ease: "easeInOut",
                  }}
                />
                <motion.path
                  d="M0,70 C15,65 35,75 50,70 C65,65 85,75 100,70 L100,100 L0,100 Z"
                  fill="rgba(59, 130, 246, 0.25)"
                  animate={{
                    d: [
                      "M0,70 C15,65 35,75 50,70 C65,65 85,75 100,70 L100,100 L0,100 Z",
                      "M0,70 C15,75 35,65 50,70 C65,75 85,65 100,70 L100,100 L0,100 Z",
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 4,
                    ease: "easeInOut",
                  }}
                />
              </svg>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 w-full mx-auto px-8">
              {/* Title and Statistics Section with Pulsing Effect */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative max-w-3xl mx-auto mt-20 mb-24 text-center"
              >
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg blur opacity-25"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.25, 0.5, 0.25],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="relative flex flex-col items-center">
                  <h1 className="text-6xl md:text-8xl font-bold mb-6">
                    <span className="relative inline-block">
                      <motion.span
                        className="absolute -inset-2 bg-gradient-to-r from-blue-600/30 to-cyan-500/30 rounded-lg blur-xl"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 drop-shadow-lg">
                        אשף האינסטלציה
                      </span>
                    </span>
                  </h1>
                  
                  {/* Strong Value Proposition */}
                  <h2 className="text-3xl md:text-4xl text-blue-100 mb-12">
                    פתרון מהיר לכל בעיית אינסטלציה - מגיעים תוך שעה!
                  </h2>

                  {/* Social Proof Section */}
                  <motion.div 
                    className="grid grid-cols-3 gap-8 w-full"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-100">15+</div>
                      <div className="text-blue-200/80 text-lg">שנות ניסיון</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-100">1000+</div>
                      <div className="text-blue-200/80 text-lg">לקוחות מרוצים</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center text-yellow-400 text-3xl">
                        ★★★★★
                        <span className="text-blue-100 mr-2 text-4xl">4.9</span>
                      </div>
                      <div className="text-blue-200/80 text-lg">דירוג בגוגל</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Immediate Value Promise - Moved outside the pulsing effect */}
              <motion.div 
                className="bg-blue-900/30 backdrop-blur-sm rounded-xl p-8 mb-16 max-w-5xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg">
                  <div className="flex items-center justify-center">
                    <span className="text-cyan-400 ml-3 text-2xl">✓</span>
                    <span className="text-blue-100 text-xl">תיקון מיידי או הביקור חינם</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-cyan-400 ml-3 text-2xl">✓</span>
                    <span className="text-blue-100 text-xl">אחריות כפולה על כל עבודה</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-cyan-400 ml-3 text-2xl">✓</span>
                    <span className="text-blue-100 text-xl">מחיר סופי מובטח</span>
                  </div>
                </div>
              </motion.div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
                {[
                  {
                    icon: "⚡",
                    title: "שירות מהיר",
                    description: "הגעה מהירה תוך שעה לכל מקום",
                    gradient: "from-yellow-400 via-orange-500 to-yellow-400"
                  },
                  {
                    icon: "🛠️",
                    title: "מקצועיות",
                    description: "צוות מקצועי עם ניסיון רב",
                    gradient: "from-blue-400 via-cyan-500 to-blue-400"
                  },
                  {
                    icon: "💧",
                    title: "פתרונות מתקדמים",
                    description: "טכנולוגיה חדישה לאיתור נזילות",
                    gradient: "from-purple-400 via-pink-500 to-purple-400"
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      delay: index * 0.2,
                      duration: 0.4,
                      type: "spring",
                      stiffness: 100,
                      damping: 15
                    }}
                    whileHover={{ 
                      scale: 1.03,
                      y: -3,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group"
                  >
                    <motion.div 
                      className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"
                      animate={{
                        scale: [1, 1.01, 1],
                        opacity: [0.25, 0.3, 0.25]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-300 group-hover:translate-y-[-2px]">
                      <motion.div 
                        className={`text-3xl mb-2 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent inline-flex items-center`}
                        animate={{
                          y: [0, -4, 0],
                          rotate: [0, 3, -3, 0],
                          scale: [1, 1.05, 1]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2
                        }}
                      >
                        {feature.icon}
                        <h3 className="text-xl font-bold text-white mr-2 mb-0">
                          {feature.title}
                        </h3>
                      </motion.div>
                      <p className="text-blue-200/80 text-sm">
                        {feature.description}
                      </p>
                      <motion.div 
                        className="h-0.5 w-12 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 rounded-full mt-2"
                        animate={{
                          width: ["30%", "100%", "30%"]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Enhanced CTA Button */}
              <motion.div
                className="mt-16 mb-20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8 md:space-x-reverse">
                  <motion.a
                    href="tel:052-4516082"
                    className="relative inline-flex group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div 
                      className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        backgroundSize: "200% auto",
                      }}
                    />
                    <div className="relative px-8 py-4 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                      <span className="flex items-center space-x-3 pl-2">
                        <span className="text-xl text-gray-100 group-hover:text-cyan-200 transition duration-200">
                          התקשר עכשיו
                        </span>
                      </span>
                      <span className="text-xl text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">
                        052-4516082
                      </span>
                    </div>
                  </motion.a>

                  <motion.a
                    href="https://wa.me/972524516082"
                    className="relative inline-flex group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div 
                      className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        backgroundSize: "200% auto",
                      }}
                    />
                    <div className="relative px-8 py-4 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center">
                      <span className="text-xl text-gray-100 group-hover:text-green-200 transition duration-200">
                        צור קשר בוואטסאפ
                      </span>
                    </div>
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Service Display */}
          <motion.div
            className="relative min-h-screen bg-gradient-to-b from-gray-900 to-blue-900"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              duration: 1,
              type: "spring",
              stiffness: 50,
              damping: 20
            }}
          >
            {/* Section Transition Effect */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-900 to-transparent" />
            
            {/* Content */}
            <div className="relative z-10">
              {/* Interactive Service Cards */}
              <div className="container mx-auto px-4 py-20">
                {/* Title with floating effect */}
                <motion.div 
                  className="text-center mb-16 relative"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <h2 className="relative text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-4">
                    הפתרונות שלנו
                  </h2>
                  <p className="text-blue-200/80 text-xl">טכנולוגיה חדשנית בשירות הלקוח</p>
                </motion.div>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    {
                      title: "תיקון נזיל",
                      icon: "🔧",
                      description: "איתור וטיפ מקצועי בנזילות מים בכל מקום",
                      features: ["איתור מדויק", "תיקון מהיר", "מניעת נזקי רטיבות"],
                      gradient: "from-blue-500 to-cyan-500"
                    },
                    {
                      title: "פתיחת סתימ",
                      icon: "💧",
                      description: "פתרון יסודי לכל סוגי הסתימות במערכת האינסטלציה",
                      features: ["ציוד מתקדם", "פתרון מיידי", "מניעת הישנות"],
                      gradient: "from-purple-500 to-pink-500"
                    },
                    {
                      title: "שיפוץ אמבטיה",
                      icon: "🛁",
                      description: "שדרוג והתקנת כלים סניטריים ומערכות אינסטלציה",
                      features: ["תכנון מקצי", "חומרים איכותיים", "אחריות מלאה"],
                      gradient: "from-orange-500 to-red-500"
                    }
                  ].map((service, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 }}
                      whileHover={{ y: -10 }}
                      className="relative group"
                    >
                      {/* Card Background with Gradient Border */}
                      <div className="absolute inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-75 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
                      
                      {/* Card Content */}
                      <div className="relative bg-gray-900 p-8 rounded-2xl h-full flex flex-col">
                        {/* Icon with Floating Effect */}
                        <motion.div
                          className="text-5xl mb-6"
                          animate={{
                            y: [0, -10, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          {service.icon}
                        </motion.div>

                        {/* Title */}
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-4">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-blue-200/70 mb-6 flex-grow">
                          {service.description}
                        </p>

                        {/* Features List */}
                        <ul className="space-y-3 mb-6">
                          {service.features.map((feature, i) => (
                            <motion.li
                              key={i}
                              className="flex items-center text-blue-100/90"
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + (i * 0.1) }}
                            >
                              <span className="inline-block w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3" />
                              {feature}
                            </motion.li>
                          ))}
                        </ul>

                        {/* Interactive Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative group mt-auto"
                        >
                          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg opacity-75 group-hover:opacity-100 transition blur" />
                          <div className="relative px-6 py-3 bg-gray-900 rounded-lg leading-none">
                            <span className="bg-gradient-to-r from-blue-100 to-cyan-100 bg-clip-text text-transparent">
                              לפרטים נוספ ←
                            </span>
                          </div>
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Interactive Process Timeline */}
                <div className="mt-32 relative">
                  {/* Background Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl blur-3xl"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Timeline Content */}
                  <div className="relative bg-gray-900/50 backdrop-blur-xl rounded-3xl p-12">
                    <h3 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-12">
                      תהליך העבודה שלנו
                    </h3>

                    {/* Timeline Steps */}
                    <div className="grid md:grid-cols-4 gap-8">
                      {[
                        { icon: "📞", title: "יצירת קשר", description: "פנייה מהירה וקבלת מענה מיידי" },
                        { icon: "🔍", title: "אבח", description: "בדיקה מקיפה ואבחון מדויק" },
                        { icon: "⚡", title: "טיפול", description: "פתרון מקצועי ויסודי" },
                        { icon: "✓", title: "בקרת אות", description: "וידוא שביעות רצון ומתן אחריות" }
                      ].map((step, index) => (
                        <motion.div
                          key={index}
                          className="relative text-center"
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 }}
                        >
                          {/* Step Number */}
                          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-sm font-bold text-blue-500">
                            {index + 1}
                          </div>

                          {/* Step Icon */}
                          <motion.div
                            className="text-4xl mb-4"
                            animate={{
                              y: [0, -5, 0],
                              rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.2,
                            }}
                          >
                            {step.icon}
                          </motion.div>

                          {/* Step Title */}
                          <h4 className="text-xl font-bold text-blue-100 mb-2">
                            {step.title}
                          </h4>

                          {/* Step Description */}
                          <p className="text-blue-200/70">
                            {step.description}
                          </p>

                          {/* Connector Line */}
                          {index < 3 && (
                            <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 transform translate-x-1/2" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call to Action Section */}
                <motion.div
                  className="mt-32 text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-6">
                    מוכנים להתחיל?
                  </h3>
                  <p className="text-blue-200/80 text-xl mb-8">
                    צוות המומחים שלנו כאן בשבילכם
                  </p>
                  <motion.a
                    href="tel:052-4516082"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative inline-flex group"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />
                    <button className="relative px-8 py-4 bg-gray-900 rounded-full leading-none flex items-center divide-x divide-gray-600">
                      <span className="flex items-center space-x-3">
                        <span className="text-gray-100 group-hover:text-cyan-200 transition duration-200">
                          התקשר עכשיו
                        </span>
                      </span>
                      <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">
                        052-4516082
                      </span>
                    </button>
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
      <BotAndCall />
    </>
  );
}