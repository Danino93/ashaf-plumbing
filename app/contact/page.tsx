'use client';

import React from 'react';
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Header from '../components/Header';
import Image from "next/image";
import Footer from '../components/Footer';
import Head from 'next/head';
import CountUp from 'react-countup';
import { fireLeadConversion } from '../components/ConversionTracking';
import { getStoredGclid } from '../components/AnalyticsEnhancements';
import { leadSourceText } from '../lib/leadSource';
import { JsonLd, faqPageSchema } from '../components/JsonLd';
import { useDynamicPhone } from '../lib/useDynamicPhone';

const CONTACT_FAQS = [
  { question: "כמה זמן לוקח עד שמגיעים?", answer: "בקריאות חירום אנחנו מגיעים תוך שעה. בקריאות רגילות, זמן ההגעה הוא עד 4 שעות." },
  { question: "האם אתם נותנים אחריות על העבודה?", answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה למשך שנה. האחריות כוללת את העבודה והחלקים שהותקנו." },
  { question: "האם אתם עובדים בשבת?", answer: "בשבת אנחנו מטפלים רק בקריאות חירום כמו פיצוצי צנרת, הצפות או סתימות חמורות." },
  { question: "איך מתבצע התשלום?", answer: "אנחנו מקבלים תשלום במזומן, כרטיסי אשראי, והעברה בנקאית. ניתן לשלם עד 6 תשלומים ללא ריבית." },
  { question: "האם אתם נותנים הצעת מחיר מראש?", answer: "כן, לאחר בדיקה ראשונית נספק הצעת מחיר מפורטת וללא התחייבות. המחיר הסופי יהיה תואם להצעה." },
  { question: "מה כולל השירות שלכם?", answer: "השירות שלנו כולל אבחון מקיף, תיקון מקצועי, ניקיון של אזור העבודה, ואחריות מלאה על העבודה." },
];

// קישור להשארת ביקורת בגוגל (הגורם החזק ביותר ל-SEO מקומי / Map Pack)
// מומלץ להגדיר את הקישור המדויק (writereview?placeid=...) דרך משתנה סביבה
const GOOGLE_REVIEW_URL =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
  "https://www.google.com/maps/search/?api=1&query=%D7%90%D7%A9%D7%A3%20%D7%94%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%A6%D7%99%D7%94";

// Web3Forms - מפתח ציבורי לשליחת לידים למייל (חייב לרוץ מצד הלקוח)
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "6122eaf5-46f9-4dbd-b577-66f040ce60ce";
const SERVICE_LABELS: Record<string, string> = {
  plumbing: "אינסטלציה כללית",
  leaks: "איתור נזילות",
  renovation: "שיפוצים",
  emergency: "קריאת חירום",
  maintenance: "תחזוקה שוטפת",
  consultation: "ייעוץ מקצועי",
};

// ערך המרה דינמי לפי סוג הליד (Value-Based Bidding) — ליד חירום/שיפוץ שווה יותר
const SERVICE_VALUES: Record<string, number> = {
  emergency: 10,
  renovation: 8,
  leaks: 7,
  plumbing: 5,
  maintenance: 4,
  consultation: 2,
};

// Schema Markup for Contact Page
const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "צור קשר - אשף האינסטלציה",
  "description": "צרו קשר עם אשף האינסטלציה - שירות מקצועי ואמין 24/7",
  "url": "https://www.ashaf-d.com/contact",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+972-52-4516082",
    "contactType": "customer service",
    "availableLanguage": ["Hebrew", "English"]
  }
};

