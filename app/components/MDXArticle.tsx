"use client"

import React from 'react'
import { MDXRemote } from 'next-mdx-remote'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProfessionalDictionary from './milon'
import MDXArticleClient from './MDXArticleClient'
import MidPageCTA from './MidPageCTA'

// קומפוננטת גלריית תמונות
const Gallery = ({ images }: { images: { src: string; alt: string }[] }) => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <div className="my-8">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <motion.div
            key={image.src}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative h-48 cursor-pointer"
            onClick={() => setSelectedImage(index)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover rounded-xl"
            />
          </motion.div>
        ))}
      </div>
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full max-w-4xl h-[80vh]">
            <Image
              src={images[selectedImage].src}
              alt={images[selectedImage].alt}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}

// קומפוננטת טבלת השוואת מחירים
const PriceComparison = ({ items }: { items: { name: string; price: string; description: string }[] }) => (
  <div className="my-8 overflow-x-auto">
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-blue-500/10 text-blue-300">
          <th className="p-4 text-right border border-blue-500/20">פריט</th>
          <th className="p-4 text-right border border-blue-500/20">מחיר</th>
          <th className="p-4 text-right border border-blue-500/20">תיאור</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={item.name} className={index % 2 === 0 ? 'bg-gray-900/30' : 'bg-gray-900/50'}>
            <td className="p-4 border border-blue-500/20">{item.name}</td>
            <td className="p-4 border border-blue-500/20 text-blue-300">{item.price}</td>
            <td className="p-4 border border-blue-500/20">{item.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

// קומפוננטת טיפ
const Tip = ({ children }: { children: React.ReactNode }) => (
  <div className="my-8 p-6 bg-blue-500/10 rounded-xl border border-blue-500/20">
    <div className="flex items-center gap-3 mb-3">
      <span className="text-2xl">💡</span>
      <span className="font-bold text-blue-300">טיפ מקצועי</span>
    </div>
    <div className="text-gray-300">{children}</div>
  </div>
)

// קומפוננטת אזהרה
const Warning = ({ children }: { children: React.ReactNode }) => (
  <div className="my-8 p-6 bg-red-500/10 rounded-xl border border-red-500/20">
    <div className="flex items-center gap-3 mb-3">
      <span className="text-2xl">⚠️</span>
      <span className="font-bold text-red-300">שים לב!</span>
    </div>
    <div className="text-gray-300">{children}</div>
  </div>
)

// קומפוננטת צעדים
const Steps = ({ children }: { children: React.ReactNode }) => (
  <div className="my-8 space-y-4">
    {React.Children.map(children, (child, index) => (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        className="flex items-start gap-4 p-4 bg-gray-900/30 rounded-xl border border-blue-500/20"
      >
        <div className="flex-shrink-0 w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-300 font-bold">
          {index + 1}
        </div>
        <div className="flex-grow">{child}</div>
      </motion.div>
    ))}
  </div>
)

// קומפוננטת וידאו
const Video = ({ src, title }: { src: string; title: string }) => (
  <div className="my-8">
    <div className="relative pb-[56.25%] h-0">
      <iframe
        src={src}
        title={title}
        className="absolute top-0 left-0 w-full h-full rounded-xl"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
    {title && (
      <p className="mt-2 text-center text-gray-400 text-sm">{title}</p>
    )}
  </div>
)

// Custom components that can be used in MDX
const components = {
  Image: (props: any) => (
    <div className="relative w-full h-64 my-8">
      <Image
        {...props}
        fill
        className="object-cover rounded-xl"
        alt={props.alt || 'תמונת מאמר'}
      />
    </div>
  ),
  Gallery: MDXArticleClient.Gallery,
  PriceComparison: MDXArticleClient.PriceComparison,
  Tip: MDXArticleClient.Tip,
  Warning: MDXArticleClient.Warning,
  Steps: MDXArticleClient.Steps,
  Video: MDXArticleClient.Video,
  a: (props: any) => (
    <Link {...props} className="text-blue-500 hover:text-blue-600 underline">
      {props.children}
    </Link>
  ),
  h1: (props: any) => (
    <h1 {...props} className="text-4xl font-bold mb-8 text-gray-100">
      {props.children}
    </h1>
  ),
  h2: (props: any) => (
    <h2 {...props} className="text-3xl font-semibold mb-6 text-gray-200 mt-12">
      {props.children}
    </h2>
  ),
  h3: (props: any) => (
    <h3 {...props} className="text-2xl font-semibold mb-4 text-gray-300 mt-8">
      {props.children}
    </h3>
  ),
  p: (props: any) => (
    <p {...props} className="text-gray-300 mb-6 leading-relaxed">
      {props.children}
    </p>
  ),
  ul: (props: any) => (
    <ul {...props} className="list-disc list-inside mb-6 text-gray-300">
      {props.children}
    </ul>
  ),
  ol: (props: any) => (
    <ol {...props} className="list-decimal list-inside mb-6 text-gray-300">
      {props.children}
    </ol>
  ),
  li: (props: any) => (
    <li {...props} className="mb-2">
      {props.children}
    </li>
  ),
  blockquote: (props: any) => (
    <blockquote
      {...props}
      className="border-r-4 border-blue-500 pr-4 mb-6 text-gray-400 italic"
    >
      {props.children}
    </blockquote>
  ),
}

interface MDXArticleProps {
  source: any // MDX source
  frontmatter?: {
    title: string
    description: string
    date: string
    author: string
    category: string
    tags: string[]
    image: string
    readTime: string
  }
  navigation?: {
    prev?: {
      slug: string
      title: string
      category: string
    }
    next?: {
      slug: string
      title: string
      category: string
    }
  }
}

interface ArticleNavigation {
  prev?: {
    slug: string;
    title: string;
    category: string;
  };
  next?: {
    slug: string;
    title: string;
    category: string;
  };
}

const ArticleNavigation = ({ prev, next }: ArticleNavigation) => {
  const getCategoryText = (category: string) => {
    switch(category) {
      case 'plumbing': return 'אינסטלציה';
      case 'leak-detection': return 'איתור נזילות';
      case 'renovations': return 'שיפוצים';
      case 'tips': return 'טיפים והמלצות';
      case 'housekeeping': return 'תחזוקת הבית';
      default: return category;
    }
  }

  return (
    <div className="flex justify-between items-center mt-12 pt-8 border-t border-blue-500/20">
      {prev ? (
        <Link
          href={`/blog/${prev.category}/${prev.slug}`}
          className="flex items-center gap-2 text-gray-400 hover:text-blue-300 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
          <div className="text-right">
            <div className="text-sm opacity-75">{getCategoryText(prev.category)}</div>
            <div className="font-medium">{prev.title}</div>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/blog/${next.category}/${next.slug}`}
          className="flex items-center gap-2 text-gray-400 hover:text-blue-300 transition-colors"
        >
          <div className="text-left">
            <div className="text-sm opacity-75">{getCategoryText(next.category)}</div>
            <div className="font-medium">{next.title}</div>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      ) : (
        <div />
      )}
    </div>
  )
}

export default function MDXArticle({ source, frontmatter, navigation }: MDXArticleProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showDictionary, setShowDictionary] = useState(false)

  // Scroll Handler
  React.useEffect(() => {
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
    <article className="max-w-4xl mx-auto">
      {/* Article Header */}
      {frontmatter && (
        <header className="mb-12">
          {frontmatter.image && (
            <div className="relative w-full h-[300px] md:h-[400px] mb-8 rounded-2xl overflow-hidden">
              <Image
                src={frontmatter.image}
                alt={frontmatter.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
          <div className="flex flex-wrap gap-2 mb-4">
            {frontmatter.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{frontmatter.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{frontmatter.readTime}</span>
            </div>
          </div>
        </header>
      )}

      {/* Article Content */}
      <div className="prose prose-invert max-w-none">
        <MDXRemote {...source} components={components} />
      </div>

      {/* CTA after article content */}
      <div className="mt-10">
        <MidPageCTA
          title="צריכים עזרה מקצועית? אנחנו כאן!"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
          variant="gradient"
        />
      </div>

      {/* Article Navigation */}
      {navigation && <MDXArticleClient.ArticleNavigation {...navigation} />}

      {/* Professional Dictionary */}
      <MDXArticleClient.DictionaryButton />
    </article>
  )
}
