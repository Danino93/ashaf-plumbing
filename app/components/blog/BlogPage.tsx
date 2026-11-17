"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaFacebook, FaTwitter, FaWhatsapp, FaLink } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

// קטגוריות המאמרים
const blogCategories = [
  { id: "all", label: "הכל", icon: "📚" },
  { id: "plumbing", label: "אינסטלציה", icon: "🔧" },
  { id: "leak-detection", label: "איתור נזילות", icon: "💧" },
  { id: "renovations", label: "שיפוצים", icon: "🏗️" },
  { id: "housekeeping", label: "תחזוקת בית", icon: "🏠" },
  { id: "tips", label: "טיפים והמלצות", icon: "💡" },
];

// אפשרויות מיון
const sortOptions = [
  { id: "date-desc", label: "חדש ביותר", icon: "🔽" },
  { id: "date-asc", label: "ישן ביותר", icon: "🔼" },
  { id: "popular", label: "הכי פופולרי", icon: "🔥" },
  { id: "views", label: "הכי נצפה", icon: "👁️" },
];

// ממשק למאמר
interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
  views?: number;
  likes?: number;
}

const ShareButtons = ({ post }: { post: BlogPost }) => {
  const shareUrl = `https://ashaf-plumbing.com/blog/${post.slug}`;
  
  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
  };

  return (
    <div className="flex items-center gap-2 mt-4">
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 p-2 rounded-full text-white hover:bg-blue-700"
      >
        <FaFacebook size={16} />
      </motion.a>
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-sky-500 p-2 rounded-full text-white hover:bg-sky-600"
      >
        <FaTwitter size={16} />
      </motion.a>
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`https://wa.me/?text=${post.title} ${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 p-2 rounded-full text-white hover:bg-green-600"
      >
        <FaWhatsapp size={16} />
      </motion.a>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={copyLink}
        className="bg-gray-600 p-2 rounded-full text-white hover:bg-gray-700"
      >
        <FaLink size={16} />
      </motion.button>
    </div>
  );
};

const BlogCard = ({ post }: { post: BlogPost }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-gray-900/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-500/20 hover:border-blue-500/40 transition-all shadow-lg hover:shadow-xl"
    >
      <Link href={`/blog/${post.slug}`}>
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform hover:scale-110 duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{post.title}</h3>
            <p className="text-sm text-gray-300 line-clamp-2">{post.description}</p>
          </div>
        </div>
      </Link>
      <div className="p-4 border-t border-blue-500/20">
        <ShareButtons post={post} />
      </div>
    </motion.div>
  );
};

const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("plumbing");
  const [selectedSort, setSelectedSort] = useState("date-desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = Array.from(
    new Set(blogPosts.flatMap(post => post.tags))
  ).sort();

  const TagsFilter = () => {
    return (
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">תגיות נפוצות</h3>
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <motion.button
              key={tag}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (selectedTags.includes(tag)) {
                  setSelectedTags(selectedTags.filter(t => t !== tag));
                } else {
                  setSelectedTags([...selectedTags, tag]);
                }
              }}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                selectedTags.includes(tag)
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </div>
      </div>
    );
  };

  // פונקציה לטעינת המאמרים
  const loadBlogPosts = async () => {
    try {
      const response = await fetch('/api/blog/posts');
      const data = await response.json();
      setBlogPosts(data);
    } catch (error) {
      console.error('Error loading blog posts:', error);
    }
  };

  // פונקציה לסינון המאמרים
  const filterPosts = (posts: BlogPost[]) => {
    return posts.filter(post => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTags = selectedTags.length === 0 || 
                         selectedTags.every(tag => post.tags.includes(tag));
      
      return matchesCategory && matchesSearch && matchesTags;
    });
  };

  // פונקציה למיון המאמרים
  const sortPosts = (posts: BlogPost[]) => {
    return [...posts].sort((a, b) => {
      switch (selectedSort) {
        case "date-desc":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "date-asc":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "popular":
          return (b.likes || 0) - (a.likes || 0);
        case "views":
          return (b.views || 0) - (a.views || 0);
        default:
          return 0;
      }
    });
  };

  useEffect(() => {
    loadBlogPosts();
  }, []);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 1, scale: 0.5 }}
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

        {/* רשימת המאמרים */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sortPosts(filterPosts(blogPosts)).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPage; 