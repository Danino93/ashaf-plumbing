"use client";

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { FAILED_LEAD_WHATSAPP } from '../lib/deliverLead';
import { DefaultChatTransport } from 'ai';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import HomeLayout from '../components/layouts/HomeLayout';
import AiFallback from '../components/AiFallback';

const HOW_IT_WORKS = [
  { icon: '📷', title: 'מצלמים', text: 'צילום ברור של כתם רטיבות, קיר רטוב או נזק — בלי פלאש עיוות.' },
  { icon: '⬆️', title: 'מעלים', text: 'גרירה לכאן או בחירת קובץ. התמונה נשארת אצלכם בדפדפן.' },
  { icon: '🤖', title: 'מקבלים אבחון', text: 'ניתוח מבוסס ראייה ממוחשבת + הנחיות המשך — ואפשר לשאול שאלות בצ׳אט.' },
];

const WHY_DVINCHI = [
  { icon: '⚡', title: 'תוך שניות', text: 'תשובה ראשונית מהירה לפני שמזמינים טכנאי.', gradient: 'from-yellow-400 via-orange-500 to-yellow-400' },
  { icon: '🎯', title: 'ממוקד נזילות', text: 'הכלי בנוי סביב רטיבות, אינסטלציה ונזקי מים — לא צ׳אט כללי.', gradient: 'from-blue-400 via-cyan-500 to-blue-400' },
  { icon: '🛡️', title: 'המשך אצל מומחה', text: 'אחרי האבחון אפשר לתאם בדיקת שטח עם מצלמה טרמית וציוד מקצועי.', gradient: 'from-purple-400 via-pink-500 to-purple-400' },
];

/** קישורים לטיול באתר + תוכן שיווקי */
const SITE_EXPLORE = [
  { href: '/leak-detection', title: 'איתור נזילות מלא', desc: 'טרמי, סיב אופטי, ביוב, חצר — כל מה שצריך לפני תביעה.', tag: 'שירותי דגל', emoji: '🔍' },
  { href: '/plumbing', title: 'אינסטלציה & תיקונים', desc: 'סתימות, צנרת, ברזים, דוד — פתרון מהיר בצפון.', tag: 'זמינות 24/7', emoji: '🛠️' },
  { href: '/water-heaters', title: 'דודי שמש & חשמל', desc: 'תיקון, התקנה והחלפה — חיסכון באנרגיה.', tag: 'מומחיות', emoji: '☀️' },
  { href: '/gallery', title: 'גלריית עבודות', desc: 'תוצאות אמיתיות לפני ואחרי — בלי הפתעות.', tag: 'הוכחות', emoji: '📸' },
  { href: '/pricing', title: 'מחירים שקופים', desc: 'מבנה מחירים והבטחות — בלי אותיות קטנות.', tag: 'שקיפות', emoji: '💰' },
  { href: '/hotdeals', title: 'מבצעים חמים', desc: 'הטבות עונתיות ובדיקות במחיר מיוחד.', tag: 'חיסכון', emoji: '🔥' },
];

const BLOG_PICKS = [
  { href: '/blog/leak-detection/thermal-camera-leak-detection', title: 'איתור נזילות במצלמה טרמית', hook: 'מה רואים בצילום ומה לא' },
  { href: '/blog/leak-detection/hidden-leaks', title: 'נזילות סמויות בבית', hook: 'סימנים שכדאי להכיר לפני נזק' },
  { href: '/blog/leak-detection/water-bill-jump', title: 'חשבון מים קופץ פתאום', hook: 'איך לזהות נזילה בלי לשבור קירות' },
  { href: '/blog/plumbing/low-water-pressure', title: 'לחץ מים נמוך', hook: 'סיבות נפוצות ופתרונות פרקטיים' },
];

const TESTIMONIALS = [
  { quote: 'הגיעו תוך שעה כמו שהובטחו — מקצועי ונקי. ממליץ בחום על אשף האינסטלציה.', name: 'לקוח', from: 'חיפה', stars: 5 },
  { quote: 'איתרו נזילה שחסכה לנו אלפי שקלים בנזק סמוי. הסבר ברור והוגן במחיר.', name: 'דירה', from: 'קריות', stars: 5 },
  { quote: 'שירות אנושי, לא לוחצים למכירה. סוף סוף אינסטלטור שאפשר לסמוך עליו.', name: 'בית פרטי', from: 'נהריה', stars: 5 },
];

