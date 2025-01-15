"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import Header from "../components/Header";
import Image from "next/image";
import BotAndCall from "../components/BotAndCall";
import Footer from "../components/Footer";
import Head from "next/head";
import CountUp from "react-countup";
import ProfessionalDictionary from "../components/milon";
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import dynamic from 'next/dynamic';

const Map = dynamic(
  () => import('@/app/components/Map'),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-gray-100 animate-pulse rounded-3xl"></div>
    )
  }
) as any;

// Schema Markup for About Page
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "קצת עלינו - אשף האינסטלציה",
  "description": "הכירו את הצוות המקצועי של אשף האינסטלציה - המומחים שלכם לכל בעיות האינסטלציה",
};

// Fix for default marker icon in Next.js
const markerIcon = new Icon({
  iconUrl: '/images/marker-icon.png',
  iconRetinaUrl: '/images/marker-icon-2x.png',
  shadowUrl: '/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Service areas data
const serviceAreas = [
  {
    name: "אזור הצפון",
    center: [32.8191, 35.0661], // קואורדינטות של חיפה
    cities: ["חיפה", "נשר", "טירת הכרמל", "עכו", "כרמיאל", "צפת"],
    mountains: ["הר הכרמל", "רכס הגליל", "הר מירון"],
    response: "45 דקות",
    color: "#3B82F6"
  },
  {
    name: "אזור המרכז",
    center: [32.0853, 34.7818], // קואורדינטות של תל אביב
    cities: ["תל אביב", "פתח תקווה", "הוד השרון", "כפר סבא", "ראש העין"],
    mountains: ["הרי השומרון", "הרי ירושלים"],
    response: "30 דקות",
    color: "#6366F1"
  }
];

export default function About() {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  // Scroll Handler
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const handleScroll = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        setIsScrolled(window.scrollY > 50);
      }, 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <>
      <Head>
        <title>קצת עלינו - אשף האינסטלציה</title>
        <meta
          name="description"
          content="הכירו את הצוות המקצועי של אשף האינסטלציה - המומחים שלכם לכל בעיות האינסטלציה"
        />
        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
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
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-white/0" />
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
            </div>
          </div>

          <div className="container mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-8 py-3 rounded-full text-sm font-medium mb-8"
              >
                ברוכים הבאים לאשף האינסטלציה
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600"
              >
                המומחים שלכם לכל בעיות האינסטלציה
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xl text-gray-600 mb-12 leading-relaxed"
              >
                כבר למעלה מ-15 שנה שאנחנו מספקים שירותי אינסטלציה מקצועיים, אמינים ומהירים.
                הניסיון והמקצועיות שלנו הם הערובה שלכם לעבודה איכותית ולשקט נפשי.
              </motion.p>
            </motion.div>
          </div>
        </motion.section>

        {/* Our Story Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 transform rotate-3 rounded-2xl" />
                  <div className="relative bg-white p-6 rounded-2xl shadow-xl">
                    <Image
                      src="/about/team.jpg"
                      alt="הצוות שלנו"
                      width={600}
                      height={400}
                      className="rounded-xl"
                    />
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-6">
                  <div className="inline-block bg-blue-500/10 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                    הסיפור שלנו
                  </div>
                  <h2 className="text-4xl font-bold mb-6">
                    15 שנות מקצועיות ושירות
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    אשף האינסטלציה נוסד מתוך אמונה פשוטה - כל אחד ראוי לקבל שירותי אינסטלציה
                    מקצועיים, אמינים ובמחיר הוגן. לאורך השנים, צברנו ניסיון עשיר בטיפול במגוון
                    רחב של בעיות אינסטלציה, החל מתיקונים פשוטים ועד לפרויקטים מורכבים.
                  </p>
                  <div className="grid grid-cols-2 gap-6 mt-8">
                    <div className="text-center p-4 bg-blue-50 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        <CountUp end={15} suffix="+" />
                      </div>
                      <div className="text-gray-600">שנות ניסיון</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        <CountUp end={10000} suffix="+" />
                      </div>
                      <div className="text-gray-600">לקוחות מרוצים</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                הערכים שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6">
                מה מנחה אותנו בעבודה
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                הערכים שלנו הם המצפן שמוביל אותנו בכל פרויקט ובכל משימה
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "מקצועיות",
                  description: "צוות מיומן ומקצועי עם הכשרה מתמדת בטכנולוגיות החדשות ביותר",
                },
                {
                  icon: "⚡",
                  title: "זמינות ומהירות",
                  description: "מענה מהיר ומקצועי 24/7 לכל קריאה",
                },
                {
                  icon: "🤝",
                  title: "אמינות ושקיפות",
                  description: "עבודה בשקיפות מלאה מול הלקוח, כולל הסבר מפורט על כל שלב",
                },
                {
                  icon: "💪",
                  title: "אחריות מלאה",
                  description: "אחריות על כל עבודה שאנחנו מבצעים",
                },
                {
                  icon: "💡",
                  title: "חדשנות",
                  description: "שימוש בטכנולוגיות מתקדמות לאיתור וטיפול בבעיות",
                },
                {
                  icon: "❤️",
                  title: "שירות אישי",
                  description: "יחס אישי ומותאם לכל לקוח ולקוח",
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-green-500/10 text-green-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                הצוות שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6">
                הכירו את המומחים שלנו
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                צוות המומחים שלנו מורכב מאנשי מקצוע מנוסים ומוסמכים
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "יוסי כהן",
                  role: "מנכ\"ל ומייסד",
                  image: "/team/yossi.jpg",
                  description: "20 שנות ניסיון בתחום האינסטלציה",
                },
                {
                  name: "דוד לוי",
                  role: "ראש צוות טכני",
                  image: "/team/david.jpg",
                  description: "מומחה לאיתור נזילות מתקדם",
                },
                {
                  name: "רונן ישראלי",
                  role: "מנהל שירות לקוחות",
                  image: "/team/ronen.jpg",
                  description: "אחראי על חווית לקוח מושלמת",
                },
              ].map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden group"
                >
                  <div className="relative h-64">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <div className="text-blue-600 mb-4">{member.role}</div>
                    <p className="text-gray-600">{member.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/20" />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                המלצות
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-white">
                מה הלקוחות אומרים עלינו
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                ההמלצות הטובות ביותר מגיעות מהלקוחות המרוצים שלנו
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "רחל כהן",
                  location: "תל אביב",
                  rating: 5,
                  text: "שירות מעולה ומקצועי! הגיעו בזמן, פתרו את הבעיה במהירות ובמחיר הוגן.",
                },
                {
                  name: "משה לוי",
                  location: "רמת גן",
                  rating: 5,
                  text: "אמינות ומקצועיות ברמה הגבוהה ביותר. ממליץ בחום!",
                },
                {
                  name: "שרה ישראלי",
                  location: "הרצליה",
                  rating: 5,
                  text: "שירות מהיר ואדיב, מחירים הוגנים ועבודה נקייה. תודה רבה!",
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
                >
                  <div className="flex items-center gap-1 text-yellow-400 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  </div>
                  <p className="text-white mb-6">{testimonial.text}</p>
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="font-medium text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-blue-200">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6">
                מוכנים להתחיל? צרו איתנו קשר
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                אנחנו כאן בשבילכם 24/7 לכל שאלה או בעיה
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-lg transition-all"
                >
                  צור קשר עכשיו
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 transition-all"
                >
                  קרא עוד על השירותים שלנו
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Our Journey Section - Extended */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                הסיפור שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6">
                המסע שלנו לאורך השנים
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                מחברה קטנה שהתחילה בשירותי אינסטלציה בסיסיים, הפכנו למובילי שוק עם פתרונות מתקדמים וטכנולוגיים
              </p>
            </div>

            <div className="relative">
              {/* Timeline */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-indigo-500" />
              
              {/* Timeline Items */}
              {[
                {
                  year: "2008",
                  title: "תחילת הדרך",
                  description: "הקמת החברה מתוך חזון לספק שירותי אינסטלציה מקצועיים ואמינים",
                  icon: "🚀",
                },
                {
                  year: "2012",
                  title: "הרחבת השירותים",
                  description: "הוספת שירותי איתור נזילות מתקדמים והרחבת צוות המומחים",
                  icon: "📈",
                },
                {
                  year: "2015",
                  title: "חדשנות טכנולוגית",
                  description: "הטמעת טכנולוגיות מתקדמות לאיתור נזילות וצילום צנרת",
                  icon: "💡",
                },
                {
                  year: "2018",
                  title: "הרחבה ארצית",
                  description: "פריסת שירות ארצית והקמת מוקד שירות 24/7",
                  icon: "🌍",
                },
                {
                  year: "2023",
                  title: "מובילי השוק",
                  description: "מעל 10,000 לקוחות מרוצים וצוות של 20 מומחים מקצועיים",
                  icon: "👑",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  } mb-16`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-12 text-right" : "pl-12 text-left"
                    }`}
                  >
                    <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
                      <div className="text-4xl mb-4">{item.icon}</div>
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/20" />
            {/* Add animated background pattern */}
          </div>
          
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                במספרים
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-white">
                ההצלחה שלנו במספרים
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                הנתונים מדברים בעד עצמם - אלפי לקוחות מרוצים ושנים של ניסיון
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  number: 15000,
                  suffix: "+",
                  label: "קריאות שירות",
                  icon: "🔧",
                  description: "טופלו בהצלחה",
                },
                {
                  number: 98,
                  suffix: "%",
                  label: "שביעות רצון",
                  icon: "😊",
                  description: "לקוחות מרוצים",
                },
                {
                  number: 30,
                  suffix: "דק׳",
                  label: "זמן תגובה",
                  icon: "⚡",
                  description: "ממוצע לקריאה",
                },
                {
                  number: 50,
                  suffix: "+",
                  label: "ערים",
                  icon: "🌍",
                  description: "אזורי שירות",
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center group hover:bg-white/20 transition-all"
                >
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">
                    <CountUp end={stat.number} suffix={stat.suffix} duration={2} />
                  </div>
                  <div className="text-xl font-medium text-blue-100 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-blue-200 text-sm">
                    {stat.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                אזורי שירות
              </motion.div>
              <h2 className="text-4xl font-bold mb-6">
                שירות מקצועי בצפון ומרכז הארץ
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                אנחנו מספקים שירות מקצועי ומהיר באזור המרכז והצפון, כולל אזורי ההר המרכזיים
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Interactive Map */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl border-4 border-blue-200">
                  <Map serviceAreas={serviceAreas} />
                </div>
              </motion.div>

              {/* Service Areas List */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {serviceAreas.map((region, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
                    style={{ borderRight: `4px solid ${region.color}` }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-4xl">🗺️</div>
                      <div>
                        <h3 className="text-2xl font-bold">{region.name}</h3>
                        <p className="text-blue-600">זמן הגעה ממוצע: {region.response}</p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-bold text-lg mb-2">הרים עיקריים:</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {region.mountains.map((mountain, mountainIndex) => (
                          <span
                            key={mountainIndex}
                            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium"
                          >
                            {mountain}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-bold text-lg mb-2">ערים מרכזיות:</h4>
                      <div className="flex flex-wrap gap-2">
                        {region.cities.map((city, cityIndex) => (
                          <span
                            key={cityIndex}
                            className="px-3 py-1 bg-white text-blue-600 rounded-full text-sm shadow-sm"
                          >
                            {city}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                הסמכות ואישורים
              </motion.div>
              <h2 className="text-4xl font-bold mb-6">
                המומחיות שלנו מגובה בתעודות
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                כל הצוות שלנו מוסמך ומורשה לביצוע עבודות אינסטלציה מורכבות
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  title: "רישיון קבלן רשום",
                  icon: "📜",
                  description: "קבלן רשום בפנקס הקבלנים",
                  year: "2008",
                },
                {
                  title: "תו תקן ISO 9001",
                  icon: "🏆",
                  description: "עמידה בתקני איכות בינלאומיים",
                  year: "2015",
                },
                {
                  title: "הסמכת בטיחות",
                  icon: "🛡️",
                  description: "אישור מכון התקנים הישראלי",
                  year: "2018",
                },
                {
                  title: "חבר באיגוד המקצועי",
                  icon: "🤝",
                  description: "חברות באיגוד האינסטלטורים",
                  year: "2010",
                },
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all text-center group"
                >
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                    {cert.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                  <p className="text-gray-600 mb-4">{cert.description}</p>
                  <div className="text-blue-600 font-medium">
                    משנת {cert.year}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <BotAndCall />
        <ProfessionalDictionary />
        <Footer />
      </div>
    </>
  );
}
