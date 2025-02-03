'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { GiWrench, GiWaterTank } from 'react-icons/gi';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  private logErrorToServer = async (error: Error, errorInfo: ErrorInfo) => {
    try {
      // שליחת השגיאה לשרת (צריך להוסיף את הנקודת קצה האמיתית)
      const response = await fetch('/api/log-error', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          error: {
            message: error.message,
            stack: error.stack,
          },
          errorInfo: errorInfo,
          url: typeof window !== 'undefined' ? window.location.href : '',
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        console.error('Failed to log error to server');
      }
    } catch (e) {
      console.error('Failed to send error to server:', e);
    }
  };

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    
    // שליחת השגיאה לשרת
    this.logErrorToServer(error, errorInfo);
    
    // רישום לקונסול בכל מקרה
    console.error('Uncaught error:', error);
    console.error('Error info:', errorInfo);
  }

  private handleReload = () => {
    // ניסיון לנקות את ה-cache לפני הרענון
    if (typeof window !== 'undefined' && 'caches' in window) {
      caches.keys().then((names) => {
        names.forEach((name) => {
          caches.delete(name);
        });
      });
    }
    
    // רענון הדף
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  private handleGoHome = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900 p-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl max-w-lg w-full text-center border border-white/20 relative"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="flex justify-center gap-4 mb-6"
            >
              <GiWrench className="w-16 h-16 text-yellow-400" />
              <GiWaterTank className="w-16 h-16 text-blue-400" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">אוי ואבוי... יש לנו פיצוץ!</h2>
              <p className="text-blue-200 mb-4 text-lg">
                נתקלנו בתקלה בלתי צפויה במערכת 🔧
              </p>
              <p className="text-blue-300 mb-6 text-base">
                אל דאגה, הצוות המקצועי שלנו כבר בדרך לתקן את התקלה.
                בינתיים, אפשר לנסות לרענן את הדף או לחזור לדף הבית!
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={this.handleReload}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 inline-flex items-center gap-2 font-medium w-full sm:w-auto"
                >
                  <GiWrench className="text-xl" />
                  לתקן את התקלה
                </button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={this.handleGoHome}
                  className="bg-transparent border-2 border-white/50 text-white px-8 py-3 rounded-lg hover:border-white/80 hover:bg-white/10 transition-all duration-300 inline-flex items-center gap-2 font-medium w-full sm:w-auto"
                >
                  חזרה לדף הבית
                </button>
              </motion.div>
            </div>

            {this.state.error && process.env.NODE_ENV === 'development' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 text-right"
              >
                <div className="mb-4">
                  <h3 className="text-red-400 font-bold mb-2">פרטי השגיאה:</h3>
                  <pre className="p-4 bg-black/30 rounded-lg text-red-400 text-sm overflow-auto border border-red-500/20">
                    {this.state.error.toString()}
                  </pre>
                </div>
                
                {this.state.errorInfo && (
                  <div>
                    <h3 className="text-red-400 font-bold mb-2">Component Stack:</h3>
                    <pre className="p-4 bg-black/30 rounded-lg text-red-400 text-sm overflow-auto border border-red-500/20">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </div>
                )}
              </motion.div>
            )}

            {/* רקע דקורטיבי */}
            <div className="absolute -z-10 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2" />
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
