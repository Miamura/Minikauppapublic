import { Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import DynamicHreflang from './components/DynamicHreflang.jsx'
import { routes } from './routes/index.jsx'
import './App.css'
import './i18n'

function AppContent() {
  const location = useLocation()

  return (
    <div className="App">
      <ScrollToTop />
      <DynamicHreflang />
      <ErrorBoundary key={location.pathname}>
        <Suspense fallback={<LoadingSpinner />}>
          <div className="min-h-screen">
            <Routes>
              {routes.map((route) => {
                const Component = route.element
                return (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={<Component />}
                  />
                )
              })}
            </Routes>
          </div>
        </Suspense>
      </ErrorBoundary>
      <CookieConsent />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
