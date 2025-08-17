import React from 'react';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Бидний талаар
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "HUMAN TALENT MANAGEMENT" XXK-ны 2018 оны үүсэн байгуулагдсан бөгөөд хүний нөөцийн менежментийн чиглэлээр үйлчилгээ үзүүлдэг.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">75%</div>
            <div className="text-lg font-semibold text-gray-700">Гүйцэтгэл</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">35</div>
            <div className="text-lg font-semibold text-gray-700">Хэрэглэгч</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">26</div>
            <div className="text-lg font-semibold text-gray-700">Хэлтэс</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">16</div>
            <div className="text-lg font-semibold text-gray-700">Жишээн төсөл</div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-blue-600 mb-6">DGTM гэж юу вэ?</h3>
          <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
            DGTM нь байгууллагын хүний нөөцийн удирдлага болон ISO стандартын хэрэгжилтийг дэмжих орчин үеийн програм хангамж юм. Энэхүү систем нь танай байгууллагын үйл ажиллагааг стандартчилж, чанарыг дээшлүүлэх, мөн хүний нөөцийн менежментийг цогц шийдвэрээр хангахад чиглэсэн.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gray-800 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-4">DGTM</h4>
              <p className="text-gray-300 mb-6">Системийн танилцуулга</p>
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="DGTM System"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full opacity-20 transform translate-x-16 -translate-y-16"></div>
          </div>

          <div className="bg-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-4">Хэрэг өтөн</h4>
              <p className="text-blue-100 mb-6">Практик жишээнүүд</p>
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Practical Examples"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 rounded-full opacity-20 transform translate-x-16 -translate-y-16"></div>
          </div>
        </div>
      </div>
    </section>
  );
};