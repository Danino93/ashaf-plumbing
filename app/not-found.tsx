'use client';

import { motion } from 'framer-motion';
import { FaHome, FaSearch } from 'react-icons/fa';
import { GiWaterDrop } from 'react-icons/gi';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900 p-4 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl max-w-lg w-full text-center border border-white/20 relative"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        >
          <h1 className="text-8xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">404</h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">אופס... נראה שיש פה נזילה והדף לא נימצא!</h2>
          <div className="relative w-24 h-24 mx-auto mb-6">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 10, 0],
                y: [0, -5, 0, -5, 0]
              }}
              transition={{ 
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <GiWaterDrop className="w-24 h-24 text-blue-400/60" />
            </motion.div>
          </div>
          <p className="text-blue-200 mb-4 text-lg">
            הדף שחיפשת כנראה ירד לביוב... 🚰
          </p>
          <p className="text-blue-300 mb-8 text-base">
            אבל אל דאגה! אנחנו מומחים בפתיחת סתימות. 
            בוא נחזור יחד לדף הבית ונמצא את מה שחיפשת! 
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a
            href="/"
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 inline-flex items-center gap-2 font-medium"
          >
            <FaHome className="text-xl" />
            חזרה לדף הבית
          </a>
        </motion.div>

        {/* רקע דקורטיבי */}
        <div className="absolute -z-10 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2" />
      </motion.div>
    </div>
  );
} 