'use client'

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPost {
  id: string;
  title: string;
  description: string;
  category: string;
  path: string;
  image: string;
  readTime: string;
  publishDate: string;
  authorName?: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "איתור נזילות נסתרות",
    description: "למד על הטכנולוגיות המתקדמות ביותר לאיתור נזילות נסתרות בבית שלך",
    category: "איתור נזילות",
    path: "/blog/leak-detection/hidden-leaks",
    image: "/blog/leak-detection/hidden-leaks.jpg",
    readTime: "5 דקות",
    publishDate: "15.03.2024",
    authorName: "אשף האינסטלציה",
    tags: ["נזילות", "איתור נזילות", "מצלמה תרמית", "תחזוקת בית"]
  },
  {
    id: "2",
    title: "תחזוקת מערכות מים",
    description: "מדריך מקיף לתחזוקה נכונה של מערכות המים בבית",
    category: "תחזוקת בית",
    path: "/blog/housekeeping/water-systems-maintenance",
    image: "/blog/water-maintenance.jpg",
    readTime: "7 דקות",
    publishDate: "10.03.2024",
    authorName: "מומחה האינסטלציה",
    tags: ["תחזוקה", "מערכות מים", "טיפים", "חיסכון"]
  },
  {
    id: "3",
    title: "החלפת צנרת ישנה",
    description: "מתי צריך להחליף צנרת ישנה ואיך עושים את זה נכון",
    category: "אינסטלציה",
    path: "/blog/plumbing/old-pipes-replacement",
    image: "/blog/old-pipes.jpg",
    readTime: "6 דקות",
    publishDate: "05.03.2024",
    authorName: "מאסטר האינסטלציה",
    tags: ["צנרת", "שיפוץ", "החלפת צנרת", "תחזוקת בית"]
  },
  {
    id: "4",
    title: "טיפים לחיסכון במים",
    description: "שיטות יעילות להפחתת צריכת המים וחיסכון בחשבון המים",
    category: "טיפים והמלצות",
    path: "/blog/tips/water-saving-tips",
    image: "/blog/water-saving.jpg",
    readTime: "6 דקות",
    publishDate: "01.03.2024",
    authorName: "אשף האינסטלציה",
    tags: ["חיסכון במים", "טיפים", "איכות הסביבה"]
  },
  {
    id: "5",
    title: "תחזוקת מזגנים",
    description: "מדריך מקיף לתחזוקת מזגנים ושמירה על יעילות מערכת המיזוג",
    category: "תחזוקת בית",
    path: "/blog/tips/ac-maintenance-tips",
    image: "/blog/ac-maintenance.jpg",
    readTime: "8 דקות",
    publishDate: "28.02.2024",
    authorName: "מומחה האינסטלציה",
    tags: ["מיזוג אוויר", "תחזוקה", "חיסכון בחשמל"]
  },
  {
    id: "6",
    title: "סכנות בשימוש בסודה קאוסטית",
    description: "הסיכונים בשימוש בסודה קאוסטית ואלטרנטיבות בטוחות יותר",
    category: "בטיחות",
    path: "/blog/tips/caustic-soda-dangers",
    image: "/blog/caustic-soda.jpg",
    readTime: "5 דקות",
    publishDate: "25.02.2024",
    authorName: "מאסטר האינסטלציה",
    tags: ["בטיחות", "חומרים מסוכנים", "ניקוי סתימות"]
  },
  {
    id: "7",
    title: "שיפוץ חדר אמבטיה",
    description: "מדריך מקיף לשיפוץ חדר אמבטיה כולל טיפים והמלצות",
    category: "שיפוצים",
    path: "/blog/renovations/bathroom-renovation-haifa",
    image: "/blog/bathroom-renovation.jpg",
    readTime: "10 דקות",
    publishDate: "20.02.2024",
    authorName: "אשף האינסטלציה",
    tags: ["שיפוצים", "אמבטיה", "עיצוב פנים"]
  },
  {
    id: "8",
    title: "התמודדות עם אין מים בבית",
    description: "מדריך מעשי לפתרון בעיות כשאין מים בבית",
    category: "פתרון בעיות",
    path: "/blog/plumbing/no-water-at-home",
    image: "/blog/no-water.jpg",
    readTime: "4 דקות",
    publishDate: "15.02.2024",
    authorName: "מומחה האינסטלציה",
    tags: ["אין מים", "פתרון בעיות", "תחזוקת בית"]
  }
];

