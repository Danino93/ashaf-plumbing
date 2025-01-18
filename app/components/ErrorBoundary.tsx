'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900 p-4">
          <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl max-w-lg w-full text-center border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4">משהו השתבש</h2>
            <p className="text-blue-200 mb-6">
              אנחנו מתנצלים, אירעה שגיאה בלתי צפויה. אנא רענן את הדף או נסה שוב מאוחר יותר.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              רענן דף
            </button>
            {this.state.error && process.env.NODE_ENV === 'development' && (
              <pre className="mt-6 p-4 bg-gray-900 rounded-lg text-red-400 text-sm text-right overflow-auto">
                {this.state.error.toString()}
              </pre>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary; 