import React from 'react';
import { Truck, Clock, Package, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ShippingInfo = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  // Color classes mapping for Tailwind (prevents purging)
  const colorClasses = {
    emerald: {
      border: 'border-emerald-200',
      bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100/50',
      title: 'text-emerald-800',
      text: 'text-emerald-600',
      icon: 'text-emerald-600',
      label: 'text-emerald-700'
    },
    blue: {
      border: 'border-blue-200',
      bg: 'bg-gradient-to-br from-blue-50 to-blue-100/50',
      title: 'text-blue-800',
      text: 'text-blue-600',
      icon: 'text-blue-600',
      label: 'text-blue-700'
    },
    amber: {
      border: 'border-amber-200',
      bg: 'bg-gradient-to-br from-amber-50 to-amber-100/50',
      title: 'text-amber-800',
      text: 'text-amber-600',
      icon: 'text-amber-600',
      label: 'text-amber-700'
    }
  };

  const shippingZones = [
    {
      name: "Finland",
      countries: "Finland",
      priceRange: "€8.90 - €64.90",
      deliveryTime: "1-3 business days",
      color: "emerald"
    },
    {
      name: t("shippingModal.zones.baltic.name"),
      countries: t("shippingModal.zones.baltic.countries"),
      priceRange: "€11.90 - €31.90",
      deliveryTime: t("shippingModal.zones.baltic.deliveryTime"),
      color: "emerald"
    },
    {
      name: "Zone 1 (EU North-West)",
      countries: "Germany, Austria, Belgium, Denmark, France, Netherlands, Sweden",
      priceRange: "€19.90 - €59.90",
      deliveryTime: "Priority: 3-7 business days | Express: 1-3 business days",
      color: "blue"
    },
    {
      name: "Zone 2 (EU Extended)",
      countries: "Ireland, Luxembourg, Italy, Spain, Portugal, Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia, Romania, Bulgaria, Greece, Cyprus, Malta",
      priceRange: "€22.90 - €69.90",
      deliveryTime: "Priority: 3-7 business days | Express: 1-3 business days",
      color: "amber"
    },
    {
      name: "Zone 1 (Norway)",
      countries: "Norway",
      priceRange: "€22.90 - €69.90",
      deliveryTime: "Priority: 3-7 business days | Express: 1-3 business days",
      color: "blue",
      customsNote: true
    },
    {
      name: "Zone 2 (Western Non-EU)",
      countries: "United Kingdom, Switzerland, Iceland, Liechtenstein",
      priceRange: "€22.90 - €69.90",
      deliveryTime: "Priority: 3-7 business days | Express: 1-3 business days",
      color: "amber",
      customsNote: true
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{t("shippingModal.title")}</h2>
              <p className="text-gray-600">{t("shippingModal.subtitle")}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <span className="text-xl text-gray-600">×</span>
          </button>
        </div>

        <div className="p-8">
          {/* Package Info */}
          <div className="mb-8 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <Package className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-semibold text-green-800">{t("shippingModal.packageInfo.title")}</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-green-700">{t("shippingModal.packageInfo.category")}</span>
                <span className="text-green-600 ml-2">{t("shippingModal.packageInfo.categoryValue")}</span>
              </div>
              <div>
                <span className="font-medium text-green-700">{t("shippingModal.packageInfo.minSize")}</span>
                <span className="text-green-600 ml-2">{t("shippingModal.packageInfo.minSizeValue")}</span>
              </div>
              <div>
                <span className="font-medium text-green-700">{t("shippingModal.packageInfo.weight")}</span>
                <span className="text-green-600 ml-2">{t("shippingModal.packageInfo.weightValue")}</span>
              </div>
              <div>
                <span className="font-medium text-green-700">{t("shippingModal.packageInfo.vat")}</span>
                <span className="text-green-600 ml-2">{t("shippingModal.packageInfo.vatValue")}</span>
              </div>
            </div>
          </div>

          {/* Shipping Zones */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gray-600" />
              {t("shippingModal.shippingRatesTitle")}
            </h3>
            
            {shippingZones.map((zone, index) => {
              const colors = colorClasses[zone.color];
              return (
              <div key={index} className={`p-6 rounded-2xl border-2 ${colors.border} ${colors.bg}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className={`text-lg font-semibold ${colors.title}`}>{zone.name}</h4>
                    <p className={`text-sm ${colors.text} mt-1`}>{zone.countries}</p>
                    {zone.customsNote && (
                      <p className="text-xs text-amber-700 mt-2 flex items-center gap-1">
                        <span>⚠️</span>
                        Customs/VAT payable by recipient
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Clock className={`w-4 h-4 ${colors.icon}`} />
                    <span className={`text-sm font-medium ${colors.label}`}>{zone.deliveryTime}</span>
                  </div>
                </div>

                <div className="p-4 bg-white/70 rounded-xl border border-white/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Price Range</div>
                      <div className="text-xs text-gray-600 mt-1">
                        Standard / Express (varies by package size: S/M/L/XL/XXL)
                      </div>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{zone.priceRange}</div>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

          {/* Delivery Times Disclaimer */}
          <div className="mt-8 p-6 bg-blue-50 rounded-2xl border-2 border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Delivery Times
            </h4>
            <p className="text-sm text-blue-800 mb-3">
              <strong>Priority Parcel:</strong> 3-7 business days | <strong>Express (EMS):</strong> 1-3 business days
            </p>
            <p className="text-xs text-blue-700 leading-relaxed">
              Delivery times are <strong>indicative</strong> and based on Posti's standard service levels.
              Actual delivery may be affected by factors beyond our control, including carrier delays, weather conditions,
              peak seasons (Black Friday, Christmas), or customs/security checks where applicable.
            </p>
          </div>

          {/* Your Rights */}
          <div className="mt-6 p-6 bg-amber-50 rounded-2xl border-2 border-amber-200">
            <h4 className="font-semibold text-amber-900 mb-3">Delays & Your Rights</h4>
            <p className="text-sm text-amber-800 leading-relaxed">
              If your order hasn't arrived within the estimated timeframe, please contact us.
              Under EU and Finnish consumer law, if delivery doesn't occur within the agreed time
              (or within 30 days if no time was specified), you may request delivery within an
              additional reasonable period. If we still fail to deliver, you may cancel the order and receive a refund.
            </p>
          </div>

          {/* Risk & Damage */}
          <div className="mt-6 p-6 bg-green-50 rounded-2xl border-2 border-green-200">
            <h4 className="font-semibold text-green-900 mb-3">Risk & Damage in Transit</h4>
            <p className="text-sm text-green-800 leading-relaxed">
              We remain responsible for your order until it is delivered to you.
              If your parcel is lost or arrives damaged, we will arrange a replacement or refund
              in line with applicable consumer law and carrier compensation rules.
            </p>
          </div>

          {/* Important Notes */}
          <div className="mt-6 p-6 bg-gray-50 rounded-2xl">
            <h4 className="font-semibold text-gray-900 mb-4">{t("shippingModal.importantNotes.title")}</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                All deliveries can be tracked with Ship24 or Posti tracking
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                Prices shown are per package and vary by size (S/M/L/XL/XXL)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                Package size is automatically calculated based on your order quantity
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                For non-EU countries: Customs/VAT fees are payable by recipient
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingInfo;