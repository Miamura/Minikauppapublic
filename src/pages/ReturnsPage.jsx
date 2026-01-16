import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  RotateCcw,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  Calendar,
  Euro,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

const ReturnsPage = () => {
  const { t } = useTranslation();
  useCanonical();

  useEffect(() => {
    document.title = t("returns.seo.title");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("returns.seo.description"));
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = t("returns.seo.description");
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
              <RotateCcw className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            {t("returns.title")}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            {t("returns.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{t("returns.lastUpdated")}: 30.08.2024</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-12">
          {/* Important Notice */}
          <section className="bg-[#F5F1EB] rounded-3xl border border-[#8A9A7D]/30 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.notice.title")}
              </h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">
                {t("returns.notice.preorder")}
              </p>
              <p className="font-semibold text-[#3D4A3A]">{t("returns.notice.contact")}</p>
            </div>
          </section>

          {/* Return Policy Overview */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.policy.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              {t("returns.policy.description")}
            </p>
          </section>

          {/* Return Conditions */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.conditions.title")}
              </h2>
            </div>

            <div className="space-y-6">
              {/* Food Safety */}
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-[#8A9A7D]" />
                  <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A]">
                    {t("returns.conditions.foodSafety.title")}
                  </h3>
                </div>
                <p className="text-gray-700 mb-4">
                  {t("returns.conditions.foodSafety.description")}
                </p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#3D4A3A]">
                    {t("returns.conditions.foodSafety.nonReturnable.title")}
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.foodSafety.nonReturnable.opened")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.foodSafety.nonReturnable.consumed")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.foodSafety.nonReturnable.expired")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.foodSafety.nonReturnable.contaminated")}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Acceptable Returns */}
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-[#8A9A7D]" />
                  <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A]">
                    {t("returns.conditions.acceptable.title")}
                  </h3>
                </div>
                <p className="text-gray-700 mb-4">
                  {t("returns.conditions.acceptable.description")}
                </p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#3D4A3A]">
                    {t("returns.conditions.acceptable.cases.title")}
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.acceptable.cases.damaged")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.acceptable.cases.wrong")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.acceptable.cases.defective")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">•</span>
                      <span>{t("returns.conditions.acceptable.cases.expired")}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Return Process */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <RotateCcw className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.process.title")}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition text-center">
                <div className="w-12 h-12 bg-[#3D4A3A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">1</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("returns.process.step1.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("returns.process.step1.description")}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition text-center">
                <div className="w-12 h-12 bg-[#3D4A3A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">2</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("returns.process.step2.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("returns.process.step2.description")}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition text-center">
                <div className="w-12 h-12 bg-[#3D4A3A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("returns.process.step3.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("returns.process.step3.description")}
                </p>
              </div>
            </div>
          </section>

          {/* Return Information Required */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.information.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t("returns.information.description")}
            </p>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <h3 className="font-semibold text-[#3D4A3A] mb-3">
                {t("returns.information.required.title")}
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("returns.information.required.orderNumber")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("returns.information.required.orderDate")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("returns.information.required.products")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("returns.information.required.reason")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("returns.information.required.photos")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8A9A7D] mt-1">•</span>
                  <span>{t("returns.information.required.contact")}</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Timeframes */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.timeframes.title")}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("returns.timeframes.reporting.title")}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  {t("returns.timeframes.reporting.description")}
                </p>
                <div className="p-3 bg-[#F5F1EB] rounded-lg">
                  <p className="text-xs text-[#3D4A3A]">
                    <strong>{t("returns.timeframes.reporting.note")}:</strong>{" "}
                    {t("returns.timeframes.reporting.noteContent")}
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("returns.timeframes.processing.title")}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  {t("returns.timeframes.processing.description")}
                </p>
                <div className="p-3 bg-[#F5F1EB] rounded-lg">
                  <p className="text-xs text-[#3D4A3A]">
                    <strong>{t("returns.timeframes.processing.note")}:</strong>{" "}
                    {t("returns.timeframes.processing.noteContent")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Refund Policy */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Euro className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.refunds.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t("returns.refunds.description")}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("returns.refunds.eligible.title")}
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("returns.refunds.eligible.productCost")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("returns.refunds.eligible.originalShipping")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("returns.refunds.eligible.taxes")}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("returns.refunds.notEligible.title")}
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("returns.refunds.notEligible.returnShipping")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("returns.refunds.notEligible.processing")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("returns.refunds.notEligible.convenience")}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-4">
              <p className="text-sm text-gray-700">
                <strong className="text-[#3D4A3A]">{t("returns.refunds.processing.title")}:</strong>{" "}
                {t("returns.refunds.processing.description")}
              </p>
            </div>
          </section>

          {/* Return Shipping */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.shipping.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t("returns.shipping.description")}
            </p>

            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <h3 className="font-semibold text-[#3D4A3A] mb-4">
                {t("returns.shipping.responsibilities.title")}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-[#3D4A3A] mb-2">
                    {t("returns.shipping.responsibilities.company.title")}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">✓</span>
                      <span>{t("returns.shipping.responsibilities.company.defective")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">✓</span>
                      <span>{t("returns.shipping.responsibilities.company.wrong")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">✓</span>
                      <span>{t("returns.shipping.responsibilities.company.damaged")}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#3D4A3A] mb-2">
                    {t("returns.shipping.responsibilities.customer.title")}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">✓</span>
                      <span>{t("returns.shipping.responsibilities.customer.change")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">✓</span>
                      <span>{t("returns.shipping.responsibilities.customer.satisfaction")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8A9A7D] mt-1">✓</span>
                      <span>{t("returns.shipping.responsibilities.customer.convenience")}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-[#F5F1EB] rounded-3xl border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("returns.contact.title")}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-4">
                  {t("returns.contact.returns.title")}
                </h3>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#8A9A7D]" />
                    <span>info@minikauppa.fi</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#8A9A7D]" />
                    <span>+358 41 311 6481</span>
                  </div>
                  <p className="mt-3 text-gray-600">
                    {t("returns.contact.returns.hours")}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-4">
                  {t("returns.contact.help.title")}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  {t("returns.contact.help.description")}
                </p>
                <div className="flex gap-2">
                  <a
                    href="mailto:info@minikauppa.fi"
                    className="bg-[#3D4A3A] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#4A5A47] transition shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  >
                    {t("returns.contact.help.email")}
                  </a>
                  <a
                    href="tel:+358413116481"
                    className="bg-white text-[#3D4A3A] border border-[#3D4A3A] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#F5F1EB] transition"
                  >
                    {t("returns.contact.help.call")}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Final Note */}
          <section className="bg-[#F5F1EB] rounded-3xl border border-[#8A9A7D]/30 p-6">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-[#8A9A7D]" />
              <h3 className="font-semibold text-[#3D4A3A]">
                {t("returns.finalNote.title")}
              </h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {t("returns.finalNote.content")}
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ReturnsPage;
