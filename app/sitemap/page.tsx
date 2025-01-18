"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "../components/Footer";
import { FaMapMarkerAlt, FaWrench, FaSun, FaSearch, FaInfoCircle } from "react-icons/fa";
import { GiWaterDrop } from "react-icons/gi";

export default function SitemapPage() {
  const sections = [
    { id: "north", title: "איתור נזילות בצפון", icon: FaMapMarkerAlt, count: 13 },
    { id: "center", title: "איתור נזילות במרכז", icon: FaMapMarkerAlt, count: 15 },
    { id: "plumbing", title: "שירותי אינסטלציה", icon: FaWrench, count: 17 },
    { id: "heaters", title: "דודי שמש וחשמל", icon: FaSun, count: 13 },
    { id: "detection", title: "שירותי איתור נזילות", icon: GiWaterDrop, count: 15 },
    { id: "info", title: "מידע נוסף", icon: FaInfoCircle, count: 7 },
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 p-8"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold text-blue-400 mb-4"
            >
              מפת האתר
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400"
            >
              כל העמודים והשירותים באתר במקום אחד
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12 p-6 bg-blue-900/20 rounded-xl border border-white/5"
          >
            <h2 className="text-xl font-semibold text-blue-400 mb-4 text-center">ניווט מהיר</h2>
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
              initial={{ opacity: 0, x: -20 }}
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
                <li><Link href="/leak-detection/haifa" className="hover:text-blue-400 transition-colors">איתור נזילות בחיפה</Link></li>
                <li><Link href="/leak-detection/krayot" className="hover:text-blue-400 transition-colors">איתור נזילות בקריות</Link></li>
                <li><Link href="/leak-detection/nahariya" className="hover:text-blue-400 transition-colors">איתור נזילות בנהריה</Link></li>
                <li><Link href="/leak-detection/akko" className="hover:text-blue-400 transition-colors">איתור נזילות בעכו</Link></li>
                <li><Link href="/leak-detection/yokneam" className="hover:text-blue-400 transition-colors">איתור נזילות ביקנעם</Link></li>
                <li><Link href="/leak-detection/nesher" className="hover:text-blue-400 transition-colors">איתור נזילות בנשר</Link></li>
                <li><Link href="/leak-detection/tirat-carmel" className="hover:text-blue-400 transition-colors">איתור נזילות בטירת כרמל</Link></li>
                <li><Link href="/leak-detection/karmiel" className="hover:text-blue-400 transition-colors">איתור נזילות בכרמיאל</Link></li>
                <li><Link href="/leak-detection/maalot" className="hover:text-blue-400 transition-colors">איתור נזילות במעלות</Link></li>
                <li><Link href="/leak-detection/shlomi" className="hover:text-blue-400 transition-colors">איתור נזילות בשלומי</Link></li>
                <li><Link href="/leak-detection/nof-hagalil" className="hover:text-blue-400 transition-colors">איתור נזילות בנוף הגליל</Link></li>
                <li><Link href="/leak-detection/ramat-yishai" className="hover:text-blue-400 transition-colors">איתור נזילות ברמת ישי</Link></li>
                <li><Link href="/leak-detection/atlit" className="hover:text-blue-400 transition-colors">איתור נזילות בעתלית</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="center"
              initial={{ opacity: 0, x: 20 }}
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
                <li><Link href="/leak-detection/netanya" className="hover:text-blue-400 transition-colors">איתור נזילות בנתניה</Link></li>
                <li><Link href="/leak-detection/hadera" className="hover:text-blue-400 transition-colors">איתור נזילות בחדרה</Link></li>
                <li><Link href="/leak-detection/caesarea" className="hover:text-blue-400 transition-colors">איתור נזילות בקיסריה</Link></li>
                <li><Link href="/leak-detection/or-akiva" className="hover:text-blue-400 transition-colors">איתור נזילות באור עקיבא</Link></li>
                <li><Link href="/leak-detection/binyamina" className="hover:text-blue-400 transition-colors">איתור נזילות בבנימינה</Link></li>
                <li><Link href="/leak-detection/herzliya" className="hover:text-blue-400 transition-colors">איתור נזילות בהרצליה</Link></li>
                <li><Link href="/leak-detection/tel-aviv" className="hover:text-blue-400 transition-colors">איתור נזילות בתל אביב</Link></li>
                <li><Link href="/leak-detection/bat-yam" className="hover:text-blue-400 transition-colors">איתור נזילות בבת ים</Link></li>
                <li><Link href="/leak-detection/holon" className="hover:text-blue-400 transition-colors">איתור נזילות בחולון</Link></li>
                <li><Link href="/leak-detection/ramat-gan" className="hover:text-blue-400 transition-colors">איתור נזילות ברמת גן</Link></li>
                <li><Link href="/leak-detection/givatayim" className="hover:text-blue-400 transition-colors">איתור נזילות בגבעתיים</Link></li>
                <li><Link href="/leak-detection/bnei-brak" className="hover:text-blue-400 transition-colors">איתור נזילות בבני ברק</Link></li>
                <li><Link href="/leak-detection/hod-hasharon" className="hover:text-blue-400 transition-colors">איתור נזילות בהוד השרון</Link></li>
                <li><Link href="/leak-detection/kfar-saba" className="hover:text-blue-400 transition-colors">איתור נזילות בכפר סבא</Link></li>
                <li><Link href="/leak-detection/raanana" className="hover:text-blue-400 transition-colors">איתור נזילות ברעננה</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="plumbing"
              initial={{ opacity: 0, x: -20 }}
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
                <li><Link href="/plumbing/hidden-flush" className="hover:text-blue-400 transition-colors">תיקון ניאגרה סמויה</Link></li>
                <li><Link href="/plumbing/sealing" className="hover:text-blue-400 transition-colors">איטום גגות/מרפסות</Link></li>
                <li><Link href="/plumbing/bath-clog" className="hover:text-blue-400 transition-colors">פתיחת סתימה באמבטיה</Link></li>
                <li><Link href="/plumbing/toilet-clog" className="hover:text-blue-400 transition-colors">פתיחת סתימה בשירותים</Link></li>
                <li><Link href="/plumbing/sink-clog" className="hover:text-blue-400 transition-colors">פתיחת סתימה בכיור</Link></li>
                <li><Link href="/plumbing/sewage-clog" className="hover:text-blue-400 transition-colors">פתיחת סתימה בביוב</Link></li>
                <li><Link href="/plumbing/roots-clog" className="hover:text-blue-400 transition-colors">פתיחת סתימת שורשים</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="heaters"
              initial={{ opacity: 0, x: 20 }}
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
              initial={{ opacity: 0, x: -20 }}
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
                <li><Link href="/leak-detection/pricing" className="hover:text-blue-400 transition-colors">מחירון איתור נזילות</Link></li>
                <li><Link href="/leak-detection/thermographic" className="hover:text-blue-400 transition-colors">סקירה טרמוגרפית</Link></li>
                <li><Link href="/leak-detection/under-floor" className="hover:text-blue-400 transition-colors">ייבוש תת ריצפתי</Link></li>
                <li><Link href="/leak-detection/water-pipes" className="hover:text-blue-400 transition-colors">איתור נזילות בצנרת מים</Link></li>
                <li><Link href="/leak-detection/yard" className="hover:text-blue-400 transition-colors">איתור נזילות בחצר</Link></li>
                <li><Link href="/leak-detection/pipe-route" className="hover:text-blue-400 transition-colors">איתור תוואי צנרות</Link></li>
                <li><Link href="/leak-detection/sealing" className="hover:text-blue-400 transition-colors">איתור נזילות איטום</Link></li>
                <li><Link href="/leak-detection/rain" className="hover:text-blue-400 transition-colors">איתור חדירת מי גשמים</Link></li>
                <li><Link href="/leak-detection/pre-purchase" className="hover:text-blue-400 transition-colors">בדיקת צנרת לפני קנייה</Link></li>
              </ul>
            </motion.div>

            <motion.div
              id="info"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 flex items-center gap-2">
                <FaInfoCircle />
                <span>מידע נוסף</span>
                <span className="text-sm">({sections[5].count})</span>
              </h2>
              <ul className="space-y-2" role="list" aria-label="רשימת דפי מידע נוסף">
                <li><Link href="/about" className="hover:text-blue-400 transition-colors">קצת עלינו</Link></li>
                <li><Link href="/articles" className="hover:text-blue-400 transition-colors">מאמרים</Link></li>
                <li><Link href="/gallery" className="hover:text-blue-400 transition-colors">אלבום הזהב</Link></li>
                <li><Link href="/pricing" className="hover:text-blue-400 transition-colors">כמה עולה?</Link></li>
                <li><Link href="/terms" className="hover:text-blue-400 transition-colors">תנאי שימוש</Link></li>
                <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">מדיניות פרטיות</Link></li>
                <li><Link href="/accessibility" className="hover:text-blue-400 transition-colors">הצהרת נגישות</Link></li>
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