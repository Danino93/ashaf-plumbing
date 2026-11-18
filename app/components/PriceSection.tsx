"use client";

import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useDynamicPhone } from '@/app/lib/useDynamicPhone';

export default function PriceSection({ compact = false }: { compact?: boolean }) {
  const phone = useDynamicPhone();
  const particles = useRef(Array.from({ length: 30 }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 5 + Math.random() * 5,
    delay: Math.random() * 2
  })));

  // מצב למחשבון העלויות
  const [calculatorState, setCalculatorState] = useState({
    serviceType: 'residential', // residential או commercial
    propertySize: 50, // גודל בסיסי במ"ר
    features: {
      urgent: false,
      extendedReport: false,
      videoRecording: false,
      comprehensiveCheck: false
    }
  });

  // פונקציות לעדכון המחשבון
  const handleServiceTypeChange = (type: 'residential' | 'commercial') => {
    setCalculatorState(prev => ({
      ...prev,
      serviceType: type
    }));
  };

  const handleSizeChange = (size: number) => {
    setCalculatorState(prev => ({
      ...prev,
      propertySize: size
    }));
  };

  const handleFeatureToggle = (feature: keyof typeof calculatorState.features) => {
    setCalculatorState(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: !prev.features[feature]
      }
    }));
  };

  const resetCalculator = () => {
    setCalculatorState({
      serviceType: 'residential',
      propertySize: 50,
      features: {
        urgent: false,
        extendedReport: false,
        videoRecording: false,
        comprehensiveCheck: false
      }
    });
  };

  // פונקציה לחישוב המחיר הבסיסי
  const calculateBasePrice = () => {
    return calculatorState.serviceType === 'residential' ? 1200 : 1800;
  };

  // פונקציה לחישוב תוספת גודל
  const calculateSizeAddition = () => {
    const extraSize = Math.max(0, calculatorState.propertySize - 50);
    const pricePerExtraSize = calculatorState.serviceType === 'residential' ? 4 : 6;
    return Math.floor(extraSize * pricePerExtraSize);
  };

  // פונקציה לחישוב תוספות
  const calculateExtras = () => {
    let extras = 0;
    if (calculatorState.features.urgent) extras += 300;
    if (calculatorState.features.extendedReport) extras += 200;
    if (calculatorState.features.videoRecording) extras += 250;
    if (calculatorState.features.comprehensiveCheck) extras += 400;
    return extras;
  };

  // פונקציה לחישוב סה"כ
  const calculateTotal = () => {
    return calculateBasePrice() + calculateSizeAddition() + calculateExtras();
  };

  const totalPrice = calculateTotal();

  return (
    <section className="py-24 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-blue-50/30"></div>
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 1, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6"
          >
            מחירון שירותי איתור
          </motion.div>
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              מחירון איתור נזילות
            </h2>
            {/* Wrench Animation */}
            <motion.div
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              className="absolute top-0 left-0 right-0 bottom-0"
            >
              <div className="relative h-full">
                <div className="flex items-center justify-center">
                  <motion.div
                    initial={{ x: 0, y: 40, scale: 1 }}
                    whileInView={{ x: -120, y: -50, scale: 1.2 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <span className="text-4xl">🔧</span>
                  </motion.div>
                  <motion.div
                    initial={{ x: 0, y: 40, scale: 1 }}
                    whileInView={{ x: 120, y: -50, scale: 1.2 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <span className="text-4xl">🔧</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-8">
            מחירים הוגנים ושקופים לכל סוגי איתור הנזילות
          </p>
        </motion.div>
        
        <div className="grid gap-8">
          {/* 1. Price Packages */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "בדיקה בסיסית",
                price: "1,200",
                includes: [
                  "בדיקה במצלמה תרמית",
                  "דוח בסיסי",
                  "איתור נזילה בודדת",
                  "אחריות ל-6 חודשים"
                ]
              },
              {
                title: "בדיקה מקיפה",
                price: "1,800",
                isPopular: true,
                includes: [
                  "בדיקה משולבת - תרמית ואקוסטית",
                  "דוח מפורט כולל תמונות",
                  "איתור מספר נזילות",
                  "מיפוי מלא של הנזילות",
                  "אחריות לשנה",
                  "ייעוץ מקצועי לתיקון"
                ]
              },
              {
                title: "חבילת פרימיום",
                price: "2,400",
                includes: [
                  "בדיקה מקיפה בכל הטכנולוגיות",
                  "מיפוי תלת מימדי",
                  "דוח פרימיום מפורט",
                  "איתור נזילות ללא הגבלה",
                  "אחריות מורחבת לשנתיים",
                  "ליווי מקצועי לתיקון",
                  "בדיקה חוזרת חינם"
                ]
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[20px] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-white rounded-[16px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100/80">
                  <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[16px]"></div>
                    <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-500 rounded-[16px]"></div>
                  </div>
                  
                  {plan.isPopular && (
                    <div className="absolute -top-4 right-1/2 transform translate-x-1/2">
                      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-1 rounded-full text-sm font-bold shadow-lg">
                        מומלץ
                      </div>
                    </div>
                  )}

                  <div className="relative">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 group-hover:from-blue-600 group-hover:via-blue-500 group-hover:to-indigo-600 transition-all duration-300 mb-2">
                        {plan.title}
                      </h3>
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-3xl font-bold text-blue-600">₪{plan.price}</span>
                        <span className="text-sm text-gray-500">+ מע"מ</span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {plan.includes.map((feature, idx) => (
                        <div 
                          key={idx}
                          className="flex items-start gap-2 text-gray-700 group/feature"
                        >
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100/50 flex items-center justify-center group-hover/feature:scale-110 transition-transform duration-300 mt-1">
                            <svg 
                              className="w-3 h-3 text-blue-500 transform group-hover/feature:rotate-6 transition-all duration-300" 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2.5} 
                                d="M5 13l4 4L19 7" 
                              />
                            </svg>
                          </div>
                          <span className="text-sm group-hover/feature:text-blue-600 transition-colors duration-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button className="w-full py-3 rounded-xl font-bold transition-all duration-300 relative overflow-hidden group-hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/25"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.location.href = `tel:${phone.tel}`;
                        }
                      }}>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                      הזמן עכשיו
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 2. מחשבון עלויות (מוסתר בעמודי ערים) */}
          {!compact && (
          <section className="mt-16">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                  חשב את העלות המשוערת
                </h2>
                <p className="text-xl text-gray-600">בחר את הפרמטרים המתאימים וקבל הערכת מחיר מיידית</p>
              </motion.div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[30px] blur-3xl transform rotate-3"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-blue-500/20 to-purple-500/20 rounded-[30px] blur-3xl transform -rotate-3"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[30px] p-8 shadow-2xl shadow-blue-500/5 border border-gray-200/50">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white/80 to-purple-50/50 rounded-[30px]"></div>
                  
                  <div className="relative">
                    <div className="grid lg:grid-cols-12 gap-8">
                      {/* Calculator Form - Now with Sliders and Interactive Elements */}
                      <div className="lg:col-span-7 space-y-8">
                        {/* סוג השירות */}
                        <div className="space-y-4">
                          <label className="block text-lg font-bold text-gray-900">סוג השירות</label>
                          <div className="grid grid-cols-2 gap-4">
                            {[
                              { type: 'residential', icon: "🏠", label: "נזילה ביתית" },
                              { type: 'commercial', icon: "🏢", label: "נזילה מסחרית" },
                            ].map((type) => (
                              <button
                                key={type.type}
                                onClick={() => handleServiceTypeChange(type.type as 'residential' | 'commercial')}
                                className={`relative group bg-gradient-to-br ${
                                  calculatorState.serviceType === type.type
                                    ? 'from-blue-50 to-blue-100/50 border-blue-200'
                                    : 'from-gray-50 to-gray-100/50 border-gray-100'
                                } p-4 rounded-xl border-2 hover:border-blue-200 transition-all duration-300`}
                              >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 to-blue-400/0 group-hover:from-blue-400/5 group-hover:to-indigo-400/5 rounded-xl transition-all duration-500"></div>
                                <div className="relative flex flex-col items-center gap-2">
                                  <span className="text-3xl transform group-hover:scale-110 transition-transform duration-300">{type.icon}</span>
                                  <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{type.label}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* גודל הנכס */}
                        <div className="space-y-4">
                          <label className="block text-lg font-bold text-gray-900">גודל הנכס</label>
                          <div className="relative pt-8">
                            <div className="absolute left-2 right-2 h-2 bg-gradient-to-r from-blue-200 to-blue-400 rounded-full"></div>
                            <div className="absolute left-0 right-0 flex justify-between -mt-8">
                              <span className="text-sm text-gray-600">50 מ"ר</span>
                              <span className="text-sm text-gray-600">200+ מ"ר</span>
                            </div>
                            <input
                              type="range"
                              min="50"
                              max="200"
                              value={calculatorState.propertySize}
                              onChange={(e) => handleSizeChange(Number(e.target.value))}
                              className="w-full h-2 bg-transparent appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-blue-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:duration-300 [&::-webkit-slider-thumb]:hover:scale-110"
                            />
                            <div className="text-center mt-2">
                              <span className="text-sm font-medium text-gray-900">{calculatorState.propertySize} מ"ר</span>
                            </div>
                          </div>
                        </div>

                        {/* תכונות נוספות */}
                        <div className="space-y-4">
                          <label className="block text-lg font-bold text-gray-900">תכונות נוספות</label>
                          <div className="grid grid-cols-2 gap-4">
                            {[
                              { key: 'urgent', icon: "⚡", label: "שירות דחוף", price: 300 },
                              { key: 'extendedReport', icon: "📝", label: "דוח מורחב", price: 200 },
                              { key: 'videoRecording', icon: "🎥", label: "צילום וידאו", price: 250 },
                              { key: 'comprehensiveCheck', icon: "🔍", label: "בדיקה מקיפה", price: 400 }
                            ].map((feature) => (
                              <div
                                key={feature.key}
                                onClick={() => handleFeatureToggle(feature.key as keyof typeof calculatorState.features)}
                                className={`relative group p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                                  calculatorState.features[feature.key as keyof typeof calculatorState.features]
                                    ? 'bg-blue-50 border-blue-400'
                                    : 'bg-gradient-to-br from-gray-50 to-gray-100/50 border-gray-100 hover:border-blue-200'
                                }`}
                              >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 to-blue-400/0 group-hover:from-blue-400/5 group-hover:to-indigo-400/5 rounded-xl transition-all duration-500"></div>
                                <div className="relative flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">{feature.icon}</span>
                                    <div>
                                      <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{feature.label}</span>
                                      <div className="text-sm text-blue-500">₪{feature.price}</div>
                                    </div>
                                  </div>
                                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                    calculatorState.features[feature.key as keyof typeof calculatorState.features]
                                      ? 'border-blue-500 bg-blue-500'
                                      : 'border-gray-200'
                                  } transition-colors duration-300`}>
                                    {calculatorState.features[feature.key as keyof typeof calculatorState.features] && (
                                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Price Summary */}
                      <div className="lg:col-span-5">
                        <div className="sticky top-8 space-y-6">
                          <div className="relative overflow-hidden rounded-2xl">
                            {/* Dynamic Background */}
                            <div className="absolute inset-0">
                              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
                              <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                              
                              {/* Animated Particles */}
                              {particles.current.map((particle, i) => (
                                <motion.div
                                  key={i}
                                  className="absolute w-1 h-1 bg-blue-200 rounded-full"
                                  style={{
                                    top: `${particle.top}%`,
                                    left: `${particle.left}%`,
                                  }}
                                  animate={{
                                    y: [0, -50, 0],
                                    opacity: [0, 1, 0],
                                  }}
                                  transition={{
                                    duration: particle.duration,
                                    repeat: Infinity,
                                    delay: particle.delay,
                                    ease: "linear"
                                  }}
                                />
                              ))}
                            </div>

                            {/* Content */}
                            <div className="relative p-8">
                              <div className="flex justify-between items-center mb-4">
                                <h3 className="text-2xl font-bold text-white">סיכום עלויות</h3>
                                <button 
                                  onClick={resetCalculator}
                                  className="px-4 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all duration-300 flex items-center gap-2"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                  </svg>
                                  אפס מחשבון
                                </button>
                              </div>
                              <div className="space-y-3">
                                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                                  <span className="text-white">מחיר בסיס</span>
                                  <span className="text-xl font-bold text-white">₪{calculateBasePrice().toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                                  <span className="text-white">תוספת גודל</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-white">+</span>
                                    <span className="text-xl font-bold text-white">₪{calculateSizeAddition().toLocaleString()}</span>
                                  </div>
                                </div>
                                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                                  <span className="text-white">תוספות</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-white">+</span>
                                    <span className="text-xl font-bold text-white">₪{calculateExtras().toLocaleString()}</span>
                                  </div>
                                </div>
                                <div className="flex justify-between items-center pt-3">
                                  <span className="text-lg font-medium text-white">סה"כ</span>
                                  <span className="text-3xl font-bold text-white">₪{calculateTotal().toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/25 relative overflow-hidden group"
                            onClick={() => {
                              if (typeof window !== 'undefined') {
                                window.location.href = `tel:${phone.tel}`;
                              }
                            }}>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                            <div className="relative flex items-center justify-center gap-2">
                              <span>הזמן בדיקה</span>
                              <svg className="w-5 h-5 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </div>
                          </button>

                          <div className="text-center">
                            <p className="text-sm text-gray-500">
                              * המחיר הסופי עשוי להשתנות בהתאם לממצאים בשטח
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          )}

          {/* 3. שירותים נוספים */}
          <section className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              שירותים נוספים
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  service: "בדיקת תקינות צנרת",
                  price: "800",
                  description: "בדיקה מקיפה של מערכת הצנרת בבית"
                },
                {
                  service: "איתור נזילה בגינה",
                  price: "1,200",
                  description: "איתור נזילות בצנרת תת קרקעית"
                },
                {
                  service: "דוח מקצועי לביטוח",
                  price: "600",
                  description: "דוח מפורט עבור חברת הביטוח"
                },
                {
                  service: "ייעוץ מקצועי",
                  price: "350",
                  description: "ייעוץ והכוונה לפתרון בעיות רטיבות"
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[20px] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 rounded-[16px] p-6 border border-gray-100 group-hover:border-blue-200 transition-all duration-300">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                          {service.service}
                        </h4>
                        <p className="text-gray-600 text-sm">{service.description}</p>
                      </div>
                      <div className="text-xl font-bold text-blue-600">₪{service.price}</div>
                    </div>
                    <button className="w-full py-2 border-2 border-blue-500 text-blue-600 rounded-xl font-medium transition-all duration-300 relative overflow-hidden group-hover:bg-blue-500 group-hover:text-white"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.location.href = `tel:${phone.tel}`;
                        }
                      }}>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                      הזמן שירות
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 4. הערות חשובות */}
          <section className="mt-16">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-[20px] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-gradient-to-br from-yellow-50 to-orange-50/30 border-r-4 border-yellow-500 p-6 rounded-lg">
                <h4 className="font-bold text-yellow-900 mb-2">הערות חשובות:</h4>
                <ul className="space-y-2 text-yellow-800">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    המחירים אינם כוללים מע"מ
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    תיתכן תוספת נסיעה לאזורים מרוחקים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    בקריאות חירום בין השעות 20:00-07:00 תחול תוספת של 25%
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    התשלום מתבצע בסיום העבודה
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
