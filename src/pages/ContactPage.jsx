import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  User,
  MessageSquare,
  Package,
  Check,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

const ContactPage = () => {
  const { t } = useTranslation();
  useCanonical();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    orderType: "bulk",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    document.title = t("contact.seo.title");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("contact.seo.description"));
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = t("contact.seo.description");
      document.head.appendChild(meta);
    }
  }, [t]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Show success message
    setShowSuccess(true);
    setIsSubmitting(false);

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      orderType: "bulk",
    });

    // Hide success message after 5 seconds
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-dm-sans">
      {/* Success Notification */}
      <div
        className={`fixed top-4 right-4 bg-white rounded-xl shadow-2xl p-4 flex items-center gap-3 transform transition-all duration-300 z-50 border border-[#3D4A3A]/10 ${
          showSuccess
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="w-10 h-10 bg-[#8A9A7D] rounded-full flex items-center justify-center">
          <Check className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-semibold text-[#3D4A3A]">
            {t("contact.form.success")}
          </p>
          <p className="text-sm text-gray-600">
            {t("contact.form.successMessage")}
          </p>
        </div>
      </div>

      <Navbar />

      <main className="container mx-auto px-6 max-w-7xl py-20 md:py-32">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#8A9A7D] to-[#3D4A3A] rounded-2xl flex items-center justify-center">
              <Mail className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            {t("contact.title")}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 mb-6">
              <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A] mb-6">
                Get in Touch
              </h2>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#8A9A7D]" />
                  </div>
                  <div>
                    <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-1">
                      {t("contact.email.title")}
                    </h3>
                    <a href="mailto:info@minikauppa.fi" className="text-gray-600 hover:text-[#8A9A7D] transition">
                      info@minikauppa.fi
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      {t("contact.email.description")}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#8A9A7D]" />
                  </div>
                  <div>
                    <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-1">
                      {t("contact.phone.title")}
                    </h3>
                    <a href="tel:+358413116481" className="text-gray-600 hover:text-[#8A9A7D] transition">
                      +358 41 311 6481
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      {t("contact.phone.description")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bulk Orders Section */}
            <div className="bg-[#F5F1EB] rounded-3xl border border-[#3D4A3A]/10 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#8A9A7D]" />
                </div>
                <h3 className="font-cormorant text-2xl font-semibold text-[#3D4A3A]">
                  {t("contact.bulk.title")}
                </h3>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("contact.bulk.description")}
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-gray-600">
                  <span className="text-[#8A9A7D] mt-1">✓</span>
                  <span className="text-sm">{t("contact.bulk.minimum")}</span>
                </li>
                <li className="flex items-start gap-2 text-gray-600">
                  <span className="text-[#8A9A7D] mt-1">✓</span>
                  <span className="text-sm">{t("contact.bulk.discount")}</span>
                </li>
                <li className="flex items-start gap-2 text-gray-600">
                  <span className="text-[#8A9A7D] mt-1">✓</span>
                  <span className="text-sm">{t("contact.bulk.customization")}</span>
                </li>
                <li className="flex items-start gap-2 text-gray-600">
                  <span className="text-[#8A9A7D] mt-1">✓</span>
                  <span className="text-sm">{t("contact.bulk.shipping")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8">
              <h2 className="font-cormorant text-3xl font-medium text-[#3D4A3A] mb-6">
                {t("contact.form.title")}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Order Type Selection */}
                <div>
                  <label className="block text-sm font-semibold text-[#3D4A3A] mb-3">
                    {t("contact.form.orderType")}
                  </label>
                  <div className="grid md:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, orderType: "bulk" }))
                      }
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.orderType === "bulk"
                          ? "border-[#8A9A7D] bg-[#F5F1EB]"
                          : "border-[#3D4A3A]/10 hover:border-[#3D4A3A]/20"
                      }`}
                    >
                      <div className="font-semibold text-[#3D4A3A]">
                        {t("contact.form.bulkOrder")}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {t("contact.form.bulkOrderDesc")}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          orderType: "preorder",
                        }))
                      }
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.orderType === "preorder"
                          ? "border-[#8A9A7D] bg-[#F5F1EB]"
                          : "border-[#3D4A3A]/10 hover:border-[#3D4A3A]/20"
                      }`}
                    >
                      <div className="font-semibold text-[#3D4A3A]">
                        {t("contact.form.preOrder")}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {t("contact.form.preOrderDesc")}
                      </div>
                    </button>
                  </div>
                </div>

                {/* Name and Email */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#3D4A3A] mb-2">
                      {t("contact.form.name")}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-[#3D4A3A]/20 rounded-xl focus:ring-2 focus:ring-[#8A9A7D] focus:border-transparent transition-all"
                        placeholder={t("contact.form.namePlaceholder")}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#3D4A3A] mb-2">
                      {t("contact.form.email")}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-[#3D4A3A]/20 rounded-xl focus:ring-2 focus:ring-[#8A9A7D] focus:border-transparent transition-all"
                        placeholder={t("contact.form.emailPlaceholder")}
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-[#3D4A3A] mb-2">
                    {t("contact.form.subject")}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-[#3D4A3A]/20 rounded-xl focus:ring-2 focus:ring-[#8A9A7D] focus:border-transparent transition-all"
                    placeholder={t("contact.form.subjectPlaceholder")}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-[#3D4A3A] mb-2">
                    {t("contact.form.message")}
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows="6"
                      className="w-full pl-10 pr-4 py-3 border border-[#3D4A3A]/20 rounded-xl focus:ring-2 focus:ring-[#8A9A7D] focus:border-transparent transition-all resize-vertical"
                      placeholder={t("contact.form.messagePlaceholder")}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-[#3D4A3A] hover:bg-[#4A5A47] text-white rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>{t("contact.form.submit")}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ContactPage;
