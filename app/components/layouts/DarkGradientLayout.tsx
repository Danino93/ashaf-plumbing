"use client"

import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";
import Header from "../Header";
import Footer from "../Footer";
import ErrorBoundary from "../ErrorBoundary";

interface DarkGradientLayoutProps {
  children: ReactNode;
  showHero?: boolean;
  title?: string;
  subtitle?: string;
  description?: string;
  isScrolled?: boolean;
}

export default function DarkGradientLayout({
  children,
  showHero = true,
  title,
  subtitle,
  description,
  isScrolled = false,
}: DarkGradientLayoutProps) {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();

  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  // Pre-generate random values once to avoid SSR/client hydration mismatch
  const particles = useMemo(() =>
    Array.from({ length: 30 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      xMove: Math.random() * 20 - 10,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
    })),
  []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 md:overflow-x-visible overflow-x-hidden">
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-gradient-to-br from-gray-900/95 via-blue-900/95 to-gray-900/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'
        }`}>
          <Header isDarkMode={true} isScrolled={isScrolled} />
        </header>

        {showHero && (
          <motion.section
            ref={heroRef}
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20"
          >
            {/* Floating Particles */}
            {particles.map((p, index) => (
              <motion.div
                key={`particle-${index}`}
                className="absolute w-1 h-1 rounded-full bg-blue-400/30"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, p.xMove, 0],
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay,
                }}
              />
            ))}

            <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center">
              {/* Title with Glow Effect */}
              {title && (
                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl md:text-5xl font-bold text-center mb-8"
                >
                  <span className="relative">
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
                    <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100">
                      {title}
                    </span>
                  </span>
                </motion.h1>
              )}

              {subtitle && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="inline-block bg-gradient-to-r from-blue-500 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6 border border-white/10 backdrop-blur-sm"
                >
                  {subtitle}
                </motion.div>
              )}

              {description && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-lg text-gray-400 mb-12 max-w-4xl mx-auto text-center"
                >
                  {description}
                </motion.p>
              )}

              {/* Statistics with Enhanced Glow Effect */}
              <div className="flex flex-wrap justify-center items-center gap-8 mb-12 mt-16">
                <motion.div
                  className="relative inline-flex group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div 
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur opacity-70 group-hover:opacity-100 transition"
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
                  <div className="relative px-6 py-3 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                    <span className="flex items-center space-x-3 pl-2">
                      <span className="text-2xl text-gray-100 group-hover:text-cyan-200 transition duration-200">15+</span>
                    </span>
                    <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">שנות ניסיון</span>
                  </div>
                </motion.div>

                <motion.div
                  className="relative inline-flex group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div 
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur opacity-70 group-hover:opacity-100 transition"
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
                  <div className="relative px-6 py-3 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                    <span className="flex items-center space-x-3 pl-2">
                      <span className="text-2xl text-gray-100 group-hover:text-cyan-200 transition duration-200">1000+</span>
                    </span>
                    <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">לקוחות מרוצים</span>
                  </div>
                </motion.div>

                <motion.div
                  className="relative inline-flex group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div 
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur opacity-70 group-hover:opacity-100 transition"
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
                  <div className="relative px-6 py-3 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                    <span className="flex items-center space-x-3 pl-2">
                      <span className="text-yellow-400 text-xl ml-2">★★★★★</span>
                      <span className="text-2xl text-gray-100 group-hover:text-cyan-200 transition duration-200">4.9</span>
                    </span>
                    <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">דירוג בגוגל</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Marketing Banner - Left Side */}
        <motion.div 
          className="absolute left-8 top-32 flex flex-col space-y-6 z-50 max-w-xs hidden md:block"
          style={{ opacity: heroOpacity }}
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

          {/* Decorative Line */}
          <motion.div 
            className="absolute right-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0"
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ delay: 1, duration: 0.5 }}
          />
        </motion.div>

        <div className="relative z-10">
          {children}
        </div>

        <Footer />

        {/* Custom styles for dropdown menus */}
        <style jsx global>{`
          .dropdown-menu,
          .dropdown-menu div[class*="absolute"] {
            background: linear-gradient(to bottom right, rgba(17, 24, 39, 0.95), rgba(30, 58, 138, 0.95)) !important;
            backdrop-filter: blur(16px) !important;
            border-color: rgba(255, 255, 255, 0.1) !important;
          }

          .dropdown-menu a,
          .dropdown-menu button,
          .dropdown-menu div[class*="absolute"] a,
          .dropdown-menu div[class*="absolute"] button {
            color: rgba(209, 213, 219) !important;
          }

          .dropdown-menu a:hover,
          .dropdown-menu button:hover,
          .dropdown-menu div[class*="absolute"] a:hover,
          .dropdown-menu div[class*="absolute"] button:hover {
            background: rgba(59, 130, 246, 0.1) !important;
            color: rgba(147, 197, 253) !important;
          }

          .dropdown-menu .gradient-fade,
          .dropdown-menu div[class*="absolute"] .gradient-fade {
            background: linear-gradient(to top, rgba(17, 24, 39, 0.95), rgba(17, 24, 39, 0)) !important;
          }

          .dropdown-menu div[class*="absolute"] .hover\\:bg-blue-50 {
            background: transparent !important;
          }

          .dropdown-menu div[class*="absolute"] .hover\\:bg-blue-50:hover {
            background: rgba(59, 130, 246, 0.1) !important;
          }
        `}</style>
      </div>
    </ErrorBoundary>
  );
} 