'use client'

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import CountUp from "react-countup";
import ProfessionalDictionary from "../components/milon";
import dynamic from 'next/dynamic';
import DarkGradientLayout from "../components/layouts/DarkGradientLayout";
import ExpertBadge from "../components/ExpertBadge";
import Logo from "../components/logo";
import BlogPage from "../components/blog/BlogPage";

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
let markerIcon: any;

// Service areas data
const serviceAreas = [
  {
    name: "אזור חיפה והקריות",
    center: [32.8191, 35.0661],
    cities: ["חיפה", "קרית אתא", "קרית ביאליק", "קרית מוצקין", "קרית ים", "נשר", "טירת הכרמל"],
    response: "30 דקות",
    color: "#3B82F6"
  },
  {
    name: "אזור הצפון",
    center: [32.9216, 35.2908],
    cities: ["עכו", "כרמיאל", "נהריה", "קרית שמונה", "צפת", "טבריה"],
    response: "45 דקות",
    color: "#6366F1"
  },
  {
    name: "אזור חדרה והסביבה",
    center: [32.4370, 34.9197],
    cities: ["חדרה", "פרדס חנה", "אור עקיבא", "בנימינה", "זכרון יעקב", "קיסריה"],
    response: "45 דקות",
    color: "#8B5CF6"
  }
];

