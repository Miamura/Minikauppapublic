import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  FileText,
  Scale,
  ShoppingCart,
  Truck,
  CreditCard,
  AlertTriangle,
  Calendar,
  CheckCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

const TermsOfServicePage = () => {
  const { t } = useTranslation();
  useCanonical();

  useEffect(() => {
    document.title = t("terms.seo.title");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("terms.seo.description"));
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = t("terms.seo.description");
      document.head.appendChild(meta);
    }
  }, [t]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-dm-sans">
      <Navbar />

      <main className="container mx-auto px-6 max-w-4xl py-20 md:py-32">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#8A9A7D] to-[#3D4A3A] rounded-2xl flex items-center justify-center">
              <Scale className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            {t("terms.title")}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            {t("terms.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{t("terms.lastUpdated")}: 30.08.2024</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-12">
          {/* Acceptance */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.acceptance.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              {t("terms.acceptance.content")}
            </p>
          </section>

          {/* Company Information */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.company.title")}
              </h2>
            </div>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong className="text-[#3D4A3A]">{t("terms.company.name")}:</strong> Minikauppa
                </p>
                <p>
                  <strong className="text-[#3D4A3A]">{t("terms.company.email")}:</strong>{" "}
                  info@minikauppa.fi
                </p>
                <p>
                  <strong className="text-[#3D4A3A]">{t("terms.company.phone")}:</strong> +358 41 311 6481
                </p>
              </div>
            </div>
          </section>

          {/* Products and Services */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.products.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t("terms.products.description")}
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🌱</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.products.organic.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("terms.products.organic.description")}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🥜</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.products.nuts.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("terms.products.nuts.description")}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🍬</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.products.sweets.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("terms.products.sweets.description")}
                </p>
              </div>
            </div>
          </section>

          {/* Pre-Orders */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.preorders.title")}
              </h2>
            </div>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <p className="font-semibold text-[#3D4A3A] mb-4">
                {t("terms.preorders.important")}
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("terms.preorders.process")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("terms.preorders.contact")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("terms.preorders.availability")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("terms.preorders.pricing")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("terms.preorders.cancellation")}</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Pricing and Payment */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.pricing.title")}
              </h2>
            </div>
            <div className="space-y-6">
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("terms.pricing.structure.title")}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.pricing.structure.euro")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.pricing.structure.vat")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.pricing.structure.shipping")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.pricing.structure.changes")}</span>
                  </li>
                </ul>
              </div>
              <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-4">
                <h4 className="font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.pricing.methods.title")}
                </h4>
                <p className="text-sm text-gray-700">
                  {t("terms.pricing.methods.description")}
                </p>
              </div>
            </div>
          </section>

          {/* Shipping and Delivery */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Truck className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.shipping.title")}
              </h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("terms.shipping.coverage.title")}
                </h3>
                <p className="text-gray-700 mb-4">
                  {t("terms.shipping.coverage.description")}
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10">
                    <h4 className="font-cormorant text-lg font-semibold text-[#3D4A3A] mb-2">
                      {t("terms.shipping.zones.baltic")}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t("terms.shipping.zones.balticPrice")}
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10">
                    <h4 className="font-cormorant text-lg font-semibold text-[#3D4A3A] mb-2">
                      {t("terms.shipping.zones.europe")}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t("terms.shipping.zones.europePrice")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("terms.shipping.responsibility.title")}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.shipping.responsibility.packaging")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.shipping.responsibility.carrier")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.shipping.responsibility.tracking")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.shipping.responsibility.damage")}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Order Limits */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.limits.title")}
              </h2>
            </div>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.limits.quantity.title")}
                </h3>
                <p className="text-sm text-gray-700">
                  {t("terms.limits.quantity.description")}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.limits.bulk.title")}
                </h3>
                <p className="text-sm text-gray-700">
                  {t("terms.limits.bulk.description")}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#3D4A3A] mb-2">
                  {t("terms.limits.availability.title")}
                </h3>
                <p className="text-sm text-gray-700">
                  {t("terms.limits.availability.description")}
                </p>
              </div>
            </div>
          </section>

          {/* Customer Responsibilities */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.customer.title")}
              </h2>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("terms.customer.accurate")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("terms.customer.communication")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("terms.customer.inspection")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("terms.customer.compliance")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("terms.customer.respectful")}</span>
              </li>
            </ul>
          </section>

          {/* Liability Limitations */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Scale className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.liability.title")}
              </h2>
            </div>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t("terms.liability.general")}
              </p>
              <div className="space-y-2">
                <h3 className="font-semibold text-[#3D4A3A]">
                  {t("terms.liability.limitations.title")}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.liability.limitations.indirect")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.liability.limitations.delays")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.liability.limitations.thirdParty")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("terms.liability.limitations.maximum")}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Changes to Terms */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.changes.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              {t("terms.changes.content")}
            </p>
          </section>

          {/* Governing Law */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Scale className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.law.title")}
              </h2>
            </div>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t("terms.law.content")}
              </p>
              <div className="space-y-2">
                <p className="text-sm text-[#3D4A3A]">
                  <strong>{t("terms.law.jurisdiction")}:</strong>{" "}
                  {t("terms.law.courts")}
                </p>
                <p className="text-sm text-[#3D4A3A]">
                  <strong>{t("terms.law.disputes")}:</strong>{" "}
                  {t("terms.law.resolution")}
                </p>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-[#F5F1EB] rounded-3xl border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("terms.contact.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t("terms.contact.content")}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:info@minikauppa.fi"
                className="inline-block bg-[#3D4A3A] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#4A5A47] transition shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                {t("terms.contact.email")}
              </a>
              <a
                href="tel:+358413116481"
                className="inline-block bg-white text-[#3D4A3A] border border-[#3D4A3A] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#F5F1EB] transition"
              >
                {t("terms.contact.phone")}
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TermsOfServicePage;
