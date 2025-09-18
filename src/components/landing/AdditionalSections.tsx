import React from "react";
import { ArrowRight, Star } from "lucide-react";
import side from "../../assets/side.png";
import human from "../../assets/human.png";

export const AdditionalSections: React.FC = () => {
  return (
    <>
      {/* Training Introduction Section */}
      <section className="pt-12 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                Сургалтуудтай танилцах
              </h2>
              <p className="text-gray-400 text-base">
                DGTM системийн бүтэц, үндсэн модулиуд
              </p>
            </div>
            <a
              href="#"
              className="text-blue-500 font-medium flex items-center gap-1 hover:underline"
            >
              ҮЗЭХ
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="flex items-end gap-8 mt-8 relative py-[100px]">
            <div className="flex gap-[-16px] relative z-10">
              {[
                { label: "Сургалт 1", color: "bg-blue-500" },
                { label: "Сургалт 2", color: "bg-sky-400" },
                { label: "Сургалт 3", color: "bg-yellow-400" },
                { label: "Сургалт 4", color: "bg-blue-900" },
                { label: "Сургалт 5", color: "bg-blue-400" },
                { label: "Сургалт 6", color: "bg-sky-400" },
              ].map((item, idx) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center justify-end `}
                  style={{ zIndex: 10 - idx }}
                >
                  <div
                    className={`w-64 h-24 rounded-2xl mx-[-70px] shadow-lg flex items-center justify-center  bg-white transition-transform duration-300 hover:scale-105 p-2`}
                    style={{ transform: `rotate(80deg)` }}
                  >
                    <div   className={` bg-gray-50  rounded-2xl p-2 w-full h-full flex items-center justify-center`}>
<div className={`${item.color} w-full h-full rounded-2xl shadow-lg flex items-center justify-center`}>

                    <span  className="text-white font-medium text-lg  whitespace-nowrap">
                      {item.label}
                    </span>
                    </div>
</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex-1 max-w-md ml-8 ">
              <div className="bg-white rounded-2xl absolute shadow-xl top-1 p-6 flex items-center gap-6">
                  <img
                    src={side}
                    alt="icon"
                    className="w-40 h-full object-contain"
                  />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    DGTM-ийн суурь ойлголт ба зорилго
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    Хүний нөөцийн болон ISO удирдлагын системүүдтэй уялдуулах
                    мэдлэг олгох.
                  </p>
                  <button className="bg-blue-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-600 transition">
                    Дэлгэрэнгүй
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4">
                <span className="block text-xs text-gray-400 tracking-widest mb-2 border-t border-gray-200 pt-4 w-20">
                  Q & A
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-blue-700 mb-6 leading-tight">
                  Бид юу санал
                  <br />
                  болгодог вэ?
                </h2>
              </div>
              <div className="text-gray-600 text-base space-y-5 mb-6">
                <p>
                  Байгууллагын тулгамдсан асуулдын шалтгаан, нөхцөлийг тодорхойлж,
                  оновчтой удирдлагын стратеги боловсруулахад чиглэнэ.
                </p>
                <p>
                  Хувь хүн болон багийн ур чадварыг хөгжүүлж, үнэ цэнтэй,
                  тогтвортой сургуульшилтай талант ажилтны тоог нэмэгдүүлэхэд
                  дэмжлэг үзүүлнэ.
                </p>
                <p>
                  Хүний нөөцийн менежментийн олон улсын ISO 30400 стандартуудыг
                  байгууллагын түвшинд нутагшуулах, хэрэгжүүлэхэд мэргэжлийн
                  зөвлөгөө, дэмжлэг үзүүлнэ.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-full max-w-xs mx-auto">
                <img
                  src={human}
                  alt="Customer"
                  className="w-full h-auto rounded-2xl object-cover"
                />
                <button className="absolute top-1/2 right-[-28px] transform -translate-y-1/2 bg-white shadow-lg rounded-full w-10 h-10 flex items-center justify-center text-blue-500 hover:bg-blue-50 border border-blue-100">
                  <svg
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
              <div className="relative w-full max-w-md mt-[-40px] z-10">
                <div className="bg-white rounded-2xl shadow-xl p-6 pl-8 border-l-4 border-blue-500">
                  <p className="text-gray-700 text-base mb-6">
                    Бид байгууллагынхаа хүний нөөцийн менежмент, дотоод
                    үйл ажиллагааг илүү цэгцтэй болгохын тулд зөвхөн стратеги,
                    стандартаас гадна технологийн уялдаа хэрэгтэй гэдгийг
                    ойлгосон.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-800">Батчимэг</span>
                    <div className="flex items-center gap-2">
                      <div className="flex space-x-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="w-4 h-4 text-orange-400 fill-current"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-400 ml-2">
                        12 reviews
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 ">
        <div className="max-w-4xl bg-gradient-to-r from-[#083766] to-blue-900 rounded-3xl min-h-[400px] mx-auto p-4 sm:p-6 lg:p-8 text-center">
          <h2 className="text-xl lg:text-[25px] font-bold text-white mb-6">
            Гадаад дотоод хамтын ажиллагаа
          </h2>
          <p className="text-lg text-blue-100 leading-relaxed">
            Олон улсын стандартын дагуу үйл ажиллагаа явуулж, чанарын
            менежментийн системийг хэрэгжүүлэх
          </p>
        </div>
      </section>
    </>
  );
};
