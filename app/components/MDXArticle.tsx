"use client"

import React from 'react'
import { MDXRemote } from 'next-mdx-remote'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProfessionalDictionary from './milon'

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
  Gallery,
  PriceComparison,
  Tip,
  Warning,
  Steps,
  Video,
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
  return (
    <div className="mt-16 border-t border-blue-500/20 pt-8">
      <h3 className="text-2xl font-bold text-center mb-8 text-blue-100">
        המשיכו לקרוא
        <div className="text-sm font-normal text-blue-300 mt-1">מאמרים נוספים שיכולים לעניין אתכם</div>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {prev && (
          <Link href={`/blog/${prev.category}/${prev.slug}`}>
            <motion.div
              whileHover={{ scale: 1.02, x: -5 }}
              whileTap={{ scale: 0.98 }}
              className="group flex flex-col h-full p-6 rounded-2xl bg-gradient-to-br from-gray-900/50 to-blue-900/30 border border-blue-500/20 hover:border-blue-500/40 transition-all shadow-lg hover:shadow-xl relative overflow-hidden"
            >
              {/* אפקט זוהר בריחוף */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8 }}
              />
              
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl text-blue-400 transition-transform group-hover:-translate-x-2">←</div>
                <div className="text-sm text-blue-400">המאמר הקודם</div>
              </div>
              
              <h4 className="text-xl text-gray-200 font-medium line-clamp-2 mb-2 group-hover:text-blue-300 transition-colors">
                {prev.title}
              </h4>
              
              <div className="flex items-center gap-2 mt-auto">
                <div className="px-3 py-1 rounded-full bg-blue-500/10 text-sm text-blue-300">
                  {prev.category === 'plumbing' ? 'אינסטלציה' :
                   prev.category === 'leak-detection' ? 'איתור נזילות' :
                   prev.category === 'renovations' ? 'שיפוצים' :
                   prev.category === 'tips' ? 'טיפים והמלצות' :
                   prev.category === 'housekeeping' ? 'תחזוקת בית' : prev.category}
                </div>
                <div className="text-sm text-gray-400">5 דק׳ קריאה</div>
              </div>
            </motion.div>
          </Link>
        )}
        
        {next && (
          <Link href={`/blog/${next.category}/${next.slug}`} className="md:mr-auto">
            <motion.div
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="group flex flex-col h-full p-6 rounded-2xl bg-gradient-to-br from-gray-900/50 to-blue-900/30 border border-blue-500/20 hover:border-blue-500/40 transition-all shadow-lg hover:shadow-xl relative overflow-hidden"
            >
              {/* אפקט זוהר בריחוף */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8 }}
              />
              
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="text-sm text-blue-400">המאמר הבא</div>
                <div className="text-2xl text-blue-400 transition-transform group-hover:translate-x-2">→</div>
              </div>
              
              <h4 className="text-xl text-gray-200 font-medium line-clamp-2 mb-2 group-hover:text-blue-300 transition-colors">
                {next.title}
              </h4>
              
              <div className="flex items-center gap-2 mt-auto">
                <div className="px-3 py-1 rounded-full bg-blue-500/10 text-sm text-blue-300">
                  {next.category === 'plumbing' ? 'אינסטלציה' :
                   next.category === 'leak-detection' ? 'איתור נזילות' :
                   next.category === 'renovations' ? 'שיפוצים' :
                   next.category === 'tips' ? 'טיפים והמלצות' :
                   next.category === 'housekeeping' ? 'תחזוקת בית' : next.category}
                </div>
                <div className="text-sm text-gray-400">5 דק׳ קריאה</div>
              </div>
            </motion.div>
          </Link>
        )}
      </div>
    </div>
  );
};

