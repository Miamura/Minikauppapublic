import { useState, useEffect, useMemo } from 'react';
import { X, Package, Home, Zap, Truck, Info, ChevronDown, Check } from 'lucide-react';
import {
  SHIPPING_RATES,
  COUNTRY_GROUPS,
  calculateShipping,
  getDeliveryOptions,
  calculateWeight,
  formatPrice
} from '../config/shippingConfig';

// ============================================
// SHIPPING SELECTOR MODAL
// Used in PaymentPage for selecting shipping
// ============================================

const ShippingModal = ({
  isOpen,
  onClose,
  quantity,
  onSelect,
  selectedCountry: initialCountry,
  selectedOption: initialOption
}) => {
  const [selectedCountry, setSelectedCountry] = useState(initialCountry || 'FI');
  const [selectedDeliveryType, setSelectedDeliveryType] = useState(initialOption || 'pickup');
  const [expandedGroup, setExpandedGroup] = useState('domestic');

  // Get available delivery options for selected country
  const deliveryOptions = useMemo(() => {
    return getDeliveryOptions(selectedCountry, quantity);
  }, [selectedCountry, quantity]);

  // Calculate shipping for current selection
  const shippingCalc = useMemo(() => {
    return calculateShipping(selectedCountry, quantity, selectedDeliveryType);
  }, [selectedCountry, quantity, selectedDeliveryType]);

  // Auto-select first available option ONLY when current selection is invalid
  useEffect(() => {
    if (deliveryOptions.length > 0) {
      const currentOptionExists = deliveryOptions.find(o => o.id === selectedDeliveryType);
      // Only change if current selection doesn't exist in new options
      if (!currentOptionExists) {
        setSelectedDeliveryType(deliveryOptions[0].id);
      }
    }
  }, [deliveryOptions]); // Remove selectedDeliveryType from deps to prevent infinite loop

  // Find which group the selected country belongs to
  useEffect(() => {
    const group = COUNTRY_GROUPS.find(g => g.countries.includes(selectedCountry));
    if (group) {
      setExpandedGroup(group.id);
    }
  }, [selectedCountry]);

  const handleConfirm = () => {
    if (shippingCalc) {
      onSelect({
        countryCode: selectedCountry,
        countryName: shippingCalc.countryName,
        countryFlag: shippingCalc.countryFlag,
        deliveryType: selectedDeliveryType,
        serviceName: shippingCalc.serviceName,
        price: shippingCalc.totalPrice,
        deliveryDays: shippingCalc.deliveryDays,
        customsNote: shippingCalc.customsNote,
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  const countryData = SHIPPING_RATES[selectedCountry];
  const weightKg = calculateWeight(quantity);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#3D4A3A] to-[#4A5A47] p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Select Shipping</h2>
                <p className="text-white/70 text-sm">
                  {quantity} package{quantity > 1 ? 's' : ''} ({weightKg.toFixed(1)} kg)
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Country Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-[#3D4A3A] mb-3">
              Destination Country
            </label>

            {/* Country Groups Accordion */}
            <div className="space-y-2">
              {COUNTRY_GROUPS.map(group => (
                <div key={group.id} className="border border-gray-200 rounded-xl overflow-hidden">
                  {/* Group Header */}
                  <button
                    onClick={() => setExpandedGroup(expandedGroup === group.id ? null : group.id)}
                    className={`w-full px-4 py-3 flex items-center justify-between text-left transition-colors ${
                      expandedGroup === group.id ? 'bg-[#FAF8F5]' : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-medium text-[#3D4A3A]">{group.label}</span>
                    <div className="flex items-center gap-2">
                      {group.countries.includes(selectedCountry) && (
                        <span className="text-sm text-[#8A9A7D]">
                          {SHIPPING_RATES[selectedCountry]?.flag} {SHIPPING_RATES[selectedCountry]?.name}
                        </span>
                      )}
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                        expandedGroup === group.id ? 'rotate-180' : ''
                      }`} />
                    </div>
                  </button>

                  {/* Group Countries */}
                  {expandedGroup === group.id && (
                    <div className="p-2 bg-gray-50 grid grid-cols-2 gap-2">
                      {group.countries.map(code => {
                        const country = SHIPPING_RATES[code];
                        const isSelected = selectedCountry === code;
                        return (
                          <button
                            key={code}
                            onClick={() => setSelectedCountry(code)}
                            className={`p-3 rounded-lg text-left transition-all flex items-center gap-2 ${
                              isSelected
                                ? 'bg-[#3D4A3A] text-white'
                                : 'bg-white hover:bg-[#FAF8F5] text-[#3D4A3A] border border-gray-200'
                            }`}
                          >
                            <span className="text-xl">{country.flag}</span>
                            <span className="font-medium text-sm">{country.name}</span>
                            {isSelected && <Check className="w-4 h-4 ml-auto" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Options */}
          {deliveryOptions.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#3D4A3A] mb-3">
                Delivery Method
              </label>
              <div className="space-y-3">
                {deliveryOptions.map(option => {
                  const isSelected = selectedDeliveryType === option.id;
                  const Icon = option.id === 'express' ? Zap :
                              option.id === 'home' ? Home : Package;

                  return (
                    <button
                      key={option.id}
                      onClick={() => setSelectedDeliveryType(option.id)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        isSelected
                          ? 'border-[#8A9A7D] bg-[#FAF8F5]'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            option.id === 'express'
                              ? 'bg-amber-100 text-amber-600'
                              : 'bg-[#FAF8F5] text-[#8A9A7D]'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-[#3D4A3A]">{option.name}</p>
                            <p className="text-sm text-gray-500">
                              {option.deliveryDays} business days
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#3D4A3A]">{formatPrice(option.price)}</p>
                          <p className="text-xs text-gray-500">
                            {formatPrice(option.basePrice)} + {formatPrice(option.perKg)}/kg
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Pickup Point Info */}
          {selectedDeliveryType === 'pickup' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3 mb-4">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">
                Pickup point will be selected based on your address
              </p>
            </div>
          )}

          {/* Customs Note */}
          {countryData?.customsNote && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">{countryData.customsNote}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-200">
          {/* Price Summary */}
          {shippingCalc && (
            <div className="mb-4 p-4 bg-white rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{shippingCalc.countryFlag}</span>
                  <div>
                    <p className="font-medium text-[#3D4A3A]">{shippingCalc.countryName}</p>
                    <p className="text-sm text-gray-500">{shippingCalc.serviceName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#3D4A3A]">{formatPrice(shippingCalc.totalPrice)}</p>
                  <p className="text-xs text-gray-500">{shippingCalc.deliveryDays} business days</p>
                </div>
              </div>
              <div className="flex justify-between text-sm text-gray-500 pt-2 border-t border-gray-100">
                <span>Base: {formatPrice(shippingCalc.basePrice)}</span>
                <span>Weight ({weightKg.toFixed(1)} kg): {formatPrice(shippingCalc.weightCost)}</span>
              </div>
            </div>
          )}

          {/* Confirm Button */}
          <button
            onClick={handleConfirm}
            disabled={!shippingCalc}
            className="w-full py-4 bg-[#3D4A3A] hover:bg-[#4A5A47] disabled:bg-gray-300 text-white rounded-xl font-semibold transition-colors"
          >
            Confirm Shipping — {shippingCalc ? formatPrice(shippingCalc.totalPrice) : '—'}
          </button>

          <p className="text-xs text-gray-500 text-center mt-3">
            * VAT 25.5% and fuel surcharge will be added at checkout
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================
// INLINE SHIPPING SELECTOR
// Compact version for embedding in PaymentPage
// ============================================

export const ShippingSelector = ({
  quantity,
  selectedCountry,
  selectedDeliveryType,
  onCountryChange,
  onDeliveryTypeChange,
  onShippingCalculated
}) => {
  // Get available delivery options
  const deliveryOptions = useMemo(() => {
    return getDeliveryOptions(selectedCountry, quantity);
  }, [selectedCountry, quantity]);

  // Calculate shipping
  const shippingCalc = useMemo(() => {
    return calculateShipping(selectedCountry, quantity, selectedDeliveryType);
  }, [selectedCountry, quantity, selectedDeliveryType]);

  // Notify parent of shipping calculation
  useEffect(() => {
    if (shippingCalc && onShippingCalculated) {
      onShippingCalculated(shippingCalc);
    }
  }, [shippingCalc, onShippingCalculated]);

  // Auto-select first available option ONLY when current selection is invalid
  useEffect(() => {
    if (deliveryOptions.length > 0) {
      const currentOptionExists = deliveryOptions.find(o => o.id === selectedDeliveryType);
      // Only change if current selection doesn't exist in new options
      if (!currentOptionExists) {
        onDeliveryTypeChange(deliveryOptions[0].id);
      }
    }
  }, [deliveryOptions]); // Remove selectedDeliveryType and onDeliveryTypeChange from deps

  const countryData = SHIPPING_RATES[selectedCountry];
  const weightKg = calculateWeight(quantity);

  return (
    <div className="space-y-4">
      {/* Country Selection */}
      <div>
        <label htmlFor="country-select" className="block text-sm font-medium mb-2 text-gray-700">
          Country *
        </label>
        <div className="relative">
          <select
            id="country-select"
            value={selectedCountry}
            onChange={(e) => onCountryChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#8A9A7D] focus:ring-0 outline-none appearance-none bg-white text-[#3D4A3A] font-medium cursor-pointer transition-colors"
          >
            {COUNTRY_GROUPS.map(group => (
              <optgroup key={group.id} label={group.label}>
                {group.countries.map(code => (
                  <option key={code} value={code}>
                    {SHIPPING_RATES[code].flag} {SHIPPING_RATES[code].name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Package Info */}
      <div className="p-3 bg-[#FAF8F5] rounded-xl flex items-center gap-2 text-sm">
        <Package className="w-4 h-4 text-[#8A9A7D]" />
        <span className="text-[#3D4A3A]">
          {quantity} package{quantity > 1 ? 's' : ''} × 100g = <strong>{weightKg.toFixed(1)} kg</strong>
        </span>
      </div>

      {/* Delivery Options */}
      {deliveryOptions.length > 1 ? (
        <div className="space-y-2">
          {deliveryOptions.map(option => {
            const isSelected = selectedDeliveryType === option.id;
            const Icon = option.id === 'express' ? Zap :
                        option.id === 'home' ? Home : Package;

            return (
              <label
                key={option.id}
                className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-[#8A9A7D] bg-[#FAF8F5]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="deliveryType"
                    value={option.id}
                    checked={isSelected}
                    onChange={(e) => onDeliveryTypeChange(e.target.value)}
                    className="sr-only"
                  />
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    option.id === 'express'
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-white text-[#8A9A7D]'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#3D4A3A]">{option.name}</p>
                    <p className="text-sm text-gray-500">{option.deliveryDays} business days</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#3D4A3A]">{formatPrice(option.price)}</p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      ) : deliveryOptions.length === 1 && (
        <div className="p-4 bg-white rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-[#8A9A7D]" />
              <div>
                <p className="font-medium text-[#3D4A3A]">{deliveryOptions[0].name}</p>
                <p className="text-sm text-gray-500">{deliveryOptions[0].deliveryDays} business days</p>
              </div>
            </div>
            <p className="font-bold text-[#3D4A3A]">{formatPrice(deliveryOptions[0].price)}</p>
          </div>
        </div>
      )}

      {/* Customs Note */}
      {countryData?.customsNote && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2">
          <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">{countryData.customsNote}</p>
        </div>
      )}
    </div>
  );
};

export default ShippingModal;
