import React from "react";
import hero from "../../assets/hero.png"; // adjust path

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-[#0077E6] min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        {/* Title + Subtitle */}
        <div className="text-center text-white mb-12">
          <h1 className="text-4xl md:text-6xl font-serif font-thin mb-4">
            Дижитал Хүний Нөөц
          </h1>
          <p className="text-lg md:text-xl text-white/80">
            Чанар, үр дүн бидний бахархал
          </p>
        </div>

        {/* Center Person Image with Floating Cards */}
        <div className="relative flex justify-center">
          <img
            src={hero}
            alt="Human Resource Professional"
            className="relative z-10 w-[380px] md:w-[420px] -mb-20 object-contain"
          />

          {/* Action Plan */}
          <div className="absolute top-[15%] left-[20%] bg-white shadow-lg rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Action Plan</p>
              <p className="text-xs text-gray-500">Төлөвлөгөө</p>
            </div>
          </div>

          {/* ISO Badge */}
          <div className="absolute top-[25%] right-[32%] bg-cyan-500 text-white px-4 py-2 rounded-lg shadow-lg font-semibold text-sm">
            ISO
          </div>

          {/* Gap Analysis */}
          <div className="absolute top-[50%] right-[20%] bg-white shadow-lg rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">GA</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Gap Analysis
              </p>
              <p className="text-xs text-gray-500">Зөрүүний шинжилгээ</p>
            </div>
          </div>

          {/* Functional Audit */}
          <div className="absolute bottom-[18%] left-[20%] bg-white shadow-lg rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Functional Audit
              </p>
              <p className="text-xs text-gray-500">Дотоод Аудит</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-24 md:h-32 overflow-hidden z-40 lg:h-40"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none">
          <path
            fill="#f7fbfd"
            fillOpacity="1"
            d="M0,80 Q720,200 1440,80 L1440,180 L0,180 Z"
          />
        </svg>
      </div>
    </section>
  );
};