export default function MDXArticle({ source, frontmatter, navigation }: MDXArticleProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const reviews = [
    {
      name: "יוסי",
      location: "מעלות תרשיחא",
      text: "מקצועי, אמין, ירא שמיים, נתן כמה אפשרויות לבחירה עם המחירים מראש, זוכר שלא ניסה למכור דברים מיותרים, אמליץ עליו.",
      workType: "תיקון נזילה באסלה, החלפת מנגנון הדחה בניאגרה"
    },
    {
      name: "תפרסיט חסיים",
      location: "",
      text: "אלירן נתן שירות טוב, עשה את העבודה כמו שצריך.",
      workType: "החלפת ניאגרה סמויה, הדחה בניאגרה"
    },
    {
      name: "מיכל",
      location: "אור עקיבא",
      text: "שירות מקצועי ביותר הגיע בזמן שתיאמנו מחיר הוגן.",
      workType: "פתיחת סתימה באסלה"
    },
    {
      name: "גבי",
      location: "נהריה",
      text: "אדיב, הגיע בזמן, נתן הצעה ראשונית מעניינת ועשה את העבודה בצורה הכי טובה שיש.",
      workType: ""
    },
    {
      name: "יובי",
      location: "יקנעם",
      text: "אלירן הגיע בהתראה של רבע ופתר בעיה שחיפשנו (אינסטלטור של הקבלן בדירה חדשה טען ש-'אין בעיה'). כל התקשורת העבודה הייתה נעימות ובביטחון כי יבוא.",
      workType: "תיקון פיצוץ בצנרת לא גלויה"
    },
    {
      name: "רפי",
      location: "טבריה",
      text: "אלירן היה מקצועי ומקצוען אמיתי, הגיע ממש זמן קצר לאחר שיחתי שלכנו ועשה עבודה נפלאה. היה אדיב ושירותי מאוד הסביר הכל מההתחלה ועד הסוף והיה הגון ביותר.",
      workType: ""
    }
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* מילון מונחים קבוע בצד ימין */}
      <div className="fixed top-32 right-8 z-40 hidden xl:block">
        <ProfessionalDictionary />
      </div>

      {/* סיידבר שמאלי */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="fixed left-8 top-32 bottom-8 z-50 max-w-xs hidden xl:block"
          >
            <div className="h-full overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-900/50 [&::-webkit-scrollbar-thumb]:bg-blue-800/50 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-blue-700/50">
              <motion.div 
                className="flex flex-col space-y-6"
              >
                {/* Main Promotion Card */}
                <motion.div 
                  className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-30"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-center mb-4">
                      <motion.div
                        className="text-4xl"
                        animate={{
                          rotateY: [0, 360],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        🚰
                      </motion.div>
                    </div>
                    <h3 className="text-2xl font-bold text-blue-100 text-center mb-3">
                      מבצע מיוחד!
                    </h3>
                    <div className="text-blue-200 text-center mb-4">
                      בדיקת נזילות מקצועית
                      <div className="text-3xl font-bold text-cyan-400 my-2">
                        ב-199 ₪ בלבד
                      </div>
                      <div className="text-sm text-blue-300/80">
                        *בהצגת קופון באתר
                      </div>
                    </div>
                    <motion.div
                      className="h-0.5 w-full bg-gradient-to-r from-blue-500/0 via-cyan-500 to-blue-500/0 rounded-full my-4"
                      animate={{
                        scaleX: [0.5, 1, 0.5],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                </motion.div>

                {/* Emergency Contact */}
                <motion.div 
                  className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border-2 border-yellow-500/30 hover:border-yellow-400/40 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 via-orange-400/10 to-yellow-500/20 rounded-2xl blur opacity-30"
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.2, 0.3, 0.2],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-center space-x-3 space-x-reverse mb-3">
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="text-2xl text-yellow-400"
                      >
                        ⚡
                      </motion.div>
                      <h4 className="text-xl font-bold bg-gradient-to-r from-yellow-100 to-yellow-200 bg-clip-text text-transparent">
                        שירות חירום 24/7
                      </h4>
                    </div>
                    <div className="text-center mb-4">
                      <div className="text-blue-200/90 text-sm mb-2">
                        צוות החירום שלנו זמין עבורכם
                      </div>
                      <motion.div
                        className="text-2xl font-bold bg-gradient-to-r from-blue-100 via-cyan-200 to-blue-100 bg-clip-text text-transparent"
                        whileHover={{ scale: 1.05 }}
                      >
                        052-4516082
                      </motion.div>
                    </div>
                    <motion.div
                      className="h-0.5 w-full bg-gradient-to-r from-yellow-500/0 via-yellow-500/50 to-yellow-500/0 rounded-full"
                      animate={{
                        scaleX: [0.5, 1, 0.5],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                </motion.div>

                {/* Additional Benefits */}
                <motion.div 
                  className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="text-xl font-semibold text-blue-100 mb-4">
                    למה לבחור בנו?
                  </h4>
                  <ul className="space-y-3">
                    {[
                      { icon: "⚡", text: "זמינות 24/7" },
                      { icon: "🛠️", text: "צוות מקצועי ומנוסה" },
                      { icon: "💰", text: "מחירים הוגנים" },
                      { icon: "✅", text: "אחריות מלאה" }
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center text-blue-200"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                      >
                        <motion.span
                          className="ml-2 text-xl"
                          animate={{
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.2,
                          }}
                        >
                          {item.icon}
                        </motion.span>
                        {item.text}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* המלצות */}
                <motion.div 
                  className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* כותרת בסגנון אתר המקצוענים */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 bg-blue-500/10 px-3 py-1 rounded-full text-sm font-bold text-blue-300">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        מאומת ע"י אתר המקצוענים  565
                      </div>
                    </div>
                  </div>

                  {/* סטטיסטיקות דירוג */}
                  <div className="flex items-center gap-4 border-b border-blue-500/20 pb-4 mb-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-300">565</div>
                      <div className="flex gap-1 justify-center my-1">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                        ))}
                      </div>
                      <div className="text-sm text-blue-200">דירוג 4.9</div>
                    </div>
                    <div className="flex-1">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-16 text-blue-200">מקצועיות</div>
                          <div className="flex-1 h-2 bg-blue-900/30 rounded-full">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '96%' }}></div>
                          </div>
                          <div className="w-8 text-blue-300 font-bold">4.8</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-16 text-blue-200">אמינות</div>
                          <div className="flex-1 h-2 bg-blue-900/30 rounded-full">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '98%' }}></div>
                          </div>
                          <div className="w-8 text-blue-300 font-bold">4.9</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-16 text-blue-200">שירות</div>
                          <div className="flex-1 h-2 bg-blue-900/30 rounded-full">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '100%' }}></div>
                          </div>
                          <div className="w-8 text-blue-300 font-bold">5.0</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* מצגת המלצות */}
                  <div className="relative">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentReviewIndex}
                        initial={{ opacity: 0, x: direction === 'right' ? -100 : 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction === 'right' ? 100 : -100 }}
                        transition={{ duration: 0.3 }}
                        className="bg-blue-500/10 rounded-lg p-4"
                      >
                        <p className="text-gray-300 text-sm mb-2">״{reviews[currentReviewIndex].text}״</p>
                        <div className="text-blue-300 text-sm">
                          - {reviews[currentReviewIndex].name}
                          {reviews[currentReviewIndex].location && `, ${reviews[currentReviewIndex].location}`}
                        </div>
                        {reviews[currentReviewIndex].workType && (
                          <div className="text-xs text-blue-200/70 mt-2">
                            <span className="font-medium">העבודה שבוצעה: </span>
                            {reviews[currentReviewIndex].workType}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* כפתורי ניווט */}
                    <div className="flex justify-between mt-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setDirection('left');
                          setCurrentReviewIndex((prev) => 
                            prev === 0 ? reviews.length - 1 : prev - 1
                          );
                        }}
                        className="text-blue-300 hover:text-blue-200 transition-colors"
                      >
                        ←
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setDirection('right');
                          setCurrentReviewIndex((prev) => 
                            prev === reviews.length - 1 ? 0 : prev + 1
                          );
                        }}
                        className="text-blue-300 hover:text-blue-200 transition-colors"
                      >
                        →
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                {/* אזורי שירות */}
                <motion.div 
                  className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="text-xl font-semibold text-blue-100 mb-4">
                    אזורי שירות
                  </h4>
                  <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-900/50 [&::-webkit-scrollbar-thumb]:bg-blue-800/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                    {[
                      { href: "/leak-detection/service-areas/haifa", text: "איתור נזילות בחיפה" },
                      { href: "/leak-detection/service-areas/krayot", text: "איתור נזילות בקריות" },
                      { href: "/leak-detection/service-areas/nahariya", text: "איתור נזילות בנהריה" },
                      { href: "/leak-detection/service-areas/akko", text: "איתור נזילות בעכו" },
                      { href: "/leak-detection/service-areas/yokneam", text: "איתור נזילות ביוקנעם" },
                      { href: "/leak-detection/service-areas/tiberias", text: "איתור נזילות בטבריה" },
                      { href: "/leak-detection/service-areas/tivon", text: "איתור נזילות בטבעון" },
                      { href: "/leak-detection/service-areas/ramat-yishai", text: "איתור נזילות ברמת ישי" },
                      { href: "/leak-detection/service-areas/karmiel", text: "איתור נזילות בכרמיאל" },
                      { href: "/leak-detection/service-areas/nof-hagalil", text: "איתור נזילות בנוף הגליל" },
                      { href: "/leak-detection/service-areas/kfar-vradim", text: "איתור נזילות כפר ורדים" },
                      { href: "/leak-detection/service-areas/migdal-haemek", text: "איתור נזילות במגדל העמק" },
                      { href: "/leak-detection/service-areas/shlomi", text: "איתור נזילות בשלומי" },
                      { href: "/leak-detection/service-areas/maalot", text: "איתור נזילות במעלות" },
                      { href: "/leak-detection/service-areas/afula", text: "איתור נזילות בעפולה" },
                      { href: "/leak-detection/service-areas/netanya", text: "איתור נזילות בנתניה" },
                      { href: "/leak-detection/service-areas/hadera", text: "איתור נזילות בחדרה" },
                      { href: "/leak-detection/service-areas/caesarea", text: "איתור נזילות בקיסריה" },
                      { href: "/leak-detection/service-areas/or-akiva", text: "איתור נזילות באור עקיבה" },
                      { href: "/leak-detection/service-areas/binyamina", text: "איתור נזילות בבנימינה" },
                      { href: "/leak-detection/service-areas/herzliya", text: "איתור נזילות בהרצליה" },
                      { href: "/leak-detection/service-areas/tel-aviv", text: "איתור נזילות בתל אביב" },
                      { href: "/leak-detection/service-areas/bat-yam", text: "איתור נזילות בבת ים" },
                      { href: "/leak-detection/service-areas/holon", text: "איתור נזילות בחולון" },
                      { href: "/leak-detection/service-areas/ramat-gan", text: "איתור נזילות ברמת גן" },
                      { href: "/leak-detection/service-areas/givatayim", text: "איתור נזילות בגבעתיים" },
                      { href: "/leak-detection/service-areas/bnei-brak", text: "איתור נזילות בבני ברק" },
                      { href: "/leak-detection/service-areas/hod-hasharon", text: "איתור נזילות בהוד השרון" },
                      { href: "/leak-detection/service-areas/kfar-saba", text: "איתור נזילות בכפר סבא" },
                      { href: "/leak-detection/service-areas/raanana", text: "איתור נזילות ברעננה" }
                    ].map((area, index) => (
                      <Link 
                        key={area.href}
                        href={area.href}
                        className="text-sm text-blue-200 hover:text-blue-300 transition-colors block bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20"
                      >
                        {area.text}
                      </Link>
                    ))}
                  </div>
                </motion.div>

                {/* Decorative Line */}
                <motion.div 
                  className="absolute right-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0"
                  initial={{ height: 0 }}
                  animate={{ height: "100%" }}
                  transition={{ delay: 1, duration: 0.5 }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* תוכן המאמר */}
      <article className="max-w-4xl mx-auto px-4 py-8">
        {frontmatter && (
          <div className="mb-12">
            {frontmatter.image && (
              <div className="relative w-full h-96 mb-8">
                <Image
                  src={frontmatter.image}
                  fill
                  className="object-cover rounded-xl"
                  alt={frontmatter.title}
                />
              </div>
            )}
            <div className="flex items-center gap-4 text-gray-400 mb-4">
              <span>{frontmatter.date}</span>
              <span>•</span>
              <span>{frontmatter.readTime}</span>
              <span>•</span>
              <span>{frontmatter.author}</span>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-100">
              {frontmatter.title}
            </h1>
            <p className="text-xl text-gray-300 mb-6">{frontmatter.description}</p>
            <div className="flex flex-wrap gap-2">
              {frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="prose prose-invert max-w-none">
          <MDXRemote {...source} components={components} />
        </div>
        {navigation && (
          <>
            <hr className="my-12 border-t border-blue-500/20" />
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-200">מאמרים נוספים</h2>
            <ArticleNavigation prev={navigation.prev} next={navigation.next} />
          </>
        )}
      </article>

      {/* מילון מונחים למסכים קטנים */}
      <div className="block xl:hidden mb-8">
        <ProfessionalDictionary />
      </div>
    </div>
  )
} 