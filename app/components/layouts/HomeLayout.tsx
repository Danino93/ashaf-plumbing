'use client';

import React from 'react';
import { motion, useAnimation, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Below-fold — code-split
const Footer = dynamic(() => import('../Footer'), { loading: () => null });
const ProfessionalDictionary = dynamic(() => import('../milon'), { loading: () => null });

interface HomeLayoutProps {
  children: React.ReactNode;
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [cursorVariant, setCursorVariant] = useState("default");

  // Parallax and scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Smooth spring animation for fluid effect
  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  const scale = useSpring(1, springConfig);
  
  // Handle mouse move with check for window existence
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        mouseX.set(clientX);
        mouseY.set(clientY);
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  // Calculate fluid movement with safety check
  const calculateFluidPosition = (x: number, y: number, index: number) => {
    if (typeof window === 'undefined') {
      return { x: 0, y: 0 };
    }
    const speed = 0.1;
    const xPos = (mouseX.get() - window.innerWidth / 2) * speed;
    const yPos = (mouseY.get() - window.innerHeight / 2) * speed;
    return {
      x: xPos * (index + 1) * 0.3,
      y: yPos * (index + 1) * 0.3,
    };
  };

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Floating Particles */}
      {Array.from({ length: 30 }).map((_, index) => (
        <motion.div
          key={`particle-${index}`}
          className="absolute w-1 h-1 rounded-full bg-blue-400/30"
          style={{
            left: `${((index * 41) % 100)}%`,
            top: `${((index * 67) % 100)}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, ((index % 5) - 2) * 4, 0],
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + (index % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.07,
          }}
        />
      ))}
      
      {/* Marketing Banner - Left Side */}
      <motion.div 
        className="fixed left-8 top-32 flex flex-col space-y-6 z-50 max-w-xs hidden md:flex"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ opacity }}
        transition={{ delay: 0.7 }}
      >
        {/* Main Promotion Card */}
        <motion.div 
          className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
          whileHover={{ scale: 1.02 }}
        >
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-20"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.15, 0.25, 0.15],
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
              ביקור אבחון ובדיקה ראשונית
              <div className="text-3xl font-bold text-cyan-400 my-2">
                ב-199 ₪ בלבד
              </div>
              <div className="text-sm text-blue-300/80">
                *איתור נזילה מלא (מצלמה תרמית) בהתאם לממצאים, החל מ-350 ₪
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
          className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0"
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ delay: 1, duration: 0.5 }}
        />
      </motion.div>

      {/* Certifications Section - Right Side */}
      <motion.div 
        className="fixed right-8 top-32 flex flex-col space-y-4 z-50 hidden md:flex"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ opacity }}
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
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

      {/* Main Content Area */}
      <div className="relative z-10 w-full mx-auto px-8">
        {children}
      </div>

      <div className="hidden md:block">
        <ProfessionalDictionary />
      </div>
      <Footer />
    </div>
  );
}
