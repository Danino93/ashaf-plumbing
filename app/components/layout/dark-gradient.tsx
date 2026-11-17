"use client";

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface DarkGradientLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
}

export function DarkGradientLayout({ children, title, subtitle, description }: DarkGradientLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900/20 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-blue-100 mb-4">
            {title}
          </h1>
          {subtitle && (
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-300 mb-4">
              {subtitle}
            </h2>
          )}
          {description && (
            <p className="text-lg md:text-xl text-blue-200 max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </div>
  );
} 