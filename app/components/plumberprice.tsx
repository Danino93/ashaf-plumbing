"use client";

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

export default function PlumberPrice() {
  const particles = useRef(Array.from({ length: 30 }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 5 + Math.random() * 5,
    delay: Math.random() * 2
  })));

  // סטייט לחישוב המחיר
  const [selectedService, setSelectedService] = useState('plumbing');
  const [workScope, setWorkScope] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // מחירי בסיס לשירותים
  const baseServicePrices = {
    plumbing: 300,
    installation: 500
  };

  // מחירי תוספות
  const addonPrices = {
    urgent: 150,
    parts: 200,
    construction: 500,
    planning: 300
  };

  // חישוב המחיר הסופי
  const calculateTotal = () => {
    // מחיר בסיס לפי סוג השירות
    let total = baseServicePrices[selectedService as keyof typeof baseServicePrices];
    
    // תוספת לפי היקף העבודה (מכפיל)
    // במקום 20% לכל רמה, נעשה 50% לכל רמה
    total *= (1 + (workScope - 1) * 0.5);
    
    // הוספת מחירי התוספות שנבחרו
    selectedAddons.forEach(addon => {
      total += addonPrices[addon as keyof typeof addonPrices];
    });

    return Math.round(total);
  };

  // חישוב המחיר הכולל
  const totalPrice = calculateTotal();

  return (
    <section className="py-24 relative">
      {/* רקע */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-blue-50/30"></div>
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6"
          >
            מחירון 2024
          </motion.div>
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              מחירון שירותי אינסטלציה
            </h2>
            {/* אנימציית כלי עבודה */}
            <motion.div
              initial={{ opacity: 0 }}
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
                    <span className="text-4xl">🚰</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-8">
            מחירים הוגנים ושקופים לכל סוגי שירותי האינסטלציה
          </p>
        </motion.div>
        
        <div className="grid gap-8">
          {/* חבילות שירות */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "טיפול בסיסי",
                price: "299",
                includes: [
                  "פתיחת סתימה בכיור",
                  "תיקון נזילה בברז",
                  "החלפת אטמים",
                  "בדיקת תקינות כללית",
                  "אחריות לחודש"
                ]
              },
              {
                title: "טיפול מקיף",
                price: "799",
                isPopular: true,
                includes: [
                  "פתיחת סתימות מורכבות",
                  "החלפת ברזים וכיורים",
                  "תיקון נזילות בצנרת",
                  "איתור נזילות נסתרות",
                  "שטיפת קווים",
                  "אחריות ל-3 חודשים"
                ]
              },
              {
                title: "שיפוץ והתקנות",
                price: "2,499",
                includes: [
                  "החלפת צנרת מלאה",
                  "התקנת כלים סניטריים",
                  "שיפוץ חדר אמבטיה",
                  "התקנת דוד שמש/חשמל",
                  "בידוד צנרת",
                  "תכנון והתאמה אישית",
                  "אחריות לשנה"
                ]
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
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

                    <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 relative overflow-hidden group-hover:scale-[1.02] ${
                      plan.isPopular
                        ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-xl shadow-blue-500/25'
                        : 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-900 hover:from-blue-50 hover:to-blue-100'
                    }`}
                    onClick={() => window.location.href = 'tel:0524516082'}>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                      חייג עכשיו
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* שחשבון עלויות */}
          <section className="mt-16">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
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
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[24px] p-8 shadow-2xl shadow-blue-500/5 border border-gray-200/50">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white/80 to-purple-50/50 rounded-[24px]"></div>
                  
                  <div className="relative">
                    <div className="grid lg:grid-cols-12 gap-8">
                      {/* טופס המחשבון */}
                      <div className="lg:col-span-7 space-y-8">
                        {/* סוג השירות */}
                        <div className="space-y-4">
                          <label className="block text-lg font-bold text-gray-900">סוג השירות</label>
                          <div className="grid grid-cols-2 gap-4">
                            {[
                              { id: 'plumbing', icon: "🚰", label: "תיקון נזילה" },
                              { id: 'installation', icon: "🚽", label: "התקנת כלים סניטריים" },
                            ].map((type) => (
                              <button
                                key={type.id}
                                onClick={() => setSelectedService(type.id)}
                                className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                                  selectedService === type.id 
                                    ? 'bg-blue-50 border-blue-400' 
                                    : 'bg-gradient-to-br from-gray-50 to-gray-100/50 border-gray-100 hover:border-blue-200'
                                }`}
                              >
                                <div className="relative flex flex-col items-center gap-2">
                                  <span className="text-3xl transform group-hover:scale-110 transition-transform duration-300">{type.icon}</span>
                                  <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{type.label}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* גודל העבודה */}
                        <div className="space-y-4">
                          <label className="block text-lg font-bold text-gray-900">היקף העבודה</label>
                          <div className="relative pt-8">
                            <div className="absolute left-2 right-2 h-2 bg-gradient-to-r from-blue-200 to-blue-400 rounded-full"></div>
                            <div className="absolute left-0 right-0 flex justify-between -mt-8">
                              <span className="text-sm text-gray-600">עבודה קטנה</span>
                              <span className="text-sm text-gray-600">פרויקט גדול</span>
                            </div>
                            <input
                              type="range"
                              min="1"
                              max="5"
                              value={workScope}
                              onChange={(e) => setWorkScope(Number(e.target.value))}
                              className="w-full h-2 bg-transparent appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-blue-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:duration-300 [&::-webkit-slider-thumb]:hover:scale-110"
                            />
                          </div>
                        </div>

                        {/* תוספות */}
                        <div className="space-y-4">
                          <label className="block text-lg font-bold text-gray-900">תוספות</label>
                          <div className="grid grid-cols-2 gap-4">
                            {[
                              { id: 'urgent', icon: "⚡", label: "שירות דחוף", price: 150 },
                              { id: 'parts', icon: "🔧", label: "החלפת חלקים", price: 200 },
                              { id: 'construction', icon: "🏗️", label: "עבודות בנייה", price: 500 },
                              { id: 'planning', icon: "📝", label: "תכנון מקצועי", price: 300 }
                            ].map((feature) => (
                              <div
                                key={feature.id}
                                onClick={() => {
                                  setSelectedAddons(prev => 
                                    prev.includes(feature.id) 
                                      ? prev.filter(id => id !== feature.id)
                                      : [...prev, feature.id]
                                  );
                                }}
                                className={`relative group p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                                  selectedAddons.includes(feature.id)
                                    ? 'bg-blue-50 border-blue-400'
                                    : 'bg-gradient-to-br from-gray-50 to-gray-100/50 border-gray-100 hover:border-blue-200'
                                }`}
                              >
                                <div className="relative flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">{feature.icon}</span>
                                    <div>
                                      <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{feature.label}</span>
                                      <div className="text-sm text-blue-500">₪{feature.price}</div>
                                    </div>
                                  </div>
                                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                    selectedAddons.includes(feature.id)
                                      ? 'border-blue-400 bg-blue-400'
                                      : 'border-gray-200'
                                  }`}>
                                    {selectedAddons.includes(feature.id) && (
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

                      {/* סיכום מחיר */}
                      <div className="lg:col-span-5">
                        <div className="sticky top-8 space-y-6">
                          <div className="relative overflow-hidden rounded-2xl">
                            {/* רקע דינמי */}
                            <div className="absolute inset-0">
                              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
                              <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                              
                              {/* חלקיקים מונפשים */}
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

                            {/* תוכן */}
                            <div className="relative p-8">
                              <h3 className="text-2xl font-bold text-white mb-4">סיכום עלויות</h3>
                              <div className="space-y-3">
                                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                                  <span className="text-white">מחיר בסיס</span>
                                  <span className="text-xl font-bold text-white">₪{baseServicePrices[selectedService as keyof typeof baseServicePrices]}</span>
                                </div>
                                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                                  <span className="text-white">תוספת היקף</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-white">+</span>
                                    <span className="text-xl font-bold text-white">
                                      ₪{Math.round(baseServicePrices[selectedService as keyof typeof baseServicePrices] * ((workScope - 1) * 0.5))}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                                  <span className="text-white">תוספות</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-white">+</span>
                                    <span className="text-xl font-bold text-white">
                                      ₪{selectedAddons.reduce((sum, addon) => sum + addonPrices[addon as keyof typeof addonPrices], 0)}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex justify-between items-center pt-3">
                                  <span className="text-lg font-medium text-white">סה"כ</span>
                                  <span className="text-3xl font-bold text-white">₪{totalPrice}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/25 relative overflow-hidden group"
                          onClick={() => window.location.href = 'tel:0524516082'}>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                            <div className="relative flex items-center justify-center gap-2">
                              <span>חייג עכשיו</span>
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

          {/* שירותים נוספים */}
          <section className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              שירותים נוספים
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  service: "פתיחת סתימות",
                  price: "200",
                  description: "פתיחת סתימות בכיורים, אסלות וביוב"
                },
                {
                  service: "התקנת דוד שמש",
                  price: "1,500",
                  description: "התקנה מקצועית של דוד שמש כולל אחריות"
                },
                {
                  service: "החלפת צנרת",
                  price: "2,500",
                  description: "החלפת צנרת ישנה לחדשה בכל הבית"
                },
                {
                  service: "שיפוץ אמבטיה",
                  price: "5,000",
                  description: "שיפוץ מקיף של חדר האמבטיה"
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[20px] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-[16px] p-6 border border-gray-100 group-hover:border-blue-200 transition-all duration-300">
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
                    onClick={() => window.location.href = 'tel:0524516082'}>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                      חייג עכשיו
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* הערות חשובות */}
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
                      המחירים הינם מחושבים לפי מחירי שוק כלליים ויכולים להישתנות בהתאם לנסיבות
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    תיתכן תוספת נסיעה לאזורים מרוחקים
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    בקריאות חירום בין השעות 20:00-07:00 תחול תוספת החל מ- 25%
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
