"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../components/logo';
import { useDynamicPhone } from '../lib/useDynamicPhone';

interface HeaderProps {
  isScrolled: boolean;
  isDarkMode?: boolean;
}

export default function Header({ isScrolled, isDarkMode = false }: HeaderProps) {
  const phone = useDynamicPhone();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeNestedDropdown, setActiveNestedDropdown] = useState<string | null>(null);
  const [activeProblemsDropdown, setActiveProblemsDropdown] = useState(false);
  const [showCentralArrow, setShowCentralArrow] = useState(true);
  const [showAreasArrow, setShowAreasArrow] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Dispatch custom event when mobile menu state changes
    const event = new CustomEvent('mobileMenuStateChange', { 
      detail: { isOpen: isMobileMenuOpen } 
    });
    window.dispatchEvent(event);
  }, [isMobileMenuOpen]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>, setShowArrow: (show: boolean) => void) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isAtBottom = Math.ceil(scrollTop + clientHeight) >= scrollHeight;
    setShowArrow(!isAtBottom);
  };

  const serviceAreas = [
    { href: "/leak-detection/service-areas/haifa", text: "איתור נזילות בחיפה" },
    { href: "/leak-detection/service-areas/krayot", text: "איתור נזילות בקריות" },
    { href: "/leak-detection/service-areas/nahariya", text: "איתור נזילות בנהריה" },
    { href: "/leak-detection/service-areas/akko", text: "איתור נזילות בעכו" },
    { href: "/leak-detection/service-areas/yokneam", text: "איתור נזילות ביוקנעם" },
    { href: "/leak-detection/service-areas/tiberias", text: "איתור נזילות בטבריה" },
    { href: "/leak-detection/service-areas/tivon", text: "איתור נזילות בטבעון" },
    { href: "/leak-detection/service-areas/ramat-yishai", text: "איתור נזילות ברמת ישי" },
    { href: "/leak-detection/service-areas/karmiel", text: "איתור נזילות בכרמיאל" },
    { href: "/leak-detection/service-areas/nof-hagalil", text: "איתור נזילות בנוף הגליל" },
    { href: "/leak-detection/service-areas/kfar-vradim", text: "איתור נזילות כפר ורדים" },
    { href: "/leak-detection/service-areas/migdal-haemek", text: "איתור נזילות במגדל העמק" },
    { href: "/leak-detection/service-areas/shlomi", text: "איתור נזילות בשלומי" },
    { href: "/leak-detection/service-areas/maalot", text: "איתור נזילות במעלות" },
    { href: "/leak-detection/service-areas/afula", text: "איתור נזילות בעפולה" }
  ];

  const leakDetectionItems = [
    { href: "/leak-detection/court-report", text: "דו\"ח בתי משפט" },
    { href: "/leak-detection/thermal-camera", text: "איתור נזילות במצלמה טרמית" },
    { href: "/leak-detection/fiber-optic", text: "איתור נזילות סיב אופטי" },
    { href: "/leak-detection/gas-leak", text: "איתור נזילות בגז" },
    { href: "/leak-detection/non-destructive", text: "איתור נזילות ללא הרס" },
    { href: "/leak-detection/moisture", text: "איתור רטיבות" },
    { href: "/leak-detection/thermographic", text: "סקירה טרמוגרפית" },
    { href: "/leak-detection/underfloor-drying", text: "ייבוש תת ריצפתי" },
    { href: "/leak-detection/water-pipe", text: "איתור נזילות בצנרת מים" },
    { href: "/leak-detection/yard-leak", text: "איתור נזילות בחצר" },
    { href: "/leak-detection/pipe-route", text: "איתור תוואי צנרות" },
    { href: "/leak-detection/sealing-leak", text: "איתור נזילות איטום" },
    { href: "/leak-detection/rain-leak", text: "איתור חדירת מי גשמים" },
    { href: "/leak-detection/pre-purchase", text: "בדיקת צנרת לפני קנייה" },
    { href: "/leak-detection/wall-leak", text: "מומחה איתור רטיבות בקיר" },
    { href: "/leak-detection/sewer-inspection", text: "צילום קווי ביוב" },
    { href: "/leak-detection/liquidity-certified", text: "מאתר נזילות מוסמך" },
    { href: "/leak-detection/hidden-leak", text: "איתור נזילה סמויה" },
    { href: "/leak-detection/floor-leak", text: "איתור נזילות מתחת לריצוף" },
    { 
      href: "/service-areas", 
      text: "איזורי שירות",
      hasNestedMenu: true,
      nestedKey: 'serviceAreas'
    }
  ];

  const centralAreaCities = [
    { href: "/leak-detection/service-areas/netanya", text: "איתור נזילות בנתניה" },
    { href: "/leak-detection/service-areas/hadera", text: "איתור נזילות בחדרה" },
    { href: "/leak-detection/service-areas/caesarea", text: "איתור נזילות בקיסריה" },
    { href: "/leak-detection/service-areas/or-akiva", text: "איתור נזילות באור עקיבה" },
    { href: "/leak-detection/service-areas/binyamina", text: "איתור נזילות בבנימינה" },
    { href: "/leak-detection/service-areas/herzliya", text: "איתור נזילות בהרצליה" },
    { href: "/leak-detection/service-areas/tel-aviv", text: "איתור נזילות בתל אביב" },
    { href: "/leak-detection/service-areas/bat-yam", text: "איתור נזילות בבת ים" },
    { href: "/leak-detection/service-areas/holon", text: "איתור נזילות בחולון" },
    { href: "/leak-detection/service-areas/ramat-gan", text: "איתור נזילות ברמת גן" },
    { href: "/leak-detection/service-areas/givatayim", text: "איתור נזילות בגבעתיים" },
    { href: "/leak-detection/service-areas/bnei-brak", text: "איתור נזילות בבני ברק" },
    { href: "/leak-detection/service-areas/hod-hasharon", text: "איתור נזילות בהוד השרון" },
    { href: "/leak-detection/service-areas/kfar-saba", text: "איתור נזילות בכפר סבא" },
    { href: "/leak-detection/service-areas/raanana", text: "איתור נזילות ברעננה" }
  ];

  const blockageServices = [
    { href: "/plumbing/blockages/bath", text: "פתיחת סתימה באמבטיה" },
    { href: "/plumbing/blockages/toilet", text: "פתיחת סתימה בשירותים" },
    { href: "/plumbing/blockages/sink", text: "פתיחת סתימה בכיור" },
    { href: "/plumbing/blockages/sewage", text: "פתיחת סתימה בביוב" },
    { href: "/plumbing/blockages/blockage-roots", text: "פתיחת סתימת שורשים" },
    { href: "/plumbing/blockages/shower", text: "פתיחת סתימה במקלחת" },
  ];

  const plumbingProblems = [
    { href: "/plumbing/plumbing-problems/low-water-pressure", text: "לחץ מים נמוך" },
    { href: "/plumbing/plumbing-problems/dripping-faucet", text: "ברז מטפטף" },
    { href: "/plumbing/plumbing-problems/toilet-smell", text: "ריח רע בשירותים" },
    { href: "/plumbing/plumbing-problems/sink-smell", text: "ריח רע בכיור" },
    { href: "/plumbing/plumbing-problems/high-water-bill", text: "חשבון מים גבוהה" },
    { href: "/plumbing/plumbing-problems/shower-sewage-smell", text: "ריח של ביוב במקלחת" },
    { href: "/plumbing/plumbing-problems/faucet-leak", text: "נזילה בברז" },
    { href: "/plumbing/plumbing-problems/siphon-leak", text: "נזילה בסיפון" },
    { href: "/plumbing/plumbing-problems/pipe-burst", text: "פיצוץ צינור" }
  ];

  const plumbingServices = [
    { href: "/plumbing/water-pipes", text: "תיקון/חידוש צנרת מים" },
    { href: "/plumbing/sewage-pipes", text: "תיקון/חידוש צנרת ביוב" },
    { href: "/plumbing/shower-renovation", text: "שיפוץ חדר מקלחת" },
    { href: "/plumbing/water-pressure", text: "הגברת לחץ מים" },
    { href: "/plumbing/interputz", text: "התקנת אינטרפוץ" },
    { href: "/plumbing/faucets", text: "החלפת ברזים" },
    { href: "/plumbing/faucets-sp", text: "החלפת צנרת SP" },
    { href: "/plumbing/toilet", text: "התקנת אסלה" },
    { href: "/plumbing/water-filter", text: "התקנת סנן מים" },
    { href: "/plumbing/water-manifold", text: "חנוכיית מים" },
    { href: "/plumbing/concealed-tank", text: "תיקון ניאגרה סמויה" },
    { href: "/plumbing/roof-sealing", text: "איטום גגות/מרפסות" },
    { 
      text: "בעיות אינסטלציה",
      isDropdownToggle: true
    },
    { 
      href: "/plumbing/blockages",
      text: "פתיחת סתימות",
      hasNestedMenu: true,
      nestedKey: 'blockages'
    }
  ];

  const waterHeaterServices = [
    { href: "/water-heaters/solar-installation", text: "התקנת דוד שמש" },
    { href: "/water-heaters/electric-installation", text: "התקנת דוד חשמל" },
    { href: "/water-heaters/repair", text: "תיקון דודים" },
    { href: "/water-heaters/smart-switch", text: "מפסק חכם לדוד" },
    { href: "/water-heaters/flange-replacement", text: "החלפת פלאנץ" },
    { href: "/water-heaters/heating-element", text: "גוף חימום לדוד" },
    { href: "/water-heaters/heat-accelerator", text: "מאיץ חום לדוד" },
    { href: "/water-heaters/pressure-relief", text: "פורק לחץ בדוד" },
    { href: "/water-heaters/thermostat", text: "טרמוסטט לדוד" },
    { href: "/water-heaters/smart-solar", text: "דוד שמש חכם" },
    { href: "/water-heaters/electric-timer", text: "שעון לדוד חשמל" },
    { href: "/water-heaters/quick-heater", text: "חמם מהיר לדוד" },
    { href: "/water-heaters/solar-collector", text: "קולט שמש" },
    { href: "/water-heaters/problems", text: "בעיות דודים נפוצות" }
  ];

  const plumberAreas = [
    { href: "/plumbing/areas/haifa", text: "אינסטלטור בחיפה" },
    { href: "/plumbing/areas/krayot", text: "אינסטלטור בקריות" },
    { href: "/plumbing/areas/nahariya", text: "אינסטלטור בנהריה" },
    { href: "/plumbing/areas/akko", text: "אינסטלטור בעכו" },
    { href: "/plumbing/areas/yokneam", text: "אינסטלטור ביוקנעם" },
    { href: "/plumbing/areas/nesher", text: "אינסטלטור בנשר" },
    { href: "/plumbing/areas/tivon", text: "אינסטלטור בטבעון" },
    { href: "/plumbing/areas/ramat-yishai", text: "אינסטלטור ברמת ישי" },
    { href: "/plumbing/areas/karmiel", text: "אינסטלטור בכרמיאל" },
    { href: "/plumbing/areas/tirat-carmel", text: "אינסטלטור בטירת הכרמל" },
    { href: "/plumbing/areas/maalot", text: "אינסטלטור במעלות" },
    { href: "/plumbing/areas/shlomi", text: "אינסטלטור בשלומי" },
    { href: "/plumbing/areas/nof-hagalil", text: "אינסטלטור בנוף הגליל" },
    { href: "/plumbing/areas/atlit", text: "אינסטלטור בעתלית" }
  ];

  const aboutUsItems = [
    { href: "/dvinchi-ai", text: "DvinChi-AI — אבחון נזילות חכם" },
    { href: "/about/recommended", text: "אינסטלטור מומלץ" },
    { href: "/about/emergency", text: "אינסטלטור חירום" },
    { href: "/about/24hours", text: "אינסטלטור 24 שעות" },
    { href: "/about/expert", text: "אינסטלטור מומחה" },
    { href: "/about/professionals", text: "אינסטלטור המקצוענים" },
    { href: "/about/certified", text: "אינסטלטור מוסמך" },
    { href: "/about/plumbing-consultant", text: "יועץ אינסטלציה" },
    { href: "/about/trusted", text: "אינסטלטור יצאת צדיק" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDarkMode 
            ? "bg-gradient-to-r from-gray-900/95 via-blue-900/95 to-gray-900/95 backdrop-blur-xl shadow-lg"
            : "bg-white/95 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto pr-0 py-4 relative">
        <div className="flex items-center justify-between">
          <div className="flex-grow flex items-center gap-0">
            <div className="flex items-center">
              <Link href="/" className="text-3xl font-bold relative group">
                <div className="flex items-center space-x-0">
                  <Logo width={90} height={90} className="-mr-1" enableEntryAnimation={false} />
                  <motion.span 
                    whileHover={{ scale: 1.1 }}
                    className="text-blue-600 transition-colors"
                  >א</motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.1 }}
                    className="text-gray-800 transition-colors"
                  >שף</motion.span>
                  <motion.span 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-blue-600 mx-1"
                  >|</motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.1 }}
                    className="text-gray-600 text-2xl transition-colors ml-4"
                  >האינסטלציה</motion.span>
                </div>
              </Link>
            </div>
            
            <nav className="hidden md:flex items-center gap-3 text-gray-600 font-medium -ml-8">
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('leakDetection')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div className="relative">
                  <Link href="/leak-detection" className="hover:text-blue-600 transition-colors flex items-center gap-1">
                    איתור נזילות
                    <motion.span
                      animate={activeDropdown === 'leakDetection' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      ▼
                    </motion.span>
                  </Link>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                
                <AnimatePresence>
                  {activeDropdown === 'leakDetection' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className={`dropdown-menu absolute top-full right-0 mt-2 py-2 ${
                        isDarkMode 
                          ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800 text-blue-100" 
                          : "bg-white border-gray-100 text-gray-800"
                      } rounded-xl shadow-xl border w-64 z-50`}
                    >
                      <div className="relative">
                        <div className="max-h-[440px] overflow-y-auto custom-scrollbar">
                          {leakDetectionItems.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.05 }}
                              onMouseEnter={() => item.hasNestedMenu && setActiveNestedDropdown(item.nestedKey)}
                              onMouseLeave={() => setActiveNestedDropdown(null)}
                              className="relative"
                            >
                              {item.hasNestedMenu ? (
                                <Link 
                                  href={item.href}
                                  className={`w-full block px-5 py-3 transition-all duration-300 relative overflow-hidden group ${
                                    isDarkMode 
                                      ? "text-blue-100 hover:bg-blue-800/50" 
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  <motion.div
                                    className={`absolute inset-0 ${
                                      isDarkMode 
                                        ? "bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50" 
                                        : "bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50"
                                    } opacity-0 group-hover:opacity-100 transition-all duration-300`}
                                    initial={false}
                                    animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                  />
                                  <div className="relative flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                      <motion.div 
                                        className={`w-1.5 h-1.5 rounded-full ${
                                          isDarkMode 
                                            ? "bg-blue-400" 
                                            : "bg-blue-500"
                                        } opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300`}
                                      />
                                      <span className={`relative z-10 font-medium group-hover:${
                                        isDarkMode 
                                          ? "text-blue-300" 
                                          : "text-blue-700"
                                      } transition-colors duration-300`}>
                                        {item.text}
                                      </span>
                                    </div>
                                    <motion.span
                                      animate={activeNestedDropdown === item.nestedKey ? { rotate: -90 } : { rotate: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="text-gray-400 group-hover:text-blue-600"
                                    >
                                      ◂
                                    </motion.span>
                                  </div>
                                  <motion.div
                                    className={`absolute bottom-0 left-0 right-0 h-[1px] ${
                                      isDarkMode 
                                        ? "bg-gradient-to-r from-transparent via-blue-700 to-transparent" 
                                        : "bg-gradient-to-r from-transparent via-blue-200 to-transparent"
                                    }`}
                                    initial={{ scaleX: 0, opacity: 0 }}
                                    whileHover={{ scaleX: 1, opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                  />
                                </Link>
                              ) : (
                                <Link 
                                  href={item.href}
                                  className={`block px-5 py-3 transition-all duration-300 relative overflow-hidden group ${
                                    isDarkMode 
                                      ? "text-blue-100 hover:bg-blue-800/50" 
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  <motion.div
                                    className={`absolute inset-0 ${
                                      isDarkMode 
                                        ? "bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50" 
                                        : "bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50"
                                    } opacity-0 group-hover:opacity-100 transition-all duration-300`}
                                    initial={false}
                                    animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                  />
                                  <div className="relative flex items-center gap-3">
                                    <motion.div 
                                      className={`w-1.5 h-1.5 rounded-full ${
                                        isDarkMode 
                                          ? "bg-blue-400" 
                                          : "bg-blue-500"
                                      } opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300`}
                                    />
                                    <span className={`relative z-10 font-medium group-hover:${
                                      isDarkMode 
                                        ? "text-blue-300" 
                                        : "text-blue-700"
                                    } transition-colors duration-300`}>
                                      {item.text}
                                    </span>
                                  </div>
                                  <motion.div
                                    className={`absolute bottom-0 left-0 right-0 h-[1px] ${
                                      isDarkMode 
                                        ? "bg-gradient-to-r from-transparent via-blue-700 to-transparent" 
                                        : "bg-gradient-to-r from-transparent via-blue-200 to-transparent"
                                    }`}
                                    initial={{ scaleX: 0, opacity: 0 }}
                                    whileHover={{ scaleX: 1, opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                  />
                                </Link>
                              )}

                              <AnimatePresence>
                                {item.hasNestedMenu && activeNestedDropdown === item.nestedKey && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0, y: -20 }}
                                    animate={{ opacity: 1, height: "auto", y: 0 }}
                                    exit={{ opacity: 0, height: 0, y: -20 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="absolute top-full right-0 mt-1 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 w-full z-50 overflow-hidden"
                                  >
                                    <div className="p-2">
                                      {serviceAreas.map((area, areaIndex) => (
                                        <motion.div
                                          key={areaIndex}
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          transition={{ delay: areaIndex * 0.03 }}
                                        >
                                          <Link 
                                            href={area.href}
                                            className={`block px-4 py-2.5 text-gray-600 rounded-lg transition-all duration-300 relative overflow-hidden hover:bg-blue-50 group ${
                                              isDarkMode 
                                                ? "text-blue-100 hover:bg-blue-800/50" 
                                                : "text-gray-600 hover:bg-gray-100"
                                            }`}
                                          >
                                            <div className="relative flex items-center gap-3">
                                              <span className={`relative z-10 font-medium group-hover:${
                                                isDarkMode 
                                                  ? "text-blue-300" 
                                                  : "text-blue-700"
                                              } transition-colors duration-300`}>
                                                {area.text}
                                              </span>
                                            </div>
                                          </Link>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          ))}
                        </div>
                        <div className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none flex items-end justify-center pb-2 ${
                          isDarkMode 
                            ? "bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" 
                            : "bg-gradient-to-t from-white via-white/80 to-transparent"
                        } gradient-fade`}>
                          <motion.div
                            animate={{ y: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className={isDarkMode ? "text-blue-400" : "text-blue-600"}
                          >
                            ▼
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('centralArea')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div className="relative">
                  <button 
                    className="hover:text-blue-600 transition-colors flex items-center gap-1"
                    onClick={() => setActiveDropdown(activeDropdown === 'centralArea' ? null : 'centralArea')}
                  >
                    איתור נזילות במרכז
                    <motion.span
                      animate={activeDropdown === 'centralArea' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      ▼
                    </motion.span>
                  </button>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <AnimatePresence>
                  {activeDropdown === 'centralArea' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className={`dropdown-menu absolute top-full right-0 mt-2 py-2 ${
                        isDarkMode 
                          ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800 text-blue-100" 
                          : "bg-white border-gray-100 text-gray-800"
                      } rounded-xl shadow-xl border w-64 z-50`}
                    >
                      <div className="relative">
                        <div 
                          className="max-h-[440px] overflow-y-auto custom-scrollbar"
                          onScroll={(e) => handleScroll(e, setShowCentralArrow)}
                        >
                          {centralAreaCities.map((city, index) => (
                            <Link
                              key={index}
                              href={city.href}
                              className={`block px-8 py-2 transition-colors ${
                                isDarkMode 
                                  ? "text-blue-100 hover:bg-blue-800/50" 
                                  : "text-gray-600 hover:bg-gray-100"
                              }`}
                            >
                              {city.text}
                            </Link>
                          ))}
                        </div>
                        {showCentralArrow && (
                          <div className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none flex items-end justify-center pb-2 ${
                            isDarkMode 
                              ? "bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" 
                              : "bg-gradient-to-t from-white via-white/80 to-transparent"
                          } gradient-fade`}>
                            <motion.div
                              animate={{ y: [0, 4, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                              className={isDarkMode ? "text-blue-400" : "text-blue-600"}
                            >
                              ▼
                            </motion.div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('services')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div className="relative">
                  <Link 
                    href="/plumbing"
                    className="hover:text-blue-600 transition-colors flex items-center gap-1"
                  >
                    אינסטלציה
                    <motion.span
                      animate={activeDropdown === 'services' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      ▼
                    </motion.span>
                  </Link>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <AnimatePresence>
                  {activeDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className={`dropdown-menu absolute top-full right-0 mt-2 py-2 ${
                        isDarkMode 
                          ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800 text-blue-100" 
                          : "bg-white border-gray-100 text-gray-800"
                      } rounded-xl shadow-xl border w-64 z-50`}
                    >
                      <div className="relative">
                        <div className="max-h-[440px] overflow-y-auto custom-scrollbar">
                          {plumbingServices.map((service, index) => (
                            <div key={index}>
                              {service.isDropdownToggle ? (
                                <button 
                                  onClick={() => setActiveProblemsDropdown(!activeProblemsDropdown)}
                                  className={`w-full block px-8 py-2 transition-colors text-right flex items-center justify-between ${
                                    isDarkMode 
                                      ? "text-blue-100 hover:bg-blue-800/50" 
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  <span>{service.text}</span>
                                  <motion.span
                                    animate={activeProblemsDropdown ? { rotate: 180 } : { rotate: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                                  >
                                    ▼
                                  </motion.span>
                                </button>
                              ) : service.hasNestedMenu ? (
                                <>
                                  <button 
                                    onClick={() => setActiveNestedDropdown(service.nestedKey === activeNestedDropdown ? null : service.nestedKey)}
                                    className={`w-full block px-8 py-2 transition-colors text-right flex items-center justify-between ${
                                      isDarkMode 
                                        ? "text-blue-100 hover:bg-blue-800/50" 
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                  >
                                    <span>{service.text}</span>
                                    <motion.span
                                      animate={activeNestedDropdown === service.nestedKey ? { rotate: 180 } : { rotate: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                                    >
                                      ▼
                                    </motion.span>
                                  </button>
                                  {activeNestedDropdown === service.nestedKey && (
                                    <div className={`${
                                      isDarkMode 
                                        ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900" 
                                        : "bg-white"
                                    }`}>
                                      {blockageServices.map((blockage, blockageIndex) => (
                                        <Link
                                          key={blockageIndex}
                                          href={blockage.href || '#'}
                                          className={`block px-12 py-2 transition-colors ${
                                            isDarkMode 
                                              ? "text-blue-100 hover:bg-blue-800/50" 
                                              : "text-gray-600 hover:bg-gray-100"
                                          }`}
                                        >
                                          {blockage.text}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </>
                              ) : (
                                <Link
                                  href={service.href || '#'}
                                  className={`block px-8 py-2 transition-colors ${
                                    isDarkMode 
                                      ? "text-blue-100 hover:bg-blue-800/50" 
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  {service.text}
                                </Link>
                              )}
                              {service.isDropdownToggle && activeProblemsDropdown && (
                                <div className={`${
                                  isDarkMode 
                                    ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900" 
                                    : "bg-white"
                                }`}>
                                  {plumbingProblems.map((problem, problemIndex) => (
                                    <Link
                                      key={problemIndex}
                                      href={problem.href || '#'}
                                      className={`block px-12 py-2 transition-colors ${
                                        isDarkMode 
                                          ? "text-blue-100 hover:bg-blue-800/50" 
                                          : "text-gray-600 hover:bg-gray-100"
                                      }`}
                                    >
                                      {problem.text}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        <div className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none flex items-end justify-center pb-2 ${
                          isDarkMode 
                            ? "bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" 
                            : "bg-gradient-to-t from-white via-white/80 to-transparent"
                        } gradient-fade`}>
                          <motion.div
                            animate={{ y: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className={isDarkMode ? "text-blue-400" : "text-blue-600"}
                          >
                            ▼
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('waterHeaters')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div className="relative">
                  <Link href="/water-heaters" className="hover:text-blue-600 transition-colors flex items-center gap-1">
                    דודי שמש
                    <motion.span
                      animate={activeDropdown === 'waterHeaters' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      ▼
                    </motion.span>
                  </Link>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <AnimatePresence>
                  {activeDropdown === 'waterHeaters' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className={`dropdown-menu absolute top-full right-0 mt-2 py-2 ${
                        isDarkMode 
                          ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800 text-blue-100" 
                          : "bg-white border-gray-100 text-gray-800"
                      } rounded-xl shadow-xl border w-64 z-50`}
                    >
                      <div className="relative">
                        <div className="max-h-[440px] overflow-y-auto custom-scrollbar">
                          {waterHeaterServices.map((service, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Link 
                                href={service.href}
                                className={`block px-5 py-3 transition-all duration-300 relative overflow-hidden group ${
                                  isDarkMode 
                                    ? "text-blue-100 hover:bg-blue-800/50" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                <motion.div
                                  className={`absolute inset-0 ${
                                    isDarkMode 
                                      ? "bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50" 
                                      : "bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50"
                                  } opacity-0 group-hover:opacity-100 transition-all duration-300`}
                                  initial={false}
                                  animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                />
                                <div className="relative flex items-center gap-3">
                                  <motion.div 
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isDarkMode 
                                        ? "bg-blue-400" 
                                        : "bg-blue-500"
                                    } opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300`}
                                  />
                                  <span className={`relative z-10 font-medium group-hover:${
                                    isDarkMode 
                                      ? "text-blue-300" 
                                      : "text-blue-700"
                                  } transition-colors duration-300`}>
                                    {service.text}
                                  </span>
                                </div>
                                <motion.div
                                  className={`absolute bottom-0 left-0 right-0 h-[1px] ${
                                    isDarkMode 
                                      ? "bg-gradient-to-r from-transparent via-blue-700 to-transparent" 
                                      : "bg-gradient-to-r from-transparent via-blue-200 to-transparent"
                                  }`}
                                  initial={{ scaleX: 0, opacity: 0 }}
                                  whileHover={{ scaleX: 1, opacity: 1 }}
                                  transition={{ duration: 0.3 }}
                                />
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                        <div className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none flex items-end justify-center pb-2 ${
                          isDarkMode 
                            ? "bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" 
                            : "bg-gradient-to-t from-white via-white/80 to-transparent"
                        } gradient-fade`}>
                          <motion.div
                            animate={{ y: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className={isDarkMode ? "text-blue-400" : "text-blue-600"}
                          >
                            ▼
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('plumberAreas')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div className="relative">
                  <button 
                    className="hover:text-blue-600 transition-colors flex items-center gap-1"
                    onClick={() => setActiveDropdown(activeDropdown === 'plumberAreas' ? null : 'plumberAreas')}
                  >
                    איזורי שירות
                    <motion.span
                      animate={activeDropdown === 'plumberAreas' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      ▼
                    </motion.span>
                  </button>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <AnimatePresence>
                  {activeDropdown === 'plumberAreas' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className={`dropdown-menu absolute top-full right-0 mt-2 py-2 ${
                        isDarkMode 
                          ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800 text-blue-100" 
                          : "bg-white border-gray-100 text-gray-800"
                      } rounded-xl shadow-xl border w-64 z-50`}
                    >
                      <div className="relative">
                        <div 
                          className="max-h-[440px] overflow-y-auto custom-scrollbar"
                          onScroll={(e) => handleScroll(e, setShowAreasArrow)}
                        >
                          {plumberAreas.map((area, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Link 
                                href={area.href}
                                className={`block px-5 py-3 transition-all duration-300 relative overflow-hidden group ${
                                  isDarkMode 
                                    ? "text-blue-100 hover:bg-blue-800/50" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                <motion.div
                                  className={`absolute inset-0 ${
                                    isDarkMode 
                                      ? "bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50" 
                                      : "bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50"
                                  } opacity-0 group-hover:opacity-100 transition-all duration-300`}
                                  initial={false}
                                  animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                />
                                <div className="relative flex items-center gap-3">
                                  <motion.div 
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isDarkMode 
                                        ? "bg-blue-400" 
                                        : "bg-blue-500"
                                    } opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300`}
                                  />
                                  <span className={`relative z-10 font-medium group-hover:${
                                    isDarkMode 
                                      ? "text-blue-300" 
                                      : "text-blue-700"
                                  } transition-colors duration-300`}>
                                    {area.text}
                                  </span>
                                </div>
                                <motion.div
                                  className={`absolute bottom-0 left-0 right-0 h-[1px] ${
                                    isDarkMode 
                                      ? "bg-gradient-to-r from-transparent via-blue-700 to-transparent" 
                                      : "bg-gradient-to-r from-transparent via-blue-200 to-transparent"
                                  }`}
                                  initial={{ scaleX: 0, opacity: 0 }}
                                  whileHover={{ scaleX: 1, opacity: 1 }}
                                  transition={{ duration: 0.3 }}
                                />
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                        {showAreasArrow && (
                          <div className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none flex items-end justify-center pb-2 ${
                            isDarkMode 
                              ? "bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" 
                              : "bg-gradient-to-t from-white via-white/80 to-transparent"
                          } gradient-fade`}>
                            <motion.div
                              animate={{ y: [0, 4, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                              className={isDarkMode ? "text-blue-400" : "text-blue-600"}
                            >
                              ▼
                            </motion.div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('about')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div className="relative">
                  <Link href="/about" className="hover:text-blue-600 transition-colors flex items-center gap-1">
                    קצת עלינו
                    <motion.span
                      animate={activeDropdown === 'about' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      ▼
                    </motion.span>
                  </Link>
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <AnimatePresence>
                  {activeDropdown === 'about' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className={`dropdown-menu absolute top-full right-0 mt-2 py-2 ${
                        isDarkMode 
                          ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800 text-blue-100" 
                          : "bg-white border-gray-100 text-gray-800"
                      } rounded-xl shadow-xl border w-64 z-50`}
                    >
                      <div className="relative">
                        <div className="max-h-[440px] overflow-y-auto custom-scrollbar">
                          {aboutUsItems.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Link 
                                href={item.href}
                                className={`block px-5 py-3 transition-all duration-300 relative overflow-hidden group ${
                                  isDarkMode 
                                    ? "text-blue-100 hover:bg-blue-800/50" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                <motion.div
                                  className={`absolute inset-0 ${
                                    isDarkMode 
                                      ? "bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50" 
                                      : "bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50"
                                  } opacity-0 group-hover:opacity-100 transition-all duration-300`}
                                  initial={false}
                                  animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                />
                                <div className="relative flex items-center gap-3">
                                  <motion.div 
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isDarkMode 
                                        ? "bg-blue-400" 
                                        : "bg-blue-500"
                                    } opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300`}
                                  />
                                  <span className={`relative z-10 font-medium group-hover:${
                                    isDarkMode 
                                      ? "text-blue-300" 
                                      : "text-blue-700"
                                  } transition-colors duration-300`}>
                                    {item.text}
                                  </span>
                                </div>
                                <motion.div
                                  className={`absolute bottom-0 left-0 right-0 h-[1px] ${
                                    isDarkMode 
                                      ? "bg-gradient-to-r from-transparent via-blue-700 to-transparent" 
                                      : "bg-gradient-to-r from-transparent via-blue-200 to-transparent"
                                  }`}
                                  initial={{ scaleX: 0, opacity: 0 }}
                                  whileHover={{ scaleX: 1, opacity: 1 }}
                                  transition={{ duration: 0.3 }}
                                />
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                        <div className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none flex items-end justify-center pb-2 ${
                          isDarkMode 
                            ? "bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" 
                            : "bg-gradient-to-t from-white via-white/80 to-transparent"
                        } gradient-fade`}>
                          <motion.div
                            animate={{ y: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className={isDarkMode ? "text-blue-400" : "text-blue-600"}
                          >
                            ▼
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/blog" className="hover:text-blue-600 transition-colors">מאמרים</Link>
              <Link href="/gallery" className="hover:text-blue-600 transition-colors">אלבום הזהב</Link>
              <Link href="/pricing" className="hover:text-blue-600 transition-colors">כמה עולה?</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-transparent rounded-lg transition-colors"
            >
              <motion.div
                animate={isMobileMenuOpen ? { rotate: 45 } : { rotate: 0 }}
                className="w-6 h-0.5 bg-gray-600 mb-1.5"
              />
              <motion.div
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-0.5 bg-gray-600 mb-1.5"
              />
              <motion.div
                animate={isMobileMenuOpen ? { rotate: -45, marginTop: -8 } : { rotate: 0, marginTop: 0 }}
                className="w-6 h-0.5 bg-gray-600"
              />
            </button>
            <Link 
              href="/hotdeals" 
              className="relative group hidden md:block"
            >
              <motion.span 
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-blue-100 to-blue-50 px-3 py-1 rounded-full text-blue-700 border border-blue-200 hover:border-blue-300 transition-all whitespace-nowrap inline-flex items-center gap-2"
              >
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ✨
                </motion.span>
                מבצעים והטבות
              </motion.span>
            </Link>
            <motion.div 
              className="hidden md:block"
              initial={{ opacity: 1, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col items-end">
                <motion.span 
                  className="text-sm text-gray-500"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  זמין 24/7 לקריאות חירום
                </motion.span>
                <motion.a
                  href={`tel:${phone.tel}`}
                  data-cta="header"
                  className="text-lg font-bold text-blue-600"
                  whileHover={{ scale: 1.05 }}
                >
                  {phone.display}
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute top-full right-0 left-0 ${
              isDarkMode 
                ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border-gray-800" 
                : "bg-white border-gray-100"
            } border-t shadow-xl max-h-[80vh] overflow-y-auto`}
          >
            <div className="container mx-auto py-4">
              <nav className="flex flex-col gap-4">
                <div className="relative">
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === 'leakDetection' ? null : 'leakDetection')}
                    className={`w-full px-4 py-2 rounded-lg transition-colors text-right flex items-center justify-between ${
                      isDarkMode 
                        ? "text-blue-100 hover:bg-blue-900/50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>איתור נזילות</span>
                    <motion.span
                      animate={activeDropdown === 'leakDetection' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'leakDetection' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-lg mt-1 overflow-hidden ${
                          isDarkMode 
                            ? "bg-blue-900/30 backdrop-blur-sm" 
                            : "bg-gray-50"
                        }`}
                      >
                        {leakDetectionItems.map((item, index) => (
                          <div key={index}>
                            {item.hasNestedMenu ? (
                              <>
                                <button 
                                  onClick={() => setActiveNestedDropdown(item.nestedKey === activeNestedDropdown ? null : item.nestedKey)}
                                  className={`w-full block px-8 py-2 transition-colors text-right flex items-center justify-between ${
                                    isDarkMode 
                                      ? "text-blue-100 hover:bg-blue-800/50" 
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  <span>{item.text}</span>
                                  <motion.span
                                    animate={activeNestedDropdown === item.nestedKey ? { rotate: 180 } : { rotate: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                                  >
                                    ▼
                                  </motion.span>
                                </button>
                                <AnimatePresence>
                                  {activeNestedDropdown === item.nestedKey && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      className={`overflow-hidden ${
                                        isDarkMode 
                                          ? "bg-blue-900/30" 
                                          : "bg-gray-50"
                                      }`}
                                    >
                                      {serviceAreas.map((area, areaIndex) => (
                                        <Link
                                          key={areaIndex}
                                          href={area.href}
                                          className={`block px-12 py-2 transition-colors ${
                                            isDarkMode 
                                              ? "text-blue-100 hover:bg-blue-800/50" 
                                              : "text-gray-600 hover:bg-gray-200"
                                          }`}
                                        >
                                          {area.text}
                                        </Link>
                                      ))}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </>
                            ) : (
                              <Link
                                href={item.href}
                                className={`block px-8 py-2 transition-colors ${
                                  isDarkMode 
                                    ? "text-blue-100 hover:bg-blue-800/50" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                {item.text}
                              </Link>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === 'centralArea' ? null : 'centralArea')}
                    className={`w-full px-4 py-2 rounded-lg transition-colors text-right flex items-center justify-between ${
                      isDarkMode 
                        ? "text-blue-100 hover:bg-blue-900/50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>איתור נזילות במרכז</span>
                    <motion.span
                      animate={activeDropdown === 'centralArea' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'centralArea' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-lg mt-1 overflow-hidden ${
                          isDarkMode 
                            ? "bg-blue-900/30 backdrop-blur-sm" 
                            : "bg-gray-50"
                        }`}
                      >
                        {centralAreaCities.map((city, index) => (
                          <Link
                            key={index}
                            href={city.href}
                            className={`block px-8 py-2 transition-colors ${
                              isDarkMode 
                                ? "text-blue-100 hover:bg-blue-800/50" 
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                          >
                            {city.text}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                    className={`w-full px-4 py-2 rounded-lg transition-colors text-right flex items-center justify-between ${
                      isDarkMode 
                        ? "text-blue-100 hover:bg-blue-900/50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>אינסטלציה</span>
                    <motion.span
                      animate={activeDropdown === 'services' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'services' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-lg mt-1 overflow-hidden ${
                          isDarkMode 
                            ? "bg-blue-900/30 backdrop-blur-sm" 
                            : "bg-gray-50"
                        }`}
                      >
                        {plumbingServices.map((service, index) => (
                          <div key={index}>
                            {service.isDropdownToggle ? (
                              <button 
                                onClick={() => setActiveProblemsDropdown(!activeProblemsDropdown)}
                                className={`w-full block px-8 py-2 transition-colors text-right flex items-center justify-between ${
                                  isDarkMode 
                                    ? "text-blue-100 hover:bg-blue-800/50" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                <span>{service.text}</span>
                                <motion.span
                                  animate={activeProblemsDropdown ? { rotate: 180 } : { rotate: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                                >
                                  ▼
                                </motion.span>
                              </button>
                            ) : service.hasNestedMenu ? (
                              <>
                                <button 
                                  onClick={() => setActiveNestedDropdown(service.nestedKey === activeNestedDropdown ? null : service.nestedKey)}
                                  className={`w-full block px-8 py-2 transition-colors text-right flex items-center justify-between ${
                                    isDarkMode 
                                      ? "text-blue-100 hover:bg-blue-800/50" 
                                      : "text-gray-600 hover:bg-gray-100"
                                  }`}
                                >
                                  <span>{service.text}</span>
                                  <motion.span
                                    animate={activeNestedDropdown === service.nestedKey ? { rotate: 180 } : { rotate: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                                  >
                                    ▼
                                  </motion.span>
                                </button>
                                {activeNestedDropdown === service.nestedKey && (
                                  <div className={`${
                                    isDarkMode 
                                      ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900" 
                                      : "bg-white"
                                  }`}>
                                    {blockageServices.map((blockage, blockageIndex) => (
                                      <Link
                                        key={blockageIndex}
                                        href={blockage.href || '#'}
                                        className={`block px-12 py-2 transition-colors ${
                                          isDarkMode 
                                            ? "text-blue-100 hover:bg-blue-800/50" 
                                            : "text-gray-600 hover:bg-gray-100"
                                        }`}
                                      >
                                        {blockage.text}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </>
                            ) : (
                              <Link
                                href={service.href || '#'}
                                className={`block px-8 py-2 transition-colors ${
                                  isDarkMode 
                                    ? "text-blue-100 hover:bg-blue-800/50" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                              >
                                {service.text}
                              </Link>
                            )}
                            {service.isDropdownToggle && activeProblemsDropdown && (
                              <div className={`${
                                isDarkMode 
                                  ? "bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900" 
                                  : "bg-white"
                              }`}>
                                {plumbingProblems.map((problem, problemIndex) => (
                                  <Link
                                    key={problemIndex}
                                    href={problem.href || '#'}
                                    className={`block px-12 py-2 transition-colors ${
                                      isDarkMode 
                                        ? "text-blue-100 hover:bg-blue-800/50" 
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                  >
                                    {problem.text}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === 'waterHeaters' ? null : 'waterHeaters')}
                    className={`w-full px-4 py-2 rounded-lg transition-colors text-right flex items-center justify-between ${
                      isDarkMode 
                        ? "text-blue-100 hover:bg-blue-900/50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>דודי שמש</span>
                    <motion.span
                      animate={activeDropdown === 'waterHeaters' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'waterHeaters' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-lg mt-1 overflow-hidden ${
                          isDarkMode 
                            ? "bg-blue-900/30 backdrop-blur-sm" 
                            : "bg-gray-50"
                        }`}
                      >
                        {waterHeaterServices.map((service, index) => (
                          <Link
                            key={index}
                            href={service.href}
                            className={`block px-8 py-2 transition-colors ${
                              isDarkMode 
                                ? "text-blue-100 hover:bg-blue-800/50" 
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                          >
                            {service.text}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === 'plumberAreas' ? null : 'plumberAreas')}
                    className={`w-full px-4 py-2 rounded-lg transition-colors text-right flex items-center justify-between ${
                      isDarkMode 
                        ? "text-blue-100 hover:bg-blue-900/50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>איזורי שירות</span>
                    <motion.span
                      animate={activeDropdown === 'plumberAreas' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'plumberAreas' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-lg mt-1 overflow-hidden ${
                          isDarkMode 
                            ? "bg-blue-900/30 backdrop-blur-sm" 
                            : "bg-gray-50"
                        }`}
                      >
                        {plumberAreas.map((area, index) => (
                          <Link
                            key={index}
                            href={area.href}
                            className={`block px-8 py-2 transition-colors ${
                              isDarkMode 
                                ? "text-blue-100 hover:bg-blue-800/50" 
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                          >
                            {area.text}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setActiveDropdown(activeDropdown === 'about' ? null : 'about')}
                    className={`w-full px-4 py-2 rounded-lg transition-colors text-right flex items-center justify-between ${
                      isDarkMode 
                        ? "text-blue-100 hover:bg-blue-900/50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span>קצת עלינו</span>
                    <motion.span
                      animate={activeDropdown === 'about' ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                      className={isDarkMode ? "text-blue-400" : "text-gray-400"}
                    >
                      ▼
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'about' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-lg mt-1 overflow-hidden ${
                          isDarkMode 
                            ? "bg-blue-900/30 backdrop-blur-sm" 
                            : "bg-gray-50"
                        }`}
                      >
                        {aboutUsItems.map((item, index) => (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-8 py-2 transition-colors ${
                              isDarkMode 
                                ? "text-blue-100 hover:bg-blue-800/50" 
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                          >
                            {item.text}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/blog" className={`px-4 py-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? "text-blue-100 hover:bg-blue-900/50" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}>
                  מאמרים
                </Link>
                <Link href="/gallery" className={`px-4 py-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? "text-blue-100 hover:bg-blue-900/50" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}>
                  אלבום הזהב
                </Link>
                <Link href="/pricing" className={`px-4 py-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? "text-blue-100 hover:bg-blue-900/50" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}>
                  כמה עולה?
                </Link>
                <Link href="/hotdeals" className={`px-4 py-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? "text-blue-100 hover:bg-blue-900/50" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}>
                  מבצעים והטבות
                </Link>
                <div className="px-4 py-2 border-t border-gray-100 mt-2">
                  <div className="text-sm text-gray-500">זמין 24/7 לקריאות חירום</div>
                  <a href="tel:+972524516082" className="text-lg font-bold text-blue-600">
                    052-4516082
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
  