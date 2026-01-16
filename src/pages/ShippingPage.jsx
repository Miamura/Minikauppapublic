import { useState, useMemo, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Truck, Package, Zap, Home, Globe, Calculator } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

// Posti Contract Data for Van & Poika Oy
const SHIPPING_DATA = {
  domestic: {
    standard: [
      { name: 'Postipaketti', description: 'Noutopisteeseen 2-4 arkipäivää', basePrice: 5.16, perKg: 0.212, icon: '📦' },
      { name: 'Pikkupaketti ovelle', description: 'Kotiovelle, max 2kg', basePrice: 4.17, perKg: 0, maxWeight: 2, icon: '📬' },
      { name: 'Pikkupaketti ovelle', description: 'Kotiovelle, max 4kg', basePrice: 5.33, perKg: 0, maxWeight: 4, icon: '📬' },
    ],
    express: [
      { name: 'Express-paketti', description: 'Noutopisteeseen seuraavana päivänä', basePrice: 7.70, perKg: 0.226, icon: '⚡' },
      { name: 'Express Aamuksi 09', description: 'Perillä klo 9 mennessä', basePrice: 9.66, perKg: 0.226, icon: '🌅' },
    ],
    home: [
      { name: 'Kotipaketti', description: 'Kotiovelle toimitettuna', basePrice: 10.08, perKg: 0.212, icon: '🏠' },
    ],
    baltic: [
      { name: 'Postipaketti Baltiaan', description: 'Viro, Latvia, Liettua', basePrice: 6.98, perKg: 0.213, icon: '🌊' },
    ]
  },
  nordic: [
    { country: 'SE', name: 'Ruotsi', flag: '🇸🇪', pickup: { price: 6.34, perKg: 0.318 }, home: { price: 14.40, perKg: 0.318 }, express: { price: 10.58, perKg: 0.212 } },
    { country: 'DK', name: 'Tanska', flag: '🇩🇰', pickup: { price: 7.40, perKg: 0.318 }, home: { price: 14.40, perKg: 0.318 }, express: { price: 12.59, perKg: 0.212 } },
    { country: 'NO', name: 'Norja', flag: '🇳🇴', pickup: null, home: null, express: { price: 50.64, perKg: 0.954 } },
  ],
  europe: [
    { country: 'EE', name: 'Viro', flag: '🇪🇪', price: 8.04, perKg: 0.212 },
    { country: 'LV', name: 'Latvia', flag: '🇱🇻', price: 8.04, perKg: 0.212 },
    { country: 'LT', name: 'Liettua', flag: '🇱🇹', price: 8.04, perKg: 0.212 },
    { country: 'DE', name: 'Saksa', flag: '🇩🇪', price: 14.70, perKg: 0.212 },
    { country: 'NL', name: 'Alankomaat', flag: '🇳🇱', price: 14.70, perKg: 0.212 },
    { country: 'BE', name: 'Belgia', flag: '🇧🇪', price: 14.70, perKg: 0.212 },
    { country: 'AT', name: 'Itävalta', flag: '🇦🇹', price: 14.70, perKg: 0.954 },
    { country: 'FR', name: 'Ranska', flag: '🇫🇷', price: 14.70, perKg: 0.954 },
    { country: 'GB', name: 'Iso-Britannia', flag: '🇬🇧', price: 14.70, perKg: 0.954 },
    { country: 'PL', name: 'Puola', flag: '🇵🇱', price: 19.80, perKg: 0.954 },
    { country: 'CZ', name: 'Tšekki', flag: '🇨🇿', price: 19.80, perKg: 0.954 },
    { country: 'IT', name: 'Italia', flag: '🇮🇹', price: 19.80, perKg: 0.954 },
    { country: 'ES', name: 'Espanja', flag: '🇪🇸', price: 24.99, perKg: 0.954 },
    { country: 'PT', name: 'Portugali', flag: '🇵🇹', price: 24.99, perKg: 0.954 },
  ],
  parcelConnect: [
    { zone: 'Z3', name: 'Vyöhyke 3', price: 8.56, perKg: 0.212 },
    { zone: 'Z7', name: 'Vyöhyke 7', price: 11.64, perKg: 0.212 },
    { zone: 'Z8', name: 'Vyöhyke 8', price: 13.65, perKg: 0.212 },
  ],
  extras: [
    { name: 'Särkyvä', description: 'Fragile handling', price: 3.39 },
    { name: 'Suuri paketti', description: 'Oversized package', price: 3.39 },
  ]
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' }).format(price);
};

const calculateShipping = (basePrice, perKg, weight) => {
  return basePrice + (perKg * Math.max(0, weight));
};

