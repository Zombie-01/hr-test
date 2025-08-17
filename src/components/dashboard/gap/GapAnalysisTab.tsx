import React, { useState } from "react";
import { Download, FileText } from "lucide-react";
import { Button } from "../../ui/Button";

// Example dropdown data and table data for each dropdown value
const dropdownOptions = [
  { id: "30401", label: "30401" },
  { id: "30405", label: "30405" },
  { id: "30406", label: "30406" },
  { id: "30407", label: "30407" },
];

const dataMap: Record<string, typeof initialData> = {
  "30401": [
    {
      id: 1,
      section: 4,
      subsection: 4,
      requirement: "Байгууллагын төлөв байдал",
      level: "сонгоно уу",
      currentState: "",
      evidence: "",
      recommendation: "7.69%",
      details: `"1. ММТ-ны хүрээнд байгууллагын төлөв байдлыг тодорхойлох. SWOT, TOWS, PESTLE шинжилгээ хийх
2. Байгууллагын зорилго, стратегийн уялдуулан гадаад дотоод орчны тодорхойлох
3. Шинжилгээгээр илэрсэн аюул, сул талуудын хэрхэн сайжруулах тактик төлөвлөгөө боловсруулах"`,
    },
    {
      id: 2,
      section: 4,
      subsection: 4.1,
      requirement: "Байгууллага болон түүний төлөв байдлыг ойлгох",
      level: "сонгоно уу",
      currentState: "",
      evidence: "",
      recommendation: "",
      details: `Байгууллага нь өөрийн зорилготой хамааралтай гадаад болон дотоод асуудлыг /хүчин зүйлийг/тодорхойлсон
"Байгууллага нь зорьсон үр дүнд хүрэх чадвар нөлөөлөх өөрийн зорилготой хамааралтай гадаад болон дотоод асуудлыг /өөрөө, сөрөг/ тодорхойлно.
ММ-н тогтолцооны хүрээнд зорьсон үр дүнд хүрэх чадвар нөлөөлөх өөрийн зорилготой хамааралтай гадаад болон дотоод асуудлыг тодорхойлно.
Мэдлэгийн менежментийн тогтолцооны үр дүн нь байгууллага зорьсондоо хүрэх явдал бөгөөд загсрээр хэгжээрлэхүй. /
Байгууллагын гадаад, дотоод асуудал/"`,
    },
    {
      id: 3,
      section: 4,
      subsection: "4.1 - 1",
      requirement:
        "Байгууллага нь өөрийн зорилготой хамааралтай гадаад болон дотоод асуудлыг /хүчин зүйлийг/тодорхойлсон",
      level: "сонгоно уу",
      currentState: "",
      evidence: "4",
      recommendation: "67%",
      details: `"1. ММТ-ны хамаарах оролцогч талуудыг тодорхойлох
2. Оролцогч талуудын эрэмбэлэх шалгуур үзүүлэлтүүд гаргах, шалгуур үзүүлэлтээр эрэмбэлэх
3 Оролцогч талуудын хэрэгцээ шаардлагуудыг тодорхойлох
4. Хэрэгцээ шаардлагыг эрэмбэлэх шалгуур үзүүлэлтүүд гаргах, шалгуурын дагуу үнэлэх
5. Өндөр ач холбогдолтой, чухал, заавал, яаралтай хангадаг шаардлагуудыг шинжлэх
6. Эдгээр шаардлагуудын хангах байгаар шинжлэх, шаардлагын хангах төлөвлөгөө гаргах ажиллах"`,
    },
    {
      id: 4,
      section: 4,
      subsection: 4.2,
      requirement:
        "Сонирхогч талуудын хэрэгцээ ба хүлээлтийг ойлгох (хамтрагч талууд)",
      level: "сонгоно уу",
      currentState: "",
      evidence: "",
      recommendation: "",
      details: `Мэдлэгийн менежментийн тогтолцоонд хамаарах сонирхогч талуудыг тодорхойлсон
"Байгууллага нь дараах зүйлийг тодорхойлно:
- Мэдлэгийн менежментийн тогтолцоонд хамаарах сонирхогч талууд;
- Сонирхогч талуудын шаардлага;
Эдгээр шаардлагыг дүн шинжилгээ хийж, байгууллагын болон мэдлэгийн менежментийн тогтолцоотой холбоотой үнэлсэн чигтэл, нөхцөл байдлыг эрэмбэлнэ.
Сонирхогч талуудын шаардлагыг байгууллагын хүрээнд (жишээ нь соёл, хүрээлэн буй орчин, дээд бүтэц) үнэлэх эрэмбэлнэ.
Сонирхогч талуудын шаардлагыг байгууллагын хүрээнд (жишээ нь соёл, хүрээлэн буй орчин, дээд бүтэц) үнэлэх эрэмбэлнэ."`,
    },
  ],
  "30405": [
    {
      id: 1,
      section: 5,
      subsection: 5,
      requirement: "Бүлэг 30405 requirement",
      level: "сонгоно уу",
      currentState: "",
      evidence: "",
      recommendation: "",
      details: "30405 details",
    },
  ],
  "30406": [
    {
      id: 1,
      section: 6,
      subsection: 6,
      requirement: "Бүлэг 30406 requirement",
      level: "сонгоно уу",
      currentState: "",
      evidence: "",
      recommendation: "",
      details: "30406 details",
    },
  ],
  "30407": [
    {
      id: 1,
      section: 7,
      subsection: 7,
      requirement: "Бүлэг 30407 requirement",
      level: "сонгоно уу",
      currentState: "",
      evidence: "",
      recommendation: "",
      details: "30407 details",
    },
  ],
};

const initialData = dataMap["30401"];

export const GapAnalysisTab: React.FC = () => {
  const [selectedDropdown, setSelectedDropdown] = useState(
    dropdownOptions[0].id
  );
  const [data, setData] = useState(dataMap[selectedDropdown]);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  // When dropdown changes, update table data
  const handleDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedDropdown(value);
    setData(dataMap[value].map((row) => ({ ...row })));
    setExpandedRows(new Set());
  };

  const handleInputChange = (idx: number, key: string, value: string) => {
    setData((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [key]: value } : row))
    );
  };

  const toggleRow = (rowIndex: number) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(rowIndex)) newSet.delete(rowIndex);
      else newSet.add(rowIndex);
      return newSet;
    });
  };

  return (
    <div>
      {/* Top controls */}
      <div className="flex items-center justify-end mb-4">
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <FileText className="w-5 h-5" />
          </Button>
          <Button variant="outline">
            <Download className="w-5 h-5" />
          </Button>
          <Button variant="primary" className="ml-2">
            Хадгалах
          </Button>
        </div>
      </div>
      {/* Dropdown and navigation */}
      <div className="flex items-center gap-2 mb-2">
        <select
          className="inline-flex items-center bg-white border border-gray-200 px-3 py-1 rounded text-lg font-semibold text-gray-900"
          value={selectedDropdown}
          onChange={handleDropdownChange}>
          {dropdownOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>
              + ≡ {opt.label}
            </option>
          ))}
        </select>
        <Button variant="outline">
          <span className="text-yellow-600">↑</span>
        </Button>
        <Button variant="outline">
          <span className="text-yellow-600">→</span>
        </Button>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-2 px-2 font-semibold text-gray-900 w-8">
                №
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900 w-12">
                Бүлэг
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900 w-16">
                Дэд
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900">
                Хэмжих үзүүлэлтүүд
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900 w-32">
                Тохирол
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900">
                Нотолгоо баримтжуулалт
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900">
                Нэмэлт мэдээлэл
              </th>
              <th className="text-left py-2 px-2 font-semibold text-gray-900 w-24">
                Зөвлөмж
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((item: any, idx: number) => (
              <React.Fragment key={item.id}>
                <tr
                  className={`border-b border-gray-100 hover:bg-gray-50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-25"
                  }`}>
                  <td className="py-2 px-2 text-gray-900 font-medium">
                    {item.id}
                  </td>
                  <td className="py-2 px-2 text-gray-900 font-medium">
                    {item.section}
                  </td>
                  <td className="py-2 px-2 text-gray-900 font-medium">
                    {item.subsection}
                  </td>
                  <td className="py-2 px-2">
                    <div className="flex items-center">
                      <button
                        onClick={() => toggleRow(idx)}
                        className="mr-2 text-gray-400 hover:text-gray-600"
                        tabIndex={-1}
                        type="button">
                        {expandedRows.has(idx) ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        )}
                      </button>
                      <span className="text-gray-900">{item.requirement}</span>
                    </div>
                  </td>
                  <td className="py-2 px-2">
                    <select
                      className="w-full px-2 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={item.level}
                      onChange={(e) =>
                        handleInputChange(idx, "level", e.target.value)
                      }>
                      <option>сонгоно уу</option>
                      <option>Бүрэн хангасан</option>
                      <option>Хэсэгчлэн хангасан</option>
                      <option>Хангаагүй</option>
                    </select>
                  </td>
                  <td className="py-2 px-2">
                    <input
                      className="w-full px-2 py-1 border border-gray-200 rounded text-sm"
                      value={item.currentState}
                      onChange={(e) =>
                        handleInputChange(idx, "currentState", e.target.value)
                      }
                    />
                  </td>
                  <td className="py-2 px-2">
                    <input
                      className="w-full px-2 py-1 border border-gray-200 rounded text-sm"
                      value={item.evidence}
                      onChange={(e) =>
                        handleInputChange(idx, "evidence", e.target.value)
                      }
                    />
                  </td>
                  <td className="py-2 px-2">
                    <input
                      className="w-full px-2 py-1 border border-gray-200 rounded text-sm"
                      value={item.recommendation}
                      onChange={(e) =>
                        handleInputChange(idx, "recommendation", e.target.value)
                      }
                    />
                  </td>
                </tr>
                {expandedRows.has(idx) && (
                  <tr className="bg-blue-50 border-b border-gray-100">
                    <td colSpan={8} className="py-3 px-4">
                      <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {item.details}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
