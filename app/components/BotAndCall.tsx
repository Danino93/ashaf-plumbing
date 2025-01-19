'use client';

import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import ChatBot from './ChatBot';
import { useState, useEffect } from 'react';

export default function BotAndCall() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const progress = useTransform(scaleX, [0, 1], [0, 1]);
  const scrollProgress = Number(progress.get()) * 100;

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      console.log('Scroll Progress:', scrollProgress);
      console.log('scrollYProgress:', scrollYProgress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollProgress, scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Animated Particles */}
      <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
              initial={{ 
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
                y: -20,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: typeof window !== 'undefined' ? window.innerHeight + 20 : '100vh',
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

      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-8 right-8 z-[9999]"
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
            className="relative flex items-center gap-3 bg-gradient-to-br from-blue-700/95 via-blue-600/95 to-blue-700/95 text-white p-4 rounded-full shadow-lg hover:shadow-blue-600/50 transition-shadow backdrop-blur-sm border border-white/10"
            style={{
              boxShadow: '0 0 25px rgba(29, 78, 216, 0.6)',
            }}
          >
            {/* Status Badge with Enhanced Animation */}
            <motion.div 
              className="absolute -top-2 -right-2 z-[10000]"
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
            className="fixed bottom-8 left-8 z-50 group"
          >
            <div className="relative w-24 h-24">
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
                {/* Background Circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="2.5"
                  className="opacity-20"
                />

                {/* Progress Circle */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  style={{ 
                    pathLength: scaleX,
                    rotate: -90,
                    transformOrigin: "center"
                  }}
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
      
      <ChatBot />
    </>
  );
} 