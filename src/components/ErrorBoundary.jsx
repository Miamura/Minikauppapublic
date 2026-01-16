import React from 'react'
import { useTranslation } from 'react-i18next'

class ErrorBoundaryInner extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      const { t } = this.props
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {t('errorBoundary.title')}
            </h1>
            <p className="text-gray-600 mb-6">
              {t('errorBoundary.message')}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              {t('errorBoundary.refresh')}
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

// Wrapper to inject translation
const ErrorBoundary = (props) => {
  const { t } = useTranslation()
  return <ErrorBoundaryInner {...props} t={t} />
}

export default ErrorBoundary
