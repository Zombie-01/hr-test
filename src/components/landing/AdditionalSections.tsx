import React from "react";
import { ArrowRight, Star } from "lucide-react";

export const AdditionalSections: React.FC = () => {
  return (
    <>
      {/* Training Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
              Сургалтуудтай танилцах
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
              DGTM системийн 40 гаруй сургалт, хичээл, бичиг баримтуудтай
              танилцаарай
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="flex space-x-4">
              {[
                "Эхлэл",
                "Дунд",
                "Ахисан",
                "Мэргэжлийн",
                "Удирдлага",
                "Тусгай",
              ].map((level, index) => (
                <div
                  key={level}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    index === 0
                      ? "bg-blue-600 text-white"
                      : index === 1
                      ? "bg-cyan-500 text-white"
                      : index === 2
                      ? "bg-yellow-500 text-white"
                      : index === 3
                      ? "bg-orange-500 text-white"
                      : index === 4
                      ? "bg-blue-500 text-white"
                      : "bg-cyan-600 text-white"
                  }`}>
                  {level}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-8 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">🏆</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  DGTM-ийн сурч авахуйц бүтээгдэхүүн
                </h3>
                <p className="text-gray-700">
                  Системийн бүх боломжуудыг ашиглан өөрийн мэдлэгээ
                  дээшлүүлээрэй
                </p>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
              Дэлгэрэнгүй
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Бид юу санал болгодог вэ?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Энэхүү програм нь танай байгууллагын хүний нөөцийн удирдлагыг
                сайжруулж, ISO стандартын шаардлагыг хангахад туслах зорилготой.
                Бид олон жилийн туршлага, мэргэжлийн мэдлэгээ ашиглан танай
                байгууллагын хэрэгцээнд тохирсон шийдлүүдийг санал болгодог.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Манай систем нь хэрэглэхэд хялбар, найдвартай бөгөөд олон улсын
                стандартын шаардлагыг бүрэн хангасан. Та бидэнтэй хамтран
                ажиллаж, байгууллагынхаа үйл ажиллагааг шинэ түвшинд хүргэх
                боломжтой.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <span className="text-gray-600 font-medium">Баталгаат</span>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Happy customer"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-800">Баталгаат</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Гадаад дотоод хамтын ажиллагаа
          </h2>
          <p className="text-xl text-blue-100 leading-relaxed">
            Олон улсын стандартын дагуу үйл ажиллагаа явуулж, чанарын
            менежментийн системийг хэрэгжүүлэх
          </p>
        </div>
      </section>
    </>
  );
};
