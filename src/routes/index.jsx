import { lazy } from 'react'

// Lazy load all pages for better performance
const TartaryBuckwheatTea = lazy(() => import('../pages/TartaryBuckwheatTea.jsx'))
const TartaryBuckwheatTeaPayment = lazy(() => import('../pages/TartaryBuckwheatTeaPayment.jsx'))
const KlarnaConfirmationPage = lazy(() => import('../pages/KlarnaConfirmationPage.jsx'))
const ContactPage = lazy(() => import('../pages/ContactPage.jsx'))
const PrivacyPolicyPage = lazy(() => import('../pages/PrivacyPolicyPage.jsx'))
const TermsOfServicePage = lazy(() => import('../pages/TermsOfServicePage.jsx'))
const CookiePolicyPage = lazy(() => import('../pages/CookiePolicyPage.jsx'))
const ReturnsPage = lazy(() => import('../pages/ReturnsPage.jsx'))
const AboutPage = lazy(() => import('../pages/AboutPage.jsx'))
const ShippingPage = lazy(() => import('../pages/ShippingPage.jsx'))

// Base routes without language prefix
const baseRoutes = [
  {
    path: '/',
    element: TartaryBuckwheatTea,
    name: 'Home'
  },
  {
    path: '/buckwheat',
    element: TartaryBuckwheatTea,
    name: 'Tartary Buckwheat Tea'
  },
  {
    path: '/tartary-buckwheat-tea',
    element: TartaryBuckwheatTea,
    name: 'Tartary Buckwheat Tea'
  },
  {
    path: '/tartary-buckwheat-tea-payment',
    element: TartaryBuckwheatTeaPayment,
    name: 'Tartary Buckwheat Tea Payment'
  },
  {
    path: '/confirmation',
    element: KlarnaConfirmationPage,
    name: 'Order Confirmation'
  },
  {
    path: '/contact',
    element: ContactPage,
    name: 'Contact'
  },
  {
    path: '/privacy',
    element: PrivacyPolicyPage,
    name: 'Privacy Policy'
  },
  {
    path: '/terms',
    element: TermsOfServicePage,
    name: 'Terms of Service'
  },
  {
    path: '/cookies',
    element: CookiePolicyPage,
    name: 'Cookie Policy'
  },
  {
    path: '/returns',
    element: ReturnsPage,
    name: 'Returns'
  },
  {
    path: '/about',
    element: AboutPage,
    name: 'About'
  },
  {
    path: '/shipping',
    element: ShippingPage,
    name: 'Shipping'
  }
]

// Generate routes with and without language prefix
export const routes = [
  ...baseRoutes,
  // Add /:lang prefix versions for all routes
  ...baseRoutes.map(route => ({
    ...route,
    path: route.path === '/' ? '/:lang' : `/:lang${route.path}`
  }))
]
