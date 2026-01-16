import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Cookie,
  Settings,
  BarChart3,
  Shield,
  Eye,
  Calendar,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

const CookiePolicyPage = () => {
  const { t } = useTranslation();
  useCanonical();

  useEffect(() => {
    document.title = t("cookies.seo.title");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("cookies.seo.description"));
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = t("cookies.seo.description");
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
              <Cookie className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            {t("cookies.title")}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            {t("cookies.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{t("cookies.lastUpdated")}: 30.08.2024</span>
          </div>
        </div>

        {/* What are Cookies */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Cookie className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.what.title")}
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            {t("cookies.what.content")}
          </p>
        </section>

        {/* How We Use Cookies */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.usage.title")}
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            {t("cookies.usage.description")}
          </p>
          <div className="bg-[#F5F1EB] border-l-4 border-[#8A9A7D] rounded-r-xl p-6">
            <p className="text-sm text-gray-700">
              <strong className="text-[#3D4A3A]">{t("cookies.usage.note")}:</strong>{" "}
              {t("cookies.usage.noteContent")}
            </p>
          </div>
        </section>

        {/* Types of Cookies */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.types.title")}
            </h2>
          </div>

          <div className="space-y-6">
            {/* Essential Cookies */}
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#8A9A7D] rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-cormorant text-2xl font-semibold text-[#3D4A3A]">
                    {t("cookies.types.essential.title")}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <ToggleRight className="w-6 h-6 text-[#8A9A7D]" />
                  <span className="text-sm text-[#3D4A3A] font-medium">
                    {t("cookies.types.essential.status")}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("cookies.types.essential.description")}
              </p>
              <div className="space-y-2">
                <h4 className="font-semibold text-[#3D4A3A]">
                  {t("cookies.types.essential.examples.title")}
                </h4>
                <ul className="space-y-1 ml-4">
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.essential.examples.language")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.essential.examples.session")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.essential.examples.cart")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.essential.examples.security")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Functional Cookies */}
            <div className="bg-white border border-[#3D4A3A]/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F5F1EB] rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-[#8A9A7D]" />
                  </div>
                  <h3 className="font-cormorant text-2xl font-semibold text-[#3D4A3A]">
                    {t("cookies.types.functional.title")}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <ToggleLeft className="w-6 h-6 text-gray-400" />
                  <span className="text-sm text-gray-600 font-medium">
                    {t("cookies.types.functional.status")}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("cookies.types.functional.description")}
              </p>
              <div className="space-y-2">
                <h4 className="font-semibold text-[#3D4A3A]">
                  {t("cookies.types.functional.examples.title")}
                </h4>
                <ul className="space-y-1 ml-4">
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.functional.examples.preferences")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.functional.examples.location")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.functional.examples.accessibility")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.functional.examples.forms")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Analytics Cookies */}
            <div className="bg-white border border-[#3D4A3A]/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F5F1EB] rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-[#8A9A7D]" />
                  </div>
                  <h3 className="font-cormorant text-2xl font-semibold text-[#3D4A3A]">
                    {t("cookies.types.analytics.title")}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <ToggleLeft className="w-6 h-6 text-gray-400" />
                  <span className="text-sm text-gray-600 font-medium">
                    {t("cookies.types.analytics.status")}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("cookies.types.analytics.description")}
              </p>
              <div className="space-y-2">
                <h4 className="font-semibold text-[#3D4A3A]">
                  {t("cookies.types.analytics.examples.title")}
                </h4>
                <ul className="space-y-1 ml-4">
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.analytics.examples.visitors")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.analytics.examples.popular")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.analytics.examples.performance")}</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span className="text-sm">{t("cookies.types.analytics.examples.errors")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Marketing Cookies */}
            <div className="bg-white border border-[#3D4A3A]/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F5F1EB] rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-[#8A9A7D]" />
                  </div>
                  <h3 className="font-cormorant text-2xl font-semibold text-[#3D4A3A]">
                    {t("cookies.types.marketing.title")}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <ToggleLeft className="w-6 h-6 text-gray-400" />
                  <span className="text-sm text-gray-600 font-medium">
                    {t("cookies.types.marketing.status")}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("cookies.types.marketing.description")}
              </p>
              <div className="bg-[#F5F1EB] border-l-4 border-[#8A9A7D] rounded-r-xl p-4">
                <p className="text-sm text-gray-700">
                  <strong className="text-[#3D4A3A]">{t("cookies.types.marketing.note")}:</strong>{" "}
                  {t("cookies.types.marketing.noteContent")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cookie Duration */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.duration.title")}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#F5F1EB] border border-[#3D4A3A]/10 rounded-2xl p-6">
              <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                {t("cookies.duration.session.title")}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {t("cookies.duration.session.description")}
              </p>
            </div>
            <div className="bg-[#F5F1EB] border border-[#3D4A3A]/10 rounded-2xl p-6">
              <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                {t("cookies.duration.persistent.title")}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {t("cookies.duration.persistent.description")}
              </p>
            </div>
          </div>
        </section>

        {/* Managing Cookies */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.management.title")}
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            {t("cookies.management.description")}
          </p>

          <div className="bg-[#F5F1EB] rounded-2xl p-6 mb-6">
            <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-4">
              {t("cookies.management.browsers.title")}
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#3D4A3A]">
                  {t("cookies.management.browsers.chrome")}
                </h4>
                <p className="text-xs text-gray-600">
                  {t("cookies.management.browsers.chromeInstructions")}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#3D4A3A]">
                  {t("cookies.management.browsers.firefox")}
                </h4>
                <p className="text-xs text-gray-600">
                  {t("cookies.management.browsers.firefoxInstructions")}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#3D4A3A]">
                  {t("cookies.management.browsers.safari")}
                </h4>
                <p className="text-xs text-gray-600">
                  {t("cookies.management.browsers.safariInstructions")}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#3D4A3A]">
                  {t("cookies.management.browsers.edge")}
                </h4>
                <p className="text-xs text-gray-600">
                  {t("cookies.management.browsers.edgeInstructions")}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F1EB] border-l-4 border-[#8A9A7D] rounded-r-xl p-6">
            <p className="text-sm text-gray-700">
              <strong className="text-[#3D4A3A]">{t("cookies.management.warning.title")}:</strong>{" "}
              {t("cookies.management.warning.content")}
            </p>
          </div>
        </section>

        {/* Third Party Cookies */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.thirdParty.title")}
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            {t("cookies.thirdParty.description")}
          </p>
          <div className="bg-[#F5F1EB] rounded-2xl p-6">
            <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-4">
              {t("cookies.thirdParty.services.title")}
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-[#3D4A3A] mb-1">
                  {t("cookies.thirdParty.services.posti.title")}
                </h4>
                <p className="text-sm text-gray-600">
                  {t("cookies.thirdParty.services.posti.description")}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#3D4A3A] mb-1">
                  {t("cookies.thirdParty.services.payment.title")}
                </h4>
                <p className="text-sm text-gray-600">
                  {t("cookies.thirdParty.services.payment.description")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Updates to Cookie Policy */}
        <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.updates.title")}
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            {t("cookies.updates.content")}
          </p>
        </section>

        {/* Contact Information */}
        <section className="bg-[#F5F1EB] rounded-3xl border border-[#3D4A3A]/10 p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-[#8A9A7D]" />
            </div>
            <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A]">
              {t("cookies.contact.title")}
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            {t("cookies.contact.description")}
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold text-[#3D4A3A] mb-2">
                {t("cookies.contact.email.title")}
              </h3>
              <a href="mailto:info@minikauppa.fi" className="text-gray-700 hover:text-[#8A9A7D] transition">
                info@minikauppa.fi
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-[#3D4A3A] mb-2">
                {t("cookies.contact.address.title")}
              </h3>
              <p className="text-gray-700">
                Minikauppa Oy
              </p>
            </div>
          </div>
          <a href="/contact" className="inline-block bg-[#3D4A3A] hover:bg-[#4A5A47] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
            {t("cookies.contact.button")}
          </a>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CookiePolicyPage;
