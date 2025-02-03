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

  const AccessibilityOption: React.FC<AccessibilityOptionProps> = ({ title, icon: Icon, isActive, onClick, isDouble = false }) => (
    <div className={`bg-gray-800/50 backdrop-blur-lg rounded-lg p-2 transition-all duration-300 hover:bg-gray-700/60 ${isActive ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' : ''} ${isDouble ? 'col-span-2' : ''}`}>
      <div className="flex flex-col items-center space-y-2">
        <span className="text-xs font-medium text-gray-300">{title}</span>
        {isDouble ? (
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                (onClick as (action: 'increase' | 'decrease') => void)('decrease');
              }}
              className="bg-gray-700/70 hover:bg-gray-600/70 p-2 rounded-lg transition-all duration-300 hover:scale-105"
              aria-label={`הקטן ${title}`}
            >
              <Icon className="w-4 h-4 transform rotate-180" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                (onClick as (action: 'increase' | 'decrease') => void)('increase');
              }}
              className="bg-gray-700/70 hover:bg-gray-600/70 p-2 rounded-lg transition-all duration-300 hover:scale-105"
              aria-label={`הגדל ${title}`}
            >
              <Icon className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.preventDefault();
              (onClick as () => void)();
            }}
            className={`w-full bg-gray-700/70 hover:bg-gray-600/70 p-2 rounded-lg transition-all duration-300 hover:scale-105 ${
              isActive ? 'bg-blue-600/70 hover:bg-blue-500/70' : ''
            }`}
            aria-label={`הפעל/כבה ${title}`}
          >
            <Icon className="w-4 h-4 mx-auto" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={toggleMenu}
        className="fixed bottom-4 left-4 z-50 bg-blue-600/90 hover:bg-blue-700/90 text-white p-2.5 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 group"
        aria-label="פתח תפריט נגישות"
      >
        <FaUniversalAccess className="w-5 h-5" />
        <div className="absolute left-full mr-2 bottom-0 mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-900 text-white text-xs py-1 px-2 rounded-lg pointer-events-none whitespace-nowrap">
          הגדרות נגישות
        </div>
      </button>

      {isOpen && (
        <div 
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
            isMenuVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={toggleMenu}
        >
          <div 
            className={`fixed bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-gray-900/95 text-white shadow-2xl transition-transform duration-300 ease-out ${
              isMenuVisible ? 'translate-y-0' : 'translate-y-full'
            }`}
            onClick={e => e.stopPropagation()}
          >
            <div className="w-full mx-auto px-4 py-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <h3 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                    הגדרות נגישות
                  </h3>
                  <button
                    onClick={resetAll}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300 bg-gray-800/50 rounded-lg px-3 py-1.5"
                  >
                    <FaUndo className="w-3.5 h-3.5" />
                    <span>איפוס הגדרות</span>
                  </button>
                </div>
                <button
                  onClick={toggleMenu}
                  className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors duration-300"
                  aria-label="סגור תפריט"
                >
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-rows-2 gap-y-4">
                {/* שורה ראשונה */}
                <div className="grid grid-cols-6 gap-2">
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
                    title="ניגודיות"
                    icon={FaAdjust}
                    isActive={highContrast}
                    onClick={toggleHighContrast}
                  />
                  <AccessibilityOption
                    title="אנימציות"
                    icon={FaStop}
                    isActive={noAnimations}
                    onClick={toggleAnimations}
                  />
                  <AccessibilityOption
                    title="סמן"
                    icon={FaMousePointer}
                    isActive={bigCursor}
                    onClick={toggleBigCursor}
                  />
                  <AccessibilityOption
                    title="קישורים"
                    icon={FaLink}
                    isActive={highlightLinks}
                    onClick={toggleHighlightLinks}
                  />
                </div>

                {/* שורה שנייה */}
                <div className="grid grid-cols-6 gap-2">
                  <AccessibilityOption
                    title="פונט"
                    icon={FaFont}
                    isActive={readableFont}
                    onClick={toggleReadableFont}
                  />
                  <AccessibilityOption
                    title="ריווח"
                    icon={FaAlignRight}
                    isActive={textSpacing}
                    onClick={toggleTextSpacing}
                  />
                  <AccessibilityOption
                    title="מיקוד"
                    icon={FaCrosshairs}
                    isActive={focusMode}
                    onClick={toggleFocusMode}
                  />
                  <AccessibilityOption
                    title="מקלדת"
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
                  <div className="grid grid-cols-2 gap-2">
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
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityButton; 