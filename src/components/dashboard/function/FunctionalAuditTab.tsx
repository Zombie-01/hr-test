import React, { useState } from "react";
import { Download, FileText } from "lucide-react";
import { Button } from "../../ui/Button";
import { Dropdown } from "../../ui/dropdown";

const sidebarOptions = [
  "1. Бодлого, төлөвлөлт",
  "2. Бүрдүүлэлт Сон Шал",
  "3. Training & Dev",
  "4. Гүйцэтгэлийн үнэлгээ",
  "5. Цалин урамшуулал",
  "6. Дасан зохицох",
  "7. Авьяас чадварын менежмент",
  "8. Дижитал ХН",
  "9. Тогтвортой ажил эрхлэлт",
  "10. ХН тайлан, хэмжих үзүүлэлт",
  "11. Хөдөлмөрийн харилцаа",
];

const auditQuestions = [
  {
    id: 1,
    question: "Танай байгууллага апсын хараа, эрхэм зорилгоо тодорхойлсон уу?",
  },
  {
    id: 2,
    question: "Танай байгууллага апсын хараа, эрхэм зорилгоо тодорхойлсон уу?",
  },
  {
    id: 3,
    question:
      "Байгууллагын апсын хараа, эрхэм зорилготой ажилтнуудын зорилго нийцдэг үү?",
  },
  {
    id: 4,
    question:
      "Байгууллагынхаа үрт, дүнд болон богино хугацааны зорилгуудыг тодорхойлсон уу?",
  },
  { id: 5, question: "Зорилгуудаа хүрэх стратегиудаа тодорхойлсон уу?" },
  { id: 6, question: "Компани стратеги төлөвлөгөө боловсруулдаг уу?" },
  { id: 7, question: "Жил бүр бизнес төлөвлөгөө боловсруулдаг уу?" },
  {
    id: 8,
    question:
      "Бизнес төлөвлөгөөний биелэлтийг хянах, сайжруулалт хийж чаддаг уу?",
  },
  {
    id: 9,
    question: "ХН-н төлөвлөл нь удирдлагын/менежментийн багийн гишүүн мөн үү?",
  },
  {
    id: 10,
    question: "ХН-н төлөвлөл компанийн стратеги төлөвлөлтөнд оролцдог уу?",
  },
  { id: 11, question: "ХН-ын багтаасан бодлогууд бий юу?" },
  { id: 12, question: "ХН-н багтагдсан стратеги бий юу?" },
  {
    id: 13,
    question:
      "Хүний нөөцийн бодлого болон стратеги нь байгууллагын зорилгууд болон стратеги чиглэлтэй нийцдэг үү?",
  },
  {
    id: 14,
    question:
      "Хүний нөөцийн бодлого болон стратеги нь үйл ажиллагааны онцлог болон байгууллагын соёлтой нийцдэг үү?",
  },
  {
    id: 15,
    question:
      "Хүний нөөцийн бодлого, стратегийг хэрэгжүүлэх зарчим тодорхойлсон уу?",
  },
  {
    id: 16,
    question:
      "Хүний нөөцийн бодлого боловсруулахдаа хуулъ тогтоомж болон хүний нөөцийн өнөөгийн байдлыг харгалзан үзсэн үү?",
  },
];

export const FunctionalAuditTab: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});
  const [selectedSidebar, setSelectedSidebar] = useState(0);

  const [evidence, setEvidence] = useState<Record<number, string>>({});
  const [recommendation, setRecommendation] = useState<Record<number, string>>(
    {}
  );

  const handleAnswerChange = (questionId: number, answer: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleEvidenceChange = (questionId: number, value: string) => {
    setEvidence((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleRecommendationChange = (questionId: number, value: string) => {
    setRecommendation((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  return (
    <div>
      {/* Top controls */}
      <Dropdown
        items={sidebarOptions.map((option, index) => ({
          id: index,
          label: option,
        }))}
        selectedId={selectedSidebar}
        onSelect={(id) => setSelectedSidebar(id)}
        placeholder="Choose section"
      />
      {/* Table */}
      <div className="overflow-x-auto">
        <table
          className="w-full bg-[#E4E9F2] rounded-t-[17px] border-separate"
          style={{ borderSpacing: 0 }}>
          <thead className=" h-[46px]">
            <tr>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F] w-12">
                №
              </th>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F]">
                Хэмжих үзүүлэлтүүд
              </th>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F] w-32">
                Үнэлгээ
              </th>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F]">
                Нотолгоо баримтжуулалт
              </th>
              <th className="text-left py-4 px-2 font-semibold text-[#3F3F3F] w-24">
                Зөвлөмж
              </th>
            </tr>
          </thead>
          <tbody>
            {auditQuestions.map((question, index) => (
              <tr
                key={question.id}
                className={index % 2 === 0 ? "bg-white" : "bg-[#F8F8F8]"}>
                <td className="py-4 px-2 font-medium text-[#3F3F3F] align-top">
                  {question.id}
                </td>
                <td className="py-4 px-2 text-[#3F3F3F] align-top">
                  {question.question}
                </td>
                <td className="py-4 px-2 align-top">
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={selectedAnswers[question.id] || "сонгоно уу"}
                    onChange={(e) =>
                      handleAnswerChange(question.id, e.target.value)
                    }>
                    <option value="сонгоно уу">сонгоно уу</option>
                    <option value="Тийм">Тийм</option>
                    <option value="Үгүй">Үгүй</option>
                    <option value="Хэсэгчлэн">Хэсэгчлэн</option>
                  </select>
                </td>
                <td className="py-4 px-2 text-[#3F3F3F] align-top">
                  <input
                    className="w-full px-2 py-1 border border-gray-200 rounded text-sm"
                    value={evidence[question.id] || ""}
                    onChange={(e) =>
                      handleEvidenceChange(question.id, e.target.value)
                    }
                  />
                </td>
                <td className="py-4 px-2 text-[#3F3F3F] align-top">
                  <input
                    className="w-full px-2 py-1 border border-gray-200 rounded text-sm"
                    value={recommendation[question.id] || ""}
                    onChange={(e) =>
                      handleRecommendationChange(question.id, e.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Section divider */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">
            Стратеги төлөвлөлтийн үнэлгээ
          </h3>
          <p className="text-blue-700 text-sm">
            Энэ хэсэгт байгууллагын стратеги төлөвлөлтийн чадавхийг үнэлж,
            сайжруулах талаарх зөвлөмжүүдийг өгнө.
          </p>
        </div>
      </div>
    </div>
  );
};
