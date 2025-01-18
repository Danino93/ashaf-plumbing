"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import React, { Component, ErrorInfo, ReactNode } from "react";
import Header from "@/app/components/Header";
import Image from "next/image";
import BotAndCall from "@/app/components/BotAndCall";
import Footer from "@/app/components/Footer";
import Head from "next/head";
import CountUp from "react-countup";
import ProfessionalDictionary from "@/app/components/milon";

// Schema Markup for Blog
const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "בלוג אשף האינסטלציה",
  description: "מאמרים, טיפים והמלצות מקצועיות בתחום האינסטלציה והשיפוצים",
  publisher: {
    "@type": "Organization",
    name: "אשף האינסטלציה",
    logo: {
      "@type": "ImageObject",
      url: "/logo.png",
    },
  },
};

// קטגוריות המאמרים
const blogCategories = [
  { id: "all", label: "הכל", icon: "📚" },
  { id: "plumbing", label: "אינסטלציה", icon: "🔧" },
  { id: "leaks", label: "איתור נזילות", icon: "💧" },
  { id: "renovation", label: "שיפוצים", icon: "🏗️" },
  { id: "maintenance", label: "תחזוקת בית", icon: "🏠" },
  { id: "tips", label: "טיפים והמלצות", icon: "💡" },
];

// אפשרויות מיון
const sortOptions = [
  { id: "date-desc", label: "חדש ביותר", icon: "🔽" },
  { id: "date-asc", label: "ישן ביותר", icon: "🔼" },
  { id: "popular", label: "הכי פופולרי", icon: "🔥" },
  { id: "views", label: "הכי נצפה", icon: "👁️" },
];

// מאמרים לדוגמה
const blogPosts = [
  {
    id: 1,
    title: "איך לזהות נזילות נסתרות בבית",
    description:
      "מדריך מקיף לזיהוי נזילות נסתרות בבית שלכם, כולל טיפים מקצועיים ופתרונות",
    category: "leaks",
    image: "/blog/leak-detection.jpg",
    date: "2024-01-15",
    readTime: "5 דקות",
    author: "יוסי כהן",
    authorImage: "/team/yossi.jpg",
    isPopular: true,
    views: 1250,
    likes: 45,
    tags: ["נזילות", "תחזוקת בית", "איתור נזילות"],
    content: {
      excerpt:
        "גילוי נזילות מים נסתרות בבית הוא אתגר משמעותי שדורש תשומת לב מיוחדת...",
      sections: [
        {
          title: "סימנים לנזילות נסתרות",
          content: "ישנם מספר סימנים שיכולים להעיד על נזילות נסתרות בבית...",
        },
      ],
    },
  },
  {
    id: 2,
    title: "מדריך לתחזוקת מערכת האינסטלציה",
    description: "כל מה שצריך לדעת על תחזוקה שוטפת של מערכת האינסטלציה הביתית",
    category: "plumbing",
    image: "/blog/plumbing-maintenance.jpg",
    date: "2024-01-10",
    readTime: "7 דקות",
    author: "דוד לוי",
    authorImage: "/team/david.jpg",
    isPopular: true,
    views: 980,
    likes: 38,
    tags: ["אינסטלציה", "תחזוקה", "טיפים"],
    content: {
      excerpt: "תחזוקה נכונה של מערכת האינסטלציה יכולה למנוע בעיות רבות...",
      sections: [
        {
          title: "בדיקות תקופתיות",
          content: "מומלץ לבצע בדיקות תקופתיות למערכת האינסטלציה...",
        },
      ],
    },
  },
];

