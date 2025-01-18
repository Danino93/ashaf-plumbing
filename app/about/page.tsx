"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import CountUp from "react-countup";
import ProfessionalDictionary from "../components/milon";
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import dynamic from 'next/dynamic';
import DarkGradientLayout from "../components/layouts/DarkGradientLayout";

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

      <DarkGradientLayout
        title="המומחים שלכם לכל בעיות האינסטלציה"
        subtitle="ברוכים הבאים לאשף האינסטלציה"
        description="כבר למעלה מ-15 שנה שאנחנו מספקים שירותי אינסטלציה מקצועיים, אמינים ומהירים. הניסיון והמקצועיות שלנו הם הערובה שלכם לעבודה איכותית ולשקט נפשי."
      >
        {/* Our Story Section */}
        <section className="py-20 relative overflow-hidden">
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
                  <div className="relative bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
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
                  <div className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-xl border border-blue-500/20">
                    הסיפור שלנו
                  </div>
                  <h2 className="text-4xl font-bold mb-6 text-blue-100">
                    15 שנות מקצועיות ושירות
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    אשף האינסטלציה נוסד מתוך אמונה פשוטה - כל אחד ראוי לקבל שירותי אינסטלציה
                    מקצועיים, אמינים ובמחיר הוגן. לאורך השנים, צברנו ניסיון עשיר בטיפול במגוון
                    רחב של בעיות אינסטלציה, החל מתיקונים פשוטים ועד לפרויקטים מורכבים.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-blue-500/20"
              >
                הערכים שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                מה מנחה אותנו בעבודה
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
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
                  className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-blue-500/50 transition-all group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-4 text-blue-100">{value.title}</h3>
                  <p className="text-gray-300">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-green-500/20 text-green-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-green-500/20"
              >
                הצוות שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                הכירו את המומחים שלנו
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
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
                  className="bg-gray-900/50 backdrop-blur-xl rounded-2xl overflow-hidden group border border-white/10 hover:border-blue-500/50 transition-all"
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
                    <h3 className="text-xl font-bold mb-2 text-blue-100">{member.name}</h3>
                    <div className="text-blue-400 mb-4">{member.role}</div>
                    <p className="text-gray-300">{member.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 relative overflow-hidden">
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
                className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-white/10"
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
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-blue-500/50 transition-all group"
                >
                  <div className="flex items-center gap-1 text-yellow-400 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="group-hover:scale-110 transition-transform">⭐</span>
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
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                מוכנים להתחיל? צרו איתנו קשר
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                אנחנו כאן בשבילכם 24/7 לכל שאלה או בעיה
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-lg transition-all border border-blue-400/20 backdrop-blur-xl"
                >
                  צור קשר עכשיו
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gray-900/50 text-blue-100 font-bold border border-blue-500/20 hover:border-blue-500/50 backdrop-blur-xl transition-all"
                >
                  קרא עוד על השירותים שלנו
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Our Journey Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-blue-500/20"
              >
                הסיפור שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                המסע שלנו לאורך השנים
              </h2>
              <p className="text-gray-300 max-w-3xl mx-auto">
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
                    <div className="bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                      <div className="text-2xl font-bold text-blue-400 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-blue-100">{item.title}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold border border-white/20">
                    {index + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/20" />
          </div>
          
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-white/10"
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
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center group hover:border-blue-500/50 transition-all"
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
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-blue-500/20"
              >
                אזורי שירות
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                פריסה ארצית רחבה
              </h2>
              <p className="text-gray-300 max-w-3xl mx-auto">
                אנחנו מספקים שירות מקצועי ומהיר במגוון רחב של אזורים ברחבי הארץ
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  region: "צפון",
                  cities: ["חיפה", "קריות", "נהריה", "עכו", "יקנעם", "נשר", "טבעון", "רמת ישי", "כרמיאל", "טירת הכרמל", "מעלות", "שלומי", "נוף הגליל", "עתלית"],
                  icon: "🌲",
                },
                {
                  region: "מרכז",
                  cities: ["נתניה", "חדרה", "קיסריה", "אור עקיבא", "בנימינה", "הרצליה", "תל אביב", "בת ים", "חולון", "רמת גן", "גבעתיים", "בני ברק", "הוד השרון", "כפר סבא", "רעננה"],
                  icon: "🌆",
                },
                {
                  region: "שרון",
                  cities: ["רעננה", "כפר סבא", "הוד השרון", "רמת השרון", "הרצליה", "נתניה", "חדרה", "פרדס חנה", "זכרון יעקב"],
                  icon: "🌅",
                },
              ].map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group"
                >
                  <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform">
                    {area.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-blue-100">
                    אזור {area.region}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {area.cities.map((city, cityIndex) => (
                      <span
                        key={cityIndex}
                        className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm backdrop-blur-xl border border-blue-500/20"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-blue-500/20"
              >
                תעודות והסמכות
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                הסמכות מקצועיות
              </h2>
              <p className="text-gray-300 max-w-3xl mx-auto">
                אנחנו מחזיקים במגוון תעודות והסמכות המעידות על המקצועיות והאיכות של השירותים שלנו
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  title: "רישיון קבלן רשום",
                  description: "קבלן רשום בפנקס הקבלנים",
                  icon: "📜",
                },
                {
                  title: "הסמכת משרד העבודה",
                  description: "מוסמך לעבודות אינסטלציה",
                  icon: "🔧",
                },
                {
                  title: "תקן ISO 9001",
                  description: "עמידה בתקני איכות בינלאומיים",
                  icon: "🌟",
                },
                {
                  title: "הסמכת בטיחות",
                  description: "עמידה בתקני בטיחות מחמירים",
                  icon: "🛡️",
                },
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group text-center"
                >
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                    {cert.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-blue-100">
                    {cert.title}
                  </h3>
                  <p className="text-gray-300">
                    {cert.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </DarkGradientLayout>
    </>
  );
}