const categoryColors = {
  "איתור נזילות": "from-blue-600 to-cyan-500",
  "תחזוקת בית": "from-emerald-600 to-green-500",
  "אינסטלציה": "from-purple-600 to-pink-500",
  "טיפים והמלצות": "from-yellow-600 to-orange-500",
  "בטיחות": "from-red-600 to-pink-500",
  "שיפוצים": "from-indigo-600 to-purple-500",
  "פתרון בעיות": "from-blue-600 to-indigo-500"
};

export default function BlogComponent() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.7]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // טעינת המאמרים השמורים מה-localStorage
    const saved = localStorage.getItem('savedPosts');
    if (saved) {
      setSavedPosts(JSON.parse(saved));
    }

    // הפעלת הקרוסלה האוטומטית
    startAutoSlide();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // פונקציה להפעלת הקרוסלה האוטומטית
  const startAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % blogPosts.length);
    }, 7000); // החלפה כל 7 שניות
  };

  // פונקציה לשינוי השקופית
  const changeSlide = (direction: 'next' | 'prev') => {
    setCurrentIndex((prevIndex) => {
      const newIndex = direction === 'next'
        ? (prevIndex + 1) % blogPosts.length
        : (prevIndex - 1 + blogPosts.length) % blogPosts.length;
      return newIndex;
    });
    startAutoSlide(); // מתחיל את הטיימר מחדש
  };

  // שמירת מאמר למועדפים
  const toggleSavePost = (postId: string, event: React.MouseEvent) => {
    event.preventDefault();
    const newSavedPosts = savedPosts.includes(postId)
      ? savedPosts.filter(id => id !== postId)
      : [...savedPosts, postId];
    
    setSavedPosts(newSavedPosts);
    localStorage.setItem('savedPosts', JSON.stringify(newSavedPosts));
  };

  // שיתוף מאמר
  const sharePost = async (post: BlogPost, event: React.MouseEvent) => {
    event.preventDefault();
    
    const shareData = {
      title: post.title,
      text: post.description,
      url: window.location.origin + post.path
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  // הצגת המאמרים בקרוסלה
  const visiblePosts = [
    blogPosts[(currentIndex - 1 + blogPosts.length) % blogPosts.length],
    blogPosts[currentIndex],
    blogPosts[(currentIndex + 1) % blogPosts.length]
  ];

  return (
    <section className="relative py-20 px-4 md:px-8">
      <motion.div
        style={{ opacity }}
        className="relative max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <span className="text-sm font-medium text-cyan-400 bg-blue-900/20 px-4 py-2 rounded-full mb-4 inline-block border border-cyan-500/20">
              מאמרים מקצועיים
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold text-blue-100 mb-6"
          >
            המאמרים שלנו
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-blue-200 max-w-2xl mx-auto text-lg"
          >
            מידע מקצועי, טיפים והמלצות מצוות המומחים שלנו
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mt-8"
          />
        </div>

        {/* קרוסלת מאמרים */}
        <div className="relative overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out transform">
            {visiblePosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-full md:w-1/3 px-4 flex-shrink-0"
              >
                <div className="group relative">
                  {/* Glow Effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] opacity-30 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300`} />
                  
                  {/* Card Content */}
                  <div className="relative p-6 rounded-[2rem]">
                    <div className="relative z-10">
                      <Link href={post.path}>
                        <div className="relative h-64 w-full overflow-hidden rounded-[2rem]">
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/70 to-transparent z-10" />
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                            className="relative h-full w-full"
                          >
                            <Image
                              src={post.image}
                              alt={post.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </motion.div>
                          <div className="absolute top-6 right-6 z-20">
                            <span className={`inline-flex items-center px-4 py-1.5 text-sm font-medium rounded-full bg-gradient-to-r ${categoryColors[post.category as keyof typeof categoryColors] || "from-blue-600 to-cyan-500"} text-white shadow-lg shadow-black/20`}>
                              {post.category}
                            </span>
                          </div>

                          {/* כפתורי פעולה */}
                          <div className="absolute top-6 left-6 z-20 flex items-center space-x-2 space-x-reverse">
                            <motion.button
                              onClick={(e) => toggleSavePost(post.id, e)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                                savedPosts.includes(post.id)
                                  ? 'bg-blue-500/30 text-blue-200'
                                  : 'bg-gray-900/30 text-gray-300 hover:bg-blue-500/20'
                              }`}
                            >
                              <svg
                                className="w-5 h-5"
                                fill={savedPosts.includes(post.id) ? "currentColor" : "none"}
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                />
                              </svg>
                            </motion.button>

                            <motion.button
                              onClick={(e) => sharePost(post, e)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-full bg-gray-900/30 text-gray-300 hover:bg-blue-500/20 backdrop-blur-sm transition-colors duration-200"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                                />
                              </svg>
                            </motion.button>
                          </div>
                        </div>
                        <div className="relative mt-6">
                          {/* מידע על הכותב וזמן קריאה */}
                          <div className="flex items-center space-x-4 space-x-reverse mb-4 text-sm text-gray-400">
                            <div className="flex items-center">
                              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {post.readTime}
                            </div>
                            {post.authorName && (
                              <div className="flex items-center">
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                {post.authorName}
                              </div>
                            )}
                            <div className="flex items-center">
                              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              {post.publishDate}
                            </div>
                          </div>

                          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-200">
                            {post.title}
                          </h3>
                          <p className="text-gray-300 text-base mb-6 line-clamp-3">
                            {post.description}
                          </p>

                          {/* תגיות */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {post.tags.map(tag => (
                              <span key={tag} className="text-xs bg-blue-500/10 text-blue-300 px-2 py-1 rounded-full hover:bg-blue-500/20 transition-colors duration-200">
                                #{tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-cyan-400 text-sm font-medium group-hover:text-cyan-300 transition-colors duration-200">
                              קרא עוד
                              <motion.svg
                                className="w-5 h-5 mr-2 transform rotate-180"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                initial={{ x: 0 }}
                                animate={{ x: 5 }}
                                transition={{
                                  duration: 0.4,
                                  repeat: Infinity,
                                  repeatType: "reverse"
                                }}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                              </motion.svg>
                            </div>
                            <motion.div
                              className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 flex items-center justify-center group-hover:from-blue-500/20 group-hover:to-cyan-500/20 transition-all duration-200"
                              whileHover={{ scale: 1.1 }}
                              transition={{ duration: 0.2 }}
                            >
                              <svg
                                className="w-5 h-5 text-cyan-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                              </svg>
                            </motion.div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* כפתורי ניווט */}
          <button
            onClick={() => changeSlide('prev')}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-900/50 text-white p-2 rounded-full hover:bg-gray-900/70 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => changeSlide('next')}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-900/50 text-white p-2 rounded-full hover:bg-gray-900/70 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <div className="relative inline-block group">
            {/* Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-30 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
            
            <Link
              href="/blog"
              className="relative inline-flex items-center px-8 py-4 text-lg font-medium text-white rounded-full transition-all duration-300 hover:scale-105"
            >
              לכל המאמרים
              <motion.svg
                className="w-5 h-5 mr-2 transform rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </motion.svg>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
