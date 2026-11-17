"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface BlogPost {
  title: string;
  description: string;
  category: string;
  image: string;
  date: string;
  slug: string;
  readTime: string;
}

interface Category {
  name: string;
  slug: string;
  icon: string;
  color: string;
  tagColor: string;
}

const ALL_CATEGORIES: Category[] = [
  { 
    name: 'אינסטלציה', 
    slug: 'plumbing', 
    icon: '🔧',
    color: 'from-blue-600 to-blue-700',
    tagColor: 'bg-blue-600'
  },
  { 
    name: 'איתור נזילות', 
    slug: 'leak-detection', 
    icon: '💧',
    color: 'from-sky-600 to-sky-700',
    tagColor: 'bg-sky-600'
  },
  { 
    name: 'שיפוצים', 
    slug: 'renovations', 
    icon: '🏠',
    color: 'from-indigo-600 to-indigo-700',
    tagColor: 'bg-indigo-600'
  },
  { 
    name: 'תחזוקת בית', 
    slug: 'housekeeping', 
    icon: '🛠️',
    color: 'from-cyan-600 to-cyan-700',
    tagColor: 'bg-cyan-600'
  },
  { 
    name: 'טיפים', 
    slug: 'tips', 
    icon: '💡',
    color: 'from-blue-400 to-blue-500',
    tagColor: 'bg-blue-400'
  },
];

interface BlogComponentProps {
  // קטגוריות שיוצגו. אם לא מועבר, יוצגו כל הקטגוריות
  categories?: string[];
  // האם להציג את כפתור "הכל". ברירת מחדל: true
  showAllButton?: boolean;
  // קטגוריה התחלתית נבחרת. אם לא מועבר, יתחיל עם "הכל"
  defaultCategory?: string;
}

// פונקציית ערבוב מערך (Fisher-Yates shuffle algorithm)
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// הוספת קומפוננטת סקלטון לואדר
function BlogPostSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200" />
      <div className="p-6">
        <div className="flex items-center gap-4 mb-3">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-4 w-4 bg-gray-200 rounded-full" />
          <div className="h-4 w-16 bg-gray-200 rounded" />
        </div>
        <div className="h-6 w-3/4 bg-gray-200 rounded mb-3" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-5/6 bg-gray-200 rounded" />
          <div className="h-4 w-4/6 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}

export default function BlogComponent({ 
  categories: selectedCategories, 
  showAllButton = true,
  defaultCategory = 'all'
}: BlogComponentProps = {}) {
  const categories = useMemo(() => 
    selectedCategories 
      ? ALL_CATEGORIES.filter(cat => selectedCategories.includes(cat.slug))
      : ALL_CATEGORIES,
    [selectedCategories]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // טעינת המאמרים פעם אחת בלבד
  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      // אם כבר טענו מאמרים, לא נטען שוב
      if (isInitialized) return;

      try {
        setIsLoading(true);
        const response = await fetch('/api/blog');
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        const data = await response.json();
        
        if (!isMounted) return;

        // סינון המאמרים לפי הקטגוריות שנבחרו
        const filteredData = selectedCategories 
          ? data.filter((post: BlogPost) => selectedCategories.includes(post.category))
          : data;
        
        setPosts(filteredData);
        setIsInitialized(true);
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'An error occurred');
          console.error('Error fetching posts:', err);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, [selectedCategories, isInitialized]); // הוספנו isInitialized לתלויות

  // עדכון המאמרים המסוננים כשמשתנה הקטגוריה הנבחרת
  useEffect(() => {
    if (!posts.length) return;
    
    if (selectedCategory === 'all') {
      setFilteredPosts(shuffleArray(posts));
    } else {
      setFilteredPosts(posts.filter(post => post.category === selectedCategory));
    }
  }, [selectedCategory, posts]);

  // אם עדיין לא טענו מאמרים, נציג את הסקלטון לואדר
  if (isLoading && !isInitialized) {
    return (
      <section className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          {/* כותרת ראשית - סקלטון */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block w-32 h-8 bg-gray-200 rounded-full mb-6 animate-pulse" />
            <div className="h-12 w-3/4 bg-gray-200 rounded mb-6 mx-auto animate-pulse" />
            <div className="h-6 w-2/3 bg-gray-200 rounded mx-auto animate-pulse" />
          </div>

          {/* קטגוריות - סקלטון */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-28 h-12 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>

          {/* מאמרים - סקלטון */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <BlogPostSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 py-8">
        <p>שגיאה בטעינת המאמרים: {error}</p>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* כותרת ראשית */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-bold mb-6">
            הבלוג שלנו
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מאמרים מקצועיים ומידע שימושי
          </h2>
          <p className="text-xl text-gray-600">
            כל המידע שאתם צריכים בנושאי אינסטלציה, איתור נזילות ותחזוקת הבית
          </p>
        </motion.div>

        {/* קטגוריות */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          viewport={{ once: true }}
        >
          {showAllButton && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              הכל
            </motion.button>
          )}
          {categories.map((category) => (
            <motion.button
              key={category.slug}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.slug)}
              className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                selectedCategory === category.slug
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* קרוסלת מאמרים */}
        <motion.div 
          className="relative px-4"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="!pb-14"
          >
            {filteredPosts.map((post, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 1, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden group h-full"
                >
                  <Link href={post.slug}>
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className={`inline-block ${categories.find(cat => cat.slug === post.category)?.tagColor || 'bg-blue-500'} text-white text-sm px-3 py-1 rounded-full`}>
                          {categories.find(cat => cat.slug === post.category)?.name}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <span>{new Date(post.date).toLocaleDateString('he-IL')}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-3 mb-4">
                        {post.description}
                      </p>
                      <div className="flex items-center text-blue-600 font-medium">
                        קרא עוד
                        <svg
                          className="w-5 h-5 mr-2 transform transition-transform group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Custom Swiper Navigation Styles */}
        <style jsx global>{`
          .swiper-button-next,
          .swiper-button-prev {
            color: #2563eb;
            background: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          }

          .swiper-button-next:after,
          .swiper-button-prev:after {
            font-size: 20px;
          }

          .swiper-button-disabled {
            opacity: 0.5;
          }

          .swiper-pagination-bullet {
            background: #2563eb;
          }

          .swiper-pagination-bullet-active {
            background: #2563eb;
          }
        `}</style>
      </div>
    </section>
  );
}
