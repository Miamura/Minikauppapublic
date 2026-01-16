import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Shield,
  Lock,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

const PrivacyPolicyPage = () => {
  const { t } = useTranslation();
  useCanonical();

  useEffect(() => {
    document.title = t("privacy.seo.title");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("privacy.seo.description"));
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = t("privacy.seo.description");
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
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            {t("privacy.title")}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            {t("privacy.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{t("privacy.lastUpdated")}: 30.08.2024</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-12">
          {/* Introduction */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("privacy.introduction.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              {t("privacy.introduction.content")}
            </p>
          </section>

          {/* Information We Collect */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("privacy.collection.title")}
              </h2>
            </div>
            <div className="space-y-6">
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("privacy.collection.personal.title")}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.personal.name")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.personal.email")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.personal.phone")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.personal.address")}</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-3">
                  {t("privacy.collection.order.title")}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.order.products")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.order.quantity")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.order.shipping")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.collection.order.communication")}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("privacy.usage.title")}
              </h2>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("privacy.usage.processOrders")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("privacy.usage.communication")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("privacy.usage.shipping")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("privacy.usage.customerService")}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8A9A7D] mt-1 font-bold">•</span>
                <span>{t("privacy.usage.improvements")}</span>
              </li>
            </ul>
          </section>

          {/* Data Protection */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("privacy.protection.title")}
              </h2>
            </div>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t("privacy.protection.content")}
              </p>
              <div className="space-y-2">
                <p className="text-sm text-[#3D4A3A] font-semibold">
                  {t("privacy.protection.measures")}:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.protection.ssl")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.protection.secure")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.protection.limited")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8A9A7D] mt-1">•</span>
                    <span>{t("privacy.protection.regular")}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Third Party Sharing */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("privacy.sharing.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t("privacy.sharing.content")}
            </p>
            <div className="bg-[#F5F1EB] border border-[#8A9A7D]/30 rounded-2xl p-4">
              <p className="text-sm text-[#3D4A3A]">
                <strong>{t("privacy.sharing.partners")}:</strong>{" "}
                {t("privacy.sharing.partnersList")}
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("privacy.rights.title")}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">👁️</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("privacy.rights.access.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("privacy.rights.access.content")}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">✏️</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("privacy.rights.correction.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("privacy.rights.correction.content")}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🗑️</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("privacy.rights.deletion.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("privacy.rights.deletion.content")}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🚫</span>
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("privacy.rights.objection.title")}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t("privacy.rights.objection.content")}
                </p>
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
                {t("privacy.contact.title")}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-4">
                  {t("privacy.contact.dataController")}
                </h3>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#8A9A7D]" />
                    <span>Minikauppa</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#8A9A7D]" />
                    <span>info@minikauppa.fi</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#8A9A7D]" />
                    <span>+358 41 311 6481</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-[#3D4A3A]/10">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-4">
                  {t("privacy.contact.questions")}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  {t("privacy.contact.questionsContent")}
                </p>
                <a
                  href="/contact"
                  className="inline-block bg-[#3D4A3A] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#4A5A47] transition shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  {t("privacy.contact.contactUs")}
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
