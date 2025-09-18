import React, { useState } from "react";
import { Header } from "../components/landing/Header";
import { HeroSection } from "../components/landing/HeroSection";
import { StatsSection } from "../components/landing/StatsSection";
import { ServicesSection } from "../components/landing/ServicesSection";
import { AdditionalSections } from "../components/landing/AdditionalSections";
import { LoginModal } from "../components/auth/LoginModal";
import Logo from "../components/logo";
import { Facebook, Instagram, MapPin, Pin } from "lucide-react";

export const LandingPage: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onOpenLogin={() => setIsLoginModalOpen(true)} />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AdditionalSections />

      {/* Footer */}
      <footer className="bg-[#0F85EF] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
            <div className="flex-1 min-w-[250px]">
              <div className="flex items-center mb-4">
                <Logo />
                <span className="ml-2 text-lg font-semibold">DGTM</span>
              </div>
              <p className="text-blue-100 text-sm leading-relaxed">
                Бид дэвшилтэт технологид суурилсан хүртээмжтэй үйлчилгээ үзүүлж, нийгмийн тогтвортой хөгжилд хувь нэмэр оруулдаг. ISO 9001:2015, ISO 20700:2017 стандартын дагуу Францын AFNOR группээс зөвлөх үйлчилгээ, сургалтын чиглэлээр гэрчилгээжсэн байгууллага юм.
              </p>
            </div>
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-semibold mb-3">Contact us</h3>
              <div className="text-blue-100 text-sm space-y-1">
                <div className="flex items-center gap-2">
                  <span className="material-icons text-base">call</span>
                  <span>+(976) 7515-3000</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons text-base">call</span>
                  <span>+(976) 9910-6077</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons text-base">email</span>
                  <span>info@dgtm.mn</span>
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-[250px]">
              <div className="flex items-center gap-2 mb-1">
                <MapPin/>
                <span className="font-semibold">Монгол Улс, Улаанбаатар хот, Баянзүрх дүүрэг, 25-р хороо, 13-р хороолол, 71 дугаар байр, 203 тоот</span>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-300 mt-8 pt-4 flex flex-col md:flex-row justify-between items-center text-blue-100 text-xs">
            <div>
              Copyright 2025 | All Rights Reserved
            </div>
            <div className="flex gap-4 mt-2 md:mt-0">
              <a href="#" aria-label="Facebook" className="hover:text-white">
          <Facebook/>    </a>
              <a href="#" aria-label="Instagram" className="hover:text-white">
<Instagram/></a>
            </div>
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
