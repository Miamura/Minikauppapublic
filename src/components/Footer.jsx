import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#3D4A3A] text-white py-16 md:py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <a href="#" className="font-cormorant text-2xl font-semibold mb-4 block">{t('tartaryBuckwheatTea.footer.brand')}</a>
            <p className="text-white/90 text-sm leading-relaxed max-w-xs mb-6">
              {t('tartaryBuckwheatTea.footer.description')}
            </p>
            <div className="flex gap-3">
              {/* Instagram */}
              <a href="https://www.instagram.com/minikauppatee/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition" aria-label="Follow us on Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://www.facebook.com/profile.php?id=61585084464562" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition" aria-label="Follow us on Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* Medium */}
              <a href="https://medium.com/@shakkinbz" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition" aria-label="Read our blog on Medium">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42zm2.94 0c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-white/70 mb-4">
              {t('tartaryBuckwheatTea.footer.quickLinks.title')}
            </p>
            <ul className="space-y-2">
              {[
                { nameKey: "tartaryBuckwheatTea.footer.quickLinks.shop", href: "/" },
                { nameKey: "tartaryBuckwheatTea.footer.quickLinks.giftSets", href: "#", badgeKey: "tartaryBuckwheatTea.footer.quickLinks.soon", disabled: true },
                { nameKey: "tartaryBuckwheatTea.footer.quickLinks.accessories", href: "#", badgeKey: "tartaryBuckwheatTea.footer.quickLinks.soon", disabled: true },
                { nameKey: "tartaryBuckwheatTea.footer.quickLinks.about", href: "/about" },
                { nameKey: "tartaryBuckwheatTea.footer.quickLinks.contact", href: "/contact" }
              ].map((link, i) => (
                <li key={i} className="flex items-center gap-2">
                  {link.disabled ? (
                    <span className="text-sm text-white/80 cursor-not-allowed">{t(link.nameKey)}</span>
                  ) : (
                    <a href={link.href} className="text-sm text-white/80 hover:text-white transition">{t(link.nameKey)}</a>
                  )}
                  {link.badgeKey && (
                    <span className="text-[10px] px-2 py-0.5 bg-white/10 text-white/80 rounded-full">
                      {t(link.badgeKey)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-white/70 mb-4">
              {t('tartaryBuckwheatTea.footer.legal.title')}
            </p>
            <ul className="space-y-2">
              {[
                { nameKey: "tartaryBuckwheatTea.footer.legal.privacyPolicy", href: "/privacy" },
                { nameKey: "tartaryBuckwheatTea.footer.legal.termsOfService", href: "/terms" },
                { nameKey: "tartaryBuckwheatTea.footer.legal.cookiePolicy", href: "/cookies" },
                { nameKey: "tartaryBuckwheatTea.footer.legal.returns", href: "/returns" },
                { nameKey: "tartaryBuckwheatTea.footer.legal.shipping", href: "/shipping" }
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-sm text-white/80 hover:text-white transition">{t(link.nameKey)}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
          <p>{t('tartaryBuckwheatTea.footer.copyright')}</p>
          <div className="flex items-center gap-4">
            <span>{t('tartaryBuckwheatTea.footer.acceptedPayments')}</span>
            <div className="flex gap-2">
              {["Visa", "MC", "Klarna"].map((card, i) => (
                <div key={i} className="w-9 h-6 bg-white/10 rounded flex items-center justify-center text-[10px] text-white/90">
                  {card}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
