import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Heart, Star, Globe, Users, Award, Leaf } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCanonical } from "../hooks/useCanonical";

const AboutPage = () => {
  const { t } = useTranslation();
  useCanonical();

  useEffect(() => {
    document.title = t("about.seo.title");
  }, [t]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-dm-sans">
      <Navbar />

      <main className="container mx-auto px-6 max-w-7xl py-20 md:py-32">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#8A9A7D] to-[#3D4A3A] rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-cormorant text-5xl md:text-6xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
            {t("about.title")}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            {t("about.subtitle")}
          </p>
        </div>

        {/* Our Story */}
        <section className="mb-20">
          <div className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("about.story.title")}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              {t("about.story.content")}
            </p>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-[#8A9A7D]" />
              </div>
            </div>
            <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A] mb-4">
              {t("about.values.title")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Quality */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-6">
                <Leaf className="w-6 h-6 text-[#8A9A7D]" />
              </div>
              <h3 className="font-cormorant text-2xl font-medium text-[#3D4A3A] mb-3">
                {t("about.values.quality.title")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("about.values.quality.content")}
              </p>
            </div>

            {/* Global */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-[#8A9A7D]" />
              </div>
              <h3 className="font-cormorant text-2xl font-medium text-[#3D4A3A] mb-3">
                {t("about.values.global.title")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("about.values.global.content")}
              </p>
            </div>

            {/* Personal */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-[#8A9A7D]" />
              </div>
              <h3 className="font-cormorant text-2xl font-medium text-[#3D4A3A] mb-3">
                {t("about.values.personal.title")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("about.values.personal.content")}
              </p>
            </div>

            {/* Care */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-[#8A9A7D]" />
              </div>
              <h3 className="font-cormorant text-2xl font-medium text-[#3D4A3A] mb-3">
                {t("about.values.care.title")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("about.values.care.content")}
              </p>
            </div>
          </div>
        </section>

        {/* Our Products */}
        <section className="mb-20">
          <div className="bg-white rounded-3xl shadow-sm border border-[#3D4A3A]/10 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-[#F5F1EB] rounded-xl flex items-center justify-center">
                <Leaf className="w-5 h-5 text-[#8A9A7D]" />
              </div>
              <h2 className="font-cormorant text-3xl md:text-4xl font-medium text-[#3D4A3A]">
                {t("about.products.title")}
              </h2>
            </div>

            <div className="space-y-6">
              {/* Organic Products */}
              <div className="p-6 border-l-4 border-[#8A9A7D] bg-[#F5F1EB] rounded-r-2xl">
                <h3 className="font-cormorant text-xl font-semibold text-[#3D4A3A] mb-2">
                  {t("about.products.organic.title")}
                </h3>
                <p className="text-gray-700">
                  {t("about.products.organic.description")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-[#F5F1EB] rounded-3xl border border-[#3D4A3A]/10 p-8 md:p-12">
          <div className="text-center">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xl">📧</span>
                </div>
                <span className="text-[#3D4A3A] font-medium">info@minikauppa.fi</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xl">📱</span>
                </div>
                <span className="text-[#3D4A3A] font-medium">+358 41 311 6481</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
