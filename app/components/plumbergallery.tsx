"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Script from 'next/script';
import dynamic from 'next/dynamic';
import BlogStaticLinks from './BlogStaticLinks';

// Swiper-based gallery — heavy, below the fold. Load on the client only.
const BlogComponent = dynamic(() => import('./blog/blogcompon-in'), {
  ssr: false,
  loading: () => <div className="min-h-[400px]" />,
});

export default function PlumberGallery() {
  // יצירת מערך קבוע של נקודות עם מיקומים
  const particles = useRef(Array.from({ length: 10 }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 3 + Math.random() * 2,
    delay: Math.random() * 2
  })));

  return (
    <>
      {/* סיפורי הצלחה */}
      <section id="success-stories" className="py-16 bg-gradient-to-b from-white to-blue-50 scroll-mt-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">סיפורי הצלחה</h2>
            <p className="text-xl text-gray-600">לקוחות מספרים על החוויה שלהם עם השירות שלנו</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "החלפת צנרת בבניין",
                location: "חיפה",
                description: "החלפת צנרת מים ראשית בבניין משותף תוך 48 שעות",
                saving: "30,000",
                time: "48",
                image: "/images/plumbing-1.jpg"
              },
              {
                title: "שיפוץ חדר אמבטיה",
                location: "קריות",
                description: "שיפוץ מקיף של חדר אמבטיה כולל החלפת כל האינסטלציה",
                saving: "15,000",
                time: "72",
                image: "/images/plumbing-2.jpg"
              },
              {
                title: "התקנת מערכת סינון",
                location: "נשר",
                description: "התקנת מערכת סינון מים מתקדמת לבית פרטי",
                saving: "20,000",
                time: "24",
                image: "/images/plumbing-3.jpg"
              }
            ].map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">{story.title}</h3>
                    <p className="text-blue-200">{story.location}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{story.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-blue-600">₪{story.saving}</div>
                      <div className="text-sm text-gray-600">חיסכון כספי</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-green-600">{story.time} שעות</div>
                      <div className="text-sm text-gray-600">זמן ביצוע</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Trustindex Widget Container */}
      <section className="py-16 bg-white w-full">
        <div className="w-full">
          <Script
            src="https://cdn.trustindex.io/loader.js?473ba4b7410699555b50ea4c53"
            strategy="afterInteractive"
          />
          <div 
            className="trustindex-widget"
            data-src="https://cdn.trustindex.io/loader.js?473ba4b7410699555b50ea4c53"
            data-widget-id="473ba4b7410699555b50ea4c53"
            style={{ width: '100%', height: '350px', overflow: 'hidden' }}
          />
        </div>
      </section>

      {/* קריאה לפעולה */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
          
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

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-white mb-6"
          >
            צריכים שירותי אינסטלציה מקצועיים?
          </motion.h2>
          <motion.p
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
          >
            אנחנו כאן בשבילכם 24/7 לכל שירותי האינסטלציה
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+972524516082"
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100/0 via-blue-100/50 to-blue-100/0 opacity-0 group-hover:opacity-100 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="relative">התקשרו עכשיו</span>
            </motion.a>
            <motion.a
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors relative overflow-hidden group"
             target="_blank" rel="noopener noreferrer">
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="relative">השאירו פרטים</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* גלריית עבודות */}
      <section id="gallery" className="py-16 bg-white scroll-mt-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
              תיעוד מקצועי
            </div>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              גלריית עבודות
            </h2>
            <p className="text-xl text-gray-600">
              צפו בתיעוד מקצועי של עבודות אינסטלציה שביצענו
            </p>
          </motion.div>

          {/* לפני/אחרי */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "שיפוץ חדר אמבטיה",
                description: "החלפת צנרת ישנה והתקנת כלים סניטריים חדשים",
                before: "/images/bathroom-before.jpg",
                after: "/images/bathroom-after.jpg",
                saving: "12,000"
              },
              {
                title: "החלפת צנרת דירתית",
                description: "החלפת צנרת מים וביוב בדירה שלמה",
                before: "/images/pipes-before.jpg",
                after: "/images/pipes-after.jpg",
                saving: "20,000"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="text-blue-600 font-bold mb-4">
                    חיסכון מוערך: ₪{item.saving}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 p-2">
                  <div className="relative aspect-square">
                    <Image
                      src={item.before}
                      alt={`לפני - ${item.title}`}
                      fill
                      className="object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      לפני
                    </div>
                  </div>
                  <div className="relative aspect-square">
                    <Image
                      src={item.after}
                      alt={`אחרי - ${item.title}`}
                      fill
                      className="object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      אחרי
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* גלריית שירותים */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">השירותים שלנו</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "התקנת דודי שמש",
                  image: "/images/solar-heater.jpg",
                  description: "התקנה ותחזוקה של דודי שמש וחשמל"
                },
                {
                  title: "פתיחת סתימות",
                  image: "/images/drain-cleaning.jpg",
                  description: "פתיחת סתימות בכיורים, אסלות וביוב"
                },
                {
                  title: "תיקון נזילות",
                  image: "/images/leak-repair.jpg",
                  description: "איתור ותיקון נזילות בצנרת"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* הציוד שלנו */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">הכלים המקצועיים שלנו</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  title: "מכונת שטיפה בלחץ",
                  image: "/images/pressure-washer.jpg",
                  description: "לפתיחת סתימות קשות"
                },
                {
                  title: "מצלמת צנרת",
                  image: "/images/pipe-camera.jpg",
                  description: "לאיתור בעיות בצנרת"
                },
                {
                  title: "כלי עבודה מקצועיים",
                  image: "/images/tools.jpg",
                  description: "ציוד מקצועי לכל סוגי העבודות"
                },
                {
                  title: "מכשיר איתור נזילות",
                  image: "/images/leak-detector.jpg",
                  description: "לאיתור מדויק של נזילות"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <BlogComponent 
        showAllButton={true}
        defaultCategory="plumbing"
      />
      <BlogStaticLinks category="plumbing" />
    </>
  );
}
