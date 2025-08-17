import React from "react";
import { Shield, Award, BarChart3 } from "lucide-react";

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Бүтээгдэхүүн Нэг дор
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            DGTM нь танай байгууллагын хэрэгцээний дагуу өөрчлөгдөх боломжтой,
            орчин үеийн технологид суурилсан шийдлүүдийг санал болгодог. Бидний
            үйлчилгээ нь хүний нөөцийн удирдлагаас эхлээд ISO стандартын
            хэрэгжилт хүртэл өргөн хүрээг хамардаг.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-2xl mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Хүний нөөцийн менежмент
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Ажилтнуудын мэдээлэл, гүйцэтгэл, сургалтын талаарх иж бүрэн
              удирдлага. Хүний нөөцийн бүх үйл явцыг цогц байдлаар удирдах
              боломжийг олгодог.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl mb-6">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              ISO стандартын хэрэгжүүлэлт
            </h3>
            <p className="text-gray-600 leading-relaxed">
              ISO 9001, ISO 14001, ISO 45001 стандартуудын дагуу үйл ажиллагааны
              зохион байгуулалт. Олон улсын стандартын шаардлагыг хангах.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl mb-6">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Өтгөрүүлэх сургалтын удирдлага
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Байгууллагын үйл ажиллагааны тухайн үеийн байдлыг үнэлж,
              сайжруулах арга замыг тодорхойлох. Мэргэжлийн хөгжлийн төлөвлөгөө.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
