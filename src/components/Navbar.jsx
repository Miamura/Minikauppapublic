import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#3D4A3A] text-white py-2 text-center text-sm tracking-wide">
        <span className="opacity-90">info@minikauppa.fi</span>
        <span className="mx-4 opacity-40">•</span>
        <span className="opacity-90">+358 41 311 6481</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#3D4A3A]/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-between py-4">
            <a href="/" className="font-cormorant text-2xl font-semibold text-[#3D4A3A] tracking-tight">
              Minikauppa
            </a>
            <LanguageSelector className="relative" />
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
