/**
 * 🛡️ מערכת הגנה מפני קליקים מזויפים - מותאם לפרויקט
 * גרסה להטמעה ישירה באתר
 * 
 * ✅ עוקב אחרי כל התעבורה (אורגנית + ממומנת)
 * ✅ השרת חוסם רק קליקים ממומנים חשודים
 * ✅ קליקים אורגניים חשודים - רק מתועדים, לא נחסמים
 * ✅ מותאם לכללי הזיהוי המתקדמים של הפרויקט
 */

(function() {
    'use strict';
    
    // ⚙️ הגדרות המערכת
    var CONFIG = {
        // כתובת השרת שלך
        API_URL: 'https://click-fraud-backend.vercel.app/api/track',
        
        // האם לעקוב רק אחרי תעבורה ממומנת (עם gclid)
        // false = עוקב אחרי הכל (המלצה - השרת מחליט מה לחסום)
        ONLY_PAID_TRAFFIC: false,
        
        // מצב דיבוג (true = רואה הודעות בקונסול)
        DEBUG_MODE: true, // שנה ל-false בפרודקשן
        
        // כל כמה זמן לשלוח נתונים (במילישניות)
        SEND_INTERVAL: 30000, // 30 שניות
        
        // מינימום זמן בעמוד לפני שליחה (במילישניות)
        MIN_TIME_ON_PAGE: 2000, // 2 שניות
        
        // מקסימום נתונים לשמור בזיכרון
        MAX_EVENTS: 50,
        
        // הגדרות מתקדמות למעקב
        MOUSE_TRACKING_THROTTLE: 100, // מילישניות בין מעקב תנועות עכבר
        SCROLL_TRACKING_THROTTLE: 250, // מילישניות בין מעקב גלילה
        INTERACTION_TRACKING: true, // מעקב אחר אינטראקציות משתמש
        FORM_TRACKING: true, // מעקב אחר טפסים
        FOCUS_TRACKING: true // מעקב אחר פוקוס חלון
    };
    
    // 🔧 פונקציות עזר
    function debugLog(message, data) {
        if (CONFIG.DEBUG_MODE) {
            console.log('[🛡️ Fraud Detection] ' + message, data || '');
        }
    }
    
    function getTimestamp() {
        return new Date().toISOString();
    }
    
    function generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    // 📊 ניהול Session
    function getOrCreateSessionId() {
        var sessionId = sessionStorage.getItem('fraud_detection_session');
        if (!sessionId) {
            sessionId = generateSessionId();
            sessionStorage.setItem('fraud_detection_session', sessionId);
            debugLog('🆕 Session חדש נוצר: ' + sessionId);
        }
        return sessionId;
    }
    
    // 🌐 קבלת פרמטרים מה-URL
    function getUrlParameter(name) {
        var urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }
    
    function getGclid() {
        return getUrlParameter('gclid');
    }
    
    function isPaidTraffic() {
        return !!getGclid();
    }
    
    // 📱 איסוף מידע מפורט על המכשיר והדפדפן
    function getDeviceInfo() {
        var deviceInfo = {
            user_agent: navigator.userAgent,
            screen_width: screen.width,
            screen_height: screen.height,
            viewport_width: window.innerWidth,
            viewport_height: window.innerHeight,
            language: navigator.language,
            platform: navigator.platform,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            cookie_enabled: navigator.cookieEnabled,
            online: navigator.onLine,
            color_depth: screen.colorDepth,
            pixel_ratio: window.devicePixelRatio || 1
        };
        
        // מידע נוסף לזיהוי התקן (device fingerprinting)
        try {
            deviceInfo.hardware_concurrency = navigator.hardwareConcurrency || 'unknown';
            deviceInfo.max_touch_points = navigator.maxTouchPoints || 0;
            deviceInfo.connection_type = navigator.connection ? navigator.connection.effectiveType : 'unknown';
        } catch (e) {
            // דפדפנים ישנים עלולים לא לתמוך
        }
        
        return deviceInfo;
    }
    
    // 🌍 איסוף מידע מפורט על העמוד
    function getPageInfo() {
        return {
            url: window.location.href,
            pathname: window.location.pathname,
            title: document.title,
            referrer: document.referrer,
            gclid: getGclid(),
            is_paid_traffic: isPaidTraffic(),
            page_load_time: performance.timing ? 
                (performance.timing.loadEventEnd - performance.timing.navigationStart) : 0,
            dom_ready_time: performance.timing ? 
                (performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart) : 0
        };
    }
    
    // 📈 מחלקה מתקדמת לניהול נתוני המעקב
    function TrackingData() {
        this.sessionId = getOrCreateSessionId();
        this.visitStart = getTimestamp();
        this.events = [];
        this.mouseMovements = 0;
        this.scrollDepth = 0;
        this.maxScrollDepth = 0;
        this.clickCount = 0;
        this.keystrokes = 0;
        this.focusEvents = 0;
        this.blurEvents = 0;
        this.userInteractions = [];
        this.formInteractions = [];
        this.lastActivity = Date.now();
        this.clickTimestamps = [];
        this.mouseMovementPattern = [];
        this.scrollPattern = [];
        this.clicksPerHour = 0;
        this.clicksPerDay = 0;
        this.rapidClicksDetected = 0;
        this.conversionEvents = [];
        this.hourlyClickHistory = [];
        this.dailyClickHistory = [];
        
        debugLog('📊 TrackingData מתקדם אותחל', {
            sessionId: this.sessionId,
            visitStart: this.visitStart,
            isPaidTraffic: isPaidTraffic()
        });
    }
    
    TrackingData.prototype.addEvent = function(eventType, data) {
        var event = {
            type: eventType,
            timestamp: getTimestamp(),
            data: data || {}
        };
        
        this.events.push(event);
        this.lastActivity = Date.now();
        
        if (this.events.length > CONFIG.MAX_EVENTS) {
            this.events = this.events.slice(-CONFIG.MAX_EVENTS);
        }
        
        debugLog('📝 אירוע נוסף: ' + eventType, event);
    };
    
    TrackingData.prototype.recordClick = function(clickData) {
        var now = Date.now();
        this.clickCount++;
        this.clickTimestamps.push(now);
        this.analyzeRapidClicks(now);
        this.updateClickCounters(now);
        
        if (this.clickTimestamps.length > 20) {
            this.clickTimestamps = this.clickTimestamps.slice(-20);
        }
        
        this.addEvent('click', clickData);
        debugLog('👆 קליק #' + this.clickCount);
    };
    
    TrackingData.prototype.analyzeRapidClicks = function(currentTime) {
        if (this.clickTimestamps.length < 2) return;
        
        var lastClickTime = this.clickTimestamps[this.clickTimestamps.length - 2];
        var timeDiff = currentTime - lastClickTime;
        
        if (timeDiff < 500) {
            this.rapidClicksDetected++;
            debugLog('⚡ זוהה קליק מהיר! זמן בין קליקים: ' + timeDiff + 'ms');
        }
    };
    
    TrackingData.prototype.updateClickCounters = function(currentTime) {
        var currentHour = new Date(currentTime).getHours();
        var currentDay = new Date(currentTime).toDateString();
        
        this.clicksPerHour = this.getCurrentHourClicks();
        this.clicksPerDay = this.getCurrentDayClicks();
    };
    
    TrackingData.prototype.getCurrentHourClicks = function() {
        var now = new Date();
        var currentHour = now.getHours();
        var currentDay = now.toDateString();
        
        var hourData = this.hourlyClickHistory.find(function(h) {
            return h.hour === currentHour && h.date === currentDay;
        });
        
        return hourData ? hourData.count : 0;
    };
    
    TrackingData.prototype.getCurrentDayClicks = function() {
        var currentDay = new Date().toDateString();
        
        var dayData = this.dailyClickHistory.find(function(d) {
            return d.date === currentDay;
        });
        
        return dayData ? dayData.count : 0;
    };
    
    TrackingData.prototype.getTimeOnPage = function() {
        return Math.round((Date.now() - new Date(this.visitStart).getTime()) / 1000);
    };
    
    // 🎯 יצירת אובייקט המעקב הראשי
    var trackingData = new TrackingData();
    
    // 🖱️ מעקב אחר תנועות עכבר
    var lastMouseMove = 0;
    
    if (CONFIG.INTERACTION_TRACKING) {
        document.addEventListener('mousemove', function(e) {
            var now = Date.now();
            if (now - lastMouseMove > CONFIG.MOUSE_TRACKING_THROTTLE) {
                trackingData.mouseMovements++;
                lastMouseMove = now;
                
                if (trackingData.mouseMovements % 50 === 0) {
                    debugLog('🖱️ תנועות עכבר: ' + trackingData.mouseMovements);
                }
            }
        });
    }
    
    // 📜 מעקב אחר גלילה
    var lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        var now = Date.now();
        if (now - lastScroll > CONFIG.SCROLL_TRACKING_THROTTLE) {
            var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            var documentHeight = document.documentElement.scrollHeight - window.innerHeight;
            var scrollPercent = documentHeight > 0 ? Math.round((scrollTop / documentHeight) * 100) : 0;
            
            trackingData.scrollDepth = scrollPercent;
            if (scrollPercent > trackingData.maxScrollDepth) {
                trackingData.maxScrollDepth = scrollPercent;
                debugLog('📜 עומק גלילה מקסימלי: ' + trackingData.maxScrollDepth + '%');
            }
            
            lastScroll = now;
        }
    });
    
    // 👆 מעקב אחר קליקים
    document.addEventListener('click', function(e) {
        var clickData = {
            type: 'click',
            element: e.target.tagName.toLowerCase(),
            className: e.target.className,
            id: e.target.id,
            x: e.clientX,
            y: e.clientY,
            button: e.button,
            timestamp: Date.now()
        };
        
        trackingData.recordClick(clickData);
    });
    
    // ⌨️ מעקב אחר הקלדה
    document.addEventListener('keydown', function(e) {
        trackingData.keystrokes++;
        
        if (trackingData.keystrokes % 20 === 0) {
            debugLog('⌨️ הקלדות: ' + trackingData.keystrokes);
        }
    });
    
    // 🎯 מעקב אחר פוקוס
    if (CONFIG.FOCUS_TRACKING) {
        window.addEventListener('focus', function() {
            trackingData.focusEvents++;
            trackingData.addEvent('window_focus');
            debugLog('🎯 חזרה לחלון');
        });
        
        window.addEventListener('blur', function() {
            trackingData.blurEvents++;
            trackingData.addEvent('window_blur');
            debugLog('😴 יציאה מהחלון');
        });
    }
    
    // 📤 שליחת נתונים לשרת
    function sendDataToServer(eventType) {
        if (CONFIG.ONLY_PAID_TRAFFIC && !isPaidTraffic()) {
            debugLog('⏭️ דילוג - לא תעבורה ממומנת');
            return;
        }
        
        if (trackingData.getTimeOnPage() < CONFIG.MIN_TIME_ON_PAGE / 1000) {
            debugLog('⏭️ דילוג - זמן קצר מדי בעמוד');
            return;
        }
        
        var payload = {
            user_agent: navigator.userAgent,
            referrer: document.referrer,
            page: window.location.pathname,
            gclid: getGclid(),
            time_on_page: trackingData.getTimeOnPage(),
            visit_start: trackingData.visitStart,
            event_type: eventType,
            
            additional_data: {
                ...getDeviceInfo(),
                ...getPageInfo(),
                session_id: trackingData.sessionId,
                scroll_depth: trackingData.scrollDepth,
                max_scroll_depth: trackingData.maxScrollDepth,
                mouse_movements: trackingData.mouseMovements,
                click_count: trackingData.clickCount,
                keystrokes: trackingData.keystrokes,
                focus_events: trackingData.focusEvents,
                blur_events: trackingData.blurEvents,
                clicks_per_hour: trackingData.clicksPerHour,
                clicks_per_day: trackingData.clicksPerDay,
                rapid_clicks_detected: trackingData.rapidClicksDetected,
                recent_events: trackingData.events.slice(-10),
                script_version: '2.1.0',
                integration_type: 'direct_nextjs',
                timestamp: getTimestamp()
            }
        };
        
        debugLog('📤 שולח נתונים לשרת', {
            eventType: eventType,
            timeOnPage: payload.time_on_page,
            isPaid: isPaidTraffic()
        });
        
        if (typeof fetch !== 'undefined') {
            fetch(CONFIG.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify(payload)
            })
            .then(function(response) {
                if (!response.ok) {
                    throw new Error('HTTP ' + response.status);
                }
                return response.json();
            })
            .then(function(data) {
                debugLog('✅ תגובת שרת', data);
                
                if (data.suspicious && isPaidTraffic()) {
                    debugLog('⚠️ השרת זיהה קליק ממומן חשוד!', data.reasons || 'לא צוינו סיבות');
                } else if (data.suspicious && !isPaidTraffic()) {
                    debugLog('⚠️ השרת זיהה קליק אורגני חשוד (לא יחסם)', data.reasons || 'לא צוינו סיבות');
                }
                
                if (data.blocked) {
                    debugLog('🚫 השרת חסם את הבקשה!', data.reasons || 'לא צוינו סיבות');
                }
                
                if (data.tracked && !data.suspicious) {
                    debugLog('✅ קליק נרשם בהצלחה ללא חשד');
                }
            })
            .catch(function(error) {
                debugLog('❌ שגיאה בשליחה', error.message);
            });
        } else {
            debugLog('❌ fetch לא נתמך בדפדפן זה');
        }
    }
    
    // 🚀 אתחול המערכת
    function initializeFraudDetection() {
        debugLog('🚀 מאתחל מערכת הגנה מתקדמת מפני קליקים מזויפים');
        debugLog('⚙️ הגדרות', CONFIG);
        debugLog('🌐 מידע על העמוד', getPageInfo());
        debugLog('📱 מידע על המכשיר', getDeviceInfo());
        
        var trafficType = isPaidTraffic() ? 'ממומנת (gclid: ' + getGclid() + ')' : 'אורגנית';
        debugLog('🎯 סוג תעבורה: ' + trafficType);
        debugLog('🛡️ לוגיקת חסימה: רק קליקים ממומנים חשודים יחסמו');
        
        trackingData.addEvent('page_load');
        
        setTimeout(function() {
            sendDataToServer('pageview');
        }, 1000);
        
        setInterval(function() {
            sendDataToServer('periodic');
        }, CONFIG.SEND_INTERVAL);
        
        window.addEventListener('beforeunload', function() {
            sendDataToServer('page_unload');
        });
        
        debugLog('✅ מערכת הגנה מתקדמת הופעלה בהצלחה!');
    }
    
    // 🎬 הפעלת המערכת
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeFraudDetection);
    } else {
        initializeFraudDetection();
    }
    
    // 🌍 חשיפה גלובלית לדיבוג
    if (CONFIG.DEBUG_MODE) {
        window.FraudDetection = {
            trackingData: trackingData,
            sendData: sendDataToServer,
            config: CONFIG,
            getStats: function() {
                return {
                    sessionId: trackingData.sessionId,
                    timeOnPage: trackingData.getTimeOnPage(),
                    mouseMovements: trackingData.mouseMovements,
                    scrollDepth: trackingData.maxScrollDepth,
                    clickCount: trackingData.clickCount,
                    keystrokes: trackingData.keystrokes,
                    eventsCount: trackingData.events.length,
                    isPaidTraffic: isPaidTraffic(),
                    rapidClicksDetected: trackingData.rapidClicksDetected
                };
            }
        };
        
        debugLog('🔧 מצב דיבוג פעיל - גש ל-window.FraudDetection לפקודות');
    }
    
})(); 