export default function About() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Handler with safety check for window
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

  // Initialize markerIcon in useEffect
  useEffect(() => {
    import('leaflet').then(L => {
      markerIcon = new L.Icon({
        iconUrl: '/images/marker-icon.png',
        iconRetinaUrl: '/images/marker-icon-2x.png',
        shadowUrl: '/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });
    });
  }, []);

  return (
    <>
      <DarkGradientLayout
        title="המומחים שלכם לכל בעיות האינסטלציה"
        subtitle="ברוכים הבאים לאשף האינסטלציה"
        description="כבר למעלה מ-15 שנה שאנחנו מספקים שירותי אינסטלציה מקצועיים, אמינים ומהירים. הניסיון והמקצועיות שלנו הם הערובה שלכם לעבודה איכותית ולשקט נפשי."
      >
        {/* Expert Badge — תמונת המומחה הבולטת */}
        <div className="container mx-auto px-4 pt-8">
          <ExpertBadge />
        </div>

        {/* קישורים לתתי-עמודי אודות — עד עכשיו רק /sitemap קישר אליהם */}
        <nav aria-label="עוד על אשף האינסטלציה" className="container mx-auto px-4 pt-10">
          <h2 className="text-2xl font-bold text-blue-100 mb-4 text-center">עוד על העסק</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {[
              { href: '/about/expert', text: 'המומחיות שלנו' },
              { href: '/about/professionals', text: 'הצוות המקצועי' },
              { href: '/about/certified', text: 'אינסטלטור מוסמך' },
              { href: '/about/trusted', text: 'אמינות ושקיפות' },
              { href: '/about/recommended', text: 'לקוחות ממליצים' },
              { href: '/about/24hours', text: 'זמינות 24/7' },
              { href: '/about/emergency', text: 'קריאת חירום' },
              { href: '/about/plumbing-consultant', text: 'ייעוץ אינסטלציה' },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block rounded-full border border-blue-300/40 bg-white/10 px-4 py-2 text-blue-50 hover:bg-white/20">
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Our Story Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 1, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 transform rotate-3 rounded-2xl" />
                  <div className="relative bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                    <Image
                      src="/images/ashaf-van.png"
                      alt="אשף האינסטלציה - הרכב שלנו"
                      width={600}
                      height={400}
                      className="rounded-xl"
                      priority
                    />
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 1, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-6">
                  <div className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-xl border border-blue-500/20">
                    הסיפור שלנו
                  </div>
                  <h2 className="text-4xl font-bold mb-6 text-blue-100">
                     החזון שלנו במקצוענות, שירות ואמינות
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    אשף האינסטלציה הוקמה מתוך חזון להביא בשורה חדשה לעולם האינסטלציה והשיפוצים. 
                    אנחנו מאמינים שכל לקוח זכאי לקבל שירות מקצועי, אמין ובמחיר הוגן. 
                    הצוות שלנו מורכב ממיטב אנשי המקצוע בתחומם, כל אחד מומחה בתחומו, 
                    ויחד אנחנו מספקים פתרון כולל לכל צרכי הבית והעסק.
                    חברת אשף האינסטלציה הינה חברה חדשנית ומפתיע אשר בימים אלו מחוללת מהפכה בכל אזור הצפון המנוהלת ע"י אלירן דנינו אינסטלטור מקצועי למעלה מ 15 שנה יחד עם  מיטב בעלי המקצוע ומיטב הציוד בשביל החזון האישי שלנו לשבור את הדעות הקדומות על בעלי מקצוע רגילים מי כמוכם יודע אילו סיפורים מתרוצצים כאשר עולה הנושא ובצדק אנחנו פה בשביל לעשות קצת שווין ונחת לאנשים שמגיע להם, נעים להכיר. כאן תוכלו להתייעץ, לשאול ולקבל את כל המידע שאתם מחפשים אודות שרותי שיפוצים ותיקונים, לבית ולעסק.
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
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-blue-500/20"
              >
                הערכים שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                ערכי הליבה שלנו
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
              אנחנו בחברת אשף האינסטלציה, מאמינים באיכות, מקצועיות ויושר. לכן אנו מקפידים לרכוש רק חומרי גלם איכותיים ולעבוד בצורה בטיחותית על פי התקנים המחייבים. הרמה המקצועית אינה באה על חשבון היצירתיות והשירות, ואתם תראו זאת לא רק בתוצאות הסופיות, אלא לאורך כל הדרך.  היושר הוא אחד מאמונת הברזל השלנו שדרכה אנחנו מאמינים ביחסי אנוש הרבה לפני שגולשים לביזנס . 
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "מקצועיות",
                  description: "צוות מיומן ומקצועי עם ניסיון עשיר בכל תחומי האינסטלציה והשיפוצים",
                },
                {
                  icon: "⚡",
                  title: "זמינות ומהירות",
                  description: "שירות מהיר ומקצועי 24/7, כולל שירותי חירום",
                },
                {
                  icon: "🤝",
                  title: "יחס אישי",
                  description: "ליווי אישי ומקצועי לכל אורך הדרך, תוך הקפדה על שקיפות מלאה",
                },
                {
                  icon: "💪",
                  title: "אחריות מלאה",
                  description: "אחריות מלאה על כל העבודות שלנו, עם דגש על איכות ודיוק",
                },
                {
                  icon: "💡",
                  title: "פתרונות מתקדמים",
                  description: "שימוש בטכנולוגיות חדישות ומתקדמות לאיתור וטיפול בבעיות",
                },
                {
                  icon: "❤️",
                  title: "שביעות רצון",
                  description: "המטרה שלנו היא 100% שביעות רצון של הלקוחות שלנו",
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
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
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-green-500/20 text-green-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-green-500/20"
              >
                הצוות שלנו
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                מקצועניות זה לא מילה גסה 
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                 צוות המומחים שלנו מורכב מאנשי מקצוע מנוסים ומוסמכים 
                   חברת אשף האינסטלציה מבצעים כל עבודה בצורה מקצועית והאיכותית ביותר, לצד שיא הטכנולוגיות של היום. שמשתלבת בעולמי המקצועי. אינסטלטור מומחה שהחתירה שלנו לתת לקהל הלקוחות שלי שירות מלא ומקיף מובילה אותי לרדוף אחר המצוינות ולהתגאות במה שאני עושה כל יום ואלה האנשים מאחורי הקסם .. 
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  name: "אלירן דנינו",
                  role: "מנכ\"ל ומייסד החברה",
                  description: "מנהל ומייסד החברה, מוביל את הצוות המקצועי",
                },
                {
                  name: "מיכאל אוחיון",
                  role: "רצף בחסד עליון",
                  description: "מומחה בעבודות ריצוף ואריחים",
                },
                {
                  name: "עומר ביטון",
                  role: "הנדימן",
                  description: "מומחה רב-תחומי לכל סוגי התיקונים",
                },
                {
                  name: "שמעון אוחנה",
                  role: "שפכטליסט אומן",
                  description: "מומחה לעבודות גימור וטיח",
                },
                {
                  name: "דוד דהן",
                  role: "סמנכ\"ל בכיר",
                  description: "אחראי על ניהול הפרויקטים והצוותים",
                },
                {
                  name: "מורדי נחמיאס",
                  role: "מנעולן מורשה",
                  description: "מומחה לפריצת מנעולים ומערכות אבטחה",
                },
                {
                  name: "ניסים לוי ויוסף חיים",
                  role: "נגרות ועיצוב עץ",
                  description: "מומחים לעבודות נגרות ועיצוב בעץ",
                },
                {
                  name: "נתנאל",
                  role: "מומחה מקלחונים",
                  description: "התקנה ותיקון של מקלחונים",
                },
                {
                  name: "מיכאל",
                  role: "בעל מקצוע מעולם אחר",
                  description: "מומחה רב-תחומי",
                },
                {
                  name: "קורל דנינו",
                  role: "מנהלת יחסי ציבור ומדיה",
                  description: "אחראית על התקשורת והמדיה החברתית",
                },
                {
                  name: "יעקב כהן",
                  role: "חשמלאי מוסמך",
                  description: "מומחה לעבודות חשמל",
                },
                {
                  name: "רועי דהן",
                  role: "מנהל צוות צפון",
                  description: "אחראי על פעילות החברה באזור הצפון",
                }
              ].map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="mb-4">
                    <Logo
                      width={120}
                      height={120}
                      enablePathGlow={true}
                      enableEyeGlow={true}
                      enableColorShift={true}
                      pathColor="#3b82f6"
                      eyeColor="#3b82f6"
                      animationDuration={3}
                      className="mx-auto"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-blue-100">{member.name}</h3>
                  <div className="text-blue-400 mb-4">{member.role}</div>
                  <p className="text-gray-300">{member.description}</p>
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
                initial={{ opacity: 1, scale: 0.5 }}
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
                  initial={{ opacity: 1, y: 20 }}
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
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                מוכנים להתחיל? צור קשר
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
                initial={{ opacity: 1, scale: 0.5 }}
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
                  year: "2015",
                  title: "הקמת החברה",
                  description: "הקמת אשף האינסטלציה עם חזון של שירות מקצועי ואמין",
                  icon: "🚀",
                },
                {
                  year: "2017",
                  title: "הרחבת השירותים",
                  description: "הוספת שירותי שיפוצים ועבודות גמר מקצועיות",
                  icon: "📈",
                },
                {
                  year: "2019",
                  title: "צמיחה והתפתחות",
                  description: "הרחבת צוות המומחים והוספת שירותים מתקדמים",
                  icon: "💡",
                },
                {
                  year: "2021",
                  title: "פריסה ארצית",
                  description: "הרחבת השירות לאזורים נוספים בארץ",
                  icon: "🌍",
                },
                {
                  year: "2023",
                  title: "חדשנות ומצוינות",
                  description: "שדרוג השירותים והטמעת טכנולוגיות חדשות",
                  icon: "👑",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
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
                initial={{ opacity: 1, scale: 0.5 }}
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
                  number: 5000,
                  suffix: "+",
                  label: "לקוחות מרוצים",
                  icon: "😊",
                  description: "פרויקטים מוצלחים",
                },
                {
                  number: 30,
                  suffix: "דק׳",
                  label: "זמן תגובה",
                  icon: "⚡",
                  description: "בממוצע לקריאות חירום",
                },
                {
                  number: 20,
                  suffix: "+",
                  label: "אנשי צוות",
                  icon: "👥",
                  description: "מומחים מקצועיים",
                },
                {
                  number: 30,
                  suffix: "+",
                  label: "ערים",
                  icon: "🌍",
                  description: "באזור השירות שלנו",
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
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
                initial={{ opacity: 1, scale: 0.5 }}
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
                  region: "חיפה והקריות",
                  cities: ["חיפה", "קרית אתא", "קרית ביאליק", "קרית מוצקין", "קרית ים", "נשר", "טירת הכרמל"],
                  icon: "🏢",
                },
                {
                  region: "צפון",
                  cities: ["עכו", "כרמיאל", "נהריה", "קרית שמונה", "צפת", "טבריה", "מגדל העמק", "עפולה"],
                  icon: "🌲",
                },
                {
                  region: "חדרה והסביבה",
                  cities: ["חדרה", "פרדס חנה", "אור עקיבא", "בנימינה", "זכרון יעקב", "קיסריה", "גבעת עדה"],
                  icon: "🌅",
                },
              ].map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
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
                initial={{ opacity: 1, scale: 0.5 }}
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
                  description: "קבלן רשום בפנקס הקבלנים - רישיון מספר 141618",
                  icon: "📜",
                },
                {
                  title: "הסמכת משרד העבודה",
                  description: "מוסמך לעבודות אינסטלציה סניטרית ומערכות מים",
                  icon: "🔧",
                },
                {
                  title: "הסמכת איתור נזילות",
                  description: "מוסמך לאיתור נזילות מתקדם עם ציוד טכנולוגי",
                  icon: "💧",
                },
                {
                  title: "הסמכת בטיחות",
                  description: "עמידה בתקני בטיחות מחמירים ועבודה בגובה",
                  icon: "🛡️",
                },
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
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

        {/* Contact Information Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 1, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-xl border border-blue-500/20"
              >
                צור קשר
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-blue-100">
                פרטי התקשרות
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group"
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">📍</div>
                <h3 className="text-xl font-bold mb-2 text-blue-100">כתובת</h3>
                <p className="text-gray-300">רחוב זבולון 8 קרית אתא, ישראל</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group"
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">📞</div>
                <h3 className="text-xl font-bold mb-2 text-blue-100">טלפון</h3>
                <p className="text-gray-300">052-451-6082</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group"
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">📧</div>
                <h3 className="text-xl font-bold mb-2 text-blue-100">דואר אלקטרוני</h3>
                <p className="text-gray-300">danino93@gmail.com</p>
              </motion.div>
            </div>
          </div>
        </section>
        <BlogPage />
      </DarkGradientLayout>
    </>
  );
}
