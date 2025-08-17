import React, { useState } from "react";
import { Header } from "../components/landing/Header";
import { HeroSection } from "../components/landing/HeroSection";
import { StatsSection } from "../components/landing/StatsSection";
import { ServicesSection } from "../components/landing/ServicesSection";
import { AdditionalSections } from "../components/landing/AdditionalSections";
import { LoginModal } from "../components/auth/LoginModal";

export const LandingPage: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header onOpenLogin={() => setIsLoginModalOpen(true)} />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AdditionalSections />

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg mr-3">
                  <span className="text-blue-900 font-bold text-lg">⚡</span>
                </div>
                <span className="text-xl font-bold">DGTM</span>
              </div>
              <p className="text-blue-200 leading-relaxed mb-6">
                DGTM нь байгууллагын хүний нөөцийн удирдлага болон ISO
                стандартын хэрэгжилтийг дэмжих орчин үеийн програм хангамж юм.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Холбоо барих</h3>
              <div className="space-y-2 text-blue-200">
                <p>+976 11 123 456</p>
                <p>info@dgtm.mn</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Хаяг</h3>
              <p className="text-blue-200">
                Улаанбаатар хот, Сүхбаатар дүүрэг,
                <br />
                1-р хороо, Жуков өргөн чөлөө 77
              </p>
            </div>
          </div>

          <div className="border-t border-blue-800 mt-12 pt-8 text-center text-blue-200">
            <p>&copy; 2024 DGTM. Бүх эрх хуулиар хамгаалагдсан.</p>
          </div>
        </div>
      </footer>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
};
