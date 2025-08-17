import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "../../ui/Input";

const isoStandards = [
  {
    id: "3",
    title: "Нэр томьёо ба тодорхойлолт",
    description: `"Энэхүү баримт бичиг ISO 30400 стандартад заасан нэр томьёо ба тодорхойлолтыг хэрэглэнэ. Дараах хавгаар орж
      стандартчилсан нэр томьёог ISO болон IEC-ийн өтгөгчилсөн хувь болно.
      - ISO-ийн онлайнаар үзэх платформ: http://www.iso.org/obp хавгаар орж үзнэ үү.
      - IEC-ийн Electropedia: http://www.electropedia.org/ хавгаар орж үзнэ үү."`,
  },
  {
    id: "3.1",
    title: "Байгууллага",
    description: `"Зорилгодоо хүрэхийн тулд үүрэг, эрх мэдэл, хариуцлага холбоо бүхий өөрийн чиг үүрэг бүхий хүн эсвэл бүлэг хүмүүс
      (3.8)
      Тайлбар 1: Байгууллагын тухай ойлголт нь хувиарчаа бизнес эрхлэгч, компани, корпораци, пүүс, аж ахуйн нэгж, эрх
      мэдэл, нөхөрлөл, буяны байгууллага эсвэл байгууллага, ашуул тодгоорийн нэг хэсэг буюу нөгдэл, терүүн болон
      хувийн хэвшилийн байгууллагуудыг багтаасан болгонч утгыг хэсэг заасан байгууллага."`,
  },
  {
    id: "3.2",
    title: "Сонирхогч тал",
    description: `"Шийдвэр, үйл ажиллагаанд нөлөөлөх, нөлөөлсөн эсвэл өөрийгөө нөлөөлсөн гэж үзэх болох хүн эсвэл байгууллага
      (3.1)
      Анхаар: тал 1: Хүн бүр мэдлэгийн менежментийг сонирхох боломжтой. Мэдлэгийн менежментийн түвшнү
      санаачлагуудад тодорхой сонирхогч талууд оролцоно. Тухайбал, ажилчид, дээд удирдлага, төсөлт/хэлтэсэрх/ажлын
      үргэлжлэх менежерүүд, гадаад үүлэндүүлэгчид болон үүлэндүүлэгчид, хөрөнгө орунцчид, түнцүүдл, хангал
      нийлүүлэгчид."`,
  },
  {
    id: "3.3",
    title: "Шаардлага",
    description: `"хэрэгцээ эсвэл хүлээлт нь өрөнхийдөө дагалдагдсан эсвэл заавал байх ёстой
      Орууллаа тодгоорлаг 1: Өрөнхийдөө дагал" гэдэг нь тухайн байгууллага болон сонирхогч талуудын хувьд авч үзэх бүй
      хэрэгцээ, хүлээлтийг илэрхийлдэг заншил буюу нийтлэг практикийг хэлнэ."`,
  },
  {
    id: "3.4",
    title: "Менежментийн тогтолцоо",
    description: `Байгууллагын (3.1) бодлого (3.7), зорилго (3.8) ба үйл явц (3.12)-ыг бий болгоход чиглэсэн харилцан уялдаатай буюу
      харилцан үйлчлэгч элементүүдийн багц
      Санамж 1: Удирдлагын систем нь нэг салбар эсвэл хэд хэдэн салбарыг хамарч болно.
      Тайлбар 2: Системийн элементүүдээс байгууллагын бүтэц, үүрэг, хариуцлага, төлөвлөлт, үйл ажиллагаа орно.
      Тайлбар 3: Удирдлагын тогтолцооны хамрах хүрээз нь бүхэл бүтэн байгууллага, тухайн байгууллагын тодорхой болон
      тодорхойлсон чиг үүрэг, тухайн байгууллагын тодорхой болон тодорхойлсон хэсэг, эсвэл бүлэг байгууллагын нэг
      буюу хэд хэдэн чиг үүргийг багтаах болно.
      Тайлбар 4: Систем нь хүний болон бүлгийн динамик, зан үйлийг агуулж болно."`,
  },
];

export const TerminologyTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStandards = isoStandards.filter(
    (standard) =>
      standard.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      standard.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Нэр томьёогоор хайх
          </h2>
          <p className="text-gray-600">
            ISO стандартын нэр томьёо болон тодорхойлолтуудыг хайна уу
          </p>
        </div>
        {/* Search bar */}
        <div className="mb-8">
          <Input
            type="text"
            placeholder="Хайх"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4" />}
            className="max-w-md"
          />
        </div>
      </div>
      {/* Standards table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 px-2 font-semibold text-gray-900 w-20">
                №
              </th>
              <th className="text-left py-4 px-2 font-semibold text-gray-900">
                Нэр томьёо
              </th>
              <th className="text-left py-4 px-2 font-semibold text-gray-900">
                Тайлбар
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredStandards.map((standard, index) => (
              <tr
                key={standard.id}
                className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                <td className="py-4 px-2 font-medium text-gray-900 align-top">
                  {standard.id}
                </td>
                <td className="py-4 px-2 font-medium text-gray-900 align-top">
                  {standard.title}
                </td>
                <td className="py-4 px-2 text-gray-700 leading-relaxed">
                  {standard.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredStandards.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            Таны хайлтанд тохирох үр дүн олдсонгүй.
          </p>
        </div>
      )}
    </div>
  );
};
