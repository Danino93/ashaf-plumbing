"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import React, { Component, ErrorInfo, ReactNode } from "react";
import Image from "next/image";
import Head from "next/head";
import CountUp from "react-countup";
import DarkGradientLayout from "../components/layouts/DarkGradientLayout";
import ProfessionalDictionary from '../components/milon';
import { FaSearch } from "react-icons/fa";
import BlogPage from "../components/blog/BlogPage";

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
    date: "2025-01-20",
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
    date: "2025-01-20",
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
  const [selectedCategory, setSelectedCategory] = useState("plumbing");
  const [selectedSort, setSelectedSort] = useState("date-desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ErrorBoundary>
      {/* Background Overlay */}
      <div className={`fixed top-0 left-0 right-0 h-24 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-gradient-to-br from-gray-900/95 via-blue-900/95 to-gray-900/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'
      }`} />
      
      <DarkGradientLayout
        title="בלוג אשף האינסטלציה"
        subtitle="טיפים והמלצות מקצועיות"
        description="מאמרים, טיפים והמלצות מקצועיות בתחום האינסטלציה והשיפוצים. למדו מהמומחים שלנו על תחזוקת בית נכונה."
      >
        <div className="min-h-screen">
          {/* Blog Posts Grid */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4"
                >
                  📝 המאמרים שלנו
              </motion.div>
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                  מאמרים מקצועיים באינסטלציה
                </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                  מאמרים, טיפים והמלצות מקצועיות בתחום האינסטלציה והשיפוצים
                </p>

                {/* סרגל סינון */}
                <div className="flex flex-col gap-4 mb-8">
                  {/* חיפוש */}
                  <div className="relative max-w-xl mx-auto w-full">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 blur-xl"></div>
                    <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="חיפוש מאמרים..."
                        className="w-full bg-transparent text-gray-200 placeholder-gray-500 px-6 py-4 focus:outline-none"
                      />
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                        <FaSearch className="text-sm" />
                  </div>
                </div>
              </div>

                  {/* קטגוריות */}
                  <div className="flex flex-wrap justify-center gap-2">
                {blogCategories.map((category) => (
                  <motion.button
                    key={category.id}
                        whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category.id)}
                        className={`px-4 py-2 rounded-xl backdrop-blur-sm transition-all flex items-center gap-2 ${
                      selectedCategory === category.id
                            ? 'bg-blue-500/30 text-blue-200 border border-blue-400/50 shadow-lg shadow-blue-500/20'
                            : 'bg-gray-800/50 text-gray-300 border border-blue-500/20 hover:bg-gray-700/50 hover:border-blue-400/30'
                    }`}
                  >
                        <span>{category.icon}</span>
                    {category.label}
                  </motion.button>
                ))}
              </div>

                  {/* מיון */}
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-gray-400">מיין לפי:</span>
                    <div className="flex flex-wrap gap-2">
                      {sortOptions.map((option) => (
                        <motion.button
                          key={option.id}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedSort(option.id)}
                          className={`px-3 py-1.5 rounded-lg backdrop-blur-sm transition-all flex items-center gap-2 ${
                            selectedSort === option.id
                              ? 'bg-blue-500/30 text-blue-200 border border-blue-400/50 shadow-lg shadow-blue-500/20'
                              : 'bg-gray-800/50 text-gray-300 border border-blue-500/20 hover:bg-gray-700/50 hover:border-blue-400/30'
                          }`}
                        >
                          <span>{option.icon}</span>
                          {option.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
              >
                {blogPosts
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
                  })
                  .map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="group relative bg-gray-900/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-500/20 hover:border-blue-500/40 transition-all"
                    >
                      {/* Popular Badge */}
                      {post.isPopular && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute top-4 right-4 z-10 bg-yellow-500/90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm"
                        >
                          🔥 פופולרי
                        </motion.div>
                      )}

                      {/* Post Image */}
                    <div className="relative h-48 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                      <Image
                        src={post.image}
                        alt={post.title}
                          layout="fill"
                          objectFit="cover"
                          className="transform group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute bottom-4 left-4 right-4 z-20">
                          <div className="flex items-center gap-3">
                            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/40">
                              {post.category}
                            </span>
                            <span className="text-gray-300 text-sm">
                              {post.readTime} קריאה
                          </span>
                        </div>
                    </div>
                      </div>

                      {/* Post Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                              src={post.authorImage}
                              alt={post.author}
                              layout="fill"
                              objectFit="cover"
                            />
                          </div>
                          <div>
                            <div className="font-medium text-gray-100">
                              {post.author}
                            </div>
                            <div className="text-sm text-gray-400">
                            {post.date}
                        </div>
                        </div>
                      </div>

                        <h3 className="text-xl font-bold mb-3 text-gray-100 group-hover:text-blue-300 transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                        <p className="text-gray-400 mb-4 line-clamp-2">
                        {post.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag) => (
                          <span
                              key={tag}
                              className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                              {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-gray-400">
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
                              className="px-4 py-2 rounded-xl bg-blue-500/20 text-blue-300 font-medium border border-blue-500/40 hover:bg-blue-500/30 transition-colors"
                          >
                            קרא עוד
                            </motion.button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Load More Button */}
              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-all"
                >
                  טען עוד מאמרים
                </motion.button>
            </div>
          </div>
        </section>

          {/* Featured Posts Section */}
          <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                  className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                ⭐ תוכן מומלץ
                </motion.div>
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                המאמרים המובילים שלנו
              </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                  מאמרים נבחרים שיעזרו לכם להבין טוב יותר את עולם האינסטלציה ולפתור בעיות נפוצות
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
                      className="bg-gray-900/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-500/20 hover:border-blue-500/40 transition-all"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                      <Image
                        src={post.image}
                        alt={post.title}
                          layout="fill"
                          objectFit="cover"
                          className="transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute bottom-6 left-6 right-6 z-20">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/40">
                            {post.category}
                          </span>
                            <span className="text-gray-300 text-sm">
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
                              layout="fill"
                              objectFit="cover"
                          />
                        </div>
                        <div>
                            <div className="font-medium text-gray-100">
                            {post.author}
                          </div>
                            <div className="text-sm text-gray-400">
                            {post.date}
                          </div>
                        </div>
                      </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-100 group-hover:text-blue-300 transition-colors">
                        {post.title}
                      </h3>
                        <p className="text-gray-400 mb-6 line-clamp-3">
                        {post.content.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-gray-400">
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
                              className="px-6 py-3 rounded-xl bg-blue-500/20 text-blue-300 font-medium border border-blue-500/40 hover:bg-blue-500/30 transition-colors"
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

        {/* מילון מקצועי */}
        <ProfessionalDictionary />

        {/* רשימת המאמרים */}
        <BlogPage />

        {/* נושאים חמים */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                🔥 נושאים חמים
              </motion.div>
              <h2 className="text-4xl font-bold mb-6 text-gray-100">
                הנושאים הפופולריים שלנו
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                הנושאים המבוקשים ביותר בתחום האינסטלציה והשיפוצים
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
                    className="bg-gray-900/30 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all"
                >
                  <div className="text-4xl mb-4">{topic.icon}</div>
                    <h3 className="text-lg font-bold mb-2 text-gray-100">{topic.title}</h3>
                    <p className="text-gray-400">{topic.count} מאמרים</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

          {/* Newsletter Section */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-blue-500/20 p-8 md:p-12"
                >
                  <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                      className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                      ✉️ הניוזלטר שלנו
              </motion.div>
                    <h2 className="text-4xl font-bold mb-4 text-gray-100">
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
                        <h3 className="text-gray-100 font-bold mb-2">
                          {benefit.title}
                              </h3>
                        <p className="text-gray-400 text-sm">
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
                        className="flex-1 px-6 py-4 rounded-xl bg-gray-900/50 text-gray-100 placeholder-gray-400 border border-blue-500/20 focus:ring-2 focus:ring-blue-500/30 focus:border-transparent outline-none transition-all text-right"
                      />
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-all"
                        >
                        הרשמה לניוזלטר
                        </motion.button>
                      </div>
                    <p className="text-gray-400 text-sm text-center mt-4">
                      * אנחנו שולחים רק תוכן איכותי ורלוונטי, ללא ספאם
                    </p>
                  </motion.div>

                  {/* Social Proof */}
                  <div className="mt-12 pt-8 border-t border-blue-500/20">
                    <div className="flex flex-wrap justify-center items-center gap-8">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-100 mb-1">
                          <CountUp end={5000} suffix="+" duration={2} />
                      </div>
                        <div className="text-gray-400 text-sm">מנויים פעילים</div>
                    </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-100 mb-1">
                          <CountUp end={98} suffix="%" duration={2} />
                  </div>
                        <div className="text-gray-400 text-sm">שביעות רצון</div>
              </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-100 mb-1">
                          <CountUp end={52} suffix="+" duration={2} />
            </div>
                        <div className="text-gray-400 text-sm">מדריכים בשנה</div>
          </div>
          </div>
            </div>
                    </motion.div>
                    </div>
          </div>
        </section>

          {/* FAQ Section */}
          <section className="py-20">
          <div className="container mx-auto px-4">
              <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                  className="inline-block bg-purple-500/10 text-purple-300 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                  ❓ שאלות נפוצות
              </motion.div>
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                  כל מה שרציתם לדעת
              </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                  תשובות לשאלות הנפוצות ביותר בנושאי אינסטלציה ואיתור נזילות
              </p>
            </div>

              <div className="max-w-3xl mx-auto">
                {[
                  {
                    question: "איך מזהים נזילת מים נסתרת?",
                    answer: "נזילות נסתרות יכולות להתגלות דרך סימנים כמו: עלייה חריגה בחשבון המים, כתמי רטיבות, עובש, ריח לא נעים, או ירידה בלחץ המים. מומלץ לבצע בדיקה מקצועית באופן תקופתי."
                  },
                  {
                    question: "כמה זמן לוקח לתקן נזילה?",
                    answer: "משך התיקון תלוי בסוג הנזילה ומיקומה. תיקון פשוט יכול לקחת שעה, בעוד שתיקון מורכב עשוי להימשך מספר שעות או אפילו ימים במקרים מיוחדים."
                  },
                  {
                    question: "האם יש אחריות על העבודה?",
                    answer: "כן, אנחנו מעניקים אחריות מלאה על כל עבודה שאנחנו מבצעים. תקופת האחריות משתנה בהתאם לסוג העבודה, ותנאי האחריות מפורטים בכתב האחריות."
                  },
                  {
                    question: "מה עושים במקרה של נזילה דחופה?",
                    answer: "במקרה של נזילה דחופה, יש לסגור מיד את ברז המים הראשי ולהתקשר למספר החירום שלנו. אנחנו מספקים שירות 24/7 למקרי חירום."
                  }
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="mb-6"
                  >
                      <motion.button
                      onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                      className="w-full flex items-center justify-between p-6 bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all"
                    >
                      <span className="text-lg font-medium text-gray-100">{faq.question}</span>
                      <motion.span
                        animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-blue-400"
                      >
                        ▼
                      </motion.span>
                </motion.button>
              <motion.div
                      initial={false}
                      animate={{
                        height: openFaqIndex === index ? "auto" : 0,
                        opacity: openFaqIndex === index ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 bg-gray-900/20 backdrop-blur-sm rounded-b-2xl border-x border-b border-blue-500/20">
                        <p className="text-gray-300">{faq.answer}</p>
                            </div>
                          </motion.div>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>

          {/* Categories Section */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                  className="inline-block bg-green-500/10 text-green-300 px-6 py-2 rounded-full text-sm font-medium mb-4"
              >
                  📚 קטגוריות
              </motion.div>
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                  חקרו את התחומים שלנו
              </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                  מגוון רחב של נושאים מקצועיים בתחום האינסטלציה והשיפוצים
              </p>
            </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    title: "איתור נזילות",
                    icon: "💧",
                    description: "שיטות מתקדמות לאיתור נזילות מים נסתרות",
                    topics: ["מצלמה טרמית", "בדיקת לחץ", "איתור אקוסטי"],
                    color: "blue"
                  },
                  {
                    title: "שיפוצי אמבטיה",
                    icon: "🛁",
                    description: "מדריכים מקיפים לשיפוץ חדרי אמבטיה",
                    topics: ["החלפת אמבטיה", "חיפוי קירות", "אינסטלציה"],
                    color: "pink"
                  },
                  {
                    title: "דודי שמש",
                    icon: "☀️",
                    description: "כל מה שצריך לדעת על דודי שמש וחימום מים",
                    topics: ["התקנה", "תחזוקה", "תיקונים"],
                    color: "yellow"
                  },
                  {
                    title: "צנרת ביוב",
                    icon: "🔧",
                    description: "טיפול מקצועי בבעיות צנרת ביוב",
                    topics: ["פתיחת סתימות", "החלפת צנרת", "שטיפת קווים"],
                    color: "purple"
                  },
                  {
                    title: "חסכון במים",
                    icon: "💰",
                    description: "טיפים וטכניקות לחסכון בצריכת המים",
                    topics: ["ברזים חסכוניים", "איתור דליפות", "מיחזור מים"],
                    color: "green"
                  },
                  {
                    title: "תחזוקת בית",
                    icon: "🏠",
                    description: "מדריכי תחזוקה שוטפת למערכות הבית",
                    topics: ["בדיקות תקופתיות", "תיקונים קטנים", "מניעת נזקים"],
                    color: "orange"
                  }
                ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all p-8"
                  >
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="text-xl font-bold mb-3 text-gray-100">
                      {category.title}
                    </h3>
                    <p className="text-gray-400 mb-6">
                      {category.description}
                    </p>
                    <div className="space-y-2">
                      {category.topics.map((topic, topicIndex) => (
                        <div
                          key={topicIndex}
                          className="flex items-center gap-2 text-gray-300"
                        >
                          <span className="text-blue-400">•</span>
                          {topic}
                    </div>
            ))}
          </div>
                    </motion.div>
                  ))}
            </div>
          </div>
        </section>

        {/* מילון מקצועי */}
        <ProfessionalDictionary />

        {/* רשימת המאמרים */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      </div>
      </div>
      </DarkGradientLayout>
    </ErrorBoundary>
  );
}
