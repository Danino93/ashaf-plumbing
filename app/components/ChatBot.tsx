
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useChat } from '@ai-sdk/react';
import { priceList, terms, Message, PriceItem, Term, QuickResponse } from '../lib/chatbot-data';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { messages: aiMessages, input, handleInputChange, handleSubmit, isLoading, append } = useChat({
    api: '/api/chat',
    initialMessages: [
      {
        id: '1',
        role: 'assistant',
        content: 'שלום! אני דווינצ\'י, יועץ האינסטלציה שלך! צריכים עזרה דחופה או מתעניינים במחירים? 🔧\nכיצד אוכל לעזור לך היום?',
      }
    ]
  });

  const messages: Message[] = aiMessages.map((msg, idx) => ({
    id: msg.id as any,
    text: msg.content,
    isUser: msg.role === 'user',
    timestamp: msg.createdAt || new Date(),
    type: idx === 0 ? 'option' : 'text',
    options: idx === 0 ? [
      'אני צריך שירות דחוף',
      'כמה יעלה פתיחת סתימה?',
      'מחירון איטום ודודי שמש',
    ] : undefined,
    isTyping: false,
  }));

  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState(false);

  const quickResponses: { [key: string]: string } = {
    'איך מזהים נזילה?': 'סימנים נפוצים לנזילה כוללים: כתמי רטיבות, עובש, חשבון מים גבוה, וירידת לחץ מים. האם זיהית אחד מהסימנים האלה?',
    'מה העלות של בדיקת נזילה?': 'בדיקת נזילה בסיסית מתחילה מ-1,200 ₪ + מע"מ. המחיר כולל שימוש במצלמה תרמית ודוח מפורט. האם תרצה לקבל הצעת מחיר מדויקת?',
    'מתי תוכלו להגיע?': 'אנחנו מגיעים תוך 30 דקות לאזור חיפה והקריות. האם זו קריאה דחופה?',
    'אני רוצה לקבוע בדיקה': 'אשמח לעזור לך לקבוע בדיקה. האם תוכל לשתף איתי את הפרטים הבאים:\n1. שם מלא\n2. מספר טלפון\n3. כתובת\n4. תיאור קצר של הבעיה',
  };

  const handleUserResponse = (text: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      text,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);

    setIsTyping(true);
    const typingMessage: Message = {
      id: messages.length + 2,
      text: '',
      isUser: false,
      timestamp: new Date(),
      isTyping: true,
    };
    setMessages(prev => [...prev, typingMessage]);

    const botResponse = quickResponses[text] || generateResponse(text);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => prev.filter(msg => !msg.isTyping));
      const responseMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        isUser: false,
        timestamp: new Date(),
        type: 'text',
      };
      setMessages(prev => [...prev, responseMessage]);
    }, 1500);
  };

  const generateResponse = (text: string) => {
    const lowercaseText = text.toLowerCase();
    
    // חילות מפתח לזיהוי שאלות על מונחים מקצועיים
    const termKeywords = [
      'מה זה',
      'מהו',
      'הסבר על',
      'למה משמש',
      'מה התפקיד של',
      'איך עובד',
      'מה המשמעות של',
      'מה ההבדל בין',
      'איך מתקינים',
      'איך מטפלים ב',
      'איך מתחזקים'
    ];

    // מילות מפתח לזיהוי שאלות על מחירים
    const priceKeywords = [
      'כמה עולה',
      'מה המחיר',
      'מה העלות',
      'כמה יעלה',
      'מחיר של',
      'עלות של',
      'תעריף',
      'תשלום',
      'הצעת מחיר',
      'מחירון'
    ];

    // בדיקה האם השאלה היא על מונח מקצועי
    const isTermQuestion = termKeywords.some(keyword => lowercaseText.includes(keyword));
    
    if (isTermQuestion) {
      // חיפוש המונח המקצועי
      const searchTerm = termKeywords.reduce((term, keyword) => {
        if (lowercaseText.includes(keyword)) {
          return lowercaseText.split(keyword)[1]?.trim() || term;
        }
        return term;
      }, '');

      const foundTerm = terms.find(term => 
        term.term.toLowerCase().includes(searchTerm) ||
        searchTerm.includes(term.term.toLowerCase())
      );

      if (foundTerm) {
        return `${foundTerm.term}:\n${foundTerm.definition}\n\nקטגוריה: ${foundTerm.category}\n\nהאם תרצה לדעת עוד על נושאים דומים?`;
      }

      // חיפוש מונחים מאותה קטגוריה
      const relevantTerms = terms.filter(term => 
        term.category.toLowerCase().includes(searchTerm) ||
        searchTerm.includes(term.category.toLowerCase())
      );

      if (relevantTerms.length > 0) {
        const termsList = relevantTerms
          .slice(0, 3)
          .map(term => `${term.term}: ${term.definition}`)
          .join('\n\n');
        return `הנה כמה מונחים קשורים בנושא ${relevantTerms[0].category}:\n\n${termsList}\n\nהאם תרצה לדעת על מונחים נוספים?`;
      }
    }

    // חדיקה האם השאלה היא על מחירים
    const isPriceQuestion = priceKeywords.some(keyword => lowercaseText.includes(keyword));

    if (isPriceQuestion) {
      // חיפוש שירות ספציפי
      const searchService = priceKeywords.reduce((service, keyword) => {
        if (lowercaseText.includes(keyword)) {
          return lowercaseText.split(keyword)[1]?.trim() || service;
        }
        return service;
      }, '');

      const specificService = priceList.find(item => 
        item.name.toLowerCase().includes(searchService) ||
        searchService.includes(item.name.toLowerCase())
      );

      if (specificService) {
        return `${specificService.name}:\nמחיר: ${specificService.price}\n${specificService.description}\nזמן משוער: ${specificService.estimatedTime}`;
      }

      // חיפוש שירותים לפי קטגוריה
      if (lowercaseText.includes('איטום')) {
        const sealingServices = priceList
          .filter(item => item.category === 'sealing')
          .slice(0, 5)
          .map(item => `${item.name}: ${item.price}`)
          .join('\n');
        return `הנה רשימת שירותי האיטום הפופולריים שלנו:\n\n${sealingServices}\n\nהאם תרצה מידע נו��ף על שירות ספציפי?`;
      }

      if (lowercaseText.includes('דוד') || lowercaseText.includes('חימום')) {
        const boilerServices = priceList
          .filter(item => item.category === 'boilers')
          .slice(0, 5)
          .map(item => `${item.name}: ${item.price}`)
          .join('\n');
        return `הנה רשימת השירותים שלנו בנושא דודי שמש וחימום:\n\n${boilerServices}\n\nהאם תרצה מידע נוסף על שירות ספציפי?`;
      }

      if (lowercaseText.includes('נזיל')) {
        const leakServices = priceList
          .filter(item => item.category === 'leaks')
          .slice(0, 5)
          .map(item => `${item.name}: ${item.price}`)
          .join('\n');
        return `הנה רשימת השירותים שלנו בנושא איתור וטיפול בנזילות:\n\n${leakServices}\n\nהאם תרצה מידע נוסף על שירות ספציפי?`;
      }

      if (lowercaseText.includes('סתימ')) {
        const blockageServices = priceList
          .filter(item => item.name.includes('סתימ'))
          .map(item => `${item.name}: ${item.price}`)
          .join('\n');
        return `הנה המחירים שלנו לפתיחת סתימות:\n\n${blockageServices}\n\nהאם תרצה לקבל מידע נוסף או לקבוע ביקור?`;
      }

      // אם לא נמצאה התאמה ספציפית, מציע שירותים פופולריים
      const popularServices = priceList
        .filter(item => item.isPopular)
        .slice(0, 5)
        .map(item => `${item.name}: ${item.price}`)
        .join('\n');
      
      return `הנה כמה מהשירותים הפופולריים שלנו:\n\n${popularServices}\n\nהאם תוכל לפרט יותר מה בדיוק אתה מחפש?`;
    }
    
    // שאלות על זמינות וקביעת תור
    if (lowercaseText.includes('דחוף') || lowercaseText.includes('חירום')) {
      const emergencyVisit = priceList.find(item => item.name === "ביקור אינסטלטור");
      return `לקריאות חירום אנחנו מגיעים תוך 30 דקות. המחיר לביקור בשעות הלילה או בסופי שבוע הוא בין ${emergencyVisit?.price}. האם תרצה שניצור איתך קשר מיידי?`;
    }
    
    if (lowercaseText.includes('טלפון') || lowercaseText.includes('התקשר')) {
      return 'מספר הטלפון שלנו הוא 052-4516082. האם תרצה שניצור איתך קשר?';
    }

    // תשובה כללית אם לא נמצאה התאמה
    return 'אשמח לעזור לך. האם תוכל לפרט יותר על מה שאתה מחפש? אני יכול לתת לך מידע על:\n\n1. מחירי שירותים\n2. הסברים על מונחים מקצועיים\n3. קביעת ביקור\n4. מידע על שירותי חירום';
  };

  const handleError = (type: 'network' | 'timeout' | 'general') => {
    const errorMessage: Message = {
      id: messages.length + 1,
      text: type === 'network' 
        ? 'מצטער, נראה שיש בעיית תקשורת. האם תרצה לנסות שוב?' 
        : type === 'timeout'
        ? 'התגובה לוקחת יותר זמן מהצפוי. האם תרצה לנסות שוב?'
        : 'מצטער, משהו השתבש. האם תרצה לנסות שוב?',
      isUser: false,
      timestamp: new Date(),
      type: 'error',
      error: {
        type,
        retry: () => handleUserResponse(inputText)
      }
    };
    setMessages(prev => [...prev, errorMessage]);
  };

  const oldHandleSendMessage = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    try {
      await handleUserResponse(inputText);
    } catch (error) {
      handleError('network');
    } finally {
      setIsLoading(false);
      setInputText('');
    }
  };

  const handleOptionClick = (option: string) => {
    append({ role: 'user', content: option });
  };

  // OLD fallback logic
  const handleOptionClickOld = (option: string) => {
    handleUserResponse(option);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      const scrollContainer = messagesEndRef.current.parentElement;
      if (scrollContainer) {
        const scrollOptions = {
          top: scrollContainer.scrollHeight,
          behavior: 'smooth' as ScrollBehavior,
          duration: 500
        };
        
        const animation = scrollContainer.animate([
          { scrollTop: scrollContainer.scrollTop },
          { scrollTop: scrollContainer.scrollHeight }
        ], {
          duration: 500,
          easing: 'ease-in-out',
          fill: 'forwards'
        });
      }
    }
  }, [messages]);

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    // הוספת אנימציית העתקה
    const copyAnimation = document.createElement('div');
    copyAnimation.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    copyAnimation.textContent = 'ההודעה הועתקה!';
    document.body.appendChild(copyAnimation);
    setTimeout(() => {
      copyAnimation.remove();
    }, 2000);
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: 100 }
  };

  const optionVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
      },
    }),
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('he-IL', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  useEffect(() => {
    // סימון הודעות כנקראו
    if (isOpen) {
      const unreadMessages = messages.some(msg => msg.isUser && !msg.isRead);
      if (unreadMessages) {
        setMessages(prevMessages => 
          prevMessages.map(msg => 
            msg.isUser && !msg.isRead ? { ...msg, isRead: true } : msg
          )
        );
      }
    }
  }, [isOpen]);

  // שיפור אנימציות המעבר
  const chatVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotateX: -15,
      transformPerspective: 1000
    },
    visible: { 
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        duration: 0.5,
        bounce: 0.3,
        staggerChildren: 0.07
      }
    },
    exit: { 
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotateX: 15,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  // Dispatch chat state change event
  useEffect(() => {
    const event = new CustomEvent('chatStateChange', { detail: { isOpen } });
    window.dispatchEvent(event);
  }, [isOpen]);

  // Listen for mobile menu state changes from Header component
  useEffect(() => {
    const handleMobileMenuChange = (e: CustomEvent) => {
      setIsMobileMenuOpen(e.detail.isOpen);
    };

    window.addEventListener('mobileMenuStateChange', handleMobileMenuChange as EventListener);

    return () => {
      window.removeEventListener('mobileMenuStateChange', handleMobileMenuChange as EventListener);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed bottom-24 right-8 z-50 md:bottom-24 md:right-8 md:!transform-none md:!opacity-100"
        initial={{ 
          scale: 0.8, 
          opacity: 0,
          y: 50,
          rotateX: -15,
          transformPerspective: 1000
        }}
        animate={{ 
          scale: 1, 
          opacity: isMobileMenuOpen ? 0 : 1,
          y: 0,
          rotateX: 0,
          x: isMobileMenuOpen ? 100 : 0
        }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          duration: 0.8,
          bounce: 0.3
        }}
      >
        {/* Ripple Effects */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 bg-blue-500/20 rounded-full"
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 0.1, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4
            }}
          />
        ))}
        
        {/* Orbital Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full"
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              rotate: {
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.2
              },
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }
            }}
            style={{
              left: "50%",
              top: "50%",
              transformOrigin: `${Math.cos(i * Math.PI / 4) * 30}px ${Math.sin(i * Math.PI / 4) * 30}px`
            }}
          />
        ))}
        <motion.div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.button
            className="relative bg-transparent p-2 rounded-full hover:shadow-xl transition-all group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
          >
            <div className="relative w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden md:ring-4 md:ring-white/50 md:ring-offset-2 md:ring-offset-transparent group-hover:ring-blue-500/30 transition-all duration-300">
              <Image
                src="/images/plumber-avatar.jpg"
                alt="אשף האינסטלציה"
                fill
                className="object-cover transform group-hover:scale-110 transition-transform duration-300"
                priority
              />
              <motion.div 
                className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
      </motion.button>
          
          <AnimatePresence>
            {isHovered && !isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="absolute bottom-full right-0 mb-4 bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-md rounded-2xl shadow-lg p-6 whitespace-nowrap border border-blue-100/20"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-blue-200/50">
                    <Image
                      src="/images/plumber-avatar.jpg"
                      alt="אשף האינסטלציה"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div>
                    <div className="text-blue-600 font-bold text-lg">היי! אני דווינצ'י   👋</div>
                    <div className="text-blue-400 text-sm">  הבוט שלך לכל בעיית אינסטצליה </div>
                  </div>
                </div>
                <div className="mt-2 text-gray-500 text-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  יותר מזמין עבורך :)' 
                </div>
                <motion.div 
                  className="absolute bottom-0 right-6 transform translate-y-1/2 rotate-45 w-3 h-3 bg-white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                />
                <motion.div 
                  className="absolute -bottom-2 -left-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <div className="text-3xl transform -rotate-12">🛠️</div>
                </motion.div>
                <motion.div 
                  className="absolute -top-2 -right-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                >
                  <div className="text-3xl transform rotate-12">💧</div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/5 z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
          <motion.div
              variants={chatVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed bottom-0 right-0 left-0 z-50 bg-white/40 rounded-t-3xl md:rounded-3xl shadow-2xl md:w-96 md:bottom-40 md:right-8 md:left-auto overflow-hidden border border-white/30 backdrop-filter backdrop-blur-2xl before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/40 before:to-white/20 before:backdrop-blur-xl before:-z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(59,130,246,0.1) 0%, transparent 50%),
                                  radial-gradient(circle at 0% 0%, rgba(59,130,246,0.1) 0%, transparent 30%),
                                  radial-gradient(circle at 100% 100%, rgba(59,130,246,0.1) 0%, transparent 30%),
                                  linear-gradient(45deg, rgba(59,130,246,0.05) 25%, transparent 25%, transparent 75%, rgba(59,130,246,0.05) 75%, rgba(59,130,246,0.05)),
                                  linear-gradient(-45deg, rgba(59,130,246,0.05) 25%, transparent 25%, transparent 75%, rgba(59,130,246,0.05) 75%, rgba(59,130,246,0.05))`,
                  backgroundSize: '100% 100%, 50% 50%, 50% 50%, 20px 20px, 20px 20px',
                  backgroundPosition: '0 0, 0 0, 0 0, 0 0, 10px 10px'
                }}
                animate={{
                  backgroundPosition: [
                    '0 0, 0 0, 0 0, 0 0, 10px 10px',
                    '100% 100%, 50% 50%, -50% -50%, 20px 20px, 30px 30px'
                  ]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              <motion.div 
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, rgba(59,130,246,0.1) 0, rgba(59,130,246,0.1) 1px, transparent 1px, transparent 50%)`
                }}
                animate={{
                  backgroundSize: ['20px 20px', '25px 25px', '20px 20px'],
                  backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="relative">
                <div className="p-6 border-b border-gray-200/30 bg-gradient-to-br from-blue-500/90 via-blue-600/90 to-blue-700/90 backdrop-blur-md text-white rounded-t-3xl md:rounded-t-3xl relative overflow-hidden">
                  <motion.div 
                    className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-blue-300/30 to-blue-400/0"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  <motion.div 
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%)',
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div 
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(59,130,246,0.3) 0%, rgba(59,130,246,0) 70%)',
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      y: [0, 10, 0],
                      x: [0, 10, 0],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div 
                    className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(96,165,250,0.3) 0%, rgba(96,165,250,0) 70%)',
                    }}
                    animate={{
                      scale: [1.2, 1, 1.2],
                      y: [0, -10, 0],
                      x: [0, -10, 0],
                    }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <div className="relative flex items-center gap-4">
                    <div className="relative">
                      <div className="relative w-16 h-16 md:w-16 md:h-16 rounded-2xl overflow-hidden ring-4 ring-white/20 transform hover:scale-105 transition-all duration-300 group">
                        <Image
                          src="/images/plumber-avatar.jpg"
                          alt="אשף האינסטלציה"
                          fill
                          className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-transparent"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                      </div>
                      <motion.div 
                        className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full ring-2 ring-white"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [1, 0.7, 1]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-xl md:text-2xl mb-1 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                          אשף האינסטלציה
                        </h3>
                        <motion.div
                          className="text-2xl relative"
                          animate={{ 
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ 
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
              >
                <svg
                            className="w-7 h-7 text-blue-200"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 3v3m6.366 2.634a9 9 0 010 7.932M5.634 8.634a9 9 0 000 7.932M3 12h3m9-9a9 9 0 110 18 9 9 0 010-18z" />
                            <motion.path
                              d="M7 12h10"
                              strokeDasharray="12"
                              strokeDashoffset="12"
                              animate={{
                                strokeDashoffset: [12, 0, 12]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            />
                          </svg>
                          <motion.div
                            className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </motion.div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-blue-100">
                        <motion.div 
                          className="w-2 h-2 bg-green-400 rounded-full"
                          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <span className="opacity-90">זמין לשירותך</span>
                        <motion.span
                          className="text-xs opacity-75"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          • מגיב לפנייך  
                        </motion.span>
                      </div>
                    </div>
                    <motion.button
                      onClick={() => setIsOpen(false)}
                      className="text-white/90 hover:text-white transition-colors p-3 hover:bg-white/10 rounded-xl relative group"
                      whileHover={{ rotate: 90, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 transition-colors"
                        whileHover={{ scale: 1.2 }}
                      />
                      <svg
                        className="w-6 h-6 relative z-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                    </motion.button>
                  </div>
            </div>

                <div className="h-[400px] overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-white/30 via-white/20 to-white/30 backdrop-filter backdrop-blur-xl relative">
                  <div className="absolute inset-0 bg-grid-pattern opacity-5" />
              {messages.map((message) => (
                    <motion.div
                  key={message.id}
                      variants={messageVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className={`flex items-start gap-3 ${
                    message.isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                      {!message.isUser && (
                        <div className="relative w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-blue-100/50 transform hover:scale-105 transition-all duration-300">
                          <Image
                            src="/images/plumber-avatar.jpg"
                            alt="אשף האינסטלציה"
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] p-4 rounded-2xl relative ${
                          message.isUser
                            ? 'bg-gradient-to-br from-blue-500/85 via-blue-600/85 to-blue-700/85 text-white rounded-br-none shadow-lg border border-blue-400/30'
                            : 'bg-white/60 text-gray-800 rounded-bl-none shadow-md border border-white/50 hover:shadow-lg transition-shadow'
                        }`}
                      >
                        <div className="absolute inset-0 backdrop-blur-xl rounded-2xl -z-10" />
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl -z-10"
                          animate={{ 
                            scale: [1, 1.02, 1],
                            opacity: [0.5, 0.8, 0.5]
                          }}
                          transition={{ 
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        <div className="relative z-10">
                          <div className="text-base leading-relaxed">{message.text}</div>
                          <div className="flex justify-between items-center mt-1">
                            <div className="flex items-center gap-2">
                              <div className="text-xs text-gray-400">
                                {formatTime(message.timestamp)}
                              </div>
                              {message.isUser && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.5 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  className="flex items-center"
                                >
                                  {message.isRead ? (
                                    <svg
                                      className="w-4 h-4 text-blue-500"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                      />
                                    </svg>
                                  ) : (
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
                                        d="M5 13l4 4L19 7"
                                      />
                                    </svg>
                                  )}
                                </motion.div>
                              )}
                            </div>
                            <motion.button
                              onClick={() => handleCopyMessage(message.text)}
                              className="text-gray-400 hover:text-blue-500 transition-colors relative group"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <motion.div
                                className="absolute inset-0 bg-blue-400/10 rounded-full blur-md"
                                initial={{ scale: 0 }}
                                whileHover={{ scale: 1.5 }}
                              />
                              <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="relative"
                              >
                                <svg
                                  className="w-4 h-4 transform group-hover:rotate-12 transition-transform"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                                  />
                                </svg>
                              </motion.div>
                            </motion.button>
                          </div>
                          {message.isTyping ? (
                            <div className="flex gap-1 mt-2">
                              <motion.div
                                className="w-2 h-2 bg-blue-400 rounded-full"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                              />
                              <motion.div
                                className="w-2 h-2 bg-blue-400 rounded-full"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                              />
                              <motion.div
                                className="w-2 h-2 bg-blue-400 rounded-full"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, delay: 0.4 }}
                              />
                            </div>
                          ) : (
                            <div className="text-xs text-gray-400 mt-1 text-left">
                              {formatTime(message.timestamp)}
                            </div>
                          )}
                          {message.type === 'option' && message.options && (
                            <div className="mt-4 space-y-2">
                              {message.options.map((option, index) => (
                                <motion.button
                                  key={index}
                                  variants={optionVariants}
                                  custom={index}
                                  initial="hidden"
                                  animate="visible"
                                  onClick={() => handleOptionClick(option)}
                                  className="relative block w-full text-right px-5 py-3 rounded-xl bg-gradient-to-r from-white/90 to-blue-50/90 backdrop-blur-sm text-blue-600 hover:bg-blue-50/90 transition-all text-sm font-medium shadow-sm hover:shadow-md hover:translate-x-1 border border-blue-100/20 overflow-hidden group"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-blue-400/10 to-blue-400/0"
                                    animate={{
                                      x: ['-100%', '100%'],
                                    }}
                                    transition={{
                                      duration: 3,
                                      repeat: Infinity,
                                      ease: "linear",
                                      delay: index * 0.2,
                                    }}
                                  />
                                  <div className="relative flex items-center justify-between">
                                    <span>{option}</span>
                                    <motion.span
                                      className="text-blue-500/50 transform group-hover:translate-x-1 transition-transform"
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: index * 0.1 + 0.2 }}
                                    >
                                      ←
                                    </motion.span>
                                  </div>
                                </motion.button>
                              ))}
                            </div>
                          )}
                          {message.type === 'error' && (
                            <div className="mt-4 bg-red-50/50 border border-red-100 rounded-xl p-4">
                              <div className="flex items-center gap-3 text-red-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="font-medium">{message.text}</span>
                              </div>
                              <motion.button
                                onClick={() => message.error?.retry?.()}
                                className="mt-3 text-sm text-red-600 hover:text-red-700 flex items-center gap-2"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                נסה שוב
                              </motion.button>
                            </div>
                          )}
                        </div>
                      </div>
                      {message.isUser && (
                        <div className="relative w-12 h-12 flex-shrink-0">
                          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-100/90 to-blue-200/90 backdrop-blur-sm flex items-center justify-center text-blue-500 ring-2 ring-blue-200/50 transform hover:scale-105 transition-all duration-300">
                            <svg
                              className="w-6 h-6"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                              />
                            </svg>
                  </div>
                </div>
                      )}
                    </motion.div>
              ))}
            </div>

                <div className="p-6 border-t border-gray-200/30 bg-gradient-to-b from-white/95 via-white/90 to-gray-50/95 backdrop-blur-lg">
                  <div className="flex gap-3 relative">
                    <motion.div
                      className="absolute -top-6 right-0 left-0 h-12 bg-gradient-to-b from-white/80 to-transparent pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    />
                <input
                  type="text"
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSubmit(e as any);
                    }
                  }}
                  placeholder="הקלד הודעה..."
                  className="flex-grow p-3 md:p-4 border border-gray-300/30 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500/50 bg-white/80 backdrop-blur-lg shadow-sm text-right transition-all duration-300 text-sm md:text-base"
                  dir="rtl"
                  disabled={isLoading}
                />
                    <motion.button
                  onClick={(e) => handleSubmit(e as any)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative bg-gradient-to-br from-blue-500/90 via-blue-600/90 to-blue-700/90 backdrop-blur-lg text-white p-4 rounded-2xl hover:shadow-lg transition-all shadow-md hover:from-blue-600/90 hover:to-blue-700/90 flex items-center justify-center overflow-hidden group"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <motion.div
                          className="flex items-center justify-center"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <svg className="w-6 h-6" viewBox="0 0 24 24">
                            <motion.path
                              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10"
                              stroke="currentColor"
                              strokeWidth={3}
                              strokeLinecap="round"
                              fill="none"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                          </svg>
                        </motion.div>
                      ) : (
                        <motion.div
                          className="relative"
                          whileHover={{ rotate: -45 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <svg
                        className="w-6 h-6 transform rotate-180 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                    </motion.div>
                    )}
                    </motion.button>
                  </div>
              </div>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
