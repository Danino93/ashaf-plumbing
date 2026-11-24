'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import dynamic from 'next/dynamic';
import { useDynamicPhone } from '../lib/useDynamicPhone';

// Heavy, non-critical UI — render only on the client after the page is interactive.
const AccessibilityButton = dynamic(() => import('./AccessibilityButton'), { ssr: false });
const ChatBot = dynamic(() => import('./ChatBot'), { ssr: false });

export default function PersistentShell({
  children,
}: {
  children: React.ReactNode
}) {
  const phone = useDynamicPhone();
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDictionaryOpen, setIsDictionaryOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const progress = useTransform(scaleX, [0, 1], [0, 1]);
  const scrollProgress = mounted ? Number(progress.get()) * 100 : 0;

  // Listen for mobile menu state changes from Header component
  useEffect(() => {
    const handleMobileMenuChange = (e: CustomEvent) => {
      setIsMobileMenuOpen(e.detail.isOpen);
    };
    const handleChatStateChange = (e: CustomEvent) => {
      setIsChatOpen(e.detail.isOpen);
    };
    const handleDictionaryStateChange = (e: CustomEvent) => {
      setIsDictionaryOpen(e.detail.isOpen);
    };

    window.addEventListener('mobileMenuStateChange', handleMobileMenuChange as EventListener);
    window.addEventListener('chatStateChange', handleChatStateChange as EventListener);
    window.addEventListener('dictionaryStateChange', handleDictionaryStateChange as EventListener);

    return () => {
      window.removeEventListener('mobileMenuStateChange', handleMobileMenuChange as EventListener);
      window.removeEventListener('chatStateChange', handleChatStateChange as EventListener);
      window.removeEventListener('dictionaryStateChange', handleDictionaryStateChange as EventListener);
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setShowScrollTop(window.scrollY > 300);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [scrollProgress, scrollYProgress]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Animated Particles */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 0),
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
      )}

      {children}

      {/* Floating Action Button — דסקטופ בלבד; בנייד יש את StickyMobileCTA */}
      <motion.div
        className="hidden md:block fixed bottom-8 right-8 z-[9999] md:!translate-x-0 md:!opacity-100"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ 
          scale: 1, 
          rotate: 0,
          x: isMobileMenuOpen || isChatOpen || isDictionaryOpen ? 100 : 0,
          opacity: isMobileMenuOpen || isChatOpen || isDictionaryOpen ? 0 : 1
        }}
        transition={{ 
          type: "spring", 
          duration: 0.5, 
          bounce: 0.5 
        }}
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
        
        {/* Main Button */}
        <motion.a
          href={`tel:${phone.tel}`}
          data-cta="floating_desktop"
          className="relative flex items-center gap-3 bg-gradient-to-br from-blue-700/95 via-blue-600/95 to-blue-700/95 text-white p-4 md:p-4 p-3 rounded-full shadow-lg hover:shadow-blue-600/50 transition-shadow backdrop-blur-sm border border-white/10"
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
              className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 text-[10px] md:text-xs px-2 md:px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/10"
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
                className="w-1.5 md:w-2 h-1.5 md:h-2 bg-white rounded-full"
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
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              className="block whitespace-nowrap text-base md:text-lg font-semibold text-shadow-lg"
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
              {phone.display}
            </motion.span>
          </motion.div>
        </motion.a>
      </motion.div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isMobileMenuOpen || isChatOpen || isDictionaryOpen ? 0 : 1,
              y: 0,
              x: isMobileMenuOpen || isChatOpen || isDictionaryOpen ? 100 : 0,
            }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-36 left-5 md:bottom-8 md:left-8 z-50 group md:!translate-x-0 md:!opacity-100"
          >
            <div className="relative w-16 h-16 md:w-24 md:h-24">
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
                className="absolute inset-0 m-2 md:m-3 flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-lg hover:shadow-blue-500/50 transition-all duration-300 text-white overflow-hidden group"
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
                  className="w-4 h-4 md:w-6 md:h-6 relative z-10" 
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
                  <div className="bg-white/10 backdrop-blur-md text-white text-[10px] md:text-xs py-1 md:py-1.5 px-2 md:px-3 rounded-lg shadow-lg border border-white/20">
                    <span className="font-bold">{Math.round(scrollProgress)}%</span>
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>     
        )}
      </AnimatePresence>
      
      <ChatBot />
      
      <motion.div
        className="fixed md:!transform-none md:!opacity-100 z-[9999]"
        animate={{ 
          x: isMobileMenuOpen || isChatOpen || isDictionaryOpen ? 100 : 0,
          opacity: isMobileMenuOpen || isChatOpen || isDictionaryOpen ? 0 : 1
        }}
        transition={{ duration: 0.3 }}
      >
        <AccessibilityButton />
      </motion.div>
    </>
  );
} 