// Error Boundary Component
interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error:", error);
    console.error("Error Info:", errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-4">משהו השתבש</h2>
          <p className="text-gray-600 mb-6">
            אנחנו מתנצלים על התקלה. נסו לרענן את העמוד.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
          >
            רענן עמוד
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function Blog() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();

  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState("date-desc");
  const [searchTerm, setSearchTerm] = useState("");

  // Performance Optimization - Intersection Observer for Lazy Loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const lazyImage = entry.target as HTMLImageElement;
            if (lazyImage.dataset.src) {
              lazyImage.src = lazyImage.dataset.src;
              lazyImage.classList.remove("lazy");
              observer.unobserve(lazyImage);
            }
          }
        });
      },
      {
        rootMargin: "50px",
      }
    );

    const lazyImages = document.querySelectorAll("img.lazy");
    lazyImages.forEach((img) => observer.observe(img));

    return () => {
      lazyImages.forEach((img) => observer.unobserve(img));
    };
  }, []);

  // Performance Optimization - Debounced Scroll Handler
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

  // פילטור ומיון המאמרים
  const filteredAndSortedPosts = blogPosts
    .filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category === selectedCategory;
      const matchesSearch =
        searchTerm === "" ||
        post.title.includes(searchTerm) ||
        post.description.includes(searchTerm) ||
        post.tags.some((tag) => tag.includes(searchTerm));
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (selectedSort) {
        case "date-desc":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "date-asc":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "popular":
          return b.likes - a.likes;
        case "views":
          return b.views - a.views;
        default:
          return 0;
      }
    });

  return (
    <>
      <Head>
        {/* Meta Tags */}
        <title>בלוג אשף האינסטלציה - טיפים והמלצות מקצועיות</title>
        <meta
          name="description"
          content="מאמרים, טיפים והמלצות מקצועיות בתחום האינסטלציה והשיפוצים. למדו מהמומחים שלנו על תחזוקת בית נכונה."
        />
        <meta
          name="keywords"
          content="אינסטלציה, שיפוצים, תחזוקת בית, נזילות, תיקונים, טיפים מקצועיים"
        />

        {/* Open Graph Tags */}
        <meta property="og:title" content="בלוג אשף האינסטלציה" />
        <meta
          property="og:description"
          content="מאמרים, טיפים והמלצות מקצועיות בתחום האינסטלציה והשיפוצים"
        />
        <meta property="og:image" content="/blog/featured-image.jpg" />
        <meta property="og:type" content="website" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="בלוג אשף האינסטלציה" />
        <meta
          name="twitter:description"
          content="מאמרים, טיפים והמלצות מקצועיות בתחום האינסטלציה והשיפוצים"
        />
        <meta name="twitter:image" content="/blog/featured-image.jpg" />

        {/* Schema Markup */}
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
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
              {Array.from({ length: 20 }).map((_, i) => (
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
                המומחים שלנו מביאים לכם את הידע המקצועי ביותר
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600"
              >
                הבלוג המקצועי לעולם האינסטלציה
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xl text-gray-600 mb-12 leading-relaxed"
              >
                גלו מאמרים מקצועיים, טיפים שימושיים והדרכות מפורטות שיעזרו לכם
                להבין, לתחזק ולפתור בעיות אינסטלציה בקלות. הצטרפו לאלפי הקוראים
                שכבר לומדים מהמומחים שלנו.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-4 justify-center items-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-lg transition-all"
                >
                  התחל ללמוד עכשיו
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 transition-all"
                >
                  גלה את המדריכים שלנו
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Blog Content Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            {/* Search and Filters */}
            <div className="max-w-6xl mx-auto mb-12">
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="חפש מאמרים..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-6 py-4 bg-white/80 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    🔍
                  </span>
                </div>
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="appearance-none w-full md:w-48 px-6 py-4 bg-white/80 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-700"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.icon} {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-3 mb-8">
                {blogCategories.map((category) => (
                  <motion.button
                    key={category.id}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 backdrop-blur-xl shadow-sm hover:shadow-lg ${
                      selectedCategory === category.id
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg ring-2 ring-blue-500/20"
                        : "bg-white/80 text-gray-600 hover:bg-white/90 border border-blue-100 hover:border-blue-200"
                    }`}
                  >
                    <span className="inline-block ml-2">{category.icon}</span>
                    {category.label}
                  </motion.button>
                ))}
              </div>

              {/* Blog Posts Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx0fHRsdHSIeHx8dIigjJCUmJSQkIiYoMDAwKC86OjU9PUJDREVERkhGRkxMTExDQ0P/2wBDAR"
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      {post.isPopular && (
                        <div className="absolute top-4 right-4">
                          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg">
                            פופולרי
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      {/* Meta Information */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">
                            {post.date}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className="text-sm text-gray-500">
                            {post.readTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mr-auto">
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <span>👁️</span>
                            {post.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <span>❤️</span>
                            {post.likes}
                          </span>
                        </div>
                      </div>

                      {/* Title and Description */}
                      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Author and Read More */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="relative w-8 h-8 rounded-full overflow-hidden">
                            <Image
                              src={post.authorImage}
                              alt={post.author}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-700">
                            {post.author}
                          </span>
                        </div>
                        <Link href={`/blog/${post.id}`}>
                          <motion.span
                            whileHover={{ x: 5 }}
                            className="text-blue-600 font-medium hover:text-blue-700 transition-colors flex items-center gap-1"
                          >
                            קרא עוד
                            <span>←</span>
                          </motion.span>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts Section - Updated */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50/50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                ⭐ תוכן מומלץ
              </motion.span>
              <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                המאמרים המובילים שלנו
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                מאמרים נבחרים שיעזרו לכם להבין טוב יותר את עולם האינסטלציה
                ולפתור בעיות נפוצות
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {blogPosts
                .filter((post) => post.isPopular)
                .slice(0, 2)
                .map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute bottom-6 left-6 right-6 z-20">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                            {post.category}
                          </span>
                          <span className="text-white/90 text-sm">
                            {post.readTime} קריאה
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src={post.authorImage}
                            alt={post.author}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {post.author}
                          </div>
                          <div className="text-sm text-gray-500">
                            {post.date}
                          </div>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-6 line-clamp-3">
                        {post.content.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-gray-500">
                          <span className="flex items-center gap-1">
                            <span>👁️</span>
                            {post.views.toLocaleString()} צפיות
                          </span>
                          <span className="flex items-center gap-1">
                            <span>❤️</span>
                            {post.likes} לייקים
                          </span>
                        </div>
                        <Link href={`/blog/${post.id}`}>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-3 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors"
                          >
                            קרא עוד
                          </motion.button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>

        {/* Hot Topics Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-red-500/10 text-red-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                🔥 נושאים חמים
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">
                הנושאים המדוברים ביותר
              </h2>
              <p className="text-gray-600">
                הנושאים שהכי מעניינים את הקוראים שלנו
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "איתור נזילות", count: 15, icon: "💧", color: "blue" },
                { title: "חסכון במים", count: 12, icon: "💰", color: "green" },
                { title: "תחזוקת בית", count: 10, icon: "🏠", color: "yellow" },
                { title: "שיפוצים", count: 8, icon: "🔨", color: "purple" },
              ].map((topic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`bg-${topic.color}-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all`}
                >
                  <div className="text-4xl mb-4">{topic.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{topic.title}</h3>
                  <p className="text-gray-600">{topic.count} מאמרים</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Guides Section - Updated */}
        <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-600 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/30" />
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
                📊 מדריכים מובילים
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-white">
                המדריכים המקיפים שלנו
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                מדריכים מקצועיים שיעזרו לכם להבין לעומק את עולם האינסטלציה
                והתחזוקה
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "המדריך המלא לאיתור נזילות",
                  description:
                    "למדו כיצד לזהות ולטפל בנזילות מים בצורה מקצועית",
                  icon: "🔍",
                  chapters: 5,
                  readTime: "15 דקות",
                  level: "מתחילים",
                  popularity: "פופולרי",
                  topics: [
                    "זיהוי נזילות",
                    "כלי עבודה",
                    "תיקון נזילות",
                    "מניעה",
                    "תחזוקה",
                  ],
                },
                {
                  title: "תחזוקת מערכת אינסטלציה",
                  description:
                    "מדריך מעמיק לתחזוקה נכונה של מערכת האינסטלציה הביתית",
                  icon: "🔧",
                  chapters: 4,
                  readTime: "12 דקות",
                  level: "מתקדמים",
                  popularity: "חדש",
                  topics: [
                    "בדיקות תקופתיות",
                    "ניקוי מערכות",
                    "החלפת חלקים",
                    "שדרוגים",
                  ],
                },
                {
                  title: "חיסכון בצריכת המים",
                  description:
                    "שיטות מוכחות לחיסכון משמעותי בצריכת המים הביתית",
                  icon: "💧",
                  chapters: 3,
                  readTime: "10 דקות",
                  level: "לכולם",
                  popularity: "מומלץ",
                  topics: ["מוצרי חיסכון", "הרגלי צריכה", "מעקב וניטור"],
                },
              ].map((guide, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden group"
                >
                  {/* Guide Header */}
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-4xl transform group-hover:scale-110 transition-transform">
                        {guide.icon}
                      </div>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-white/10 text-white text-sm rounded-full">
                          {guide.level}
                        </span>
                        <span className="px-3 py-1 bg-blue-500/20 text-blue-100 text-sm rounded-full">
                          {guide.popularity}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-blue-100 text-sm">{guide.description}</p>
                  </div>

                  {/* Guide Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-blue-100 text-sm mb-6">
                      <span className="flex items-center gap-1">
                        <span>📖</span>
                        {guide.chapters} פרקים
                      </span>
                      <span className="flex items-center gap-1">
                        <span>⏱️</span>
                        {guide.readTime}
                      </span>
                    </div>

                    {/* Topics */}
                    <div className="space-y-2 mb-6">
                      {guide.topics.map((topic, topicIndex) => (
                        <motion.div
                          key={topicIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + topicIndex * 0.1 }}
                          className="flex items-center gap-2 text-sm text-blue-100"
                        >
                          <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                            ✓
                          </div>
                          {topic}
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-3 rounded-xl bg-white text-blue-600 font-medium hover:bg-blue-50 transition-colors"
                      >
                        התחל ללמוד
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                      >
                        ↗️
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition-all inline-flex items-center gap-2"
              >
                <span>גלה את כל המדריכים שלנו</span>
                <span>→</span>
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section - Compact Version */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-purple-500/10 text-purple-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                ❓ שאלות נפוצות
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
                כל מה שרציתם לדעת
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                התשובות לשאלות הנפוצות ביותר בתחום האינסטלציה והתחזוקה
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* FAQ Content */}
              <div className="space-y-4">
                {[
                  {
                    question: "איך מזהים נזילת מים נסתרת?",
                    answer: [
                      "כתמי רטיבות או עובש על הקירות והתקרה",
                      "חשבון מים גבוה באופן חריג",
                      "ירידה פתאומית בלחץ המים",
                      "רעשים חריגים בצנרת",
                      "ריח של טחב או עובש",
                    ],
                    icon: "💧",
                    category: "איתור נזילות",
                  },
                  {
                    question: "כל כמה זמן צריך לבצע בדיקת אינסטלציה?",
                    answer: [
                      "בדיקה מקיפה אחת לשנה",
                      "בדיקת לחץ מים כל 3-4 חודשים",
                      "בדיקת דוד שמש פעמיים בשנה",
                      "ניקוי סיפונים כל חודשיים",
                      "בדיקת אטימות גג לפני החורף",
                    ],
                    icon: "🔍",
                    category: "תחזוקה שוטפת",
                  },
                  {
                    question: "מה עושים במקרה של פיצוץ צינור?",
                    answer: [
                      "סגירה מיידית של ברז המים הראשי",
                      "ניקוז המים שנותרו בצנרת",
                      "צילום וסימון מיקום הפיצוץ",
                      "הזמנת אינסטלטור מוסמך",
                      "תיעוד הנזק לביטוח",
                    ],
                    icon: "🚰",
                    category: "מצבי חירום",
                  },
                  {
                    question: "איך מונעים סתימות בכיורים?",
                    answer: [
                      "שימוש במסננת בכל הכיורים",
                      "הימנעות משפיכת שמן ושומנים",
                      "שטיפה במים חמים באופן קבוע",
                      "ניקוי שוטף של סיפונים",
                      "שימוש בחומרי ניקוי מתאימים",
                    ],
                    icon: "🧹",
                    category: "תחזוקה מונעת",
                  },
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="mb-4"
                  >
                    <motion.div
                      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer overflow-hidden"
                      onClick={() =>
                        setOpenFaqIndex(openFaqIndex === index ? null : index)
                      }
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center text-xl">
                              {faq.icon}
                            </div>
                            <div>
                              <span className="text-sm text-purple-600 bg-purple-500/10 px-3 py-1 rounded-full">
                                {faq.category}
                              </span>
                              <h3 className="text-lg font-bold mt-2 group-hover:text-purple-600 transition-colors">
                                {faq.question}
                              </h3>
                            </div>
                          </div>
                          <motion.div
                            animate={{
                              rotate: openFaqIndex === index ? 180 : 0,
                            }}
                            transition={{ duration: 0.2 }}
                            className="w-6 h-6 flex items-center justify-center"
                          >
                            ↓
                          </motion.div>
                        </div>

                        <motion.div
                          initial={false}
                          animate={{
                            height: openFaqIndex === index ? "auto" : 0,
                            opacity: openFaqIndex === index ? 1 : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4">
                            <ul className="space-y-2 text-gray-600 mr-14">
                              {faq.answer.map((point, pointIndex) => (
                                <motion.li
                                  key={pointIndex}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: pointIndex * 0.1 }}
                                  className="flex items-center gap-2"
                                >
                                  <div className="w-5 h-5 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center flex-shrink-0 text-sm">
                                    ✓
                                  </div>
                                  {point}
                                </motion.li>
                              ))}
                            </ul>
                            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                              <span className="text-gray-500 flex items-center gap-1">
                                <span>👍</span> מועיל?
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="text-purple-600 hover:text-purple-700 flex items-center gap-1"
                              >
                                שתף שאלה
                                <span className="transform group-hover:rotate-45 transition-transform">
                                  ↗️
                                </span>
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Water Usage Calculator */}
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="sticky top-24 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] p-8 overflow-hidden"
                >
                  {/* Background Effects */}
                  <div className="absolute inset-0 overflow-hidden">
                    {/* Animated Water Waves */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute bottom-0 left-0 right-0 h-64 opacity-10"
                        style={{
                          background: `linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))`,
                          transform: `translateY(${50 + i * 20}%)`,
                        }}
                        animate={{
                          translateY: [`${50 + i * 20}%`, `${30 + i * 20}%`],
                        }}
                        transition={{
                          duration: 3 + i,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                        }}
                      />
                    ))}

                    {/* Floating Bubbles */}
                    {[...Array(10)].map((_, i) => (
                      <motion.div
                        key={`bubble-${i}`}
                        className="absolute w-2 h-2 bg-white/20 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          bottom: 0,
                        }}
                        animate={{
                          y: [0, -200 - Math.random() * 100],
                          x: [0, (Math.random() - 0.5) * 50],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 4 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      />
                    ))}
                  </div>

                  <div className="relative">
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform"
                      >
                        <span className="text-4xl">💧</span>
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-2 text-white">
                        מחשבון צריכת מים
                      </h3>
                      <p className="text-blue-100">
                        חשב את צריכת המים החודשית שלך
                      </p>
                    </div>

                    <div className="space-y-6">
                      {[
                        {
                          label: "מספר נפשות בבית",
                          icon: "👥",
                          type: "number",
                          min: 1,
                          max: 10,
                          defaultValue: 4,
                        },
                        {
                          label: "מספר מקלחות ביום",
                          icon: "🚿",
                          type: "number",
                          min: 0,
                          max: 20,
                          defaultValue: 2,
                        },
                        {
                          label: "הפעלות מכונת כביסה בשבוע",
                          icon: "🧺",
                          type: "number",
                          min: 0,
                          max: 20,
                          defaultValue: 3,
                        },
                        {
                          label: "הדחות אסלה ביום",
                          icon: "🚽",
                          type: "number",
                          min: 0,
                          max: 30,
                          defaultValue: 15,
                        },
                      ].map((field, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="relative group"
                        >
                          <label className="flex items-center gap-2 text-white mb-2">
                            <motion.span
                              whileHover={{ scale: 1.2, rotate: 10 }}
                              className="text-xl"
                            >
                              {field.icon}
                            </motion.span>
                            {field.label}
                          </label>
                          <div className="relative">
                            <input
                              type={field.type}
                              min={field.min}
                              max={field.max}
                              defaultValue={field.defaultValue}
                              className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-xl text-white placeholder-blue-200 border border-white/20 focus:ring-2 focus:ring-white/30 focus:border-transparent outline-none transition-all group-hover:bg-white/20"
                            />
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex gap-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                              >
                                -
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                              >
                                +
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}

                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mt-8 p-6 bg-white/10 backdrop-blur-xl rounded-xl text-white text-center relative overflow-hidden group"
                      >
                        {/* Animated Background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative">
                          <div className="text-sm mb-1">
                            צריכה חודשית משוערת
                          </div>
                          <div className="text-5xl font-bold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-100">
                            <CountUp end={15.3} decimals={1} duration={2} /> מ"ק
                          </div>
                          <div className="text-lg text-blue-200">
                            עלות משוערת: ₪<CountUp end={120} duration={2} />
                          </div>
                        </div>
                      </motion.div>

                      <div className="text-center mt-6">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-8 py-4 bg-white text-blue-600 rounded-xl font-medium hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl relative overflow-hidden group"
                        >
                          <span className="relative z-10">חשב מחדש</span>
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.button>
                      </div>

                      <div className="mt-6 text-sm text-blue-200 text-center">
                        * החישוב הוא הערכה בלבד ומבוסס על ממוצעי צריכה טיפוסיים
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section - Updated */}
        <section className="py-20 bg-gradient-to-br from-indigo-600 to-blue-600 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/30" />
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
                📊 במספרים
              </motion.div>
              <h2 className="text-4xl font-bold mb-4 text-white">
                הצלחה מוכחת במספרים
              </h2>
              <p className="text-xl text-blue-100">
                הנתונים מדברים בעד עצמם - הצטרפו לאלפי הלקוחות המרוצים שלנו
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                {
                  number: 1000,
                  suffix: "+",
                  label: "מאמרים מקצועיים",
                  icon: "📚",
                  description: "תוכן איכותי ומקצועי",
                },
                {
                  number: 50000,
                  suffix: "+",
                  label: "קוראים חודשיים",
                  icon: "👥",
                  description: "קהילה פעילה וצומחת",
                },
                {
                  number: 5000,
                  suffix: "+",
                  label: "שיתופים ברשת",
                  icon: "🔄",
                  description: "תוכן שמעניין ומועיל",
                },
                {
                  number: 4.9,
                  suffix: "",
                  label: "דירוג ממוצע",
                  icon: "⭐",
                  description: "שביעות רצון גבוהה",
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative group"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                      className="text-4xl mb-4 transform group-hover:scale-110 transition-transform"
                    >
                      {stat.icon}
                    </motion.div>
                    <motion.div
                      className="text-4xl font-bold text-white mb-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.4 }}
                    >
                      <CountUp
                        end={stat.number}
                        duration={2}
                        decimals={stat.number === 4.9 ? 1 : 0}
                        suffix={stat.suffix}
                      />
                    </motion.div>
                    <div className="text-xl font-medium text-blue-100 mb-2">
                      {stat.label}
                    </div>
                    <div className="text-sm text-blue-200">
                      {stat.description}
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/0 via-blue-400/10 to-blue-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition-all inline-flex items-center gap-2"
              >
                <span>הצטרפו לקהילה שלנו</span>
                <span>→</span>
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Quick Tips Section - Updated */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-yellow-500/10 text-yellow-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                💡 טיפים מהירים
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">
                טיפים שימושיים לתחזוקת הבית
              </h2>
              <p className="text-gray-600">
                טיפים מקצועיים שיעזרו לכם לחסוך זמן וכסף
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: "חיסכון במים",
                    tips: [
                      "התקנת חסכמים בברזים",
                      "תיקון נזילות מיידי",
                      "שימוש במכונת כביסה מלאה",
                    ],
                    icon: "💧",
                    category: "חיסכון",
                  },
                  {
                    title: "תחזוקה שוטפת",
                    tips: [
                      "ניקוי סיפונים חודשי",
                      "בדיקת לחץ מים תקופתית",
                      "ניקוי פילטרים",
                    ],
                    icon: "🔧",
                    category: "תחזוקה",
                  },
                  {
                    title: "מניעת נזקים",
                    tips: [
                      "בדיקת נזילות שבועית",
                      "איטום חדרים רטובים",
                      "טיפול מונע באבנית",
                    ],
                    icon: "🛡️",
                    category: "מניעה",
                  },
                  {
                    title: "חירום",
                    tips: [
                      "מיקום ברז מים ראשי",
                      "מספרי טלפון חירום",
                      "ערכת כלים בסיסית",
                    ],
                    icon: "🚨",
                    category: "חירום",
                  },
                ].map((tipGroup, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-600 flex items-center justify-center text-2xl">
                          {tipGroup.icon}
                        </div>
                        <div>
                          <span className="text-sm text-yellow-600 bg-yellow-500/10 px-3 py-1 rounded-full">
                            {tipGroup.category}
                          </span>
                          <h3 className="text-lg font-bold mt-1">
                            {tipGroup.title}
                          </h3>
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {tipGroup.tips.map((tip, tipIndex) => (
                          <motion.li
                            key={tipIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + tipIndex * 0.1 }}
                            className="flex items-center gap-2 text-gray-600"
                          >
                            <div className="w-5 h-5 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center flex-shrink-0 text-sm">
                              ✓
                            </div>
                            {tip}
                          </motion.li>
                        ))}
                      </ul>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full mt-4 py-2 px-4 rounded-lg bg-gray-50 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 transition-all text-sm flex items-center justify-center gap-2"
                      >
                        <span>קרא עוד</span>
                        <span>→</span>
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick Action Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-bold hover:shadow-lg transition-all inline-flex items-center gap-2"
                >
                  <span>גלה עוד טיפים שימושיים</span>
                  <span>→</span>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Learning Path Section */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-green-500/10 text-green-600 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                📚 מסלול למידה
              </motion.div>
              <h2 className="text-3xl font-bold mb-4">למדו צעד אחר צעד</h2>
              <p className="text-gray-600">
                מסלול למידה מובנה להכרת עולם האינסטלציה והתחזוקה
              </p>
            </div>

            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gradient-to-b from-blue-500 to-green-500 hidden md:block" />

              <div className="space-y-8">
                {[
                  {
                    level: "מתחילים",
                    icon: "🌱",
                    color: "green",
                    articles: [
                      { title: "מושגי יסוד באינסטלציה", duration: "5 דקות" },
                      { title: "הכרת כלי העבודה הבסיסיים", duration: "8 דקות" },
                      { title: "זיהוי ראשוני של תקלות", duration: "10 דקות" },
                    ],
                  },
                  {
                    level: "מתקדמים",
                    icon: "🚀",
                    color: "blue",
                    articles: [
                      { title: "תיקון נזילות מתקדם", duration: "12 דקות" },
                      { title: "החלפת צנרת מקצועית", duration: "15 דקות" },
                      { title: "איתור נזילות נסתרות", duration: "10 דקות" },
                    ],
                  },
                  {
                    level: "מקצועיים",
                    icon: "👨‍🔧",
                    color: "purple",
                    articles: [
                      { title: "תכנון מערכות אינסטלציה", duration: "20 דקות" },
                      {
                        title: "פתרונות מתקדמים לבעיות מורכבות",
                        duration: "18 דקות",
                      },
                      { title: "שיטות עבודה מתקדמות", duration: "15 דקות" },
                    ],
                  },
                ].map((level, levelIndex) => (
                  <motion.div
                    key={levelIndex}
                    initial={{ opacity: 0, x: levelIndex % 2 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: levelIndex * 0.2 }}
                    className={`relative md:w-1/2 ${
                      levelIndex % 2 ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    {/* Level Badge */}
                    <div
                      className={`absolute top-0 ${
                        levelIndex % 2 ? "md:-right-12" : "md:-left-12"
                      } w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center z-10 hidden md:flex`}
                    >
                      <div className="text-4xl">{level.icon}</div>
                    </div>

                    {/* Content Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="text-3xl md:hidden">{level.icon}</div>
                        <div>
                          <h3 className="text-2xl font-bold">{level.level}</h3>
                          <p className="text-gray-600">שלב {levelIndex + 1}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {level.articles.map((article, articleIndex) => (
                          <motion.div
                            key={articleIndex}
                            whileHover={{ x: 10 }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all cursor-pointer group"
                          >
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                              {articleIndex + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium group-hover:text-blue-600 transition-colors">
                                {article.title}
                              </h4>
                              <p className="text-sm text-gray-500">
                                ⏱️ {article.duration}
                              </p>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                              →
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-6">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-full py-3 rounded-xl bg-gradient-to-r from-${level.color}-500 to-${level.color}-600 text-white font-medium hover:shadow-lg transition-all`}
                        >
                          התחל ללמוד
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Video Content Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/20" />
            {/* Background Pattern - Updated */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.05'/%3E%3C/svg%3E")`,
                backgroundSize: "100px 100px",
              }}
            />
          </div>
          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                🎥 וידאו ותוכן מצולם
              </motion.div>
              <h2 className="text-3xl font-bold mb-4 text-white">
                סרטוני הדרכה מקצועיים
              </h2>
              <p className="text-gray-300">
                צפו בסרטוני ההדרכה שלנו ולמדו טכניקות מקצועיות
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "איך לאתר נזילה נסתרת",
                  duration: "05:22",
                  views: "1.2K",
                  thumbnail: "/blog/video-leak.jpg",
                  category: "איתור נזילות",
                  level: "מתחיל",
                },
                {
                  title: "החלפת ברז בכיור המטבח",
                  duration: "08:15",
                  views: "2.5K",
                  thumbnail: "/blog/video-faucet.jpg",
                  category: "תיקונים",
                  level: "מתקדם",
                },
                {
                  title: "ניקוי סתימה בכיור",
                  duration: "03:45",
                  views: "3.1K",
                  thumbnail: "/blog/video-clog.jpg",
                  category: "תחזוקה",
                  level: "מתחיל",
                },
                {
                  title: "התקנת מסנן מים",
                  duration: "12:30",
                  views: "980",
                  thumbnail: "/blog/video-filter.jpg",
                  category: "התקנות",
                  level: "מתקדם",
                },
                {
                  title: "טיפול בדוד שמש",
                  duration: "07:15",
                  views: "1.5K",
                  thumbnail: "/blog/video-boiler.jpg",
                  category: "תחזוקה",
                  level: "מתקדם",
                },
                {
                  title: "בדיקת לחץ מים",
                  duration: "04:50",
                  views: "2.2K",
                  thumbnail: "/blog/video-pressure.jpg",
                  category: "בדיקות",
                  level: "מתחיל",
                },
              ].map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video rounded-xl overflow-hidden">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx0fHRsdHSIeHx8dIigjJCUmJSQkIiYoMDAwKC86OjU9PUJDREVERkhGRkxMTExDQ0P/2wBDAR"
                      className="object-cover transform group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center cursor-pointer group-hover:bg-blue-500 transition-colors"
                      >
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-gray-900 group-hover:border-l-white border-b-8 border-b-transparent ml-1" />
                      </motion.div>
                    </div>
                    {/* Duration Badge */}
                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 text-white text-sm rounded-full">
                      {video.duration}
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-sm rounded-full">
                        {video.category}
                      </span>
                      <span className="px-3 py-1 bg-green-500/10 text-green-400 text-sm rounded-full">
                        {video.level}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                      {video.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-gray-400 text-sm">
                      <span className="flex items-center gap-1">
                        <span>👁️</span>
                        {video.views} צפיות
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Featured Video */}
            <div className="mt-16">
              <div className="bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(8,_112,_184,_0.3)] overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 p-8">
                  <div className="relative aspect-video rounded-xl overflow-hidden">
                    <Image
                      src="/blog/video-featured.jpg"
                      alt="סדרת וידאו מיוחדת"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-500 transition-colors"
                      >
                        <div className="w-0 h-0 border-t-10 border-t-transparent border-l-16 border-l-gray-900 hover:border-l-white border-b-10 border-b-transparent ml-1" />
                      </motion.div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="inline-block bg-blue-500/20 text-blue-300 px-4 py-1 rounded-full text-sm font-medium mb-4 self-start">
                      סדרה מיוחדת
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      המדריך המקיף לתחזוקת בית
                    </h3>
                    <p className="text-gray-300 mb-6">
                      סדרת וידאו מקיפה בת 10 פרקים שתלמד אתכם את כל מה שצריך
                      לדעת על תחזוקת הבית
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
                      >
                        צפה בסדרה
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-white/10 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                      >
                        פרטים נוספים
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section - Updated */}
        <section className="pb-0 -mb-24 pt-32 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-blue-900/20" />
            {/* Animated Circles */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-blue-400/5 backdrop-blur-3xl"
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

            {/* Floating Particles */}
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -100, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: Math.random() * 5,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl border border-white/10 p-8 md:p-12 shadow-[0_20px_50px_rgba(8,_112,_184,_0.3)]"
              >
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-medium mb-4"
                  >
                    ✉️ הניוזלטר שלנו
                  </motion.div>
                  <h2 className="text-4xl font-bold mb-4 text-white">
                    הצטרפו למשפחת אשף האינסטלציה
                  </h2>
                  <p className="text-xl text-gray-300 mb-6">
                    קבלו טיפים, מדריכים ועדכונים שבועיים ישירות למייל
                  </p>
                </div>

                {/* Benefits */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {[
                    {
                      icon: "🎯",
                      title: "תוכן מותאם אישית",
                      description: "מדריכים וטיפים בהתאם לתחומי העניין שלכם",
                    },
                    {
                      icon: "🎁",
                      title: "הטבות בלעדיות",
                      description: "מבצעים והנחות מיוחדות למנויים בלבד",
                    },
                    {
                      icon: "📱",
                      title: "עדכונים שוטפים",
                      description: "היו הראשונים לדעת על חידושים ועדכונים",
                    },
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-3xl mb-3">{benefit.icon}</div>
                      <h3 className="text-white font-bold mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {benefit.description}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Subscription Form */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="max-w-xl mx-auto"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    <input
                      type="email"
                      placeholder="הכנס את כתובת המייל שלך"
                      className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white placeholder-gray-300 border border-white/10 focus:ring-2 focus:ring-blue-400/30 focus:border-transparent outline-none transition-all text-right"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl"
                    >
                      הרשמה לניוזלטר
                    </motion.button>
                  </div>
                  <p className="text-gray-300 text-sm text-center mt-4">
                    * אנחנו שולחים רק תוכן איכותי ורלוונטי, ללא ספאם
                  </p>
                </motion.div>

                {/* Social Proof */}
                <div className="mt-12 pt-8 border-t border-white/10">
                  <div className="flex flex-wrap justify-center items-center gap-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-1">
                        <CountUp end={5000} suffix="+" duration={2} />
                      </div>
                      <div className="text-gray-300 text-sm">מנויים פעילים</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-1">
                        <CountUp end={98} suffix="%" duration={2} />
                      </div>
                      <div className="text-gray-300 text-sm">שביעות רצון</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-1">
                        <CountUp end={52} suffix="+" duration={2} />
                      </div>
                      <div className="text-gray-300 text-sm">מדריכים בשנה</div>
                    </div>
                  </div>
                </div>
              </motion.div>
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
