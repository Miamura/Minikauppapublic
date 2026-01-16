import { useTranslation } from 'react-i18next'

const LoadingSpinner = () => {
  const { t } = useTranslation()

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-gray-100"
      role="status"
      aria-label={t('loading.title')}
    >
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      <span className="sr-only">{t('loading.message')}</span>
    </div>
  )
}

export default LoadingSpinner
