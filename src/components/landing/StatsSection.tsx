import React from 'react';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#f7fbfd]">
      <div className="max-w-5xl mx-auto px-4 flex flex-col gap-10 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Бидний талаар</h2>
          <div className="text-xs md:text-sm text-black max-w-[600px] mx-auto mb-2 font-medium tracking-wide">
            "ГЛОБАЛ ТАЛЕНТ МЕНЕЖМЕНТ" ХХК нь 2019 онд үүсгэн байгуулагдсан ба бид хүний нөөцийн менежментийн цогц үйлчилгээ үзүүлдэг.
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="text-center">
       <div className="text-3xl md:text-5xl font-bold mb-1 bg-gradient-to-r from-[#136CB5] to-[#07CCEC] bg-clip-text text-transparent">
            75%
          </div>
          <div className="text-base text-gray-700 font-medium">Гүйцэтгэл</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold mb-1 bg-gradient-to-r from-[#136CB5] to-[#07CCEC] bg-clip-text text-transparent">35</div>
            <div className="text-base text-gray-700 font-medium">Харилцагч</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold mb-1 bg-gradient-to-r from-[#136CB5] to-[#07CCEC] bg-clip-text text-transparent">26</div>
            <div className="text-base text-gray-700 font-medium">Хамтрагч</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-bold mb-1 bg-gradient-to-r from-[#136CB5] to-[#07CCEC] bg-clip-text text-transparent">16</div>
            <div className="text-base text-gray-700 font-medium">Жилийн туршлага</div>
          </div>
        </div>

        <div className="text-center mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-[#1eb6e7] mb-2"> <span className='font-bold text-[#0F85EF]'>DGTM</span> гэж юу вэ?</h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            DGTM нь байгууллагад зориулсан дижитал хүний нөөцийн менежмент болон ISO стандартын шаардлагыг хангасан системүүд юм. Энэхүү платформ нь технологи, стратеги, стандарт, хүний нөөцийн бодлогыг нэгтгэж, байгууллагын урт хугацааны тогтвортой хөгжлийг хангахад чиглэсэн шийдэл юм.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="relative rounded-2xl overflow-hidden shadow-lg group">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="DGTM"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex flex-col justify-end items-center p-6 transition-all group-hover:bg-opacity-60">
              <h4 className="text-white text-lg font-semibold mb-2">DGTM</h4>
              <button className="bg-white bg-opacity-30 border border-white text-white px-6 py-2 rounded-full font-medium text-sm mb-2 transition hover:bg-[#1eb6e7] hover:text-white hover:border-[#1eb6e7] hover:bg-opacity-100">
                Сургалт үзэх
              </button>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-lg group">
            <img
              src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Team"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-cyan-900 bg-opacity-40 flex flex-col justify-end items-center p-6 transition-all group-hover:bg-opacity-60">
              <h4 className="text-white text-lg font-semibold mb-2">Хамт олон</h4>
             <button className="bg-white bg-opacity-30 border border-white text-white px-6 py-2 rounded-full font-medium text-sm mb-2 transition hover:bg-[#1eb6e7] hover:text-white hover:border-[#1eb6e7] hover:bg-opacity-100">
                Сургалт үзэх
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};