"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "../components/Footer";
import { FaMapMarkerAlt, FaWrench, FaSun, FaSearch, FaInfoCircle, FaBook, FaUserTie, FaExclamationTriangle } from "react-icons/fa";
import { GiWaterDrop } from "react-icons/gi";

export default function SitemapPage() {
  const sections = [
    { id: "north", title: "איתור נזילות בצפון", icon: FaMapMarkerAlt, count: 15 },
    { id: "center", title: "איתור נזילות במרכז", icon: FaMapMarkerAlt, count: 15 },
    { id: "plumbing", title: "שירותי אינסטלציה", icon: FaWrench, count: 20 },
    { id: "heaters", title: "דודי שמש וחשמל", icon: FaSun, count: 14 },
    { id: "detection", title: "שירותי איתור נזילות", icon: GiWaterDrop, count: 20 },
    { id: "areas", title: "אזורי שירות אינסטלטור", icon: FaMapMarkerAlt, count: 14 },
    { id: "professional", title: "אינסטלטור מקצועי", icon: FaUserTie, count: 8 },
    { id: "problems", title: "בעיות אינסטלציה", icon: FaExclamationTriangle, count: 9 },
    { id: "articles", title: "מאמרים מקצועיים", icon: FaBook, count: 21 },
    { id: "info", title: "מידע נוסף", icon: FaInfoCircle, count: 12 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="absolute top-8 right-8">
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
            className="flex items-center gap-2 px-4 py-2 text-gray-300 rounded-lg border border-white/10 transition-all duration-300 hover:text-blue-400"
            aria-label="חזרה לדף הבית"
          >
            <span>חזרה לדף הבית</span>
            <span className="text-lg">←</span>
          </motion.button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 p-8"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 1, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold text-blue-400 mb-4"
            >
              מפת האתר
            </motion.h1>
            <motion.p
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400"
            >
              כל העמודים והשירותים באתר במקום אחד
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12 p-6 bg-blue-900/20 rounded-xl border border-white/5"
          >
            <h2 className="text-xl font-semibold text-blue-400 mb-4 text-center">
              ניווט מהיר
              <span className="text-sm text-gray-400 mr-2">
                (סה"כ {sections.reduce((acc, section) => acc + section.count, 0)} דפים)
              </span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
                  className="flex items-center gap-2 px-4 py-2 text-gray-300 rounded-lg border border-white/10 transition-all duration-300 hover:text-blue-400"
                  aria-label={`עבור לסעיף ${section.title}`}
                >
                  <section.icon className="text-blue-400" />
                  <span>{section.title}</span>
                  <span className="text-sm text-blue-400">({section.count})</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 text-gray-300">
            <motion.div
              id="north"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaMapMarkerAlt />
                <span>איתור נזילות בצפון</span>
                <span className="text-sm">({sections[0].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת ערים בצפון">
                <li><Link href="/leak-detection/service-areas/haifa" className="hover:text-blue-400 transition-colors">איתור נזילות בחיפה</Link></li>
                <li><Link href="/leak-detection/service-areas/krayot" className="hover:text-blue-400 transition-colors">איתור נזילות בקריות</Link></li>
                <li><Link href="/leak-detection/service-areas/nahariya" className="hover:text-blue-400 transition-colors">איתור נזילות בנהריה</Link></li>
                <li><Link href="/leak-detection/service-areas/akko" className="hover:text-blue-400 transition-colors">איתור נזילות בעכו</Link></li>
                <li><Link href="/leak-detection/service-areas/yokneam" className="hover:text-blue-400 transition-colors">איתור נזילות ביקנעם</Link></li>
                <li><Link href="/leak-detection/service-areas/nesher" className="hover:text-blue-400 transition-colors">איתור נזילות בנשר</Link></li>
                <li><Link href="/leak-detection/service-areas/tirat-carmel" className="hover:text-blue-400 transition-colors">איתור נזילות בטירת כרמל</Link></li>
                <li><Link href="/leak-detection/service-areas/karmiel" className="hover:text-blue-400 transition-colors">איתור נזילות בכרמיאל</Link></li>
                <li><Link href="/leak-detection/service-areas/maalot" className="hover:text-blue-400 transition-colors">איתור נזילות במעלות</Link></li>
                <li><Link href="/leak-detection/service-areas/shlomi" className="hover:text-blue-400 transition-colors">איתור נזילות בשלומי</Link></li>
                <li><Link href="/leak-detection/service-areas/nof-hagalil" className="hover:text-blue-400 transition-colors">איתור נזילות בנוף הגליל</Link></li>
                <li><Link href="/leak-detection/service-areas/ramat-yishai" className="hover:text-blue-400 transition-colors">איתור נזילות ברמת ישי</Link></li>
                <li><Link href="/leak-detection/service-areas/atlit" className="hover:text-blue-400 transition-colors">איתור נזילות בעתלית</Link></li>
                <li><Link href="/leak-detection/service-areas/kfar-vradim" className="hover:text-blue-400 transition-colors">איתור נזילות בכפר ורדים</Link></li>
                <li><Link href="/leak-detection/service-areas/tiberias" className="hover:text-blue-400 transition-colors">איתור נזילות בטבריה</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="center"
              initial={{ opacity: 1, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaMapMarkerAlt />
                <span>איתור נזילות במרכז</span>
                <span className="text-sm">({sections[1].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת ערים במרכז">
                <li><Link href="/leak-detection/service-areas/netanya" className="hover:text-blue-400 transition-colors">איתור נזילות בנתניה</Link></li>
                <li><Link href="/leak-detection/service-areas/hadera" className="hover:text-blue-400 transition-colors">איתור נזילות בחדרה</Link></li>
                <li><Link href="/leak-detection/service-areas/caesarea" className="hover:text-blue-400 transition-colors">איתור נזילות בקיסריה</Link></li>
                <li><Link href="/leak-detection/service-areas/or-akiva" className="hover:text-blue-400 transition-colors">איתור נזילות באור עקיבא</Link></li>
                <li><Link href="/leak-detection/service-areas/binyamina" className="hover:text-blue-400 transition-colors">איתור נזילות בבנימינה</Link></li>
                <li><Link href="/leak-detection/service-areas/herzliya" className="hover:text-blue-400 transition-colors">איתור נזילות בהרצליה</Link></li>
                <li><Link href="/leak-detection/service-areas/tel-aviv" className="hover:text-blue-400 transition-colors">איתור נזילות בתל אביב</Link></li>
                <li><Link href="/leak-detection/service-areas/bat-yam" className="hover:text-blue-400 transition-colors">איתור נזילות בבת ים</Link></li>
                <li><Link href="/leak-detection/service-areas/holon" className="hover:text-blue-400 transition-colors">איתור נזילות בחולון</Link></li>
                <li><Link href="/leak-detection/service-areas/ramat-gan" className="hover:text-blue-400 transition-colors">איתור נזילות ברמת גן</Link></li>
                <li><Link href="/leak-detection/service-areas/givatayim" className="hover:text-blue-400 transition-colors">איתור נזילות בגבעתיים</Link></li>
                <li><Link href="/leak-detection/service-areas/bnei-brak" className="hover:text-blue-400 transition-colors">איתור נזילות בבני ברק</Link></li>
                <li><Link href="/leak-detection/service-areas/hod-hasharon" className="hover:text-blue-400 transition-colors">איתור נזילות בהוד השרון</Link></li>
                <li><Link href="/leak-detection/service-areas/kfar-saba" className="hover:text-blue-400 transition-colors">איתור נזילות בכפר סבא</Link></li>
                <li><Link href="/leak-detection/service-areas/raanana" className="hover:text-blue-400 transition-colors">איתור נזילות ברעננה</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="plumbing"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaWrench />
                <span>שירותי אינסטלציה</span>
                <span className="text-sm">({sections[2].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת שירותי אינסטלציה">
                <li><Link href="/plumbing/water-pipes" className="hover:text-blue-400 transition-colors">תיקון/חידוש צנרת מים</Link></li>
                <li><Link href="/plumbing/sewage-pipes" className="hover:text-blue-400 transition-colors">תיקון/חידוש צנרת ביוב</Link></li>
                <li><Link href="/plumbing/bathroom" className="hover:text-blue-400 transition-colors">שיפוץ חדר מקלחת</Link></li>
                <li><Link href="/plumbing/water-pressure" className="hover:text-blue-400 transition-colors">הגברת לחץ מים</Link></li>
                <li><Link href="/plumbing/interputz" className="hover:text-blue-400 transition-colors">התקנת אינטרפוץ</Link></li>
                <li><Link href="/plumbing/faucets" className="hover:text-blue-400 transition-colors">החלפת ברזים</Link></li>
                <li><Link href="/plumbing/sp-pipes" className="hover:text-blue-400 transition-colors">החלפת צנרת SP</Link></li>
                <li><Link href="/plumbing/toilet" className="hover:text-blue-400 transition-colors">התקנת אסלה</Link></li>
                <li><Link href="/plumbing/water-filter" className="hover:text-blue-400 transition-colors">התקנת סנן מים</Link></li>
                <li><Link href="/plumbing/water-manifold" className="hover:text-blue-400 transition-colors">חנוכיית מים</Link></li>
                <li><Link href="/plumbing/concealed-tank" className="hover:text-blue-400 transition-colors">תיקון ניאגרה סמויה</Link></li>
                <li><Link href="/plumbing/roof-sealing" className="hover:text-blue-400 transition-colors">איטום גגות/מרפסות</Link></li>
                <li><Link href="/plumbing/blockages/bath" className="hover:text-blue-400 transition-colors">פתיחת סתימה באמבטיה</Link></li>
                <li><Link href="/plumbing/blockages/toilet" className="hover:text-blue-400 transition-colors">פתיחת סתימה בשירותים</Link></li>
                <li><Link href="/plumbing/blockages/sink" className="hover:text-blue-400 transition-colors">פתיחת סתימה בכיור</Link></li>
                <li><Link href="/plumbing/blockages/sewage" className="hover:text-blue-400 transition-colors">פתיחת סתימה בביוב</Link></li>
                <li><Link href="/plumbing/blockages/blockage-roots" className="hover:text-blue-400 transition-colors">פתיחת סתימת שורשים</Link></li>
                <li><Link href="/plumbing/blockages" className="hover:text-blue-400 transition-colors">פתיחת סתימות </Link></li>
                <li><Link href="/plumbing/blockages/shower" className="hover:text-blue-400 transition-colors">פתיחת סתימת במקלחת</Link></li>
                <li><Link href="/plumbing/areas" className="hover:text-blue-400 transition-colors">אזורי שירות</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="heaters"
              initial={{ opacity: 1, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaSun />
                <span>דודי שמש וחשמל</span>
                <span className="text-sm">({sections[3].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת שירותי דודי שמש וחשמל">
                <li><Link href="/water-heaters/solar" className="hover:text-blue-400 transition-colors">התקנת דוד שמש</Link></li>
                <li><Link href="/water-heaters/electric" className="hover:text-blue-400 transition-colors">התקנת דוד חשמל</Link></li>
                <li><Link href="/water-heaters/repair" className="hover:text-blue-400 transition-colors">תיקון דודים</Link></li>
                <li><Link href="/water-heaters/problems" className="hover:text-blue-400 transition-colors">בעיות דודי שמש</Link></li>
                <li><Link href="/water-heaters/smart-switch" className="hover:text-blue-400 transition-colors">מפסק חכם לדוד</Link></li>
                <li><Link href="/water-heaters/flange" className="hover:text-blue-400 transition-colors">החלפת פלאנץ</Link></li>
                <li><Link href="/water-heaters/heating-element" className="hover:text-blue-400 transition-colors">גוף חימום לדוד</Link></li>
                <li><Link href="/water-heaters/heat-accelerator" className="hover:text-blue-400 transition-colors">מאיץ חום לדוד</Link></li>
                <li><Link href="/water-heaters/pressure-release" className="hover:text-blue-400 transition-colors">פורק לחץ בדוד</Link></li>
                <li><Link href="/water-heaters/thermostat" className="hover:text-blue-400 transition-colors">טרמוסטט לדוד</Link></li>
                <li><Link href="/water-heaters/smart-solar" className="hover:text-blue-400 transition-colors">דוד שמש חכם</Link></li>
                <li><Link href="/water-heaters/timer" className="hover:text-blue-400 transition-colors">שעון לדוד חשמל</Link></li>
                <li><Link href="/water-heaters/quick-heater" className="hover:text-blue-400 transition-colors">חמם מהיר לדוד</Link></li>
                <li><Link href="/water-heaters/collector" className="hover:text-blue-400 transition-colors">קולט שמש</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="detection"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <GiWaterDrop />
                <span>שירותי איתור נזילות</span>
                <span className="text-sm">({sections[4].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת שירותי איתור נזילות">
                <li><Link href="/leak-detection/court-report" className="hover:text-blue-400 transition-colors">דו"ח בתי משפט</Link></li>
                <li><Link href="/leak-detection/thermal-camera" className="hover:text-blue-400 transition-colors">איתור נזילות במצלמה טרמית</Link></li>
                <li><Link href="/leak-detection/fiber-optic" className="hover:text-blue-400 transition-colors">איתור נזילות סיב אופטי</Link></li>
                <li><Link href="/leak-detection/gas" className="hover:text-blue-400 transition-colors">איתור נזילות בגז</Link></li>
                <li><Link href="/leak-detection/non-destructive" className="hover:text-blue-400 transition-colors">איתור נזילות ללא הרס</Link></li>
                <li><Link href="/leak-detection/moisture" className="hover:text-blue-400 transition-colors">איתור רטיבות</Link></li>
                <li><Link href="/leak-detection/thermographic" className="hover:text-blue-400 transition-colors">סקירה טרמוגרפית</Link></li>
                <li><Link href="/leak-detection/under-floor" className="hover:text-blue-400 transition-colors">ייבוש תת ריצפתי</Link></li>
                <li><Link href="/leak-detection/water-pipes" className="hover:text-blue-400 transition-colors">איתור נזילות בצנרת מים</Link></li>
                <li><Link href="/leak-detection/yard" className="hover:text-blue-400 transition-colors">איתור נזילות בחצר</Link></li>
                <li><Link href="/leak-detection/pipe-route" className="hover:text-blue-400 transition-colors">איתור תוואי צנרות</Link></li>
                <li><Link href="/leak-detection/sealing" className="hover:text-blue-400 transition-colors">איתור נזילות איטום</Link></li>
                <li><Link href="/leak-detection/rain" className="hover:text-blue-400 transition-colors">איתור חדירת מי גשמים</Link></li>
                <li><Link href="/leak-detection/pre-purchase" className="hover:text-blue-400 transition-colors">בדיקת צנרת לפני קנייה</Link></li>
                <li><Link href="/leak-detection/sealing-leak" className="hover:text-blue-400 transition-colors">איתור נזילות באיטום</Link></li>
                <li><Link href="/leak-detection/sewer-inspection" className="hover:text-blue-400 transition-colors">צילום וידאו לביוב</Link></li>
                <li><Link href="/leak-detection/wall-leaks" className="hover:text-blue-400 transition-colors">איתור נזילות בקירות</Link></li>
                <li><Link href="/leak-detection/liquidity-certified" className="hover:text-blue-400 transition-colors">מאתר נזילות מוסמך</Link></li>
                <li><Link href="/leak-detection/hidden-leak" className="hover:text-blue-400 transition-colors">איתור נזילה סמויה</Link></li>
                <li><Link href="/leak-detection/floor-leak" className="hover:text-blue-400 transition-colors">איתור נזילות מתחת לריצוף</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="areas"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaMapMarkerAlt />
                <span>אזורי שירות אינסטלטור</span>
                <span className="text-sm">({sections[5].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת אזורי שירות">
                <li><Link href="/plumbing/areas/haifa" className="hover:text-blue-400 transition-colors">אינסטלטור בחיפה</Link></li>
                <li><Link href="/plumbing/areas/krayot" className="hover:text-blue-400 transition-colors">אינסטלטור בקריות</Link></li>
                <li><Link href="/plumbing/areas/nahariya" className="hover:text-blue-400 transition-colors">אינסטלטור בנהריה</Link></li>
                <li><Link href="/plumbing/areas/akko" className="hover:text-blue-400 transition-colors">אינסטלטור בעכו</Link></li>
                <li><Link href="/plumbing/areas/yokneam" className="hover:text-blue-400 transition-colors">אינסטלטור ביוקנעם</Link></li>
                <li><Link href="/plumbing/areas/nesher" className="hover:text-blue-400 transition-colors">אינסטלטור בנשר</Link></li>
                <li><Link href="/plumbing/areas/tivon" className="hover:text-blue-400 transition-colors">אינסטלטור בטבעון</Link></li>
                <li><Link href="/plumbing/areas/ramat-yishai" className="hover:text-blue-400 transition-colors">אינסטלטור ברמת ישי</Link></li>
                <li><Link href="/plumbing/areas/karmiel" className="hover:text-blue-400 transition-colors">אינסטלטור בכרמיאל</Link></li>
                <li><Link href="/plumbing/areas/tirat-carmel" className="hover:text-blue-400 transition-colors">אינסטלטור בטירת הכרמל</Link></li>
                <li><Link href="/plumbing/areas/maalot" className="hover:text-blue-400 transition-colors">אינסטלטור במעלות</Link></li>
                <li><Link href="/plumbing/areas/shlomi" className="hover:text-blue-400 transition-colors">אינסטלטור בשלומי</Link></li>
                <li><Link href="/plumbing/areas/nof-hagalil" className="hover:text-blue-400 transition-colors">אינסטלטור בנוף הגליל</Link></li>
                <li><Link href="/plumbing/areas/atlit" className="hover:text-blue-400 transition-colors">אינסטלטור בעתלית</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="professional"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaUserTie />
                <span>אינסטלטור מקצועי</span>
                <span className="text-sm">({sections[6].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת שירותי אינסטלטור מקצועי">
                <li><Link href="/about/recommended" className="hover:text-blue-400 transition-colors">אינסטלטור מומלץ</Link></li>
                <li><Link href="/about/emergency" className="hover:text-blue-400 transition-colors">אינסטלטור חירום</Link></li>
                <li><Link href="/about/24hours" className="hover:text-blue-400 transition-colors">אינסטלטור 24 שעות</Link></li>
                <li><Link href="/about/expert" className="hover:text-blue-400 transition-colors">אינסטלטור מומחה</Link></li>
                <li><Link href="/about/professionals" className="hover:text-blue-400 transition-colors">אינסטלטור המקצוענים</Link></li>
                <li><Link href="/about/certified" className="hover:text-blue-400 transition-colors">אינסטלטור מוסמך</Link></li>
                <li><Link href="/about/plumbing-consultant" className="hover:text-blue-400 transition-colors">יועץ אינסטלציה</Link></li>
                <li><Link href="/about/trusted" className="hover:text-blue-400 transition-colors">אינסטלטור יצאת צדיק</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="problems"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaExclamationTriangle />
                <span>בעיות אינסטלציה</span>
                <span className="text-sm">({sections[7].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת בעיות אינסטלציה">
                <li><Link href="/plumbing/plumbing-problems/low-water-pressure" className="hover:text-blue-400 transition-colors">לחץ מים נמוך</Link></li>
                <li><Link href="/plumbing/plumbing-problems/dripping-faucet" className="hover:text-blue-400 transition-colors">ברז מטפטף</Link></li>
                <li><Link href="/plumbing/plumbing-problems/toilet-smell" className="hover:text-blue-400 transition-colors">ריח רע בשירותים</Link></li>
                <li><Link href="/plumbing/plumbing-problems/sink-smell" className="hover:text-blue-400 transition-colors">ריח רע בכיור</Link></li>
                <li><Link href="/plumbing/plumbing-problems/high-water-bill" className="hover:text-blue-400 transition-colors">חשבון מים גבוהה</Link></li>
                <li><Link href="/plumbing/plumbing-problems/shower-sewage-smell" className="hover:text-blue-400 transition-colors">ריח של ביוב במקלחת</Link></li>
                <li><Link href="/plumbing/plumbing-problems/faucet-leak" className="hover:text-blue-400 transition-colors">נזילה בברז</Link></li>
                <li><Link href="/plumbing/plumbing-problems/siphon-leak" className="hover:text-blue-400 transition-colors">נזילה בסיפון</Link></li>
                <li><Link href="/plumbing/plumbing-problems/pipe-burst" className="hover:text-blue-400 transition-colors">פיצוץ צינור</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="articles"
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaBook />
                <span>מאמרים מקצועיים</span>
                <span className="text-sm">({sections[8].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת מאמרים מקצועיים">
                <li><Link href="/blog/plumbing/fix-leaking-faucet" className="hover:text-blue-400 transition-colors">תיקון ברז דולף</Link></li>
                <li><Link href="/blog/plumbing/no-water-at-home" className="hover:text-blue-400 transition-colors">אין מים בבית</Link></li>
                <li><Link href="/blog/plumbing/old-pipes-replacement" className="hover:text-blue-400 transition-colors">החלפת צנרת ישנה</Link></li>
                <li><Link href="/blog/plumbing/low-water-pressure" className="hover:text-blue-400 transition-colors">לחץ מים נמוך</Link></li>
                <li><Link href="/blog/plumbing/hidden-toilet-leaks" className="hover:text-blue-400 transition-colors">נזילה סמויה בניאגרה</Link></li>
                <li><Link href="/blog/leak-detection/hidden-leaks" className="hover:text-blue-400 transition-colors">איתור נזילות נסתרות</Link></li>
                <li><Link href="/blog/leak-detection/wall-leaks" className="hover:text-blue-400 transition-colors">איתור נזילות בקירות</Link></li>
                <li><Link href="/blog/leak-detection/water-pipe-detection" className="hover:text-blue-400 transition-colors">איתור נזילות בצנרת</Link></li>
                <li><Link href="/blog/leak-detection/thermal-camera-leak-detection" className="hover:text-blue-400 transition-colors">איתור במצלמה תרמית</Link></li>
                <li><Link href="/blog/leak-detection/under-floor-moisture" className="hover:text-blue-400 transition-colors">רטיבות תחת הריצוף</Link></li>
                <li><Link href="/blog/leak-detection/gas-leak-detection" className="hover:text-blue-400 transition-colors">איתור נזילה מים בגז</Link></li>
                <li><Link href="/blog/leak-detection/water-bill-jump" className="hover:text-blue-400 transition-colors">חשבון מים מנופח</Link></li>
                <li><Link href="/blog/renovations/bathroom-renovation-haifa" className="hover:text-blue-400 transition-colors">שיפוץ חדר אמבטיה בחיפה</Link></li>
                <li><Link href="/blog/renovations/complete-apartment-renovation" className="hover:text-blue-400 transition-colors">שיפוץ דירה מלא</Link></li>
                <li><Link href="/blog/renovations/balcony-waterproofing" className="hover:text-blue-400 transition-colors">איטום מרפסות</Link></li>
                <li><Link href="/blog/housekeeping/water-systems-maintenance" className="hover:text-blue-400 transition-colors">תחזוקת מערכות מים</Link></li>
                <li><Link href="/blog/housekeeping/home-systems-maintenance" className="hover:text-blue-400 transition-colors">תחזוקת מערכות הבית</Link></li>
                <li><Link href="/blog/housekeeping/wall-mounted-toilet-maintenance" className="hover:text-blue-400 transition-colors">תחזוקת אסלה תלויה</Link></li>
                <li><Link href="/blog/tips/water-saving-tips" className="hover:text-blue-400 transition-colors">טיפים לחיסכון במים</Link></li>
                <li><Link href="/blog/tips/ac-maintenance-tips" className="hover:text-blue-400 transition-colors">טיפים לתחזוקת מזגן</Link></li>
                <li><Link href="/blog/tips/caustic-soda-dangers" className="hover:text-blue-400 transition-colors">סכנות בשימוש בסודה קאוסטית</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="info"
              initial={{ opacity: 1, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaInfoCircle />
                <span>מידע נוסף</span>
                <span className="text-sm">({sections[9].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת דפי מידע נוסף">
                <li><Link href="/about" className="hover:text-blue-400 transition-colors">קצת עלינו</Link></li>
                <li><Link href="/blog" className="hover:text-blue-400 transition-colors">בלוג</Link></li>
                <li><Link href="/gallery" className="hover:text-blue-400 transition-colors">אלבום הזהב</Link></li>
                <li><Link href="/pricing" className="hover:text-blue-400 transition-colors">כמה עולה?</Link></li>
                <li><Link href="/terms" className="hover:text-blue-400 transition-colors">תנאי שימוש</Link></li>
                <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">מדיניות פרטיות</Link></li>
                <li><Link href="/accessibility" className="hover:text-blue-400 transition-colors">הצהרת נגישות</Link></li>
                <li><Link href="/hotdeals" className="hover:text-blue-400 transition-colors">מבצעים חמים</Link></li>
                <li><Link href="/plumbing" className="hover:text-blue-400 transition-colors">שירותי אינסטלציה</Link></li>
                <li><Link href="/leak-detection" className="hover:text-blue-400 transition-colors">איתור נזילות</Link></li>
                <li><Link href="/water-heaters" className="hover:text-blue-400 transition-colors">דודי שמש וחשמל</Link></li>
              </ul>
            </motion.div>
          </div>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-8 left-8 bg-blue-500/20 p-3 rounded-full border border-white/10 text-blue-400 hover:bg-blue-500/30 transition-all duration-300"
            aria-label="חזרה לראש העמוד"
          >
            ↑
          </motion.button>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
} 