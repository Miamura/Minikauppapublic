// CreditCard3D.jsx - Yeni component dosyası
import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Wifi, CreditCard as CardIcon } from "lucide-react";

const CreditCard3D = ({ customerInfo, onCardDataChange }) => {
  const { t } = useTranslation();
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardHolder: customerInfo?.name || "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
  });

  // Kart numarası formatlama
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  // Input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "cardNumber") {
      newValue = formatCardNumber(value);
      if (newValue.replace(/\s/g, "").length > 16) return;
    } else if (name === "expiryMonth" || name === "expiryYear") {
      if (value.length > 2 || !/^\d*$/.test(value)) return;
    } else if (name === "cvv") {
      if (value.length > 3 || !/^\d*$/.test(value)) return;
      // CVV girilirken kartı çevir
      if (value && !isFlipped) setIsFlipped(true);
      else if (!value && isFlipped) setIsFlipped(false);
    }

    const updatedData = { ...cardData, [name]: newValue };
    setCardData(updatedData);

    // Parent component'e veri gönder
    if (onCardDataChange) {
      onCardDataChange(updatedData);
    }
  };

  // Kart tipi belirleme
  const getCardType = () => {
    const number = cardData.cardNumber.replace(/\s/g, "");
    if (number.startsWith("4")) return "VISA";
    if (number.startsWith("5")) return "MasterCard";
    if (number.startsWith("3")) return "AMEX";
    return "";
  };

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {t('creditCard.title')}
      </h3>

      {/* 3D Kart Görünümü */}
      <div className="mb-6">
        <div
          className="relative h-56 max-w-sm mx-auto"
          style={{ perspective: "1000px" }}
        >
          <div
            className="absolute inset-0 w-full h-full transition-transform duration-700"
            style={{
              transformStyle: "preserve-3d",
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0)",
            }}
          >
            {/* Kart Ön Yüz */}
            <div
              className="absolute w-full h-full rounded-2xl p-6 shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              }}
            >
              {/* Kart Logosu */}
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-10 bg-yellow-400 rounded opacity-90"></div>
                <Wifi className="w-8 h-8 text-white/80 rotate-90" />
              </div>

              {/* Kart Numarası */}
              <div className="mb-6">
                <div className="text-white/90 text-xl tracking-wider font-mono">
                  {cardData.cardNumber || "•••• •••• •••• ••••"}
                </div>
              </div>

              {/* Kart Sahibi ve Son Kullanma */}
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-white/60 text-xs uppercase mb-1">
                    {t('creditCard.cardHolderLabel')}
                  </div>
                  <div className="text-white text-sm uppercase">
                    {cardData.cardHolder || t('creditCard.cardHolderPlaceholder')}
                  </div>
                </div>
                <div>
                  <div className="text-white/60 text-xs uppercase mb-1">
                    {t('creditCard.expires')}
                  </div>
                  <div className="text-white text-sm">
                    {cardData.expiryMonth || "MM"}/{cardData.expiryYear || "YY"}
                  </div>
                </div>
              </div>

              {/* Kart Tipi */}
              {getCardType() && (
                <div className="absolute bottom-6 right-6 text-white/90 text-sm font-bold">
                  {getCardType()}
                </div>
              )}
            </div>

            {/* Kart Arka Yüz */}
            <div
              className="absolute w-full h-full rounded-2xl shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              }}
            >
              {/* Manyetik Şerit */}
              <div className="w-full h-12 bg-black/80 mt-8"></div>

              {/* CVV Alanı */}
              <div className="px-6 mt-8">
                <div className="bg-white rounded p-3 flex justify-end">
                  <div className="text-gray-800 font-mono tracking-wider">
                    {cardData.cvv || "•••"}
                  </div>
                </div>
              </div>

              {/* İmza Alanı */}
              <div className="px-6 mt-4">
                <div className="text-white/60 text-xs">
                  {t('creditCard.authorizedSignature')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kart Bilgi Formları */}
      <div className="space-y-4">
        {/* Kart Numarası */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('creditCard.cardNumber')}
          </label>
          <div className="relative">
            <input
              type="text"
              name="cardNumber"
              value={cardData.cardNumber}
              onChange={handleInputChange}
              placeholder={t('creditCard.cardNumberPlaceholder')}
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              maxLength="19"
            />
            <CardIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Kart Sahibi */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('creditCard.cardHolder')}
          </label>
          <input
            type="text"
            name="cardHolder"
            value={cardData.cardHolder}
            onChange={handleInputChange}
            placeholder={t('creditCard.cardHolderPlaceholder')}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all uppercase"
          />
        </div>

        {/* Son Kullanma ve CVV */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creditCard.month')}
            </label>
            <input
              type="text"
              name="expiryMonth"
              value={cardData.expiryMonth}
              onChange={handleInputChange}
              placeholder="MM"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-center"
              maxLength="2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creditCard.year')}
            </label>
            <input
              type="text"
              name="expiryYear"
              value={cardData.expiryYear}
              onChange={handleInputChange}
              placeholder="YY"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-center"
              maxLength="2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('creditCard.cvv')}
            </label>
            <input
              type="text"
              name="cvv"
              value={cardData.cvv}
              onChange={handleInputChange}
              placeholder="123"
              onFocus={() => setIsFlipped(true)}
              onBlur={() => !cardData.cvv && setIsFlipped(false)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-center"
              maxLength="3"
            />
          </div>
        </div>
      </div>

      {/* Güvenlik Notu */}
      <div className="mt-4 p-3 bg-emerald-50 rounded-lg flex items-start gap-2">
        <CardIcon className="w-4 h-4 text-emerald-600 mt-0.5" />
        <div className="text-xs text-emerald-700">
          {t('creditCard.securityNote')}
        </div>
      </div>
    </div>
  );
};

export default CreditCard3D;
