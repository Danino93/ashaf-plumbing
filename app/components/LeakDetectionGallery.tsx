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

export default function LeakDetectionGallery() {
  // יצירת מערך קבוע של נקודות עם מיקומים
  const particles = useRef(Array.from({ length: 10 }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 3 + Math.random() * 2,
    delay: Math.random() * 2
  })));

  return (
    <>
      {/* Success Stories Section */}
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
            <p className="text-xl text-gray-600">לקוחות מספרים על החוויה שלהם איתנו</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "הצלת דירה מנזקי רטיבות",
                location: "חיפה",
                description: "איתרנו נזילה סמויה שגרמה לנזק של עשרות אלפי שקלים",
                saving: "50,000",
                time: "30",
                image: "/images/success-1.jpg"
              },
              {
                title: "מניעת נזק בבניין משותף",
                location: "קריות",
                description: "איתור מהיר של נזילה בצנרת ראשית מנע נזק לכל הדיירים",
                saving: "75,000",
                time: "45",
                image: "/images/success-2.jpg"
              },
              {
                title: "הצלת עסק מהצפה",
                location: "נשר",
                description: "איתור נזילה תת קרקעית שאיימה על המשך פעילות העסק",
                saving: "100,000",
                time: "60",
                image: "/images/success-3.jpg"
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
                      <div className="text-2xl font-bold text-green-600">{story.time} דקות</div>
                      <div className="text-sm text-gray-600">זמן הגעה</div>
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

      {/* Call to Action Section */}
      <section className="relative overflow-hidden py-16">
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

          {/* Animated Circles */}
          {Array.from({ length: 3 }).map((_, i) => {
            const circleRef = useRef({
              width: 200 + i * 100,
              height: 200 + i * 100,
              right: -50 - i * 50,
              top: 20 + i * 30,
              duration: 15 + i * 5
            });

            return (
              <motion.div
                key={`circle-${i}`}
                className="absolute rounded-full bg-blue-400/10 backdrop-blur-3xl"
                style={{
                  width: `${circleRef.current.width}px`,
                  height: `${circleRef.current.height}px`,
                  right: `${circleRef.current.right}px`,
                  top: `${circleRef.current.top}px`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: circleRef.current.duration,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop"
                }}
              />
            );
          })}
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-white mb-6"
          >
            חוששים שיש לכם נזילה? אל תחכו!
          </motion.h2>
          <motion.p
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
          >
            איתור נזילה בשלב מוקדם יכול לחסוך לכם אלפי שקלים בנזקים.
            אנחנו כאן 24/7 לכל קריאה.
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
              href="https://wa.me/972524516082?text=%D7%94%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%9C%D7%92%D7%91%D7%99%20%D7%90%D7%99%D7%AA%D7%95%D7%A8%20%D7%A0%D7%96%D7%99%D7%9C%D7%94"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="relative">השאירו פרטים בוואטסאפ</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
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
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                גלריית עבודות
              </h2>
              {/* Camera Animation */}
              <motion.div
                initial={{ opacity: 1 }}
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
                      <span className="text-4xl">📸</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, scale: 1 }}
                      whileInView={{ x: 120, y: -50, scale: 1.2 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🎥</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 mt-8">
              צפו בתיעוד מקצועי של עבודות איתור וטיפול בנזילות
            </p>
          </motion.div>

          {/* Before/After Gallery */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "איתור נזילה בקיר חדר רחצה",
                description: "נזילה סמויה שהתגלתה באמצעות מצלמה תרמית",
                before: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg",
                after: "https://images.pexels.com/photos/5691623/pexels-photo-5691623.jpeg",
                saving: "15,000"
              },
              {
                title: "טיפול בנזילה תת רצפתית",
                description: "איתור מדויק של נזילה מתחת לריצוף ללא הרס מיותר",
                before: "https://images.pexels.com/photos/5691624/pexels-photo-5691624.jpeg",
                after: "https://images.pexels.com/photos/5691625/pexels-photo-5691625.jpeg",
                saving: "25,000"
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

          {/* Thermal Imaging Gallery */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">צילומים תרמיים</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "איתור נזילה בקיר",
                  image: "https://images.pexels.com/photos/5473957/pexels-photo-5473957.jpeg",
                  description: "זיהוי נזילה סמויה באמצעות מצלמה תרמית"
                },
                {
                  title: "בדיקת רטיבות ברצפה",
                  image: "https://images.pexels.com/photos/5473956/pexels-photo-5473956.jpeg",
                  description: "מיפוי פיזור המים מתחת לריצוף"
                },
                {
                  title: "איתור נזילה בתקרה",
                  image: "https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg",
                  description: "זיהוי מוקד רטיבות בתקרת הבית"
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

          {/* Equipment Gallery */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">הציוד המתקדם שלנו</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  title: "מצלמה תרמית FLIR E96",
                  image: "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg",
                  description: "דיוק של 0.05°C בזיהוי הבדלי טמפרטורה"
                },
                {
                  title: "מערכת גז חנקן",
                  image: "https://images.pexels.com/photos/8486973/pexels-photo-8486973.jpeg",
                  description: "לאיתור נזילות בצנרת תת קרקעית"
                },
                {
                  title: "מצלמת צנרת",
                  image: "https://images.pexels.com/photos/8486974/pexels-photo-8486974.jpeg",
                  description: "לצילום פנים צנרת וזיהוי סדקים"
                },
                {
                  title: "ציוד אקוסטי",
                  image: "https://images.pexels.com/photos/8486975/pexels-photo-8486975.jpeg",
                  description: "לזיהוי נזילות באמצעות גלי קול"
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
        categories={['leak-detection', 'plumbing', 'tips']}
        defaultCategory="leak-detection"
        showAllButton={true}
      />
      <BlogStaticLinks category="leak-detection" />
    </>
  );
} 