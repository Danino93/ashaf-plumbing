"use client";

import { motion, useAnimation } from 'framer-motion';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { useDynamicPhone } from '../lib/useDynamicPhone';

export default function Sidebar() {
  const phone = useDynamicPhone();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const [message, setMessage] = useState('');

  // יצירת מערך קבוע של נקודות עם מיקומים
  const particles = useRef(Array.from({ length: 10 }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 3 + Math.random() * 2,
    delay: Math.random() * 2
  })));

  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined') {
      const whatsappNumber = "972524516082";
      const defaultMessage = "היי, אני מעוניין בשירותי אינסטלציה";
      const finalMessage = message.trim() ? message : defaultMessage;
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(finalMessage)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="lg:col-span-1">
      <div className="sticky top-48 space-y-6">
        {/* WhatsApp Contact - מחליף את טופס יצירת הקשר */}
        <div id="contact" className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-xl overflow-hidden scroll-mt-32 border border-blue-100">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-8"
          >
            <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              זמינים 24/7
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                צור קשר
              </h2>
              <motion.div
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: -30 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">📱</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 30 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">💬</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              צוות המומחים שלנו זמין לכל שאלה או בעיה
            </p>
          </motion.div>
          <div className="p-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                תאר את הבעיה או השירות הנדרש
              </label>
              <textarea
                value={message}
                onChange={handleMessageChange}
                placeholder="לדוגמה: יש לי נזילה בברז במטבח..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-blue-300 min-h-[100px] resize-none"
              />
            </div>
            <motion.button
              onClick={handleWhatsAppClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-lg font-bold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c0-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              שלח הודעת WhatsApp
            </motion.button>
            <p className="text-center text-sm text-gray-500 mt-4">
              מענה מהיר ומקצועי תוך דקות
            </p>
          </div>
        </div>

        {/* Emergency Contact - משופר */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative overflow-hidden rounded-xl"
        >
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
          <div className="relative p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  קריאת חירום 24/7
                </h3>
                <p className="text-blue-100 mb-4 text-sm">
                  יש לכם נזילה דחופה? אנחנו כאן 24 שעות ביממה, 7 ימים בשבוע
                </p>
                <motion.a
                  href={`tel:${phone.tel}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white w-full py-3 rounded-lg font-bold text-center block hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl border border-white/10"
                >
                  חייגו עכשיו: {phone.display}
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Choose Us - משופר */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-xl p-6 border border-blue-100"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500 rounded-xl">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">למה לבחור בנו?</h3>
          </div>
          <ul className="space-y-4">
            {[
              {
                title: "ניסיון מוכח",
                text: "מעל 15 שנות ניסיון באיתור נזילות",
                icon: "🏆"
              },
              {
                title: "טכנולוגיה מתקדמת",
                text: "שימוש בציוד המתקדם ביותר בשוק",
                icon: "🔧"
              },
              {
                title: "שירות מהיר",
                text: "הגעה תוך 30 דקות במקרי חירום",
                icon: "⚡"
              },
              {
                title: "אחריות מלאה",
                text: "אחריות על כל עבודה שאנחנו מבצעים",
                icon: "✅"
              }
            ].map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 1, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex gap-3 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Customer Reviews - מסגנון אתר המקצוענים */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-xl overflow-hidden"
        >
          {/* כותרת בסגנון אתר המקצוענים */}
          <div className="bg-blue-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold">המקצוענים</div>
                <div className="flex items-center gap-2 bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-bold">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  דירוג מאומת 780
                </div>
              </div>
              <div className="text-left text-sm">
                <div>עודכן לאחרונה</div>
                <div className="font-bold">21.08.2026</div>
              </div>
            </div>
          </div>

          {/* תוכן הדירוג */}
          <div className="p-4">
            <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">780</div>
                <div className="flex gap-1 justify-center my-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ))}
                </div>
                <div className="text-sm text-gray-600">דירוג 4.87</div>
              </div>
              <div className="flex-1">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-16">מקצועיות</div>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '96%' }}></div>
                    </div>
                    <div className="w-8 text-blue-600 font-bold">4.8</div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-16">אמינות</div>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <div className="w-8 text-blue-600 font-bold">4.9</div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-16">שירות</div>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                    <div className="w-8 text-blue-600 font-bold">5.0</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Reviews */}
            <div className="space-y-4 pt-4">
              {[
                {
                  name: "יוסי",
                  location: "מעלות תרשיחא",
                  date: "26 בדצמבר, 2024",
                  rating: 5,
                  text: "מקצועי, אמין, ירא שמיים, נתן כמה אפשרויות לבחירה עם המחירים מראש, זוכר שלא ניסה למכור דברים מיותרים, אמליץ עליו.",
                  workType: "תיקון נזילה באסלה, החלפת מנגנון הדחה בניאגרה"
                },
                {
                  name: "תפרסיט חסיים",
                  location: "",
                  date: "23 בדצמבר, 2024",
                  rating: 5,
                  text: "אלירן נתן שירות טוב, עשה את העבודה כמו שצריך.",
                  workType: "החלפת ניאגרה סמויה, הדחה בניאגרה"
                },
                {
                  name: "מיכל",
                  location: "אור עקיבא",
                  date: "19 בדצמבר, 2024",
                  rating: 5,
                  text: "שירות מקצועי ביותר הגיע בזמן שתיאמנו מחיר הוגן.",
                  workType: "פתיחת סתימה באסלה"
                },
                {
                  name: "גבי",
                  location: "נהריה",
                  date: "18 בדצמבר, 2024",
                  rating: 5,
                  text: "אדיב, הגיע בזמן, נתן הצעה ראשונית מעניינת ועשה את העבודה בצורה הכי טובה שיש.",
                  workType: ""
                },
                {
                  name: "יובי",
                  location: "יקנעם",
                  date: "29 בדצמבר, 2024",
                  rating: 5,
                  text: "אלירן הגיע בהתראה של רבע ופתר בעיה שחיפשנו (אינסטלטור של הקבלן בדירה חדשה טען ש-'אין בעיה'). כל התקשורת העבודה הייתה נעימות ובביטחון כי יבוא.",
                  workType: "תיקון פיצוץ בצנרת לא גלויה"
                },
                {
                  name: "רפי",
                  location: "טבריה",
                  date: "15 בספטמבר, 2024",
                  rating: 5,
                  text: "אלירן היה מקצועי ומקצוען אמיתי, הגיע ממש זמן קצר לאחר שיחתי שלכנו ועשה עבודה נפלאה. היה אדיב ושירותי מאוד הסביר הכל מההתחלה ועד הסוף והיה הגון ביותר.",
                  workType: ""
                }
              ].map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {review.name[0]}
                      </div>
                      <div>
                        <div className="font-bold">{review.name}</div>
                        <div className="text-sm text-gray-500">{review.location}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {review.date}
                    </div>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">״{review.text}״</p>
                  {review.workType && (
                    <div className="text-xs text-gray-500 mt-2">
                      <span className="font-medium">העבודה שבוצעה: </span>
                      {review.workType}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* חותמת אימות */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span className="text-sm text-gray-600">מאומת ע״י מוקד השירות</span>
                </div>
                <div className="text-blue-600 text-sm font-bold flex items-center gap-1">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" fill="currentColor"/>
                  </svg>
                  המקצוענים
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
