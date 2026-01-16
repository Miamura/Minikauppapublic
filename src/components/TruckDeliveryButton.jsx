// TruckDeliveryButton.jsx - buttonText prop eklenmiş versiyon
import React, { useState } from "react";
import { useTranslation } from 'react-i18next';
import { Package, Check } from "lucide-react";

const TruckDeliveryButton = ({ onOrder, totalPrice, disabled, buttonText }) => {
  const { t } = useTranslation();
  const [isOrdering, setIsOrdering] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleClick = async () => {
    if (isOrdering || isComplete || disabled) return;

    setIsOrdering(true);

    // Animasyon için bekle
    setTimeout(() => {
      setIsComplete(true);
      setTimeout(() => {
        // Callback fonksiyonu çağır
        if (onOrder) onOrder();

        // 2 saniye sonra resetle
        setTimeout(() => {
          setIsOrdering(false);
          setIsComplete(false);
        }, 2000);
      }, 500);
    }, 3000);
  };

  return (
    <>
      <style>{`
        @keyframes truckDrive {
          0% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(50px);
          }
          100% {
            transform: translateX(calc(100% + 200px));
          }
        }

        @keyframes packageBounce {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.1);
          }
        }

        @keyframes wheelRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes smokeAnimation {
          0% {
            transform: translateX(0) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateX(-10px) scale(1);
          }
          100% {
            transform: translateX(-50px) scale(1.5);
            opacity: 0;
          }
        }

        .truck-container {
          position: relative;
          overflow: hidden;
        }

        .truck-animation {
          animation: truckDrive 3s ease-in-out forwards;
        }

        .wheel-animation {
          animation: wheelRotate 1s linear infinite;
        }

        .package-animation {
          animation: packageBounce 0.5s ease-in-out;
        }

        .smoke-puff {
          animation: smokeAnimation 1s ease-out infinite;
        }
      `}</style>

      <button
        onClick={handleClick}
        disabled={disabled || isOrdering || isComplete}
        className={`
          truck-container
          relative w-full py-4 px-8 
          rounded-xl font-semibold text-white
          transition-all duration-300 
          ${
            isComplete
              ? "bg-green-500"
              : isOrdering
              ? "bg-orange-500"
              : "bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700"
          }
          ${
            disabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:shadow-xl transform hover:-translate-y-1"
          }
          overflow-hidden
        `}
      >
        {/* Normal Durum */}
        {!isOrdering && !isComplete && (
          <div className="flex items-center justify-center gap-3">
            <Package className="w-5 h-5" />
            <span>
              {buttonText ||
                (totalPrice
                  ? t('truckDeliveryButton.orderWithPrice', { price: totalPrice.toFixed(2) })
                  : t('truckDeliveryButton.orderButton'))}
            </span>
          </div>
        )}

        {/* Kamyon Animasyonu */}
        {isOrdering && !isComplete && (
          <div className="relative h-6">
            {/* Yol */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-white/30"></div>

            {/* Kamyon Container */}
            <div className={`absolute left-0 truck-animation`}>
              <div className="relative">
                {/* Kamyon Gövdesi */}
                <div className="relative">
                  {/* Kargo Bölümü */}
                  <div className="absolute -top-4 left-0 w-12 h-8 bg-white/90 rounded-t-md">
                    <div className="absolute inset-1 bg-emerald-600/30 rounded-sm flex items-center justify-center">
                      <Package className="w-4 h-4 text-white package-animation" />
                    </div>
                  </div>

                  {/* Kamyon Kabini */}
                  <div className="relative w-16 h-6 bg-white/90 rounded-l-lg rounded-r-sm">
                    {/* Cam */}
                    <div className="absolute right-1 top-1 w-4 h-3 bg-blue-400/50 rounded-sm"></div>

                    {/* Ön Tampon */}
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2 h-4 bg-white/80 rounded-r-lg"></div>
                  </div>

                  {/* Tekerlekler */}
                  <div className="absolute -bottom-2 left-2 w-3 h-3 bg-gray-800 rounded-full wheel-animation border-2 border-white/50"></div>
                  <div className="absolute -bottom-2 left-8 w-3 h-3 bg-gray-800 rounded-full wheel-animation border-2 border-white/50"></div>
                  <div className="absolute -bottom-2 right-2 w-3 h-3 bg-gray-800 rounded-full wheel-animation border-2 border-white/50"></div>
                </div>

                {/* Egzoz Dumanı */}
                <div className="absolute -left-3 bottom-0">
                  <div className="smoke-puff w-2 h-2 bg-white/40 rounded-full"></div>
                </div>
                <div
                  className="absolute -left-3 bottom-0"
                  style={{ animationDelay: "0.3s" }}
                >
                  <div className="smoke-puff w-2 h-2 bg-white/40 rounded-full"></div>
                </div>
                <div
                  className="absolute -left-3 bottom-0"
                  style={{ animationDelay: "0.6s" }}
                >
                  <div className="smoke-puff w-2 h-2 bg-white/40 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Yükleniyor Metni */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-medium text-white/90">
                {t('truckDeliveryButton.delivering')}
              </span>
            </div>
          </div>
        )}

        {/* Tamamlandı Durumu */}
        {isComplete && (
          <div className="flex items-center justify-center gap-2">
            <Check className="w-5 h-5" />
            <span>{t('truckDeliveryButton.orderReceived')}</span>
          </div>
        )}
      </button>
    </>
  );
};

export default TruckDeliveryButton;