const JOURNEY_STEPS = [
  { step: '1', title: 'מתחילים כאן', text: 'אבחון AI מהיר על התמונה שלכם', active: true },
  { step: '2', title: 'מעמיקים', text: 'מדריכים, מחירים וגלריה באתר', active: false },
  { step: '3', title: 'סוגרים בטלפון', text: 'תיאום בדיקת שטח עם אלירן', active: false },
];

interface UploadedImage {
  url: string;
  base64: string;
  mimeType: string;
}

// Animated counter
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev + step >= target) { clearInterval(timer); return target; }
        return prev + step;
      });
    }, 24);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count}{suffix}</>;
}

export default function ScanPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadSent, setLeadSent] = useState(false);
  const [leadBlocked, setLeadBlocked] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatPanelRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState('');
  const { messages, status, sendMessage, setMessages, error } = useChat({
    transport: new DefaultChatTransport({ api: '/api/dvinchi-ai' }),
    onError: () => setIsAnalyzing(false),
    onFinish: ({ isError }) => {
      setIsAnalyzing(false);
      // בשגיאה מוצג AiFallback עם חיוג ו-WhatsApp, אין טעם בטופס "דוח מפורט"
      if (isError) return;
      setTimeout(() => setShowLeadForm(true), 1500);
    },
  });
  const isLoading = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const pct = (scrollTop / Math.max(documentHeight - windowHeight, 1)) * 100;
      setScrollProgress(Math.min(pct, 100));
      setShowStickyBar(scrollTop > 380);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scan progress animation
  useEffect(() => {
    if (isAnalyzing) {
      setScanProgress(0);
      const timer = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 95) { clearInterval(timer); return 95; }
          return prev + Math.random() * 8;
        });
      }, 200);
      return () => clearInterval(timer);
    } else if (!isLoading) {
      setScanProgress(100);
    }
  }, [isAnalyzing, isLoading]);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setUploadedImage({ url: dataUrl, base64: dataUrl.split(',')[1], mimeType: file.type });
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleAnalyze = async () => {
    if (!uploadedImage) return;
    setIsAnalyzing(true);
    setMessages([]);
    sendMessage({
      text: 'נא לנתח את התמונה ולתת אבחון מקצועי מפורט.',
      files: [{ type: 'file' as const, mediaType: uploadedImage.mimeType, url: uploadedImage.url }],
    });
    // גלילה אוטומטית לפאנל התוצאות על מובייל
    setTimeout(() => {
      chatPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  };

  const handleLeadSubmit = () => {
    if (!leadPhone.trim()) return;
    const lastAi = messages.filter(m => m.role === 'assistant').slice(-1)[0];
    const summary = ((lastAi?.parts as any[])?.find((p: any) => p.type === 'text')?.text ?? 'ניתוח AI').slice(0, 200);
    const text = encodeURIComponent(`היי אלירן!\nשם: ${leadName || 'לא צוין'}\nטלפון: ${leadPhone}\n\nאבחון AI:\n${summary}...\n\nרוצה לתאם בדיקה עם ציוד טרמי.`);
    const opened = window.open(`https://wa.me/972524516082?text=${text}`, '_blank');
    // הדפדפן חסם את החלון: לא מציגים "נפתח וואטסאפ", הפרטים נשארים בטופס
    if (!opened) { setLeadBlocked(true); return; }
    setLeadBlocked(false);
    setLeadSent(true); setShowLeadForm(false);
  };

  const hasAiResponse = messages.some(m => m.role === 'assistant');

  return (
    <HomeLayout>
    <div
      className={`relative w-full overflow-x-hidden text-white transition-[padding] duration-300 ${showStickyBar ? 'pb-[5.5rem] md:pb-6' : ''}`}
      dir="rtl"
    >

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 z-[60] origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />

      <div className="fixed inset-0 pointer-events-none z-0 opacity-30" style={{
        backgroundImage: `linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
      }} />

      <div className="fixed top-1/4 right-0 w-[min(100vw,42rem)] h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-1/4 left-0 w-[min(100vw,36rem)] h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="fixed top-0 left-0 right-0 z-50">
        <Header isScrolled={isScrolled} isDarkMode />
      </div>

      {/* Hero */}
      <section className="relative z-10 pt-24 pb-10 md:pt-28 md:pb-14 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 1, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 md:-inset-8 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-2xl opacity-60"
            animate={{ scale: [1, 1.05, 1], opacity: [0.45, 0.65, 0.45] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400/90 mb-4 uppercase">
              כלי AI לאיתור נזילות · מאת אשף האינסטלציה
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="relative inline-block">
                <motion.span
                  className="absolute -inset-2 bg-gradient-to-r from-blue-600/40 to-cyan-500/40 rounded-2xl blur-xl"
                  animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-cyan-200 to-blue-100 drop-shadow-lg">
                  DvinChi-AI
                </span>
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-blue-100/95 mb-6 font-medium leading-snug">
              צלמו רטיבות · העלו תמונה · קבלו אבחון מילולי חכם תוך שניות
            </h2>
            <p className="text-blue-200/75 text-sm md:text-base max-w-xl mx-auto mb-2">
              ללא הרשמה · ללא תשלום · מבוסס Gemini Vision — ואז אפשר לשוחח עם הבוט ולהעמיק
            </p>
          </div>
        </motion.div>

        <motion.div
          className="bg-blue-900/35 backdrop-blur-md rounded-2xl border border-blue-500/20 p-6 md:p-8 mt-10 max-w-3xl mx-auto shadow-[0_0_40px_rgba(59,130,246,0.12)]"
          initial={{ opacity: 1, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-base">
            <div className="flex items-center justify-center gap-2">
              <span className="text-cyan-400 text-xl shrink-0">✓</span>
              <span className="text-blue-100">הכוונה ראשונית לפני ביקור בשטח</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-cyan-400 text-xl shrink-0">✓</span>
              <span className="text-blue-100">שאלות המשך בצ׳אט על אותה נזילה</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-cyan-400 text-xl shrink-0">✓</span>
              <span className="text-blue-100">מעבר חלק לתיאום עם אלירן</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-8 md:gap-14 mt-10"
        >
          {[
            { num: 500, suf: '+', label: 'נזילות שטופלו ע״י הצוות' },
            { num: 97, suf: '%', label: 'שביעות רצון (אינדיקציה)' },
            { num: 782, suf: '', label: 'ביקורות במקצוענים' },
          ].map((s) => (
            <div key={s.label} className="text-center min-w-[7rem]">
              <div className="text-3xl md:text-4xl font-bold text-blue-100">
                <Counter target={s.num} suffix={s.suf} />
              </div>
              <div className="text-sm text-blue-200/70 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-10 max-w-2xl mx-auto"
        >
          <div className="rounded-2xl p-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_30px_rgba(59,130,246,0.35)]">
            <div className="rounded-[14px] bg-gray-950/90 backdrop-blur-md px-5 py-4 md:px-7 md:py-5 text-center border border-white/5">
              <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 text-xs md:text-sm font-bold tracking-[0.2em] mb-2">
                קמפיין השקה · DvinChi-AI
              </p>
              <p className="text-blue-100 text-sm md:text-base leading-relaxed">
                <strong className="text-white">גישה חופשית</strong> לכלי האבחון החכם — בלי הרשמה ובלי תשלום.
                אחרי שתקבלו תשובה, תוכלו לטייל באתר, לקרוא מדריכים ולתאם בדיקה אמיתית בשטח כשאתם מוכנים.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#site-explore"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-gradient-to-l from-blue-600/40 to-cyan-600/30 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            גלו את שאר האתר — מדריכים, מחירים ועוד
            <span className="text-lg" aria-hidden>↓</span>
          </motion.a>
          <Link
            href="/blog"
            className="text-sm text-blue-200/80 hover:text-cyan-300 underline-offset-4 hover:underline transition-colors"
          >
            ישר לבלוג המקצועי
          </Link>
        </motion.div>

        <div className="mt-14 max-w-6xl mx-auto">
          <h3 className="text-center text-lg font-bold text-blue-100 mb-6">מה אומרים הלקוחות בגוגל</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.quote}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative rounded-xl border border-white/10 bg-gray-900/70 backdrop-blur-sm p-5 text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              >
                <div className="text-yellow-400 text-sm mb-2" aria-hidden>{'★'.repeat(t.stars)}</div>
                <p className="text-blue-100/90 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-xs text-blue-300/70">
                  {t.name} · {t.from}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 max-w-5xl mx-auto rounded-2xl border border-blue-500/20 bg-blue-950/25 backdrop-blur-sm p-6 md:p-8">
          <h3 className="text-center text-base md:text-lg font-bold text-blue-100 mb-6">המסלול המומלץ אחרי האבחון</h3>
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-4 md:gap-2">
            {JOURNEY_STEPS.map((j, idx) => (
              <React.Fragment key={j.step}>
                <div className="flex-1 text-center md:text-right rounded-xl bg-gray-900/50 border border-white/10 px-4 py-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-black text-white mb-2">
                    {j.step}
                  </span>
                  <p className="font-semibold text-white text-sm">{j.title}</p>
                  <p className="text-xs text-blue-200/65 mt-1">{j.text}</p>
                </div>
                {idx < JOURNEY_STEPS.length - 1 && (
                  <span className="hidden md:block text-cyan-500/50 text-xl shrink-0" aria-hidden>←</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* איך זה עובד */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 pb-12">
        <h3 className="text-center text-2xl md:text-3xl font-bold text-blue-100 mb-2">איך זה עובד?</h3>
        <p className="text-center text-blue-200/65 text-sm mb-10 max-w-2xl mx-auto">
          שלושה שלבים פשוטים — אותה שפה ויזואלית כמו בדף הראשי, עם טוויסט טכנולוגי
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-50 transition duration-300" />
              <div className="relative bg-gray-900/75 backdrop-blur-sm rounded-xl border border-white/10 p-6 h-full">
                <div className="text-4xl mb-3">{step.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-blue-200/75 text-sm leading-relaxed">{step.text}</p>
                <div className="h-0.5 w-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mt-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* למה DvinChi */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 pb-14">
        <h3 className="text-center text-2xl md:text-3xl font-bold text-blue-100 mb-10">למה דווקא כאן?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {WHY_DVINCHI.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 1, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, type: 'spring', stiffness: 100, damping: 16 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative group"
            >
              <motion.div
                className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-70 transition duration-300"
                animate={{ opacity: [0.2, 0.28, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-lg p-5 border border-white/5">
                <div className={`text-2xl mb-2 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent inline-flex items-center gap-2`}>
                  <span>{item.icon}</span>
                  <span className="text-white font-bold text-lg">{item.title}</span>
                </div>
                <p className="text-blue-200/80 text-sm leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* הכלי */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pb-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-100 mb-2">הסורק החכם</h3>
          <p className="text-blue-200/70 text-sm max-w-2xl mx-auto">
            העלו תמונה משמאל — התשובות מופיעות בצ׳אט מימין. אפשר לשאול המשך, לבקש הבהרות או לצרף הקשר נוסף.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 1, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_1.1fr] gap-6"
        >

          {/* LEFT: Upload panel */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-gray-900/60 overflow-hidden backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <div className="border-b border-white/10 px-5 py-3 flex items-center gap-3 bg-black/20">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <span className="text-xs text-blue-200/50 font-mono">dvinchi-ai · analyzer</span>
              </div>

              <div className="p-5">
                <AnimatePresence mode="wait">
                  {!uploadedImage ? (
                    /* Drop zone */
                    <motion.div
                      key="dropzone"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className={`relative border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-300 group ${
                        isDragging
                          ? 'border-blue-400 bg-blue-500/10'
                          : 'border-white/10 hover:border-blue-500/40 hover:bg-white/[0.02]'
                      }`}
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {/* Corners */}
                      <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-blue-500/50 rounded-tr" />
                      <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-blue-500/50 rounded-tl" />
                      <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-blue-500/50 rounded-br" />
                      <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-blue-500/50 rounded-bl" />

                      <motion.div
                        animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
                        className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4"
                      >
                        <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </motion.div>
                      <p className="text-white font-semibold mb-1">גרור תמונה לכאן</p>
                      <p className="text-gray-500 text-sm mb-4">צילום קיר · תקרה · רצפה · חצר</p>
                      <motion.button
                        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-lg shadow-blue-500/20"
                      >
                        בחירת תמונה
                      </motion.button>
                      <input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) processFile(f); }} />
                    </motion.div>
                  ) : (
                    /* Image preview with scan overlay */
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      className="relative rounded-xl overflow-hidden"
                    >
                      <img src={uploadedImage.url} alt="לניתוח" className="w-full object-cover max-h-64 rounded-xl" />

                      {/* Scan line animation */}
                      <AnimatePresence>
                        {isAnalyzing && (
                          <motion.div
                            key="scanline"
                            className="absolute inset-0 pointer-events-none"
                          >
                            {/* Scan line */}
                            <motion.div
                              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_2px_rgba(34,211,238,0.6)]"
                              animate={{ top: ['0%', '100%', '0%'] }}
                              transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                            />
                            {/* Dark overlay with scan effect */}
                            <div className="absolute inset-0 bg-blue-950/30" />
                            {/* Corner brackets */}
                            <div className="absolute inset-4 border border-cyan-400/30 rounded-lg" />
                            <motion.div
                              className="absolute inset-0 flex items-center justify-center"
                              animate={{ opacity: [0.6, 1, 0.6] }}
                              transition={{ duration: 1.2, repeat: Infinity }}
                            >
                              <div className="bg-black/60 backdrop-blur-sm rounded-xl px-4 py-2 border border-cyan-400/30">
                                <span className="text-cyan-400 text-sm font-mono">SCANNING... {Math.round(scanProgress)}%</span>
                              </div>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Overlay controls when not scanning */}
                      {!isAnalyzing && (
                        <div className="absolute top-2 left-2">
                          <button
                            onClick={() => { setUploadedImage(null); setMessages([]); setScanProgress(0); }}
                            className="bg-black/70 backdrop-blur-sm hover:bg-black/90 text-gray-300 text-xs px-3 py-1 rounded-lg border border-white/10 transition-colors"
                          >
                            החלף
                          </button>
                        </div>
                      )}
                      {!isAnalyzing && hasAiResponse && (
                        <div className="absolute top-2 right-2">
                          <div className="bg-green-500/20 border border-green-400/40 backdrop-blur-sm rounded-lg px-2 py-1">
                            <span className="text-green-400 text-xs">✓ אבחון הושלם</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Progress bar */}
                <AnimatePresence>
                  {(isAnalyzing || (scanProgress > 0 && scanProgress < 100)) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                      className="mt-4"
                    >
                      <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                        <span className="font-mono">ניתוח תמונה עם Gemini Vision</span>
                        <span className="font-mono text-cyan-400">{Math.round(scanProgress)}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                          animate={{ width: `${scanProgress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Analyze button */}
                <AnimatePresence>
                  {uploadedImage && !isAnalyzing && !hasAiResponse && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      className="mt-4"
                    >
                      <motion.button
                        onClick={handleAnalyze}
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        className="w-full relative overflow-hidden bg-gradient-to-l from-blue-600 to-cyan-500 text-white font-bold py-4 rounded-xl text-base shadow-2xl shadow-blue-500/30 group"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-l from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <span className="relative flex items-center justify-center gap-2.5">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
                          </svg>
                          הפעל סריקת AI
                        </span>
                      </motion.button>
                    </motion.div>
                  )}
                  {uploadedImage && !isAnalyzing && hasAiResponse && (
                    <motion.div
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="mt-4 space-y-2"
                    >
                      {/* Share button — viral */}
                      <motion.button
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          const lastAi = messages.filter(m => m.role === 'assistant').slice(-1)[0];
                          const diagnosis = ((lastAi?.parts as any[])?.find((p: any) => p.type === 'text')?.text ?? '').slice(0, 300);
                          const shareText = encodeURIComponent(`ניסיתי את DvinChi-AI — כלי AI לאיתור נזילות חינמי 🔍\n\nהאבחון שקיבלתי:\n${diagnosis}...\n\nנסו גם: ashaf-d.com/dvinchi-ai`);
                          window.open(`https://wa.me/?text=${shareText}`, '_blank');
                        }}
                        className="w-full bg-green-500/15 hover:bg-green-500/25 border border-green-500/30 text-green-400 text-sm font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                        שלח לחבר שיש לו רטיבות
                      </motion.button>
                      <div className="flex gap-2">
                        <button
                          onClick={handleAnalyze}
                          className="flex-1 border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 text-sm py-2.5 rounded-xl transition-colors"
                        >
                          סרוק שוב
                        </button>
                        <button
                          onClick={() => { setUploadedImage(null); setMessages([]); setScanProgress(0); }}
                          className="flex-1 border border-white/10 text-gray-400 hover:bg-white/5 text-sm py-2.5 rounded-xl transition-colors"
                        >
                          תמונה חדשה
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Tips panel */}
            <div className="rounded-xl border border-blue-500/15 bg-blue-900/20 backdrop-blur-sm p-5">
              <p className="text-xs font-semibold text-cyan-400 mb-3 tracking-wide">טיפים לצילום שיעזרו ל-AI</p>
              <div className="space-y-2.5">
                {[
                  ['📍', 'קרוב לכתם הרטיבות — פוקוס חד'],
                  ['💡', 'תאורה טבעית או מנורה — בלי פלאש חזק'],
                  ['📐', 'הקשר מסביב: אריח, ברז, פינה'],
                  ['🔁', 'אפשר לשלוח כמה הודעות עם תמונות נוספות'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-start gap-2.5 text-sm text-blue-100/85">
                    <span className="shrink-0">{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Chat panel */}
          <div ref={chatPanelRef} className="rounded-2xl border border-white/10 bg-gray-900/55 backdrop-blur-md overflow-hidden flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.35)]" style={{ minHeight: '580px' }}>
            {/* Chat header */}
            <div className="border-b border-white/10 bg-black/25 px-5 py-4 flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-sm font-black">
                  AI
                </div>
                <motion.div
                  className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <p className="font-semibold text-white text-sm">DvinChi-AI</p>
                <p className="text-xs text-gray-500">Gemini Vision</p>
              </div>
              <div className="mr-auto flex items-center gap-2">
                {isLoading ? (
                  <span className="text-xs text-cyan-400 font-mono animate-pulse">מנתח...</span>
                ) : (
                  <span className="text-xs text-gray-600 font-mono">מוכן</span>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth" style={{ maxHeight: '400px' }}>
              <AnimatePresence mode="popLayout">
                {messages.length === 0 && !isLoading && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-48 text-center"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="text-5xl mb-4"
                    >
                      🔍
                    </motion.div>
                    <p className="text-blue-200/60 text-sm">
                      {uploadedImage ? 'לחצו "הפעל סריקת AI" לקבלת אבחון מיידי' : 'העלו תמונה לניתוח, או שאלו שאלה בצ׳אט'}
                    </p>
                  </motion.div>
                )}

                {messages.map((msg, i) => (
                  <motion.div
                    key={msg.id || i}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-xs font-bold shrink-0 mb-1">
                        AI
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-blue-600/80 text-white rounded-br-md border border-blue-500/30'
                          : 'bg-white/[0.05] text-gray-100 rounded-bl-md border border-white/8'
                      }`}
                    >
                      {msg.role === 'user' && uploadedImage && i === 0 ? (
                        <div className="flex items-center gap-2">
                          <img src={uploadedImage.url} alt="" className="w-10 h-10 rounded-lg object-cover border border-white/20" />
                          <span className="text-sm text-blue-100">ניתוח תמונה...</span>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{
                          (msg.parts as any[])?.find((p: any) => p.type === 'text')?.text ?? ''
                        }</p>
                      )}
                    </div>
                  </motion.div>
                ))}

                {isLoading && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start items-end gap-2"
                  >
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-xs font-bold shrink-0">
                      AI
                    </div>
                    <div className="bg-white/[0.05] border border-white/8 rounded-2xl rounded-br-md px-4 py-3">
                      <div className="flex gap-1 items-center">
                        {[0, 1, 2].map((j) => (
                          <motion.div
                            key={j}
                            className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: j * 0.15 }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {error && !isLoading && <AiFallback tone="dark" />}
              <div ref={messagesEndRef} />
            </div>

            {/* Lead form */}
            <AnimatePresence>
              {showLeadForm && !leadSent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="border-t border-white/5 overflow-hidden"
                >
                  <div className="p-4 bg-gradient-to-r from-blue-900/20 to-cyan-900/10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">📋</span>
                      <p className="text-sm font-semibold text-white">רוצים דוח מפורט + הצעת מחיר?</p>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">אלירן יחזור אליכם תוך שעה עם הצעת מחיר מדויקת</p>
                    <div className="flex gap-2 mb-2">
                      <input type="text" placeholder="שם (אופציונלי)" value={leadName} onChange={e => setLeadName(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50" />
                      <input type="tel" placeholder="טלפון *" value={leadPhone} onChange={e => setLeadPhone(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50" />
                    </div>
                    <div className="flex gap-2">
                      <motion.button onClick={handleLeadSubmit} whileTap={{ scale: 0.97 }}
                        className="flex-1 bg-green-500 hover:bg-green-400 text-white text-sm font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                        שלח בוואטסאפ
                      </motion.button>
                      <button onClick={() => setShowLeadForm(false)} className="text-gray-600 hover:text-gray-400 text-xs px-3 transition-colors">✕</button>
                    </div>
                    {leadBlocked && (
                      <div role="alert" data-cta="form_error" className="mt-3 text-center text-sm text-red-300">
                        <p>וואטסאפ לא נפתח. הפרטים נשארו בטופס. אפשר לפנות אלינו ישירות:</p>
                        <div className="mt-2 flex justify-center gap-3">
                          <a href="tel:+972524516082" className="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white">חייגו עכשיו</a>
                          <a href={FAILED_LEAD_WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-4 py-2 font-bold text-white">WhatsApp</a>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
              {leadSent && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-t border-white/5 p-4 bg-green-900/10 text-center">
                  <p className="text-green-400 text-sm">✓ נפתח וואטסאפ — אלירן יחזור אליכם בקרוב!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Text input */}
            <div className="border-t border-white/5 p-3 bg-black/10">
              <form onSubmit={(e) => { e.preventDefault(); if (!input.trim()) return; sendMessage({ text: input }); setInput(''); }} className="flex gap-2">
                <input
                  value={input} onChange={e => setInput(e.target.value)}
                  placeholder="שאלו שאלה על הנזילה..."
                  className="flex-1 bg-white/5 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/40 transition-colors"
                  disabled={isLoading}
                />
                <motion.button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  whileTap={{ scale: 0.92 }}
                  className="bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-gray-700 text-white p-2.5 rounded-xl transition-colors"
                >
                  <svg className="w-4 h-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>

        <section
          id="site-explore"
          className="mt-16 scroll-mt-28"
        >
          <div className="text-center mb-10 max-w-3xl mx-auto px-2">
            <h3 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-cyan-200 to-blue-100 mb-3">
              אל תעצרו ב-AI — ככה ממשיכים לטייל
            </h3>
            <p className="text-blue-200/75 text-sm md:text-base leading-relaxed">
              בחרו נושא והעמיקו: מדריכים חינמיים, שירותים מלאים, תמונות אמיתיות ומבצעים.
              <span className="text-cyan-300/90"> ככל שתכירו אותנו יותר — כך תדעו בדיוק למי להתקשר כשצריך אינסטלטור בשטח.</span>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {SITE_EXPLORE.map((card, index) => (
              <motion.div
                key={card.href}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.05 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-blue-500/50 to-cyan-500/30 opacity-40 blur transition group-hover:opacity-80" />
                <Link
                  href={card.href}
                  className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-gray-900/80 backdrop-blur-md p-5 text-right transition hover:border-cyan-400/40 hover:bg-gray-900/95"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-2xl" aria-hidden>{card.emoji}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400/90 border border-cyan-500/30 rounded-full px-2 py-0.5">
                      {card.tag}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-sm text-blue-200/70 leading-relaxed flex-1">{card.desc}</p>
                  <span className="mt-4 text-sm font-semibold text-cyan-400 group-hover:translate-x-[-4px] inline-flex items-center gap-1 transition-transform">
                    כניסה לעמוד
                    <span aria-hidden>←</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-blue-950/40 via-gray-900/50 to-violet-950/30 p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 text-right">
              <div>
                <h4 className="text-xl font-bold text-blue-100 mb-1">מדריכים חמים מהבלוג</h4>
                <p className="text-sm text-blue-200/65">תוכן שמייצר ערך — לפני שקוראים לטכנאי</p>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-200 hover:bg-white/10 transition shrink-0"
              >
                לכל המאמרים
                <span className="mr-1" aria-hidden>←</span>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {BLOG_PICKS.map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="group rounded-xl border border-white/10 bg-black/25 hover:border-cyan-500/35 px-4 py-3 text-right transition"
                >
                  <p className="font-semibold text-blue-50 group-hover:text-cyan-200 text-sm mb-1">{post.title}</p>
                  <p className="text-xs text-blue-300/60">{post.hook}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="/contact" className="text-blue-200/80 hover:text-white underline-offset-4 hover:underline">
              צור קשר
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/about" className="text-blue-200/80 hover:text-white underline-offset-4 hover:underline">
              קצת עלינו
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/leak-detection/service-areas/haifa" className="text-blue-200/80 hover:text-white underline-offset-4 hover:underline">
              איתור נזילות בחיפה
            </Link>
          </div>
        </section>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-l from-blue-950/40 to-black/40 backdrop-blur-sm p-7 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-cyan-600/5" />
          <p className="relative text-blue-200/85 text-sm md:text-base mb-2 max-w-2xl mx-auto leading-relaxed">
            האבחון כאן הוא <strong className="text-blue-100">הכוונה ראשונית בלבד</strong> — לא מחליף בדיקה בשטח, לחץ מים או דוח משפטי.
            לאיתור מדויק עם ציוד מקצועי (טרמי, לחץ, האזנה) ותיקון בפועל:
          </p>
          <div className="relative flex flex-col sm:flex-row gap-3 justify-center">
            <motion.a
              href="tel:+972524516082" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 bg-white text-blue-900 font-bold py-3 px-7 rounded-xl shadow-xl shadow-white/10 hover:shadow-white/20 transition-shadow"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              052-4516082
            </motion.a>
            <motion.a
              href="https://wa.me/972524516082?text=%D7%94%D7%99%2C%20%D7%A2%D7%A9%D7%99%D7%AA%D7%99%20%D7%90%D7%91%D7%97%D7%95%D7%9F%20AI%20%D7%95%D7%A8%D7%95%D7%A6%D7%94%20%D7%9C%D7%AA%D7%90%D7%9D%20%D7%91%D7%93%D7%99%D7%A7%D7%94"
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold py-3 px-7 rounded-xl shadow-xl shadow-green-500/20 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              וואטסאפ לאלירן
            </motion.a>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-blue-500/25 bg-blue-950/30 backdrop-blur-md p-6 md:p-8 text-center"
        >
          <h4 className="text-lg md:text-xl font-bold text-blue-100 mb-2">רוצים את השלב הבא?</h4>
          <p className="text-blue-200/75 text-sm mb-5 max-w-2xl mx-auto">
            איתור נזילות עם <strong className="text-cyan-300">מצלמה טרמית</strong>, דוחות לביטוח ולמשפט — הצוות של אשף האינסטלציה מגיע לכל אזור הצפון.
          </p>
          <Link
            href="/leak-detection/thermal-camera"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-110"
          >
            לקריאה על איתור טרמי מקצועי
            <span aria-hidden>←</span>
          </Link>
        </motion.section>

        <section className="mt-12 mb-4 max-w-3xl mx-auto px-2">
          <h4 className="text-center text-xl font-bold text-blue-100 mb-6">שאלות נפוצות</h4>
          <div className="space-y-3 text-sm">
            {[
              {
                q: 'האם זה מחליף אינסטלטור?',
                a: 'לא. הכלי עוזר להבין כיוון ומונחים — הביקור בשטח עדיין הכרחי לרוב המקרים.',
              },
              {
                q: 'לאן נשמרת התמונה?',
                a: 'הניתוח נשלח לשירות ה-AI; מומלץ לא להעלות תמונות עם פרטים רגישים מדי.',
              },
              {
                q: 'כמה זמן לוקח?',
                a: 'בדרך כלל תשובה תוך שניות עד דקה, תלוי בעומס.',
              },
            ].map((item) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 1, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-xl border border-white/10 bg-gray-900/50 backdrop-blur-sm px-4 py-3 text-right"
              >
                <p className="font-semibold text-blue-100 mb-1">{item.q}</p>
                <p className="text-blue-200/70 leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed bottom-0 left-0 right-0 z-[55] border-t border-cyan-500/20 bg-gray-950/92 backdrop-blur-xl px-2 py-2.5 md:py-3 shadow-[0_-12px_40px_rgba(0,0,0,0.45)]"
          >
            <div className="max-w-4xl mx-auto flex flex-wrap items-stretch justify-center gap-2 text-sm font-semibold">
              <a
                href="tel:+972524516082"
                className="flex-1 min-w-[7rem] text-center rounded-xl bg-white text-blue-900 py-2.5 px-3 hover:bg-blue-50 transition-colors"
              >
                📞 שיחה מיידית
              </a>
              <a
                href="https://wa.me/972524516082?text=%D7%94%D7%99%2C%20%D7%A0%D7%9B%D7%A0%D7%A1%D7%AA%D7%99%20%D7%9C%D7%93%D7%A3%20DvinChi-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[7rem] text-center rounded-xl bg-green-500 text-white py-2.5 px-3 hover:bg-green-400 transition-colors"
              >
                וואטסאפ
              </a>
              <a
                href="#site-explore"
                className="flex-1 min-w-[7rem] text-center rounded-xl border border-cyan-400/50 bg-blue-900/50 text-cyan-100 py-2.5 px-3 hover:bg-blue-800/80 transition-colors"
              >
                עוד באתר ↓
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
    </HomeLayout>
  );
}
