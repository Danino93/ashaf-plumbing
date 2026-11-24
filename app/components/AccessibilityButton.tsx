'use client';

import { useState, useEffect } from 'react';
import { FaUniversalAccess, FaTextHeight, FaAdjust, FaStop, FaMousePointer, FaLink, FaFont, FaAlignRight, FaCrosshairs, FaKeyboard, FaTimes, FaVolumeUp, FaClosedCaptioning, FaEye, FaUndo } from 'react-icons/fa';

interface AccessibilityOptionProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  onClick: ((action: 'increase' | 'decrease') => void) | (() => void);
  isDouble?: boolean;
}

const AccessibilityButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const [noAnimations, setNoAnimations] = useState(false);
  const [bigCursor, setBigCursor] = useState(false);
  const [highlightLinks, setHighlightLinks] = useState(false);
  const [readableFont, setReadableFont] = useState(false);
  const [textSpacing, setTextSpacing] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [keyboardNav, setKeyboardNav] = useState(false);
  const [screenReader, setScreenReader] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [dyslexicFont, setDyslexicFont] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsMenuVisible(true), 50);
    } else {
      setIsMenuVisible(false);
    }
  }, [isOpen]);

  // הוספת קיצורי מקלדת גלובליים
  useEffect(() => {
    const handleGlobalKeyPress = (e: KeyboardEvent) => {
      // Alt + 1 - פתיחת תפריט נגישות
      if (e.altKey && e.key === '1') {
        e.preventDefault();
        toggleMenu();
      }
      // Alt + 2 - הגדלת טקסט
      if (e.altKey && e.key === '2') {
        e.preventDefault();
        increaseFontSize();
      }
      // Alt + 3 - הקטנת טקסט
      if (e.altKey && e.key === '3') {
        e.preventDefault();
        decreaseFontSize();
      }
      // Alt + 4 - ניגודיות גבוהה
      if (e.altKey && e.key === '4') {
        e.preventDefault();
        toggleHighContrast();
      }
      // Esc - סגירת התפריט
      if (e.key === 'Escape' && isOpen) {
        toggleMenu();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyPress);
    return () => window.removeEventListener('keydown', handleGlobalKeyPress);
  }, [isOpen]);

  const toggleMenu = () => {
    if (isOpen) {
      setIsMenuVisible(false);
      setTimeout(() => setIsOpen(false), 300);
    } else {
      setIsOpen(true);
    }
  };

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(prev + 0.1, 1.5));
    document.documentElement.style.fontSize = `${fontSize * 100}%`;
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(prev - 0.1, 0.8));
    document.documentElement.style.fontSize = `${fontSize * 100}%`;
  };

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
    document.documentElement.classList.toggle('high-contrast');
  };

  const toggleAnimations = () => {
    setNoAnimations(!noAnimations);
    document.documentElement.classList.toggle('no-animations');
  };

  const toggleBigCursor = () => {
    setBigCursor(!bigCursor);
    document.documentElement.classList.toggle('big-cursor');
  };

  const toggleHighlightLinks = () => {
    setHighlightLinks(!highlightLinks);
    document.documentElement.classList.toggle('highlight-links');
  };

  const toggleReadableFont = () => {
    setReadableFont(!readableFont);
    document.documentElement.classList.toggle('readable-font');
  };

  const toggleTextSpacing = () => {
    setTextSpacing(!textSpacing);
    document.documentElement.classList.toggle('text-spacing');
  };

  const toggleFocusMode = () => {
    setFocusMode(!focusMode);
    document.documentElement.classList.toggle('focus-mode');
  };

  const toggleKeyboardNav = () => {
    setKeyboardNav(!keyboardNav);
    document.documentElement.classList.toggle('keyboard-nav');
  };

  const toggleScreenReader = () => {
    setScreenReader(!screenReader);
    // הפעלת קורא מסך מובנה
  };

  const toggleCaptions = () => {
    setCaptions(!captions);
    document.documentElement.classList.toggle('show-captions');
  };

  const toggleDyslexicFont = () => {
    setDyslexicFont(!dyslexicFont);
    document.documentElement.classList.toggle('dyslexic-font');
  };

  const resetAll = () => {
    setFontSize(1);
    setHighContrast(false);
    setNoAnimations(false);
    setBigCursor(false);
    setHighlightLinks(false);
    setReadableFont(false);
    setTextSpacing(false);
    setFocusMode(false);
    setKeyboardNav(false);
    setScreenReader(false);
    setCaptions(false);
    setDyslexicFont(false);
    
    document.documentElement.style.fontSize = '100%';
    document.documentElement.classList.remove(
      'high-contrast',
      'no-animations',
      'big-cursor',
      'highlight-links',
      'readable-font',
      'text-spacing',
      'focus-mode',
      'keyboard-nav',
      'show-captions',
      'dyslexic-font'
    );
  };

  const AccessibilityOption: React.FC<AccessibilityOptionProps> = ({ title, icon: Icon, isActive, onClick, isDouble = false }) => {
    const handleKeyDown = (e: React.KeyboardEvent, action?: 'increase' | 'decrease') => {
      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (action) {
            (onClick as (action: 'increase' | 'decrease') => void)(action);
          } else {
            (onClick as () => void)();
          }
          break;
        
        case 'ArrowRight':
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'ArrowDown':
          e.preventDefault();
          // הניווט מטופל על ידי handleMenuKeyNav
          break;
      }
    };

    return (
      <div 
        className={`bg-gradient-to-br backdrop-blur-lg rounded-xl p-3.5 transition-all duration-300 border ${
          isActive 
            ? 'from-blue-600/20 to-blue-700/20 ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/20 border-blue-500/30 hover:shadow-blue-500/30 hover:from-blue-500/20 hover:to-blue-600/20' 
            : 'from-gray-800/80 to-gray-900/80 hover:from-gray-700/80 hover:to-gray-800/80 border-gray-700/30 hover:border-gray-600/30'
        } ${isDouble ? 'col-span-2' : ''}`}
        role="group"
        aria-label={title}
      >
        <div className="flex flex-col items-center space-y-2.5">
          <span className={`text-sm font-medium transition-colors duration-300 ${isActive ? 'text-blue-300' : 'text-gray-300'}`}>{title}</span>
          {isDouble ? (
            <div className="flex gap-3 w-full">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  (onClick as (action: 'increase' | 'decrease') => void)('decrease');
                }}
                onKeyDown={(e) => handleKeyDown(e, 'decrease')}
                className={`flex-1 bg-gradient-to-br p-2.5 rounded-lg transition-all duration-300 hover:scale-105 border group focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                  isActive 
                    ? 'from-blue-600/40 to-blue-700/40 hover:from-blue-500/40 hover:to-blue-600/40 border-blue-500/30' 
                    : 'from-gray-700/40 to-gray-800/40 hover:from-gray-600/40 hover:to-gray-700/40 border-gray-600/30'
                }`}
                aria-label={`הקטן ${title}`}
                tabIndex={0}
              >
                <Icon className={`w-5 h-5 mx-auto transform rotate-180 transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-200 group-hover:text-blue-100 group-hover:scale-110' 
                    : 'text-gray-400 group-hover:text-gray-200 group-hover:scale-110'
                }`} />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  (onClick as (action: 'increase' | 'decrease') => void)('increase');
                }}
                onKeyDown={(e) => handleKeyDown(e, 'increase')}
                className={`flex-1 bg-gradient-to-br p-2.5 rounded-lg transition-all duration-300 hover:scale-105 border group focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                  isActive 
                    ? 'from-blue-600/40 to-blue-700/40 hover:from-blue-500/40 hover:to-blue-600/40 border-blue-500/30' 
                    : 'from-gray-700/40 to-gray-800/40 hover:from-gray-600/40 hover:to-gray-700/40 border-gray-600/30'
                }`}
                aria-label={`הגדל ${title}`}
                tabIndex={0}
              >
                <Icon className={`w-5 h-5 mx-auto transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-200 group-hover:text-blue-100 group-hover:scale-110' 
                    : 'text-gray-400 group-hover:text-gray-200 group-hover:scale-110'
                }`} />
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.preventDefault();
                (onClick as () => void)();
              }}
              onKeyDown={handleKeyDown}
              className={`w-full bg-gradient-to-br p-2.5 rounded-lg transition-all duration-300 hover:scale-105 border group focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                isActive 
                  ? 'from-blue-600/40 to-blue-700/40 hover:from-blue-500/40 hover:to-blue-600/40 border-blue-500/30' 
                  : 'from-gray-700/40 to-gray-800/40 hover:from-gray-600/40 hover:to-gray-700/40 border-gray-600/30'
              }`}
              aria-label={`הפעל/כבה ${title}`}
              aria-pressed={isActive}
              role="switch"
              aria-checked={isActive}
              tabIndex={0}
            >
              <Icon className={`w-5 h-5 mx-auto transition-all duration-300 ${
                isActive 
                  ? 'text-blue-200 group-hover:text-blue-100 group-hover:scale-110' 
                  : 'text-gray-400 group-hover:text-gray-200 group-hover:scale-110'
              }`} />
            </button>
          )}
        </div>
      </div>
    );
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu();
    }
  };

  // שיפור הניווט במקלדת בתוך התפריט
  const handleMenuKeyNav = (e: React.KeyboardEvent) => {
    const focusableElements = Array.from(document.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )) as HTMLElement[];
    
    const currentIndex = focusableElements.indexOf(document.activeElement as HTMLElement);
    
    switch (e.key) {
      case 'Tab':
        if (!e.shiftKey && document.activeElement === focusableElements[focusableElements.length - 1]) {
          e.preventDefault();
          focusableElements[0].focus();
        }
        break;
        
      case 'ArrowRight':
      case 'ArrowLeft':
        e.preventDefault();
        const direction = e.key === 'ArrowRight' ? -1 : 1;
        const nextIndex = (currentIndex + direction + focusableElements.length) % focusableElements.length;
        focusableElements[nextIndex].focus();
        break;
        
      case 'ArrowUp':
      case 'ArrowDown':
        e.preventDefault();
        const verticalDirection = e.key === 'ArrowUp' ? -6 : 6; // מספר האלמנטים בשורה
        const verticalIndex = (currentIndex + verticalDirection + focusableElements.length) % focusableElements.length;
        focusableElements[verticalIndex].focus();
        break;
        
      case 'Home':
        e.preventDefault();
        focusableElements[0].focus();
        break;
        
      case 'End':
        e.preventDefault();
        focusableElements[focusableElements.length - 1].focus();
        break;
    }
  };

  return (
    <>
      <button
        onClick={toggleMenu}
        onKeyDown={handleKeyPress}
        className="fixed bottom-20 md:bottom-4 left-4 z-50 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white p-3.5 rounded-full shadow-lg shadow-blue-500/20 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-blue-500/30 group focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2"
        aria-label="פתח תפריט נגישות"
        aria-expanded={isOpen}
        aria-controls="accessibility-menu"
        tabIndex={0}
      >
        <FaUniversalAccess className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
        <div className="absolute left-full mr-3 bottom-0 mb-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-br from-gray-900 to-gray-800 text-white text-sm py-2 px-4 rounded-lg pointer-events-none whitespace-nowrap shadow-xl border border-gray-700/30">
          הגדרות נגישות (Alt + 1)
        </div>
      </button>

      {isOpen && (
        <div 
          id="accessibility-menu"
          className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300 ${
            isMenuVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={toggleMenu}
          onKeyDown={handleMenuKeyNav}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className={`fixed bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-gray-900 to-gray-900/98 text-white shadow-2xl transition-transform duration-300 ease-out rounded-t-2xl border-t border-gray-800 ${
              isMenuVisible ? 'translate-y-0' : 'translate-y-full'
            }`}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-label="תפריט נגישות"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="max-w-7xl mx-auto px-4 py-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                    הגדרות נגישות
                  </h3>
                  <button
                    onClick={resetAll}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300 bg-gray-800/80 hover:bg-gray-700/80 rounded-lg px-4 py-2"
                  >
                    <FaUndo className="w-3.5 h-3.5" />
                    <span>איפוס הגדרות</span>
                  </button>
                </div>
                <button
                  onClick={toggleMenu}
                  className="text-gray-400 hover:text-white p-2 rounded-lg transition-colors duration-300 hover:bg-gray-800/80"
                  aria-label="סגור תפריט"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>
              
              <div className="grid grid-rows-2 gap-y-6">
                {/* שורה ראשונה - הגדרות בסיסיות */}
                <div className="grid grid-cols-6 gap-3">
                  <div className="col-span-2">
                    <AccessibilityOption
                      title="גודל טקסט"
                      icon={FaTextHeight}
                      isActive={fontSize !== 1}
                      onClick={(action) => action === 'increase' ? increaseFontSize() : decreaseFontSize()}
                      isDouble
                    />
                  </div>
                  <AccessibilityOption
                    title="ניגודיות גבוהה"
                    icon={FaAdjust}
                    isActive={highContrast}
                    onClick={toggleHighContrast}
                  />
                  <AccessibilityOption
                    title="עצירת אנימציות"
                    icon={FaStop}
                    isActive={noAnimations}
                    onClick={toggleAnimations}
                  />
                  <AccessibilityOption
                    title="סמן מוגדל"
                    icon={FaMousePointer}
                    isActive={bigCursor}
                    onClick={toggleBigCursor}
                  />
                  <AccessibilityOption
                    title="הדגשת קישורים"
                    icon={FaLink}
                    isActive={highlightLinks}
                    onClick={toggleHighlightLinks}
                  />
                </div>

                {/* שורה שנייה - הגדרות מתקדמות */}
                <div className="grid grid-cols-6 gap-3">
                  <AccessibilityOption
                    title="פונט קריא"
                    icon={FaFont}
                    isActive={readableFont}
                    onClick={toggleReadableFont}
                  />
                  <AccessibilityOption
                    title="ריווח טקסט"
                    icon={FaAlignRight}
                    isActive={textSpacing}
                    onClick={toggleTextSpacing}
                  />
                  <AccessibilityOption
                    title="מצב מיקוד"
                    icon={FaCrosshairs}
                    isActive={focusMode}
                    onClick={toggleFocusMode}
                  />
                  <AccessibilityOption
                    title="ניווט מקלדת"
                    icon={FaKeyboard}
                    isActive={keyboardNav}
                    onClick={toggleKeyboardNav}
                  />
                  <AccessibilityOption
                    title="קורא מסך"
                    icon={FaVolumeUp}
                    isActive={screenReader}
                    onClick={toggleScreenReader}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <AccessibilityOption
                      title="כתוביות"
                      icon={FaClosedCaptioning}
                      isActive={captions}
                      onClick={toggleCaptions}
                    />
                    <AccessibilityOption
                      title="דיסלקציה"
                      icon={FaEye}
                      isActive={dyslexicFont}
                      onClick={toggleDyslexicFont}
                    />
                  </div>
                </div>

                {/* הוספת הסברים קצרים */}
                <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/40 rounded-xl p-5 backdrop-blur-sm border border-gray-700/30 hover:border-gray-600/30 transition-colors duration-300">
                  <div className="text-sm">
                    <h4 className="font-semibold mb-3 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">מידע על ההגדרות הפעילות:</h4>
                    <div className="text-gray-300 space-y-2.5">
                      {fontSize !== 1 && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">שינוי גודל הטקסט מאפשר להגדיל או להקטין את הטקסט באתר</span>
                        </p>
                      )}
                      {highContrast && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">מצב ניגודיות גבוהה מגביר את הניגודיות בין הטקסט לרקע</span>
                        </p>
                      )}
                      {noAnimations && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">עצירת אנימציות מבטלת את כל האנימציות באתר</span>
                        </p>
                      )}
                      {bigCursor && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">סמן מוגדל מגדיל את סמן העכבר לנראות טובה יותר</span>
                        </p>
                      )}
                      {highlightLinks && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">הדגשת קישורים מדגישה את כל הקישורים באתר</span>
                        </p>
                      )}
                      {readableFont && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">פונט קריא משנה את הפונט לקריא יותר</span>
                        </p>
                      )}
                      {textSpacing && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">ריווח טקסט מגדיל את המרווח בין השורות והאותיות</span>
                        </p>
                      )}
                      {focusMode && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">מצב מיקוד מדגיש את האלמנט הנוכחי</span>
                        </p>
                      )}
                      {keyboardNav && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">ניווט מקלדת מאפשר ניווט מלא באמצעות המקלדת</span>
                        </p>
                      )}
                      {screenReader && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">קורא מסך מפעיל את תמיכת קורא המסך</span>
                        </p>
                      )}
                      {captions && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">כתוביות מציגות כתוביות לתוכן מדיה</span>
                        </p>
                      )}
                      {dyslexicFont && (
                        <p className="flex items-center gap-2.5 group">
                          <span className="text-blue-400 transition-transform duration-300 group-hover:scale-125">•</span>
                          <span className="transition-colors duration-300 group-hover:text-white">פונט דיסלקציה מתאים את הפונט לקריאה נוחה יותר</span>
                        </p>
                      )}
                      {!fontSize && !highContrast && !noAnimations && !bigCursor && !highlightLinks && 
                       !readableFont && !textSpacing && !focusMode && !keyboardNav && !screenReader && 
                       !captions && !dyslexicFont && (
                        <p className="text-gray-400 text-center italic">לא נבחרו הגדרות נגישות</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* הוספת קיצורי מקלדת */}
                <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/40 rounded-xl p-5 backdrop-blur-sm border border-gray-700/30 hover:border-gray-600/30 transition-colors duration-300">
                  <div className="text-sm">
                    <h4 className="font-semibold mb-4 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">קיצורי מקלדת:</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 group">
                        <span className="bg-gradient-to-br from-gray-700 to-gray-800 px-3.5 py-2 rounded-lg text-gray-300 border border-gray-700/50 group-hover:border-gray-600/50 transition-colors duration-300 group-hover:text-white">Alt + 1</span>
                        <span className="text-gray-300 transition-colors duration-300 group-hover:text-white">פתיחת תפריט נגישות</span>
                      </div>
                      <div className="flex items-center gap-3 group">
                        <span className="bg-gradient-to-br from-gray-700 to-gray-800 px-3.5 py-2 rounded-lg text-gray-300 border border-gray-700/50 group-hover:border-gray-600/50 transition-colors duration-300 group-hover:text-white">Alt + 2</span>
                        <span className="text-gray-300 transition-colors duration-300 group-hover:text-white">הגדלת טקסט</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityButton; 