const ShippingPage = () => {
  const { t } = useTranslation();
  useCanonical();

  const [activeTab, setActiveTab] = useState('domestic');
  const [calcWeight, setCalcWeight] = useState(1);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    document.title = "Shipping Options - Minikauppa";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Reliable shipping across Finland and Europe with Posti. Fast delivery, tracking, eco-friendly options.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "Reliable shipping across Finland and Europe with Posti. Fast delivery, tracking, eco-friendly options.";
      document.head.appendChild(meta);
    }
  }, [t]);

  const tabs = [
    { id: 'domestic', label: 'Finland', icon: Package },
    { id: 'nordic', label: 'Nordic', icon: Globe },
    { id: 'europe', label: 'Europe', icon: Truck },
    { id: 'calculator', label: 'Calculator', icon: Calculator },
  ];

  const calculatedPrice = useMemo(() => {
    if (!selectedService) return null;
    return calculateShipping(selectedService.basePrice || selectedService.price, selectedService.perKg, calcWeight);
  }, [selectedService, calcWeight]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-dm-sans">
      <Navbar />

      {/* Hero Section */}
      <header className="container mx-auto px-6 max-w-7xl py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#8A9A7D] to-[#3D4A3A] rounded-2xl flex items-center justify-center">
              <Truck className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            Shipping Options
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Reliable deliveries in partnership with Posti
          </p>

          {/* Trust Badges */}
          <div className="flex justify-center gap-8 mt-12 flex-wrap">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#8A9A7D]" />
              <span className="text-sm text-gray-600">Fast delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-[#8A9A7D]" />
              <span className="text-sm text-gray-600">Trackable shipments</span>
            </div>
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-[#8A9A7D]" />
              <span className="text-sm text-gray-600">Eco-friendly</span>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="container mx-auto px-6 max-w-7xl mb-12">
        <div className="flex justify-center gap-3 flex-wrap">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#3D4A3A] text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-6 max-w-7xl pb-20">
        {/* Domestic Shipping */}
        {activeTab === 'domestic' && (
          <div className="space-y-12">
            {/* Standard Delivery */}
            <section>
              <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6 flex items-center gap-3">
                <Package className="w-6 h-6" />
                Standard Delivery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SHIPPING_DATA.domestic.standard.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-[#3D4A3A]/10 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="font-semibold text-[#3D4A3A]">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="border-t border-gray-100 pt-4">
                      <div className="text-2xl font-bold text-[#8A9A7D]">{formatPrice(item.basePrice)}</div>
                      {item.perKg > 0 && (
                        <div className="text-sm text-gray-500 mt-1">+ {formatPrice(item.perKg)}/kg</div>
                      )}
                      {item.maxWeight && (
                        <div className="text-xs text-gray-400 mt-1">Max {item.maxWeight} kg</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Express Delivery */}
            <section>
              <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6" />
                Express Delivery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SHIPPING_DATA.domestic.express.map((item, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-[#FFF9E6] to-white rounded-2xl p-6 shadow-sm border border-[#FFE082] hover:shadow-md transition-shadow relative">
                    <div className="absolute top-4 right-4 bg-[#FFA000] text-white text-xs font-bold px-2 py-1 rounded">EXPRESS</div>
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="font-semibold text-[#3D4A3A]">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="border-t border-[#FFE082]/30 pt-4">
                      <div className="text-2xl font-bold text-[#8A9A7D]">{formatPrice(item.basePrice)}</div>
                      <div className="text-sm text-gray-500 mt-1">+ {formatPrice(item.perKg)}/kg</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Home Delivery */}
            <section>
              <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6 flex items-center gap-3">
                <Home className="w-6 h-6" />
                Home Delivery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SHIPPING_DATA.domestic.home.map((item, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-[#E8F5E9] to-white rounded-2xl p-6 shadow-sm border border-[#A5D6A7] hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="font-semibold text-[#3D4A3A]">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="border-t border-[#A5D6A7]/30 pt-4">
                      <div className="text-2xl font-bold text-[#8A9A7D]">{formatPrice(item.basePrice)}</div>
                      <div className="text-sm text-gray-500 mt-1">+ {formatPrice(item.perKg)}/kg</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Baltic Countries */}
            <section>
              <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6 flex items-center gap-3">
                <Globe className="w-6 h-6" />
                Baltic Countries
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SHIPPING_DATA.domestic.baltic.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-[#3D4A3A]/10 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="font-semibold text-[#3D4A3A]">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="border-t border-gray-100 pt-4">
                      <div className="text-2xl font-bold text-[#8A9A7D]">{formatPrice(item.basePrice)}</div>
                      <div className="text-sm text-gray-500 mt-1">+ {formatPrice(item.perKg)}/kg</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Nordic Shipping */}
        {activeTab === 'nordic' && (
          <div>
            <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6">Nordic Countries</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SHIPPING_DATA.nordic.map((country, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-[#3D4A3A]/10">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                    <span className="text-4xl">{country.flag}</span>
                    <h3 className="text-xl font-semibold text-[#3D4A3A]">{country.name}</h3>
                  </div>
                  <div className="space-y-3">
                    {country.pickup && (
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">📍 Pickup Point</span>
                        <div className="text-right">
                          <div className="font-bold text-[#8A9A7D]">{formatPrice(country.pickup.price)}</div>
                          <div className="text-xs text-gray-500">+ {formatPrice(country.pickup.perKg)}/kg</div>
                        </div>
                      </div>
                    )}
                    {country.home && (
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm">🏠 Home Delivery</span>
                        <div className="text-right">
                          <div className="font-bold text-[#8A9A7D]">{formatPrice(country.home.price)}</div>
                          <div className="text-xs text-gray-500">+ {formatPrice(country.home.perKg)}/kg</div>
                        </div>
                      </div>
                    )}
                    {country.express && (
                      <div className="flex justify-between items-center p-3 bg-[#FFF9E6] rounded-lg border border-[#FFE082]">
                        <span className="text-sm">⚡ Express</span>
                        <div className="text-right">
                          <div className="font-bold text-[#8A9A7D]">{formatPrice(country.express.price)}</div>
                          <div className="text-xs text-gray-500">+ {formatPrice(country.express.perKg)}/kg</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Europe Shipping */}
        {activeTab === 'europe' && (
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6">European Union</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {SHIPPING_DATA.europe.map((country, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-[#3D4A3A]/10">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">{country.flag}</span>
                      <span className="font-semibold text-sm text-[#3D4A3A]">{country.name}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-3">
                      <div className="font-bold text-[#8A9A7D]">{formatPrice(country.price)}</div>
                      <div className="text-xs text-gray-500">+ {formatPrice(country.perKg)}/kg</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-cormorant font-medium text-[#3D4A3A] mb-4">Posti Parcel Connect Zones</h3>
              <p className="text-sm text-gray-600 mb-6">Other EU countries by zone</p>
              <div className="flex justify-center gap-6 flex-wrap">
                {SHIPPING_DATA.parcelConnect.map((zone, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-6 shadow-sm min-w-[140px] text-center">
                    <div className="text-sm font-semibold text-gray-600 mb-2">{zone.zone}</div>
                    <div className="text-2xl font-bold text-[#8A9A7D]">{formatPrice(zone.price)}</div>
                    <div className="text-xs text-gray-500 mt-1">+ {formatPrice(zone.perKg)}/kg</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Calculator */}
        {activeTab === 'calculator' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-cormorant font-medium text-[#3D4A3A] mb-6 text-center">Shipping Calculator</h2>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#3D4A3A]/10 mb-6">
              <div className="mb-8">
                <label className="block text-sm font-semibold text-[#3D4A3A] mb-3">Weight (kg)</label>
                <input
                  type="number"
                  min="0.1"
                  max="30"
                  step="0.1"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(parseFloat(e.target.value) || 0)}
                  className="w-full p-4 text-2xl font-bold text-center border-2 border-gray-200 rounded-xl focus:border-[#8A9A7D] focus:outline-none"
                />
                <input
                  type="range"
                  min="0.1"
                  max="30"
                  step="0.1"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(parseFloat(e.target.value))}
                  className="w-full mt-4"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>0.1 kg</span>
                  <span>30 kg</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#3D4A3A] mb-3">Select shipping method</label>
                <div className="space-y-2">
                  {[
                    ...SHIPPING_DATA.domestic.standard,
                    ...SHIPPING_DATA.domestic.express,
                    ...SHIPPING_DATA.domestic.home,
                  ].map((service, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedService(service)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        selectedService?.name === service.name && selectedService?.basePrice === service.basePrice
                          ? 'border-[#8A9A7D] bg-[#FAF8F5]'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{service.icon}</span>
                        <span className="font-medium text-[#3D4A3A]">{service.name}</span>
                      </div>
                      <span className="font-bold text-[#8A9A7D]">{formatPrice(service.basePrice)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {calculatedPrice !== null && (
              <div className="bg-gradient-to-br from-[#3D4A3A] to-[#2A352A] rounded-2xl p-8 text-white text-center">
                <div className="text-sm opacity-70 mb-2">Estimated Price</div>
                <div className="text-5xl font-bold mb-4">{formatPrice(calculatedPrice)}</div>
                <div className="flex justify-center gap-6 text-sm opacity-70 mb-4">
                  <span>Base: {formatPrice(selectedService.basePrice || selectedService.price)}</span>
                  <span>Weight ({calcWeight} kg): {formatPrice((selectedService.perKg || 0) * calcWeight)}</span>
                </div>
                <p className="text-xs opacity-50 italic">* VAT 25.5% and fuel surcharge will be added</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Additional Services */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <h3 className="text-2xl font-cormorant font-medium text-[#3D4A3A] text-center mb-8">Additional Services</h3>
          <div className="flex justify-center gap-6 flex-wrap">
            {SHIPPING_DATA.extras.map((extra, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm min-w-[180px] text-center">
                <div className="font-semibold text-[#3D4A3A] mb-1">{extra.name}</div>
                <div className="text-xs text-gray-500 mb-3">{extra.description}</div>
                <div className="font-bold text-[#8A9A7D]">+ {formatPrice(extra.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Footer */}
      <section className="container mx-auto px-6 max-w-7xl py-12">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#3D4A3A]/10">
          <h4 className="font-semibold text-[#3D4A3A] mb-4">Shipping Information</h4>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            All prices are net prices. VAT 25.5% and the current fuel surcharge will be added to the final price.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Billing weight: actual weight or volumetric weight, whichever is greater.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ShippingPage;
