# Minikauppa - Modern E-Commerce Platform

A full-featured, multilingual e-commerce web application built with React, featuring Klarna payment integration, international shipping calculations, and comprehensive SEO optimization.

**Live Demo:** [https://minikauppa.fi](https://minikauppa.fi)

---

## Features

### Core Functionality
- **Multilingual Support** - 15 languages (EN, FI, SV, NO, DA, ET, TR, DE, FR, IT, ES, PT, NL, PL, AR, JA, ZH, CS, RM)
- **Payment Integration** - Klarna Checkout with secure payment processing
- **Shipping Calculator** - Real-time shipping cost calculation for 30+ countries
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **SEO Optimized** - Structured data, canonical URLs, multilingual hreflang tags
- **Progressive Web App (PWA)** - Installable with offline capabilities

### Technical Highlights
- **React 18** with lazy loading and code splitting
- **Vite** for lightning-fast development and optimized builds
- **React Router** with language-prefixed routes
- **i18next** for internationalization
- **Cookie Consent** with GDPR compliance
- **Google Analytics** integration (consent-based)
- **Email Notifications** via EmailJS

---

## Tech Stack

- **Frontend:** React 18, React Router
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Internationalization:** i18next
- **Payment:** Klarna Checkout API
- **Analytics:** Google Analytics 4
- **Email:** EmailJS
- **Icons:** Lucide React
- **Performance:** Code splitting, lazy loading, image optimization

---

## Project Structure

```
minikauppa/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components (About, Contact, Product, etc.)
│   ├── services/       # API services (Klarna, shipping, email)
│   ├── config/         # Configuration files (shipping rates, etc.)
│   ├── hooks/          # Custom React hooks
│   ├── i18n/           # Internationalization setup and translations
│   └── utils/          # Utility functions
├── public/             # Static assets
└── index.html          # Entry HTML with SEO meta tags
```

---

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/minikauppa.git
cd minikauppa
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```env
# Klarna Payment Gateway
VITE_KLARNA_API_URL=https://your-backend-api.com
VITE_MINIKAUPPA_API_KEY=your_api_key_here

# EmailJS Configuration
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here

# Google Analytics
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

4. Start development server
```bash
npm run dev
```

5. Build for production
```bash
npm run build
```

---

## Configuration

### Shipping Rates
Edit `src/config/shippingConfig.js` to customize shipping rates and zones for your business.

### Payment Integration
This project uses Klarna Checkout. You'll need:
1. Klarna merchant account
2. Backend API to handle Klarna order creation
3. Configure `VITE_KLARNA_API_URL` in `.env`

### Email Service
EmailJS is used for order confirmations. Configure in `src/components/EmailService.jsx` or use environment variables.

---

## Deployment

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder to GitHub Pages
```

### Netlify/Vercel
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables in dashboard

### Custom Server (Nginx)
See `nginx.conf` for production Nginx configuration example.

---

## Features in Detail

### Multilingual Routing
- Language detection from browser settings
- URL structure: `/en/product`, `/fi/tuote`, `/sv/produkt`
- Automatic language switching with persistent storage

### Payment Flow
1. User selects product and shipping method
2. Klarna checkout modal opens with HTML snippet injection
3. Secure payment processing via Klarna
4. Order confirmation with email notification

### SEO Optimization
- Structured data (Organization, Product, WebSite schemas)
- Dynamic meta tags and Open Graph
- Canonical URLs and hreflang tags
- Google Search Console verification ready
- Sitemap and robots.txt ready

---

## Security

- No sensitive credentials in code
- Environment variables for all API keys
- HTTPS enforced in production
- Cookie consent with GDPR compliance
- Secure payment processing via Klarna

---

## Performance

- **Lighthouse Score:** 95+ (Performance, Accessibility, Best Practices, SEO)
- Code splitting with React lazy loading
- Image optimization (WebP format)
- Minified CSS and JS
- Gzip compression

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

---

## Contributing

This is a portfolio project. Feel free to fork and adapt for your own use.

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Contact

**Project Link:** [https://github.com/yourusername/minikauppa](https://github.com/yourusername/minikauppa)

**Live Site:** [https://minikauppa.fi](https://minikauppa.fi)

---

## Acknowledgments

- Klarna for payment processing
- EmailJS for email services
- Tailwind CSS for styling
- React team for the amazing framework