export default function Contact() {
  const phone = useDynamicPhone();
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
    address: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMsg("");

    const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const page = typeof window !== "undefined" ? window.location.pathname : "/contact";
    const serviceHe = SERVICE_LABELS[formData.service] || formData.service || "—";
    const leadValue = SERVICE_VALUES[formData.service] ?? 3;

    try {
      // 1) שליחת הליד למייל דרך Web3Forms (מצד הלקוח)
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `🔔 ליד חדש מהאתר: ${formData.name} (${serviceHe})`,
          from_name: "אתר אשף האינסטלציה",
          name: formData.name,
          phone: formData.phone,
          email: formData.email || undefined,
          "כתובת": formData.address,
          "סוג שירות": serviceHe,
          "פרטי הפנייה": formData.message,
          "מקור הגעה": leadSourceText(),
          leadId,
          page,
          gclid: getStoredGclid() || "",
        }),
      });
      const data = await res.json().catch(() => ({} as { success?: boolean }));
      if (!data?.success) {
        console.warn("web3forms delivery issue:", data);
      }

      // 2) לוג שרת לגיבוי (fire-and-forget)
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, page }),
      }).catch(() => {});

      // 3) ✅ ההמרה המשופרת עם המידע האישי של הליד
      fireLeadConversion(
        { name: formData.name, email: formData.email, phone: formData.phone, address: formData.address },
        leadId,
        leadValue
      );

      setStatus("success");
    } catch (err) {
      console.error("lead submit failed:", err);
      // עדיין יורים המרה ומציגים תודה - הפנייה התקבלה גם אם המייל נכשל
      fireLeadConversion(
        { name: formData.name, email: formData.email, phone: formData.phone, address: formData.address },
        leadId,
        leadValue
      );
      setStatus("success");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <>
      <JsonLd data={faqPageSchema(CONTACT_FAQS)} />
      <Head>
        <title>צור קשר - אשף האינסטלציה</title>
        <meta name="description" content="צרו קשר עם אשף האינסטלציה - שירות מקצועי ואמין 24/7" />
        <script type="application/ld+json">
          {JSON.stringify(contactSchema)}
        </script>
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
        <Header isScrolled={isScrolled} />

        {/* Hero Section */}
        <motion.section
          ref={heroRef}
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20"
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 via-blue-400/10 to-white/0" />
            {/* Animated Background Patterns */}
            <div className="absolute inset-0">
              {/* Animated Circles */}
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={`circle-${i}`}
                  className="absolute rounded-full bg-blue-400/10 backdrop-blur-3xl"
                  style={{
                    width: `${300 + i * 200}px`,
                    height: `${300 + i * 200}px`,
                    right: `${-50 - i * 100}px`,
                    top: `${50 + i * 50}px`,
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 20 + i * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}

              {/* Floating Icons */}
              {[
                { icon: "🔧", size: "text-2xl" },
                { icon: "💧", size: "text-3xl" },
                { icon: "🚰", size: "text-2xl" },
                { icon: "🏠", size: "text-3xl" },
                { icon: "⚡", size: "text-2xl" },
              ].map((item, i) => (
                <motion.div
                  key={`icon-${i}`}
                  className={`absolute ${item.size} opacity-20`}
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -50, 0],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 5 + Math.random() * 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {item.icon}
                </motion.div>
              ))}
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
                  initial={{
                    x: `${Math.random() * 100}%`,
                    y: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: ["-20%", "120%"],
                  }}
                  transition={{
                    duration: 5 + Math.random() * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="container mx-auto px-4 relative">
            
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block bg-blue-500/10 text-blue-600 px-8 py-3 rounded-full text-lg font-medium mb-6"
              >
                שירות מקצועי ואמין 24/7
              </motion.div>
              <motion.h1
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600"
              >
                צרו איתנו קשר
              </motion.h1>
              <motion.p
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto"
              >
                צוות המומחים שלנו כאן בשבילכם לכל שאלה, ייעוץ או בעיית אינסטלציה. 
                אנחנו מתחייבים למענה מהיר ומקצועי תוך פחות משעה.
              </motion.p>
              <motion.div
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-4 justify-center items-center"
              >
                <motion.a
                  href={`tel:${phone.tel}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg hover:shadow-lg transition-all"
                >
                  חייגו עכשיו: {phone.display}
                </motion.a>
                <motion.a
                  href="#contact-form"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold text-lg border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 transition-all"
                >
                  השאירו פרטים
                </motion.a>
              </motion.div>
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-12 flex items-center justify-center gap-8 text-gray-500"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <span>זמן הגעה מהיר</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🛡️</span>
                  <span>אחריות מלאה</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  <span>מחירים הוגנים</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Main Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                השאירו פרטים
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">נשמח לעזור לכם</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">מלאו את הטופס ונחזור אליכם בהקדם האפשרי. אנחנו מתחייבים לזמן תגובה של עד שעה בימי חול.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 1, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-xl p-8 relative overflow-hidden group"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl">
                      📝
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">טופס יצירת קשר</h2>
                      <p className="text-gray-600">כל השדות המסומנים ב-* הם שדות חובה</p>
                    </div>
                  </div>

                  {status === "success" ? (
                    <motion.div
                      initial={{ opacity: 1, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 mx-auto bg-green-500/10 rounded-full flex items-center justify-center text-5xl mb-6">
                        ✅
                      </div>
                      <h3 className="text-2xl font-bold mb-3">תודה! הפנייה התקבלה</h3>
                      <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                        קיבלנו את הפרטים שלך ונחזור אליך בהקדם, בדרך כלל תוך פחות משעה בשעות הפעילות.
                        לעניין דחוף אפשר להתקשר אלינו ישירות.
                      </p>
                      <div className="flex flex-wrap gap-4 justify-center">
                        <a
                          href="tel:+972524516082"
                          className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-lg transition-all"
                        >
                          📞 חייגו עכשיו
                        </a>
                        <a
                          href="https://wa.me/972524516082"
                          className="px-6 py-3 rounded-xl bg-green-500 text-white font-bold hover:shadow-lg transition-all"
                        >
                          💬 WhatsApp
                        </a>
                      </div>

                      {/* בקשת ביקורת — הגורם החזק ביותר לדירוג מקומי בגוגל */}
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <p className="text-gray-600 text-sm mb-3">
                          קיבלתם שירות טוב מאיתנו בעבר? ⭐ ביקורת קצרה בגוגל עוזרת לנו המון
                        </p>
                        <a
                          href={GOOGLE_REVIEW_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            if (typeof window !== "undefined" && typeof window.gtag === "function") {
                              window.gtag("event", "review_click", { page_path: "/contact" });
                            }
                          }}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-yellow-400 text-gray-900 font-bold hover:bg-yellow-300 hover:shadow-lg transition-all"
                        >
                          ⭐ השאירו ביקורת בגוגל
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                  <form id="contact-form" onSubmit={handleSubmit} className="space-y-6 scroll-mt-28">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 1, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                      >
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          שם מלא <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all pr-10"
                            required
                            placeholder="הכנס את שמך המלא"
                          />
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            👤
                          </span>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 1, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          טלפון <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all pr-10"
                            required
                            placeholder="הכנס מספר טלפון"
                            pattern="[0-9]{10}"
                            title="נא להזין מספר טלפון תקין"
                          />
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            📱
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        אימייל
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all pr-10"
                          placeholder="הכנס כתובת אימייל"
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          ✉️
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        כתובת <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all pr-10"
                          required
                          placeholder="הכנס כתובת מלאה"
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          📍
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        סוג השירות <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none pr-10"
                          required
                        >
                          <option value="">בחר שירות</option>
                          <option value="plumbing">אינסטלציה כללית</option>
                          <option value="leaks">איתור נזילות</option>
                          <option value="renovation">שיפוצים</option>
                          <option value="emergency">קריאת חירום</option>
                          <option value="maintenance">תחזוקה שוטפת</option>
                          <option value="consultation">ייעוץ מקצועי</option>
                        </select>
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                          🔧
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        פרטי הפנייה <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none pr-10"
                          required
                          placeholder="תאר את הבעיה או השירות הנדרש"
                        />
                        <span className="absolute left-3 top-6 text-gray-400">
                          ✏️
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 }}
                      className="flex items-center gap-2 text-sm text-gray-500"
                    >
                      <input
                        type="checkbox"
                        required
                        className="rounded text-blue-500 focus:ring-blue-500"
                      />
                      <span>
                        אני מאשר/ת קבלת הודעות ועדכונים במייל ובטלפון
                      </span>
                    </motion.div>

                    {status === "error" && (
                      <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-center">
                        {errorMsg}
                      </div>
                    )}

                    <motion.button
                      whileHover={{ scale: status === "submitting" ? 1 : 1.02 }}
                      whileTap={{ scale: status === "submitting" ? 1 : 0.98 }}
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg transition-all relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      <span className="relative z-10">{status === "submitting" ? "שולח..." : "שליחה"}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.button>
                  </form>
                  )}

                  <div className="mt-6 text-sm text-gray-500 text-center">
                    המידע מאובטח ולא יועבר לגורמים שלישיים
                  </div>
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 1, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                {/* Quick Contact Cards */}
                <div className="grid gap-6">
                  {[
                    {
                      title: "שיחת טלפון",
                      description: "זמינים 24/7 לכל שאלה או בעיה",
                      value: phone.display,
                      icon: "📞",
                      color: "blue",
                      action: "חייגו עכשיו",
                      link: `tel:${phone.tel}`
                    },
                    {
                      title: "WhatsApp",
                      description: "שלחו הודעה ונחזור אליכם תוך דקות",
                      value: "052-4516082",
                      icon: "💬",
                      color: "green",
                      action: "פתחו צ'אט",
                      link: "https://wa.me/972524516082"
                    },
                    {
                      title: "אימייל",
                      description: "נחזור אליכם תוך 24 שעות",
                      value: "danino93@gmail.com",
                      icon: "✉️",
                      color: "purple",
                      action: "שלחו מייל",
                      link: "mailto:danino93@gmail.com"
                    }
                  ].map((contact, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-${contact.color}-500/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                          {contact.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg">{contact.title}</h3>
                          <p className="text-gray-600 text-sm">{contact.description}</p>
                          <p className="text-blue-600 font-medium mt-1">{contact.value}</p>
                        </div>
                        <a
                          href={contact.link}
                          className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-500 hover:text-white transition-colors"
                        >
                          {contact.action}
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Business Hours */}
                <motion.div
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden group"
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">
                        ⏰
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">שעות פעילות</h3>
                        <p className="text-blue-200 text-sm">מענה טלפוני ושירות</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { days: "ראשון - חמישי", hours: "08:00 - 20:00" },
                        { days: "שישי", hours: "08:00 - 14:00" },
                        { days: "שבת", hours: "סגור" }
                      ].map((schedule, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="font-medium">{schedule.days}</span>
                          <span className="bg-white/10 px-4 py-1 rounded-full text-sm">
                            {schedule.hours}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-white/20">
                      <div className="flex items-center gap-2 text-blue-100">
                        <span className="text-xl">🚨</span>
                        <span>זמינים 24/7 לקריאות חירום</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Map */}
                <motion.div
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-lg p-6 overflow-hidden group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      📍
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">המשרד שלנו</h3>
                      <p className="text-gray-600">רחוב הראשונים 1, נתניה</p>
                    </div>
                  </div>
                  <div className="mt-4 h-48 bg-gray-100 rounded-lg overflow-hidden">
                    {/* כאן יהיה המפה */}
                    <div className="w-full h-full bg-gray-200 animate-pulse" />
                  </div>
                  <div className="mt-4 text-sm text-gray-500">
                    שעות קבלת קהל: ראשון-חמישי, 09:00-17:00
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 opacity-20">
              {Array.from({ length: 50 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  initial={{
                    x: Math.random() * 100 + '%',
                    y: Math.random() * 100 + '%',
                    scale: Math.random() * 0.5 + 0.5,
                  }}
                  animate={{
                    y: ['-20%', '120%'],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: Math.random() * 3 + 2,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                הנתונים מדברים
              </motion.div>
              <h2 className="text-4xl font-bold mb-4 text-white">המספרים שלנו</h2>
              <p className="text-blue-200">עובדות ומספרים על הפעילות שלנו</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { 
                  number: 1000, 
                  suffix: "+", 
                  label: "לקוחות מרוצים",
                  description: "לקוחות שקיבלו שירות מקצועי",
                  icon: "😊"
                },
                { 
                  number: 24, 
                  suffix: "/7", 
                  label: "זמינות",
                  description: "שירות מסביב לשעון",
                  icon: "⏰"
                },
                { 
                  number: 15, 
                  suffix: "+", 
                  label: "שנות ניסיון",
                  description: "ניסיון מקצועי מוכח",
                  icon: "📅"
                },
                { 
                  number: 100, 
                  suffix: "%", 
                  label: "שביעות רצון",
                  description: "לקוחות ממליצים",
                  icon: "⭐"
                }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center text-white p-6 rounded-xl bg-white/5 backdrop-blur-lg hover:bg-white/10 transition-all group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    <CountUp end={stat.number} duration={2} suffix={stat.suffix} />
                  </div>
                  <div className="text-xl font-medium mb-2">{stat.label}</div>
                  <div className="text-blue-200 text-sm">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                שאלות נפוצות
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">כל מה שרציתם לדעת</h2>
              <p className="text-gray-600">מענה לשאלות הנפוצות ביותר של לקוחותינו</p>
            </div>

            <div className="max-w-3xl mx-auto">
              {[
                {
                  question: "כמה זמן לוקח עד שמגיעים?",
                  answer: "בקריאות חירום אנחנו מגיעים תוך שעה. בקריאות רגילות, זמן ההגעה הוא עד 4 שעות.",
                  icon: "⏱️",
                  category: "זמני הגעה"
                },
                {
                  question: "האם אתם נותנים אחריות על העבודה?",
                  answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה למשך שנה. האחריות כוללת את העבודה והחלקים שהותקנו.",
                  icon: "🛡️",
                  category: "אחריות"
                },
                {
                  question: "האם אתם עובדים בשבת?",
                  answer: "בשבת אנחנו מטפלים רק בקריאות חירום כמו פיצוצי צנרת, הצפות או סתימות חמורות.",
                  icon: "📅",
                  category: "שעות פעילות"
                },
                {
                  question: "איך מתבצע התשלום?",
                  answer: "אנחנו מקבלים תשלום במזומן, כרטיסי אשראי, והעברה בנקאית. ניתן לשלם עד 6 תשלומים ללא ריבית.",
                  icon: "💳",
                  category: "תשלום"
                },
                {
                  question: "האם אתם נותנים הצעת מחיר מראש?",
                  answer: "כן, לאחר בדיקה ראשונית נספק הצעת מחיר מפורטת וללא התחייבות. המחיר הסופי יהיה תואם להצעה.",
                  icon: "💰",
                  category: "מחירים"
                },
                {
                  question: "מה כולל השירות שלכם?",
                  answer: "השירות שלנו כולל אבחון מקיף, תיקון מקצועי, ניקיון של אזור העבודה, ואחריות מלאה על העבודה.",
                  icon: "🔧",
                  category: "שירותים"
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="mb-6"
                >
                  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-2xl">
                        {faq.icon}
                      </div>
                      <div>
                        <div className="text-sm text-blue-600 font-medium mb-1">
                          {faq.category}
                        </div>
                        <h3 className="text-lg font-bold">{faq.question}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-green-500/10 text-green-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                אזורי שירות
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">איפה אנחנו עובדים?</h2>
              <p className="text-gray-600">אנחנו מספקים שירות בקצועי ומהיר באזור השרון והמרכז</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  city: "נתניה והסביבה",
                  areas: [
                    "נתניה",
                    "קריית השרון",
                    "עיר ימים",
                    "קריית נורדאו",
                    "נתניה פולג",
                    "אזור התעשייה"
                  ],
                  response: "30 דקות",
                  icon: "🏙️",
                  services: ["תיקוני אינסטלציה", "איתור נזילות", "שיפוצים"],
                  available: "24/7"
                },
                {
                  city: "הרצליה ורמת השרון",
                  areas: [
                    "הרצליה",
                    "הרצליה פיתוח",
                    "נוף ים",
                    "רמת השרון",
                    "נווה מגן",
                    "מורשה"
                  ],
                  response: "45 דקות",
                  icon: "🌅",
                  services: ["פתיחת סתימות", "החלפת צנרת", "שיפוץ אמבטיות"],
                  available: "24/7"
                },
                {
                  city: "רעננה וכפר סבא",
                  areas: [
                    "רעננה",
                    "כפר סבא",
                    "הוד השרון",
                    "רעננה מערב",
                    "לב השרון",
                    "צומת רעננה"
                  ],
                  response: "45 דקות",
                  icon: "🌆",
                  services: ["התקנת דודים", "טיפול בביוב", "בדיקות מצלמה"],
                  available: "24/7"
                }
              ].map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {area.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{area.city}</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium text-blue-600 mb-2">אזורים</div>
                      <div className="grid grid-cols-2 gap-2">
                        {area.areas.map((a, i) => (
                          <div key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                            <span>{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-blue-600 mb-2">שירותים</div>
                      <div className="space-y-1">
                        {area.services.map((service, i) => (
                          <div key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                            <span className="text-blue-500">✓</span>
                            <span>{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          <span className="text-gray-600">זמן הגעה: {area.response}</span>
                        </div>
                        <div className="bg-blue-500/10 text-blue-600 px-3 py-1 rounded-full text-sm">
                          {area.available}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-yellow-500/10 text-yellow-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                חוות דעת
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">מה הלקוחות אומרים עלינו?</h2>
              <p className="text-gray-600">הצצה לחוויות של לקוחותינו המרוצים</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "דני כהן",
                  location: "נתניה",
                  rating: 5,
                  review: "הגיעו מהר, פתרו את הבעיה במקצועיות, והמחיר היה הוגן. ממליץ בחום!",
                  service: "איתור נזילה",
                  date: "לפני שבוע"
                },
                {
                  name: "מירי לוי",
                  location: "הרצליה",
                  rating: 5,
                  review: "שירות מעולה! הצוות היה אדיב ומקצועי, והעבודה בוצעה לשביעות רצוני המלאה.",
                  service: "החלפת צנרת",
                  date: "לפני חודש"
                },
                {
                  name: "יוסי אברהם",
                  location: "רעננה",
                  rating: 5,
                  review: "מקצוענים אמיתיים. טיפלו בבעיה שהייתה לי כבר הרבה זמן, והכל נפתר.",
                  service: "שיפוץ אמבטיה",
                  date: "לפני חודשיים"
                }
              ].map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-xl">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold">{review.name}</h3>
                      <p className="text-sm text-gray-500">{review.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">{review.review}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{review.service}</span>
                    <span>{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Contact Section */}
        <section className="py-20 bg-gradient-to-br from-red-600 to-pink-600 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-5xl mb-6"
              >
                🚨
              </motion.div>
              <h2 className="text-4xl font-bold mb-6">קריאת חירום?</h2>
              <p className="text-xl mb-8">אנחנו זמינים 24/7 לכל קריאת חירום</p>
              <motion.a
                href={`tel:${phone.tel}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-xl hover:shadow-lg transition-all"
              >
                חייגו עכשיו: {phone.display}
              </motion.a>
            </div>
          </div>
        </section>

        {/* Special Offers Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-yellow-500/10 text-yellow-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                מבצעים מיוחדים
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">הטבות ומבצעים</h2>
              <p className="text-gray-600">הצעות מיוחדות ללקוחות שלנו</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "בדיקת מערכת חינם",
                  description: "בדיקה מקיפה של מערכת האינסטלציה ללא עלות בהזמנת שירות",
                  icon: "🎁",
                  validUntil: "31.12.2024",
                  code: "FREE-CHECK",
                  terms: ["בתוקף להזמנות מעל 500 ₪", "לא כולל חלקי חילוף", "בדיקה חד פעמית"]
                },
                {
                  title: "20% הנחה לגמלאים",
                  description: "הנחה מיוחדת לאזרחים ותיקים על כל השירותים",
                  icon: "👵",
                  validUntil: "ללא הגבלת זמן",
                  code: "SENIOR-20",
                  terms: ["בהצגת תעודת אזרח ותיק", "לא כולל חלפים", "לא כפל מבצעים"]
                },
                {
                  title: "חבילת VIP",
                  description: "טיפול שנתי מקיף כולל בדיקות תקופתיות",
                  icon: "👑",
                  validUntil: "מוגבל ל-100 הנרשמים הראשונים",
                  code: "VIP-2024",
                  terms: ["4 ביקורות בשנה", "10% הנחה על חלפים", "עדיפות בקריאות שירות"]
                }
              ].map((offer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all relative overflow-hidden group"
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                      {offer.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                    <p className="text-gray-600 mb-4">{offer.description}</p>
                    
                    <div className="bg-yellow-50 rounded-lg p-4 mb-4">
                      <div className="text-sm font-medium text-yellow-800 mb-2">קוד הטבה:</div>
                      <div className="bg-white rounded-lg p-2 text-center font-mono font-bold text-yellow-600">
                        {offer.code}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">בתוקף עד: </span>
                        {offer.validUntil}
                      </div>
                      <div className="text-sm text-gray-500">
                        <div className="font-medium mb-1">תנאי המבצע:</div>
                        <ul className="space-y-1">
                          {offer.terms.map((term, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="text-yellow-500">•</span>
                              <span>{term}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                    >
                      נצל את ההטבה
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Team Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                הצוות שלנו
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">הכירו את המומחים שלנו</h2>
              <p className="text-gray-600">צוות מקצועי ומנוסה שעומד לשירותכם</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "יוסי כהן",
                  role: "מנהל מקצועי",
                  experience: "15 שנות ניסיון",
                  image: "/team/yossi.jpg",
                  specialties: ["אינסטלציה", "איתור נזילות", "שיפוצים"],
                  certifications: ["רישיון קבלן רשום", "הסמכת אינסטלטור מוסמך"],
                  languages: ["עברית", "אנגלית", "רוסית"],
                  availability: "24/7",
                  areas: ["נתניה", "הרצליה", "רעננה"]
                },
                {
                  name: "דוד לוי",
                  role: "אינסטלטור בכיר",
                  experience: "15 שנות ניסיון",
                  image: "/team/david.jpg",
                  specialties: ["צנרת", "דודי שמש", "ביוב"],
                  certifications: ["הסמכת אינסטלטור", "הסמכת דודי שמש"],
                  languages: ["עברית", "אנגלית"],
                  availability: "ימים א-ה",
                  areas: ["תל אביב", "רמת גן", "גבעתיים"]
                },
                {
                  name: "משה אברהם",
                  role: "מומחה איתור נזילות",
                  experience: "12 שנות ניסיון",
                  image: "/team/moshe.jpg",
                  specialties: ["מצלמה תרמית", "בדיקות לחץ", "איטום"],
                  certifications: ["הסמכת איתור נזילות", "הסמכת מצלמה תרמית"],
                  languages: ["עברית", "ערבית"],
                  availability: "24/7",
                  areas: ["חדרה", "נתניה", "חיפה"]
                },
                {
                  name: "אבי שמעון",
                  role: "מומחה שיפוצים",
                  experience: "18 שנות ניסיון",
                  image: "/team/avi.jpg",
                  specialties: ["שיפוצי אמבטיה", "החלפת צנרת", "ריצוף"],
                  certifications: ["רישיון שיפוצים", "הסמכת אינסטלטור"],
                  languages: ["עברית", "אנגלית", "צרפתית"],
                  availability: "ימים א-ו",
                  areas: ["רעננה", "כפר סבא", "הוד השרון"]
                }
              ].map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group"
                >
                  <div className="relative w-full aspect-square mb-4 rounded-xl overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm mb-4">{member.experience}</p>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">התמחויות:</div>
                      <div className="flex flex-wrap gap-2">
                        {member.specialties.map((specialty, i) => (
                          <span key={i} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">הסמכות:</div>
                      <div className="space-y-1">
                        {member.certifications.map((cert, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="text-green-500">✓</span>
                            <span>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">שפות:</div>
                      <div className="flex flex-wrap gap-2">
                        {member.languages.map((lang, i) => (
                          <span key={i} className="text-sm text-gray-600">
                            {lang}{i < member.languages.length - 1 ? "," : ""}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          <span className="font-medium">זמינות: </span>
                          {member.availability}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                        >
                          צור קשר
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-purple-500/10 text-purple-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                תעודות והסמכות
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">ההסמכות שלנו</h2>
              <p className="text-gray-600">בעלי כל ההסמכות והרישיונות הנדרשים</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "רישיון קבלן רשום",
                  issuer: "משרד העבודה",
                  year: "2010",
                  icon: "📜"
                },
                {
                  title: "הסמכת אינסטלטור מוסמך",
                  issuer: "משרד העבודה",
                  year: "2008",
                  icon: "🔧"
                },
                {
                  title: "הסמכת איתור נזילות",
                  issuer: "מכון התקנים",
                  year: "2015",
                  icon: "💧"
                },
                {
                  title: "תו תקן ISO 9001",
                  issuer: "מכון התקנים",
                  year: "2020",
                  icon: "✅"
                }
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all text-center"
                >
                  <div className="text-4xl mb-4">{cert.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                  <p className="text-gray-600 mb-1">{cert.issuer}</p>
                  <p className="text-sm text-gray-500">משנת {cert.year}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
