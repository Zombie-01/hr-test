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
      {/* Main white rectangle */}
      <div className="w-full rounded-t-[17px] bg-white shadow flex flex-col">
        {/* Header bar */}
        <div className="bg-[#E4E9F2] rounded-t-[17px] h-[46px] flex items-center px-12">
          <span
            className="text-[#3F3F3F] font-semibold text-[15px] leading-[18px] mr-16"
            style={{ minWidth: 88 }}>
            Нэр томьёо
          </span>
          <span
            className="text-[#3F3F3F] font-semibold text-[15px] leading-[18px] ml-auto"
            style={{ minWidth: 72 }}>
            Тайлбар
          </span>
        </div>
        {/* Search bar */}

        {/* Table rows */}
        <div className="overflow-y-auto" style={{ maxHeight: 650 }}>
          <table className="w-full">
            <tbody>
              {filteredStandards.map((standard, index) => (
                <tr
                  key={standard.id}
                  className={index % 2 === 0 ? "bg-[#F8F8F8]" : "bg-white"}
                  style={{ height: index === 0 ? 95 : index === 4 ? 111 : 85 }}>
                  <td className="pl-12 pr-4 py-6 align-top font-arial text-[#3F3F3F] text-[15px] leading-[95%] w-[40px]">
                    {standard.id}
                  </td>
                  <td className="pr-4 py-6 align-top font-arial text-[#3F3F3F] text-[15px] leading-[17px] w-[220px]">
                    {standard.title}
                  </td>
                  <td className="py-6 align-top font-arial text-[#3F3F3F] text-[15px] leading-[17px] w-[822px]">
                    {standard.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStandards.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                Таны хайлтанд тохирох үр дүн олдсонгүй.
              </p>
            </div>
          )}
        </div>
        {/* Bottom rectangles for visual sections */}
        <div className="w-full h-[61px] bg-[#F8F8F8]" />
        <div className="w-full h-[111px] bg-[#F8F8F8] rounded-b-[0px]" />
      </div>
    </div>
  );
};
